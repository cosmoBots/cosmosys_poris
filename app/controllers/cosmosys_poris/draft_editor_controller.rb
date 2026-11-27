require_relative '../../../lib/cosmosys_poris/draft_editor'
require_relative '../../../../cosmosys/lib/cosmosys/model_yaml_capture'
require_relative '../../../../cosmosys/lib/cosmosys/model_yaml_selection'

module CosmosysPoris
  class DraftEditorController < ApplicationController
    before_action :find_project_by_project_id
    before_action :authorize
    before_action :load_source

    def show
      draft = if params[:start] == 'blank'
                DraftEditor.new(@project, DraftEditor.blank(@project))
              else
                scope = @issue ? 'node_and_descendants' : 'project'
                selection = Cosmosys::ModelYamlSelection.call(@issue || @project, scope: scope, user: User.current)
                if selection.root_entries.empty?
                  DraftEditor.new(@project, DraftEditor.blank(@project))
                else
                  yaml = Cosmosys::ModelYamlCapture.call(entries: selection.root_entries,
                    relations: selection.relations, profile: 'poris', focus: @issue)
                  DraftEditor.from_capture(@project, yaml)
                end
              end
      @snapshot = draft.snapshot
    rescue DraftEditor::Invalid, Timeout::Error => error
      @error = error.message
      render :show, status: :unprocessable_entity
    end

    def command
      counters = params[:counters]
      counters = counters.permit(*DraftEditor::TYPES.keys).to_h if counters.respond_to?(:permit)
      counters = {} unless counters.is_a?(Hash)
      draft = DraftEditor.new(@project, params[:yaml], focus: params[:focus], counters: counters)
      render json: draft.execute(params[:command])
    rescue DraftEditor::Invalid, Timeout::Error => error
      render json: {error: error.message}, status: :unprocessable_entity
    end

    private

    def load_source
      response.headers['Cache-Control'] = 'private, no-store'
      raise ActiveRecord::RecordNotFound unless @project.csys_project_profile == 'poris'
      raise Unauthorized unless User.current.allowed_to?(:view_issues, @project)

      @issue = @project.issues.visible(User.current).find(params[:issue_id]) if params[:issue_id].present?
    end
  end
end
