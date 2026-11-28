require 'set'
require_relative '../../../cosmosys/lib/cosmosys/model_yaml_diagram'

module CosmosysPoris
  class DraftEditor
    Invalid = Cosmosys::ModelYamlDocument::Invalid
    TYPES = {'s' => 'system', 'p' => 'parameter', 'm' => 'mode', 'v' => 'value', 'c' => 'command', 'i' => 'info'}.freeze
    RELATION_OPERATORS = {'-' => 'relates', '->>' => 'blocks', '->' => 'precedes'}.freeze
    RELATION_TYPES = RELATION_OPERATORS.values.freeze
    VALUE_FIELDS = %w[value_kind min default max default_text].freeze

    def self.blank(project)
      YAML.dump('format' => 'cosmosys-model', 'version' => 1, 'project_profile' => 'poris',
        'projects' => {"p#{project.id}" => {'name' => project.name}}, 'items' => {}, 'relations' => [])
    end

    def self.from_capture(project, text)
      draft = new(project, text)
      draft.assign_aliases
      draft
    end

    def initialize(project, yaml, focus: nil, counters: {})
      @project = project
      @document = parse(yaml)
      @data = @document.data
      @items = @document.items
      @relations = @data['relations'] ||= []
      @focus = focus if @items.key?(focus)
      @focus ||= @data.dig('diagram', 'focus') || @items.keys.first
      @counters = TYPES.to_h do |prefix, _|
        value = counters[prefix]
        previous = value.is_a?(Integer) && value.between?(0, 1_000_000) ? value : 0
        keys = @items.keys.filter_map { |key| key[/\A#{prefix}(\d+)\z/, 1]&.to_i }
        [prefix, [previous, keys.max.to_i].max]
      end
    end

    def assign_aliases
      @counters.transform_values! { 0 }
      aliases = @items.to_h do |key, row|
        prefix = TYPES.key(row.fetch('type')) || TYPES.key(ModelYamlDialect::TYPES.key(ModelYamlDialect.kind(row))) || 'i'
        [key, allocate(prefix)]
      end
      @data['items'] = @items.to_h do |key, row|
        row['parent'] = aliases.fetch(row['parent']) if row['parent']
        [aliases.fetch(key), row]
      end
      @relations.each { |row| %w[from to].each { |side| row[side] = aliases.fetch(row.fetch(side)) } }
      if @data.dig('diagram', 'focus')
        @data['diagram']['focus'] = aliases.fetch(@data['diagram']['focus'])
      end
      @focus = aliases[@focus]
      @items = @data.fetch('items')
    end

    def execute(line)
      raise Invalid, I18n.t('cosmosys_poris.draft.errors.single_command') unless line.is_a?(String) && line.length <= 2048 && !line.match?(/[\r\n]/)
      verb, args = line.strip.split(/\s+/, 2)
      raise Invalid, I18n.t('cosmosys_poris.draft.errors.missing_command') unless verb
      @replay = {command: line, focus: @focus}
      case verb
      when 'cd'
        @focus = resolve(args)
      when 'add'
        prefix, title = args.to_s.split(/\s+/, 2)
        add(prefix, title, parent: @focus)
        @replay[:command] = "root #{title}" unless @replay[:focus]
      when 'root'
        @replay[:focus] = nil
        add('s', args, parent: nil)
      when 'name'
        editable!['subject'] = title!(args)
      when 'move'
        item = editable!
        target = resolve(args)
        destination = editable!(@items.fetch(target))
        raise Invalid, I18n.t('cosmosys_poris.draft.errors.destination_project') if item['project'] != destination['project']
        item['parent'] = target
        @replay.merge!(target: target, prefix: 'move')
      when *RELATION_OPERATORS.keys
        link(RELATION_OPERATORS.fetch(verb), args)
      when 'break'
        break_relation(args)
      when 'range', 'text', 'enum'
        configure_value(verb, args)
      when 'drop'
        raise Invalid, I18n.t('cosmosys_poris.draft.errors.drop_syntax') if args && args != '--force'

        source_id = editable!['source_id']
        force = args == '--force'
        yield @focus, force if source_id && block_given?
        drop
        @replay[:forced_drop] = source_id if force && source_id
      else
        raise Invalid, I18n.t('cosmosys_poris.draft.errors.unknown_command', verb: verb)
      end
      snapshot.merge(replay: @replay)
    end

    def yaml
      YAML.dump(@data)
    end

    def snapshot
      text = yaml
      document = parse(text)
      unless document.items.empty?
        # Focus lives in the UI. The exported YAML retains its original focus.
        options = document.data['diagram'] ||= {}
        options.delete('focus')
        options['container_policy'] = 'all_containers'
        preview = Cosmosys::ModelYamlPreview.new(document)
        svg = Cosmosys::ModelYamlDiagram.sanitize(preview.svg, prefix: 'poris-editor-')
        model = viewer_model(preview)
      end
      nodes = document.items.map do |key, row|
        {key: key, id: preview.items.fetch(key).id, title: row['subject'], csid: row['csid'], source_id: row['source_id'],
         kind: row['type'], parent: row['parent'], boundary: row['boundary'] == true}
      end
      {yaml: text, focus: @focus, counters: @counters, nodes: nodes, relations: document.relations, svg: svg, model: model}
    end

    private

    def parse(yaml)
      Cosmosys::ModelYamlDocument.new(yaml, expected_profile: 'poris', allow_empty: true)
    end

    def allocate(prefix)
      "#{prefix}#{@counters[prefix] += 1}"
    end

    def resolve(ref)
      raise Invalid, I18n.t('cosmosys_poris.draft.errors.missing_reference') if ref.blank?
      return ref if @items.key?(ref)

      matches = @items.select { |_, row| [row['csid'], row['subject']].compact.any? { |name| name.casecmp?(ref) } }
      raise Invalid, I18n.t('cosmosys_poris.draft.errors.ambiguous_reference', ref: ref) if matches.size > 1
      matches.keys.first || raise(Invalid, I18n.t('cosmosys_poris.draft.errors.unknown_node', ref: ref))
    end

    def title!(title)
      raise Invalid, I18n.t('cosmosys_poris.draft.errors.title_length') unless title.present? && title.length <= 255
      title
    end

    def focused!
      @items[@focus] || raise(Invalid, I18n.t('cosmosys_poris.draft.errors.select_node'))
    end

    def editable!(item = focused!)
      raise Invalid, I18n.t('cosmosys_poris.draft.errors.boundary') if item['boundary']
      item
    end

    def add(prefix, title, parent:)
      type = TYPES[prefix]
      raise Invalid, I18n.t('cosmosys_poris.draft.errors.add_syntax') unless type
      raise Invalid, I18n.t('cosmosys_poris.draft.errors.root_system') if parent.nil? && type != 'system'
      project = parent ? editable!(@items.fetch(parent)).fetch('project') : @data.fetch('projects').keys.first
      row = {'type' => type, 'project' => project, 'subject' => title!(title)}
      row['parent'] = parent if parent
      alias_key = allocate(prefix)
      @items[alias_key] = row
      @replay[:created] = alias_key
      @focus ||= alias_key
    end

    def link(type, args)
      editable!
      if type == 'precedes'
        ref, priority = args.to_s.split(/\s+/, 2)
        delay = Integer(priority, exception: false) if priority
        raise Invalid, I18n.t('cosmosys_poris.draft.errors.integer_priority') if priority && !delay
      else
        ref = args
      end
      row = {'from' => @focus, 'to' => resolve(ref), 'type' => type}
      row['delay'] = delay if delay
      @relations << row
      @replay.merge!(target: row.fetch('to'), prefix: RELATION_OPERATORS.key(type), suffix: delay)
    end

    def break_relation(args)
      editable!
      operator, ref = args.to_s.split(/\s+/, 2)
      type = RELATION_OPERATORS[operator]
      raise Invalid, I18n.t('cosmosys_poris.draft.errors.break_syntax') unless type
      target = resolve(ref)
      removed = @relations.reject! { |row| row.values_at('from', 'to', 'type') == [@focus, target, type] }
      raise Invalid, I18n.t('cosmosys_poris.draft.errors.relation_missing') unless removed
      @replay.merge!(target: target, prefix: "break #{operator}")
    end

    def configure_value(verb, args)
      item = editable!
      raise Invalid, I18n.t('cosmosys_poris.draft.errors.select_value') unless ModelYamlDialect.kind(item) == 'poris_value'
      fields = item.fetch('fields', {}).reject do |key, _|
        VALUE_FIELDS.include?(key.delete_prefix('pr_'))
      end
      if verb == 'range'
        numbers = args.to_s.split(/\s+/)
        raise Invalid, I18n.t('cosmosys_poris.draft.errors.range_syntax') unless numbers.size == 3
        fields.merge!(%w[min default max].zip(numbers).to_h)
        fields['value_kind'] = 'float'
      elsif verb == 'text'
        fields.merge!('value_kind' => 'text', 'default_text' => args.to_s)
      else
        require_no_arguments(args)
        fields['value_kind'] = 'enum'
      end
      item['fields'] = fields
    end

    def drop
      item = editable!
      raise Invalid, I18n.t('cosmosys_poris.draft.errors.drop_non_leaf') if @items.values.any? { |row| row['parent'] == @focus } ||
        @relations.any? { |row| row.values_at('from', 'to').include?(@focus) }

      @data['diagram'].delete('focus') if @data.dig('diagram', 'focus') == @focus
      @items.delete(@focus)
      @focus = item['parent'] || @items.keys.first
    end

    def require_no_arguments(args)
      raise Invalid, I18n.t('cosmosys_poris.draft.errors.no_arguments') if args
    end

    def viewer_model(preview)
      items = preview.items.values.select { |issue| ModelDefinition::NODE_TYPES.key?(issue.cosmosys_item_kind_key) }
      kinds = items.group_by(&:cosmosys_item_kind_key)
      ids = items.map(&:id).to_set
      mode_ids = Array(kinds['poris_mode']).map(&:id)
      options = OptionRelations.grouped_by_mode(mode_ids, relations: preview.relations).transform_values do |relations|
        relations.map(&:issue_to_id).select { |id| ids.include?(id) }
      end
      items = items.sort_by { |issue| [issue.csposition, issue.id] }.map do |issue|
        ModelSelector::Item.new(id: issue.id, parent_issue_id: issue.parent_id, subject: issue.subject,
          project_id: issue.project_id, pr_src_label: issue.pr_src_label, csid: issue.csid,
          kind_key: issue.cosmosys_item_kind_key, labels: [], value_kind: issue.pr_value_kind,
          default_text: issue.pr_default_text, default: issue.pr_default, min: issue.pr_min, max: issue.pr_max)
      end
      selection = ModelSelector::Result.new(items: items, option_destination_ids: options,
        project: ModelSelector::Project.new(id: @project.id, identifier: @project.identifier, name: @project.name))
      ModelDefinition.new(@project).render(selection: selection)
    end
  end
end
