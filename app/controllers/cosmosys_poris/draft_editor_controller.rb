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
                from_leaf = @draft_source && @draft_source != @issue
                scope = from_leaf ? 'node' : (@issue ? 'node_and_descendants' : 'project')
                selection = Cosmosys::ModelYamlSelection.call(@draft_source || @project, scope: scope, user: User.current)
                entries = selection.root_entries
                entries = [container_entry(entries, @draft_source.id)] if from_leaf
                if entries.empty?
                  DraftEditor.new(@project, DraftEditor.blank(@project))
                else
                  yaml = Cosmosys::ModelYamlCapture.call(entries: entries,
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

    def container_entry(entries, id)
      candidates = entries.dup
      until candidates.empty?
        entry = candidates.pop
        return entry if entry.fetch(:issue).id == id

        candidates.concat(entry.fetch(:children))
      end
      raise DraftEditor::Invalid, 'El contenedor inmediato no está disponible en la selección.'
    end

    def load_source
      response.headers['Cache-Control'] = 'private, no-store'
      raise ActiveRecord::RecordNotFound unless @project.csys_project_profile == 'poris'
      raise Unauthorized unless User.current.allowed_to?(:view_issues, @project)

      return if params[:issue_id].blank?

      @issue = @project.issues.visible(User.current).find(params[:issue_id])
      @draft_source = @issue.cosmosys_poris_draft_source(User.current)
      raise ActiveRecord::RecordNotFound unless @draft_source
    end
  end
end
