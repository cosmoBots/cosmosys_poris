require_relative 'draft_editor'

module CosmosysPoris
  class DraftChangePlan
    Invalid = DraftEditor::Invalid
    EDITABLE = %w[subject parent].freeze
    NEW_FIELDS = %w[type subject parent project fields].freeze
    VALUE_ATTRIBUTES = DraftEditor::VALUE_FIELDS.to_h { |field| [field, "pr_#{field}"] }.freeze
    OPERATORS = DraftEditor::RELATION_OPERATORS.invert.freeze

    attr_reader :initial, :final, :operations, :forced_drops

    def initialize(initial_yaml, final_yaml, forced_drops: [])
      @initial = parse(initial_yaml)
      @final = parse(final_yaml)
      validate_delta!
      dropped_ids = (initial.items.keys - final.items.keys).map { |key| initial.items.fetch(key)['source_id'] }
      unless forced_drops.is_a?(Array) && forced_drops.size <= dropped_ids.size &&
             forced_drops.all? { |id| id.is_a?(Integer) && dropped_ids.include?(id) }
        raise Invalid, 'El borrado forzado debe identificar ítems persistidos que se retiren en el programa.'
      end
      @forced_drops = forced_drops.uniq.sort
      @operations = build_operations
    end

    def program
      operations.map { |operation| operation.fetch(:line) }
    end

    private

    def parse(yaml)
      Cosmosys::ModelYamlDocument.new(yaml, expected_profile: 'poris', allow_empty: true)
    end

    def validate_delta!
      raise Invalid, 'El programa no admite cambios en los proyectos del borrador.' unless initial.projects == final.projects

      final.items.each do |key, row|
        old = initial.items[key]
        if old&.fetch('subject') != row['subject'] && (row['subject'].length > 255 || row['subject'].match?(/[\r\n]/))
          raise Invalid, "#{key}: el título debe tener como máximo 255 caracteres y ocupar una línea."
        end
        if old
          if old.except(*EDITABLE, 'fields') != row.except(*EDITABLE, 'fields') || extra_fields(old) != extra_fields(row)
            raise Invalid, "#{key}: el programa sólo admite título, padre y configuración de valor."
          end
        elsif (row.keys - NEW_FIELDS).any? || extra_fields(row).any?
          raise Invalid, "#{key}: un ítem nuevo debe obtener su identidad de cosmoSys."
        elsif row['parent'].nil? && row['type'] != 'system'
          raise Invalid, "#{key}: sólo un sistema nuevo puede ser raíz."
        end
        if row['parent'] && final.items.fetch(row['parent'])['project'] != row['project'] && old&.fetch('parent', nil) != row['parent']
          raise Invalid, "#{key}: el padre pertenece a otro proyecto."
        end
      end
    end

    def extra_fields(row)
      return row.fetch('fields', {}) unless ModelYamlDialect.kind(row) == 'poris_value'

      row.fetch('fields', {}).reject { |name, _| VALUE_ATTRIBUTES.value?(name) || VALUE_ATTRIBUTES.key?(name) }
    end

    def value_fields(row)
      return {} unless ModelYamlDialect.kind(row) == 'poris_value'

      fields = row.fetch('fields', {}).transform_keys { |name| name.delete_prefix('pr_') }.slice(*VALUE_ATTRIBUTES.keys)
      fields['value_kind'] ||= 'enum'
      fields.each do |field, value|
        next unless %w[min default max].include?(field)

        number = BigDecimal(value.to_s)
        raise Invalid, 'Los rangos admiten hasta seis decimales.' unless number == number.round(6)
        fields[field] = number.to_s('F')
      end
      fields
    end

    def relation_index(document)
      document.relations.each_with_object({}) do |row, index|
        type = row.fetch('type')
        from, to = row.values_at('from', 'to')
        from, to = [from, to].sort if type == 'relates'
        key = [type, from, to]
        raise Invalid, "Relación repetida entre #{from} y #{to}." if index.key?(key)
        if row.key?('delay') && (type != 'precedes' || !row['delay'].between?(-2_147_483_648, 2_147_483_647))
          raise Invalid, "Prioridad inválida entre #{from} y #{to}."
        end
        index[key] = type == 'precedes' ? row.fetch('delay', 0) : nil
      end
    end

    def ordered(items)
      depths = {}
      depth = lambda do |key|
        depths[key] ||= items.fetch(key)['parent'] ? depth.call(items.fetch(key)['parent']) + 1 : 0
      end
      items.keys.sort_by { |key| [depth.call(key), items.fetch(key).fetch('position', 0), key] }
    end

    def build_operations
      before = relation_index(initial)
      after = relation_index(final)
      operations = (before.keys - after.keys).sort.map do |edge|
        relation_operation(:unlink, edge, before.fetch(edge))
      end

      ordered(final.items).each do |key|
        row = final.items.fetch(key)
        parent = row['parent']
        old = initial.items[key]
        if old.nil?
          prefix = DraftEditor::TYPES.key(row['type']) || row['type']
          line = "add #{parent || 'root'} #{prefix} #{key} #{row.fetch('subject')}"
          operations << {action: :add, key: key, parent: parent, type: ModelYamlDialect.kind(row),
                         subject: row['subject'], line: line}
        elsif old['parent'] != parent
          operations << {action: :move, key: key, parent: parent, line: "move #{key} #{parent || 'root'}"}
        end
      end

      final.items.each do |key, row|
        old = initial.items[key]
        if old && old['subject'] != row['subject']
          operations << {action: :rename, key: key, subject: row['subject'], line: "name #{key} #{row['subject']}"}
        end

        value = value_fields(row)
        previous = old ? value_fields(old) : {'value_kind' => 'enum'}
        operations << value_operation(key, value) unless value.empty? || value == previous
      end

      (ordered(initial.items).reverse - final.items.keys).each do |key|
        force = forced_drops.include?(initial.items.fetch(key)['source_id'])
        line = force ? "drop #{key} --force" : "drop #{key}"
        operations << {action: :drop, key: key, force: force, line: line}
      end

      (before.keys & after.keys).sort.each do |edge|
        next if before.fetch(edge) == after.fetch(edge)

        operations << relation_operation(:priority, edge, after.fetch(edge))
      end
      (after.keys - before.keys).sort.each do |edge|
        operations << relation_operation(:link, edge, after.fetch(edge))
      end
      operations
    end

    def value_operation(key, value)
      valid_fields = {'enum' => [], 'text' => %w[default_text], 'float' => %w[min default max]}
      if (value.keys - ['value_kind'] - valid_fields.fetch(value.fetch('value_kind'))).any? ||
         value.fetch('default_text', '').match?(/[\r\n]/)
        raise Invalid, "#{key}: la configuración del valor debe corresponder a su tipo y ocupar una línea."
      end

      line = case value.fetch('value_kind')
             when 'float' then "range #{key} #{value.values_at('min', 'default', 'max').join(' ')}"
             when 'text' then "text #{key} #{value.fetch('default_text', '')}".rstrip
             else "enum #{key}"
             end
      attributes = VALUE_ATTRIBUTES.to_h { |field, name| [name, value[field]] }
      {action: :value, key: key, attributes: attributes, line: line}
    end

    def relation_operation(action, edge, delay)
      type, from, to = edge
      arrow = OPERATORS.fetch(type)
      line = case action
             when :unlink then "break #{from} #{arrow} #{to}"
             when :priority then "priority #{from} #{arrow} #{to} #{delay}"
             else [from, arrow, to, delay].compact.join(' ')
             end
      {action: action, edge: edge, delay: delay, line: line}
    end
  end
end
