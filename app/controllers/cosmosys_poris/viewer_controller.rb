module CosmosysPoris
  class ViewerController < ApplicationController
    PROJECT_TABS = %w[configuration requirements validation constructor automated_validation].freeze

    accept_api_auth :model
    before_action :check_model_api_identity, only: :model
    before_action :find_project_by_project_id
    before_action :authorize
    before_action :load_poris_view_context

    def show
      @model_data = ModelDefinition.new(@project, user: User.current, scope: @scope, issue: @issue).render if @issue
      return unless @scope == 'project' && @issue.nil?

      @project_tab = PROJECT_TABS.include?(params[:tab]) ? params[:tab] : 'configuration'
      @project_tab_urls = PROJECT_TABS.to_h do |tab|
        [tab, project_poris_tab_path(@project, tab: tab)]
      end
      response.headers['Cache-Control'] = 'private, no-store'
    end

    def tab
      raise ActiveRecord::RecordNotFound unless @scope == 'project' && @issue.nil?
      raise ActiveRecord::RecordNotFound unless PROJECT_TABS.include?(params[:tab])

      @project_tab = params[:tab]
      prepare_project_tab(@project_tab)
      response.headers['Cache-Control'] = 'private, no-store'
      render partial: "cosmosys_poris/viewer/tabs/#{@project_tab}"
    end

    def datum_preflight
      load_datum_targets
      @project_preview = ProjectSpecPreview.new(@project, user: User.current).render
      return if @datum_target_projects.empty?

      @target_project = selected_datum_target
      @datum_plan = ProjectDatumGenerator.new(@project, user: User.current).plan(target_project: @target_project)
      @datum_refresh_entries = ProjectDatumGenerator.new(@project, user: User.current).refresh_entries(@datum_plan)
    end

    def generate_datums
      load_datum_targets
      target_project = selected_datum_target
      result = ProjectDatumGenerator.new(@project, user: User.current).call(target_project: target_project)
      flash[:notice] = I18n.t('cosmosys_poris.datums.created_notice', created: result.created.length, existing: result.existing.length, project: target_project.name)
      redirect_to project_poris_viewer_path(@project)
    rescue ActiveRecord::RecordInvalid => error
      redirect_to project_poris_datum_preflight_path(@project, target_project_id: params[:target_project_id]), alert: error.record.errors.full_messages.to_sentence
    rescue ArgumentError => error
      redirect_to project_poris_datum_preflight_path(@project, target_project_id: params[:target_project_id]), alert: error.message
    end

    def issue_datums
      raise ActiveRecord::RecordNotFound unless @issue

      @associated_datums = AssociatedDatums.new(@issue, user: User.current)
      @associated_entries = @associated_datums.entries
      response.headers['Cache-Control'] = 'private, no-store'
    end

    def refresh_project_datums
      load_datum_targets
      target_project = selected_datum_target
      # Only canonical data IDs re-resolved from the current plan are accepted.
      generator = ProjectDatumGenerator.new(@project, user: User.current)
      keys = params[:expected].is_a?(ActionController::Parameters) ? params[:expected].keys.grep(/\A[0-9]+\z/) : []
      stamps = params[:expected].is_a?(ActionController::Parameters) ? params[:expected].permit(*keys).to_h : {}
      result = generator.refresh(target_project: target_project, expected: stamps,
        descriptions: params[:refresh_descriptions] == '1')
      redirect_to project_poris_datum_preflight_path(@project, target_project_id: target_project.id),
        notice: I18n.t('cosmosys_poris.datums.refreshed', count: result.size)
    rescue ArgumentError, ActiveRecord::RecordInvalid => error
      redirect_to project_poris_datum_preflight_path(@project, target_project_id: params[:target_project_id]), alert: error.message
    end

    def refresh_issue_datums
      raise ActiveRecord::RecordNotFound unless @issue

      stamps = params[:expected].is_a?(ActionController::Parameters) ? params[:expected].permit(*Array(params[:datum_ids]).map(&:to_s)).to_h : {}
      result = AssociatedDatums.new(@issue, user: User.current).refresh(
        ids: params[:datum_ids], descriptions: params[:refresh_descriptions] == '1', expected: stamps)
      redirect_to poris_issue_datums_path(@project, @issue), notice: I18n.t('cosmosys_poris.datums.refreshed', count: result.size)
    rescue ArgumentError, ActiveRecord::RecordInvalid => error
      redirect_to poris_issue_datums_path(@project, @issue), alert: error.message
    end

    def model
      response.headers['Cache-Control'] = 'no-store'
      render xml: ModelXmlExporter.new(@project, user: User.current, scope: @scope, issue: @issue).render,
             content_type: 'application/xml'
    end

    def panel
      raise ActiveRecord::RecordNotFound unless @issue

      @model_data = ModelDefinition.new(@project, user: User.current, scope: @scope, issue: @issue).render
      response.headers['Cache-Control'] = 'private, no-store'
      render partial: 'cosmosys_poris/viewer/sidebar_panel'
    end

    def issue_preview
      raise ActiveRecord::RecordNotFound unless @issue

      preview = SpecPreview.new(@issue, user: User.current).render
      @preview_markdown = params[:section] == 'requirements' ? preview.requirements_markdown : preview.validation_markdown
      @preview_section = params[:section]
      response.headers['Cache-Control'] = 'private, no-store'
      render partial: 'cosmosys_poris/viewer/issue_preview'
    end

    def issue_sidebar
      raise ActiveRecord::RecordNotFound unless @issue && @project.csys_project_profile == 'poris'

      @model_data = ModelDefinition.new(@project, user: User.current, scope: 'node', issue: @issue).render
      @sidebar_scope_urls = %w[node project node_down].to_h do |scope|
        [scope, project_poris_panel_path(@project, format: :html, scope: scope, issue_id: @issue.id)]
      end
      @viewer_module_url = view_context.asset_path('plugin_assets/cosmosys_poris/poris_viewer/prod.js')
      response.headers['Cache-Control'] = 'private, no-store'
      render partial: 'cosmosys_poris/viewer/issue_sidebar'
    end

    def commit
      raise ActiveRecord::RecordNotFound unless @scope == 'project' && @issue.nil?

      runtime = RuntimeModel.new(@project, user: User.current)
      saved_state = runtime_session_state
      runtime.restore(saved_state) if saved_state.any?
      previous_state = runtime.state
      operations = if params[:root].present?
                     runtime.operations_from_snapshot(viewer_snapshot(params[:root]), previous_state: previous_state)
                   else
                     []
                   end
      operations.concat(explicit_operations) if params[:operations].present?
      result = runtime.apply(operations)
      save_runtime_session_state(result.fetch('state'))
      result['observations'] = RuntimeStateObservers.call(project: @project, user: User.current, state: result.fetch('state'))
      result['executions'] = RuntimeExecutionAdapters.call(
        project: @project, user: User.current, state: result.fetch('state'), operations: result.fetch('operations')
      )
      response.headers['Cache-Control'] = 'no-store'
      render json: result
    rescue ActionController::ParameterMissing, ArgumentError, TypeError => error
      render json: { error: error.message }, status: :unprocessable_entity
    end

    def run_validation
      raise ActiveRecord::RecordNotFound unless @scope == 'project' && @issue.nil?

      step_index = Integer(params.require(:step_index))
      progress = session[:cosmosys_poris_validation_progress] ||= {}
      project_key = @project.id.to_s
      plans = ValidationRunPlan.new(@project, user: User.current)
      if step_index.zero?
        plans.delete(progress[project_key]['id']) if progress[project_key].is_a?(Hash)
        run_id, steps = plans.start
        progress[project_key] = { 'id' => run_id, 'next' => 0 }
      else
        run = progress[project_key]
        unless run.is_a?(Hash) && run['id'] == params[:run_id] && run['next'] == step_index
          return render json: { error: 'Validation steps must run in order. Restart Run.' }, status: :conflict
        end
        run_id = run.fetch('id')
        steps = plans.fetch(run_id)
      end
      raise ActionController::BadRequest, 'Validation step index is out of range' unless step_index.between?(0, steps.length - 1)
      generator = RubyCodePreview.new(@project, user: User.current)

      runtime = RuntimeModel.new(@project, user: User.current)
      saved_state = runtime_session_state
      runtime.restore(saved_state) if saved_state.any?
      step = steps.fetch(step_index)
      result = if step[:stimulus]
                 runtime.apply([step[:stimulus]])
               else
                 { 'operations' => [], 'state' => runtime.state }
               end
      operations = result.fetch('operations')
      state_after = result.fetch('state')
      query_result = generator.evaluate_query(step[:query], state_after)
      status = if query_result.nil?
                 'unverified'
               elsif query_result
                 'passed'
               else
                 'failed'
               end
      passed = status == 'passed'
      result_row = { index: step_index, id: step[:id], title: step[:title], status: status }
      complete = status == 'failed' || step_index == steps.length - 1
      if %w[passed unverified].include?(status)
        progress[project_key]['next'] = step_index + 1
      else
        progress.delete(project_key)
      end
      skipped = status == 'failed' ? steps.drop(step_index + 1).each_with_index.map do |remaining, offset|
        { index: step_index + offset + 1, id: remaining[:id], title: remaining[:title], status: 'skipped' }
      end : []

      plans.delete(run_id) if complete
      save_runtime_session_state(runtime.state)
      response.headers['Cache-Control'] = 'no-store'
      render json: {
        run_id: run_id,
        result: result_row,
        skipped: skipped,
        complete: complete,
        total_steps: steps.length,
        actual: operations.map { |operation| operation['accepted'] ? 'accepted' : operation['reason'] }.join('; '),
        query_result: query_result,
        query_reason: step.dig(:query, 'reason'),
        query_description: step[:query_description],
        query_expected: step[:query_expected],
        operations: operations,
        state: runtime.state,
        observations: RuntimeStateObservers.call(project: @project, user: User.current, state: runtime.state)
      }
    rescue ValidationRunPlan::Expired => error
      render json: { error: error.message }, status: :conflict
    rescue ActionController::ParameterMissing, ArgumentError, TypeError => error
      render json: { error: error.message }, status: :unprocessable_entity
    end

    private

    # Redmine normally discards cookies for XML API requests. This read-only
    # export also serves the browser: retain its normal session only when no
    # API credentials were supplied. Key/token requests keep standard API auth.
    def api_request?
      if action_name == 'model' && request.get? && params[:format] == 'xml' &&
         api_key_from_request.blank? && request.authorization.blank? && session[:user_id].present?
        return false
      end
      super
    end

    def check_model_api_identity
      # Never downgrade an explicitly supplied invalid/disabled API key to
      # anonymous access, even when the project happens to be public.
      head :unauthorized if api_key_from_request.present? && !User.current.logged?
    end

    def prepare_project_tab(tab)
      case tab
      when 'configuration'
        @model_data = ModelDefinition.new(@project, user: User.current, scope: 'project').render
        @runtime_state = hydrated_runtime_state
        @runtime_commit_url = commit_project_poris_state_path(@project)
      when 'requirements', 'validation'
        @project_preview = ProjectSpecPreview.new(@project, user: User.current).render
        @requirements_plugin_installed = Redmine::Plugin.installed?(:cosmosys_req)
        @validation_plugin_installed = Redmine::Plugin.installed?(:cosmosys_val)
      when 'constructor'
        @ruby_code_preview = RubyCodePreview.new(@project, user: User.current).render(include_validation: false)
      when 'automated_validation'
        @runtime_state = hydrated_runtime_state
        @ruby_code_preview = RubyCodePreview.new(@project, user: User.current).render
      end
      if %w[configuration automated_validation].include?(tab)
        @combined_diagram_url = cosmosys_diagram_export_path(
          project_id: @project.identifier,
          kind: 'combined',
          diagram_format: 'svg',
          combined_layout_mode: 'dot',
          render_variant: 'v1',
          visible_layers_present: 1,
          visible_layers: %w[blocks precedes cross_project_boundaries],
          tracker_keys: ProfileRegistration::TRACKERS.map { |tracker| tracker.fetch(:key) }
        )
      end
    end
    private :prepare_project_tab

    def load_poris_view_context
      raise ActiveRecord::RecordNotFound unless @project.csys_project_profile == 'poris'

      @scope = params[:scope].presence || (params[:issue_id].present? ? 'node' : 'project')
      @scope = 'project' unless ModelDefinition::SCOPES.include?(@scope)
      return if @scope == 'project' && params[:issue_id].blank?

      @issue = Issue.visible(User.current)
                     .where(project_id: @project.id)
                     .find(params[:issue_id])
      raise ActiveRecord::RecordNotFound unless @issue.cosmosys_poris?
    end

    def load_datum_targets
      @datum_target_projects = @project.root.self_and_descendants.select do |project|
        project.visible?(User.current) &&
          project.trackers.exists?(csys_key: 'cs_datum') &&
          User.current.allowed_to?(:add_issues, project)
      end
    end

    def selected_datum_target
      default_target = @datum_target_projects.find { |project| project.id == @project.id } || @datum_target_projects.first
      target_id = params[:target_project_id].presence || default_target&.id
      @datum_target_projects.find { |project| project.id == target_id.to_i } || raise(ActiveRecord::RecordNotFound)
    end

    def runtime_session_state
      states = RuntimeSessionStore.new(session, user: User.current).read
      states.is_a?(Hash) ? states[@project.id.to_s] || [] : []
    end

    def hydrated_runtime_state
      saved_state = runtime_session_state
      return [] if saved_state.empty?

      runtime = RuntimeModel.new(@project, user: User.current)
      runtime.restore(saved_state)
      runtime.state
    end

    def save_runtime_session_state(state)
      store = RuntimeSessionStore.new(session, user: User.current)
      all_states = store.read
      all_states[@project.id.to_s] = Array(state).map do |row|
        row.slice('node_id', 'mode_id', 'value_id', 'data').compact
      end
      store.write(all_states)
    end

    def explicit_operations
      Array(params.require(:operations)).map do |operation|
        operation.permit(:type, :node_id, :mode_id, :value_id, :command_id, :data).to_h
      end
    end

    def viewer_snapshot(parameter)
      raw_input = parameter.respond_to?(:to_unsafe_h) ? parameter.to_unsafe_h : parameter
      input = raw_input.to_h.stringify_keys
      {
        'id' => input['id'],
        'mode' => input['mode'].is_a?(Hash) ? input['mode'].slice('id', 'name') : nil,
        'value' => input['value'].is_a?(Hash) ? input['value'].slice('id', 'name', 'type', 'number', 'data') : nil,
        'subsystems' => Array(input['subsystems']).map { |child| viewer_snapshot(child) }
      }
    end
  end
end
