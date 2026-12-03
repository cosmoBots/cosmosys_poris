require 'digest'
require 'securerandom'
require_relative '../../../lib/cosmosys_poris/draft_change_application'
require_relative '../../../../cosmosys/lib/cosmosys/model_yaml_capture'
require_relative '../../../../cosmosys/lib/cosmosys/model_yaml_selection'

module CosmosysPoris
  class DraftEditorController < ApplicationController
    class StaleDraft < StandardError; end
    CONFIRMATION_LIFETIME = 15.minutes

    before_action :find_project_by_project_id
    before_action :authorize
    before_action :load_source
    rescue_from StaleDraft do |error|
      render json: {error: error.message, stale: true}, status: :conflict
    end

    def show
      @snapshot = current_draft.snapshot
      @baseline = baseline_for(@snapshot.fetch(:yaml))
      render json: {snapshot: @snapshot, baseline: @baseline} if request.format.json?
    rescue DraftEditor::Invalid, Timeout::Error => error
      message = draft_error_message(error)
      return render json: {error: message}, status: :unprocessable_entity if request.format.json?

      @error = message
      render :show, status: :unprocessable_entity
    end

    def command
      counters = params[:counters]
      counters = counters.permit(*DraftEditor::TYPES.keys).to_h if counters.respond_to?(:permit)
      counters = {} unless counters.is_a?(Hash)
      draft = DraftEditor.new(@project, params[:yaml], focus: params[:focus], counters: counters)
      result = draft.execute(params[:command]) do |key, force|
        plan = change_plan(check_baseline: params[:baseline].present?, forced_drops: [])
        pending = DraftChangeApplication.new(@project, User.current, plan).pending_drop(key, force: force)
        if pending.any?
          issue_id = pending.filter_map { |problem| problem[:issue_id] }.first
          return render json: {error: pending.pluck(:message).join(' '),
                               relations: pending.flat_map { |problem| Array(problem[:relations]) },
                               suggested_command: pending.pluck(:suggested_command).compact.first,
                               issue_url: issue_id && issue_path(issue_id)}, status: :unprocessable_entity
        end
      end
      render json: result
    rescue DraftEditor::Invalid, Timeout::Error => error
      render json: {error: draft_error_message(error)}, status: :unprocessable_entity
    end

    def review
      plan = change_plan
      application = DraftChangeApplication.new(@project, User.current, plan)
      blockers = application.blockers
      if plan.operations.any? && blockers.empty?
        token = confirmation.generate([SecureRandom.uuid, confirmation_data(plan, application)],
                                      expires_in: CONFIRMATION_LIFETIME)
      end
      notices = plan.operations.filter_map do |operation|
        I18n.t('cosmosys_poris.draft.errors.associated_data_notice', command: operation[:line]) if operation[:force]
      end
      keys = plan.operations.flat_map do |operation|
        operation[:edge]&.drop(1) || operation.values_at(:key, :parent).compact
      end.uniq
      aliases = keys.map do |key|
        row = plan.initial.items[key] || plan.final.items.fetch(key)
        [key, row['csid'], row.fetch('subject')].compact.join(' · ')
      end
      render json: {program: plan.program, aliases: aliases, blockers: blockers, notices: notices, token: token}
    rescue DraftEditor::Invalid => error
      render json: {error: error.message}, status: :unprocessable_entity
    end

    def apply
      raise Unauthorized unless User.current.logged?

      result = @project.with_lock(requires_new: true) do
        plan = change_plan
        ids = plan.initial.items.values.map { |row| row.fetch('source_id') }
        if ids.any?
          Issue.where(id: ids).order(:id).lock.load
          IssueRelation.where(issue_from_id: ids, issue_to_id: ids).order(:id).lock.load
          plan = Issue.uncached { change_plan }
        end
        application = DraftChangeApplication.new(@project, User.current, plan)
        consume_confirmation!(plan, application)
        application.apply!
        if params[:start] != 'blank' && @issue && Issue.visible(User.current).exists?(@issue.id)
          project_poris_draft_path(@project, issue_id: @issue.id)
        else
          project_poris_draft_path(@project)
        end
      end
      flash[:notice] = I18n.t('cosmosys_poris.draft.errors.applied')
      render json: {location: result}
    rescue DraftEditor::Invalid => error
      render json: {error: error.message}, status: :conflict
    rescue ActiveRecord::RecordNotFound, ActiveRecord::StaleObjectError
      render json: {error: I18n.t('cosmosys_poris.draft.errors.stale'), stale: true},
        status: :conflict
    rescue ActiveRecord::RecordNotUnique, ActiveRecord::InvalidForeignKey, ActiveRecord::Deadlocked
      render json: {error: I18n.t('cosmosys_poris.draft.errors.review_again')}, status: :conflict
    end

    private

    def draft_error_message(error)
      error.is_a?(Timeout::Error) ? I18n.t('cosmosys_poris.draft.errors.diagram_timeout') : error.message
    end

    def current_draft
      @selection_versions = []
      blank = -> { DraftEditor.new(@project, DraftEditor.blank(@project)) }
      return blank.call if params[:start] == 'blank'

      from_leaf = @draft_source && @draft_source != @issue
      scope = from_leaf ? 'node' : (@issue ? 'node_and_descendants' : 'project')
      selection = Cosmosys::ModelYamlSelection.call(@draft_source || @project, scope: scope, user: User.current)
      entries = selection.root_entries
      entries = [container_entry(entries, @draft_source.id)] if from_leaf
      return blank.call if entries.empty?

      yaml = Cosmosys::ModelYamlCapture.call(entries: entries, relations: selection.relations, profile: 'poris', focus: @issue)
      candidates = entries.dup
      until candidates.empty?
        entry = candidates.pop
        issue = entry.fetch(:issue)
        @selection_versions << [issue.id, issue.lock_version]
        candidates.concat(entry.fetch(:children))
      end
      DraftEditor.from_capture(@project, yaml)
    end

    def baseline_for(yaml)
      Digest::SHA256.hexdigest([yaml, @selection_versions.sort].to_json)
    end

    def change_plan(check_baseline: true, forced_drops: params.fetch(:forced_drops, []))
      baseline = current_draft.yaml
      if check_baseline && baseline_for(baseline) != params[:baseline]
        raise StaleDraft, I18n.t('cosmosys_poris.draft.errors.stale')
      end

      DraftChangePlan.new(baseline, params[:yaml], forced_drops: forced_drops)
    end

    def confirmation
      Rails.application.message_verifier('cosmosys_poris_draft_change_once')
    end

    def consume_confirmation!(plan, application)
      nonce, data = confirmation.verified(params[:token].to_s)
      used = DraftConfirmation.where(project_id: @project.id)
      unless nonce && data == confirmation_data(plan, application) && !used.exists?(nonce: nonce)
        raise DraftEditor::Invalid, I18n.t('cosmosys_poris.draft.errors.confirmation_invalid')
      end

      now = Time.current
      used.where(DraftConfirmation.arel_table[:expires_at].lteq(now)).delete_all
      used.create!(nonce: nonce, expires_at: now + CONFIRMATION_LIFETIME)
    end

    def confirmation_data(plan, application)
      [User.current.id, @project.id, @issue&.id, params[:start] == 'blank', @project.cslast_id,
       params[:baseline].to_s, Digest::SHA256.hexdigest(params[:yaml].to_s), plan.forced_drops,
       Digest::SHA256.hexdigest(application.forced_drop_dependencies.to_json)]
    end

    def container_entry(entries, id)
      candidates = entries.dup
      until candidates.empty?
        entry = candidates.pop
        return entry if entry.fetch(:issue).id == id

        candidates.concat(entry.fetch(:children))
      end
      raise DraftEditor::Invalid, I18n.t('cosmosys_poris.draft.errors.container_unavailable')
    end

    def load_source
      response.headers['Cache-Control'] = 'private, no-store'
      raise ActiveRecord::RecordNotFound unless @project.csys_project_profile == 'poris'
      raise Unauthorized unless User.current.allowed_to?(:view_issues, @project)

      return if params[:issue_id].blank?

      @issue = @project.issues.visible(User.current).find_by(id: params[:issue_id])
      @draft_source = @issue&.cosmosys_poris_draft_source(User.current)
      return if @draft_source

      if %w[review apply].include?(action_name)
        raise StaleDraft, I18n.t('cosmosys_poris.draft.errors.source_unavailable')
      end
      raise ActiveRecord::RecordNotFound
    end
  end
end
