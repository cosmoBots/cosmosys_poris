module CosmosysPoris
  class ModelDefinition
    SCOPES = %w[node project node_down].freeze
    NODE_TYPES = {
      'poris_sys' => 'SubSystem',
      'poris_param' => 'SubSystem',
      'poris_mode' => 'Mode',
      'poris_value' => 'Value',
      'poris_cmd' => 'Command'
    }.freeze

    def initialize(project, user: User.current, scope: 'project', issue: nil)
      @selector = ModelSelector.new(project, user: user, scope: SCOPES.include?(scope.to_s) ? scope.to_s : 'project', issue: issue)
    end

    def render
      selection = @selector.select
      @option_destination_ids = selection.option_destination_ids
      @focused_container_destinations = selection.focused_container_destinations
      @focused_container_modes = selection.focused_container_modes
      @focused_mode_destinations = selection.focused_mode_destinations
      @items = selection.items.index_by(&:id)
      @children = @items.values.group_by(&:parent_issue_id)
      roots = @items.values.select { |issue| !@items.key?(issue.parent_issue_id) }
      nodes = []
      unless roots.one? && type_for(roots.first) == 'SubSystem'
        project = selection.project
        nodes << {id: -project.id, name: project.name, type: 'SubSystem', ident: "project:#{project.identifier}",
                  projectId: project.id, destinations: roots.map { |root| reference(root) }}
      end
      nodes.concat(@items.values.sort_by(&:id).map { |issue| node_for(issue) })
      {nodes: nodes}
    end

    private

    def node_for(issue)
      destinations = destinations_for(issue)
      node = {
        id: issue.id, name: issue.subject, type: type_for(issue),
        ident: issue.pr_src_label.presence || issue.csid, projectId: issue.project_id,
        labels: issue.cosmosys_poris_labels.map { |entry| {name: entry.label, scope: entry.scope_key} },
        destinations: destinations.map { |target| reference(target) },
        commandReferences: []
      }
      case node.fetch(:type)
      when 'SubSystem'
        commands = Array(@children[issue.id]).select { |child| child.cosmosys_item_kind_key == 'poris_cmd' }
        node[:commandReferences] = commands.map { |command| reference(command) }
        node[:defaultModeId] = @focused_container_modes&.[](issue.id)&.first
      when 'Mode'
        node[:defaultModeId] = @focused_container_modes&.[](issue.id)&.first
        node[:defaultValueId] = destinations.find { |target| target.cosmosys_item_kind_key == 'poris_value' }&.id
      when 'ValueFloat'
        node.merge!(defaultFloat: issue.pr_default, rangemin: issue.pr_min, rangemax: issue.pr_max)
      when 'ValueString'
        node[:defaultString] = issue.pr_default_text
      end
      node
    end

    def reference(issue)
      {id: issue.id, type: type_for(issue)}
    end

    def type_for(issue)
      if issue.cosmosys_poris_value?
        return 'ValueString' if issue.pr_value_kind == 'text'
        return 'ValueFloat' if issue.pr_value_kind == 'float'
      end
      NODE_TYPES.fetch(issue.cosmosys_item_kind_key)
    end

    def destinations_for(issue)
      if @focused_container_destinations&.key?(issue.id)
        return @focused_container_destinations.fetch(issue.id).filter_map { |id| @items[id] }
      elsif @focused_mode_destinations&.key?(issue.id)
        return @focused_mode_destinations.fetch(issue.id).filter_map { |id| @items[id] }
      end

      case issue.cosmosys_item_kind_key
      when 'poris_sys', 'poris_param'
        Array(@children[issue.id]).select { |child| NODE_TYPES.key?(child.cosmosys_item_kind_key) && child.cosmosys_item_kind_key != 'poris_cmd' }
      when 'poris_mode'
        Array(@option_destination_ids[issue.id]).filter_map { |id| @items[id] }
      else
        []
      end
    end

  end
end
