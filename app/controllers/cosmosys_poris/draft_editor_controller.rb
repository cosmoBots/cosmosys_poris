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
    helper_method :draft_revision
    rescue_from StaleDraft do |error|
      render json: {error: error.message, stale: true}, status: :conflict
    end

    def show
      workspace = @model_draft&.workspace
      if workspace.present?
        source = workspace.fetch('source')
        ids = source['roots'] || Array(source['issue'])
        @model_roots = @project.issues.visible(User.current).where(id: ids).order(:id)
      end
      if workspace.present? && params[:rebase] != '1'
        @snapshot = DraftEditor.new(@project, workspace.fetch('yaml'), focus: workspace['focus'], counters: workspace.fetch('counters')).snapshot
        @baseline = workspace.fetch('baseline')
        @saved_changes = workspace.fetch('changes')
        @saved_program = workspace.fetch('program')
        @saved_forced_drops = workspace.fetch('forced_drops')
      else
        @snapshot = current_draft.snapshot
        @baseline = baseline_for(@snapshot.fetch(:yaml))
      end
      render json: {snapshot: @snapshot, baseline: @baseline, revision: draft_revision} if request.format.json?
    rescue DraftEditor::Invalid, Timeout::Error => error
      message = draft_error_message(error)
      return render json: {error: message}, status: :unprocessable_entity if request.format.json?

      @error = message
      render :show, status: :unprocessable_entity
    end

    def command
      draft = DraftEditor.new(@project, params[:yaml], focus: params[:focus], counters: draft_counters)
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
      check_draft_revision!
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
        lock_draft!
        plan = change_plan
        ids = plan.initial.items.values.map { |row| row.fetch('source_id') }
        if ids.any?
          Issue.where(id: ids).order(:id).lock.load
          IssueRelation.where(issue_from_id: ids, issue_to_id: ids).order(:id).lock.load
          plan = Issue.uncached { change_plan }
        end
        application = DraftChangeApplication.new(@project, User.current, plan)
        consume_confirmation!(plan, application)
        roots = application.apply!
        if @model_draft
          rebase_applied_draft!(roots)
          project_poris_draft_path(@project, issue_id: @model_draft.issue_id)
        elsif params[:start] != 'blank' && @issue && Issue.visible(User.current).exists?(@issue.id)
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

    def save
      raise Unauthorized unless User.current.logged?

      @project.with_lock do
        lock_draft!
        creating = @model_draft.nil?
        workspace = @model_draft&.workspace || {}
        source = workspace.fetch('source') { draft_source }
        base_yaml, baseline = workspace.values_at('base_yaml', 'baseline')
        unless baseline && baseline == params[:baseline]
          live = current_draft
          base_yaml = live.yaml
          baseline = baseline_for(base_yaml)
          raise StaleDraft, I18n.t('cosmosys_poris.draft.errors.stale') unless baseline == params[:baseline]
        end
        plan = DraftChangePlan.new(base_yaml, params[:yaml], forced_drops: params.fetch(:forced_drops, []))
        draft = DraftEditor.new(@project, params[:yaml], focus: params[:focus], counters: draft_counters)
        @model_draft ||= create_draft_item!
        @model_draft.update!(workspace: {
          source: source, base_yaml: base_yaml, baseline: baseline_for(base_yaml), yaml: draft.yaml,
          focus: params[:focus].presence, counters: draft_counters, forced_drops: plan.forced_drops,
          changes: draft_changes, program: draft_program
        })
        location = project_poris_draft_path(@project, issue_id: @model_draft.issue_id) if creating
        render json: {location: location, revision: draft_revision}
      end
    rescue DraftEditor::Invalid, ActiveRecord::RecordInvalid => error
      render json: {error: error.message}, status: :unprocessable_entity
    end

    private

    def draft_counters
      counters = params[:counters]
      counters.respond_to?(:permit) ? counters.permit(*DraftEditor::TYPES.keys).to_h : {}
    end

    def draft_changes
      changes = params.fetch(:changes, [])
      unless changes.is_a?(Array)
        raise DraftEditor::Invalid, I18n.t('cosmosys_poris.draft.errors.workspace_invalid')
      end
      sequence = changes.map do |change|
        unless change.respond_to?(:permit)
          raise DraftEditor::Invalid, I18n.t('cosmosys_poris.draft.errors.workspace_invalid')
        end
        reference = %i[key sourceId csid label]
        change.permit(:command, :originalCommand, :forced_drop, :created, :prefix, :suffix,
                      focus: reference, target: reference).to_h
      end
      if sequence.to_json.bytesize > Cosmosys::ModelYamlDocument::MAX_BYTES
        raise DraftEditor::Invalid, I18n.t('cosmosys_poris.draft.errors.workspace_invalid')
      end
      sequence
    end

    def draft_program
      program = params[:program] || ''
      unless program.is_a?(String) && program.bytesize <= Cosmosys::ModelYamlDocument::MAX_BYTES
        raise DraftEditor::Invalid, I18n.t('cosmosys_poris.draft.errors.workspace_invalid')
      end
      program
    end

    def create_draft_item!
      tracker = @project.trackers.find_by(csys_key: 'poris_draft')
      user = User.current
      raise Unauthorized unless tracker && user.allowed_to?(:add_issues, @project) &&
                                Issue.allowed_target_trackers(@project, user).exists?(tracker.id)

      item = @project.issues.create!(tracker: tracker, subject: params[:title], author: user)
      ModelDraft.new(issue: item)
    end

    def draft_revision
      @model_draft && (@model_draft.persisted? ? @model_draft.lock_version : -1)
    end

    def check_draft_revision!
      return if !@model_draft || draft_revision.to_s == params[:revision].to_s

      raise StaleDraft, I18n.t('cosmosys_poris.draft.errors.workspace_stale')
    end

    def lock_draft!
      return unless @model_draft

      item = @project.issues.visible(User.current).lock.find(@model_draft.issue_id)
      raise Unauthorized unless item.cosmosys_poris_draft? && item.attributes_editable?(User.current)

      @model_draft = ModelDraft.lock.find_or_initialize_by(issue_id: item.id)
      check_draft_revision!
    end

    def draft_source
      return {'roots' => []} if params[:start] == 'blank' || @model_draft
      return {'project' => true} unless @issue

      {'issue' => @issue.id}
    end

    def rebase_applied_draft!(roots)
      draft = capture_roots(roots)
      yaml = draft.yaml
      @model_draft.update!(workspace: {
        source: {roots: roots}, base_yaml: yaml, baseline: baseline_for(yaml), yaml: yaml,
        counters: {}, changes: [], program: '', forced_drops: []
      })
    end

    def draft_error_message(error)
      error.is_a?(Timeout::Error) ? I18n.t('cosmosys_poris.draft.errors.diagram_timeout') : error.message
    end

    def current_draft
      if @model_draft
        source = @model_draft.workspace.fetch('source', {'roots' => []})
        return capture_roots(source.fetch('roots')) if source.key?('roots')
        return capture_selection(nil) if source['project']

        return capture_selection(@project.issues.visible(User.current).find_by(id: source.fetch('issue')), missing_source: true)
      end

      return capture_roots([]) if params[:start] == 'blank'

      capture_selection(@issue)
    end

    def capture_selection(issue, missing_source: false)
      return capture_roots([]) if missing_source && issue.nil?

      source = issue&.cosmosys_poris_draft_source(User.current)
      return capture_roots([]) if issue && !source

      from_leaf = source && source != issue
      scope = from_leaf ? 'node' : (issue ? 'node_and_descendants' : 'project')
      selection = Cosmosys::ModelYamlSelection.call(source || @project, scope: scope, user: User.current)
      entries = selection.root_entries
      entries = [container_entry(entries, source.id)] if from_leaf
      capture_entries(entries, selection.relations, focus: issue)
    end

    def capture_roots(ids)
      roots = @project.issues.visible(User.current).where(id: ids).index_by(&:id)
      entries = []
      relations = []
      ids.each do |id|
        next unless (source = roots[id])

        selection = Cosmosys::ModelYamlSelection.call(source, scope: :node_and_descendants, user: User.current)
        entries.concat(selection.root_entries)
        relations.concat(selection.relations)
      end
      capture_entries(entries, relations.uniq(&:id), focus: roots[ids.first])
    end

    def capture_entries(entries, relations, focus:)
      @selection_versions = []
      # Selections from separate roots can contain the same boundary item.
      # Prefer its editable occurrence when the other root includes it.
      by_id = {}
      collect = lambda do |entry|
        issue = entry.fetch(:issue)
        return if issue.cosmosys_poris_draft?

        by_id[issue.id] = entry.except(:children) unless by_id.key?(issue.id) && entry[:boundary]
        Array(entry[:children]).each(&collect)
      end
      entries.each(&collect)
      return DraftEditor.new(@project, DraftEditor.blank(@project)) if by_id.empty?

      @selection_versions = by_id.values.map { |entry| entry.fetch(:issue).then { |issue| [issue.id, issue.lock_version] } }
      yaml = Cosmosys::ModelYamlCapture.call(entries: by_id.values, relations: relations, profile: 'poris', focus: focus)
      DraftEditor.from_capture(@project, yaml)
    end

    def baseline_for(yaml)
      return Digest::SHA256.hexdigest(yaml) if @model_draft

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
      [User.current.id, @project.id, @issue&.id, params[:start] == 'blank', @project.cslast_id, draft_revision,
       params[:baseline].to_s, Digest::SHA256.hexdigest(params[:yaml].to_s), plan.forced_drops,
       Digest::SHA256.hexdigest(application.forced_drop_dependencies.to_json), @selection_versions.sort]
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
      if @issue&.cosmosys_poris_draft?
        raise Unauthorized unless @issue.attributes_editable?(User.current)

        @model_draft = ModelDraft.find_or_initialize_by(issue_id: @issue.id)
        if (yaml = @model_draft.workspace['base_yaml'])
          document = Cosmosys::ModelYamlDocument.new(yaml, expected_profile: 'poris', allow_empty: true)
          ids = document.items.values.pluck('source_id').compact
          raise Unauthorized if Issue.where(id: ids).where.not(id: Issue.visible(User.current).select(:id)).exists?
        end
        return
      end
      @draft_source = @issue&.cosmosys_poris_draft_source(User.current)
      return if @draft_source

      if %w[review apply].include?(action_name)
        raise StaleDraft, I18n.t('cosmosys_poris.draft.errors.source_unavailable')
      end
      raise ActiveRecord::RecordNotFound
    end
  end
end
