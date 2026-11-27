require 'erb'

module CosmosysPoris
  class ModelXmlExporter
    SCOPES = ModelDefinition::SCOPES
    NODE_TYPES = {
      'SubSystem' => ['sub-system', 'PORISNode', 4],
      'Mode' => ['mode', 'PORISMode', 6],
      'Value' => ['value', 'PORISValue', 5],
      'Command' => ['command', 'PORISCmd', 7],
      'ValueFloat' => ['value-double-range', 'PORISValueFloat', 0],
      'ValueString' => ['value-string', 'PORISValueString', 0]
    }.freeze

    def initialize(project, user: User.current, scope: 'project', issue: nil)
      @definition = ModelDefinition.new(project, user: user, scope: scope, issue: issue)
    end

    def render
      nodes = @definition.render.fetch(:nodes).map { |node| node_xml(node) }
      "<poris id=\"systems\">#{nodes.join}</poris>"
    end

    private

    def node_xml(node)
      tag, type, type_id = NODE_TYPES.fetch(node.fetch(:type))
      fields = [
        xml_element('name', node[:name]),
        xml_element('id', node[:id], type: 'integer'),
        xml_element('type', type),
        xml_element('node-type-id', type_id, type: 'integer'),
        xml_element('ident', node[:ident]),
        xml_element('project-id', node[:projectId], type: 'integer'),
        labels_xml(node[:labels]),
        references_xml('destinations', 'destination', node[:destinations]),
        references_xml('commands', 'command-ref', node[:commandReferences]),
        '<node-attributes type="array"/>',
        value_xml(node),
        defaults_xml(node)
      ]
      "<#{tag}>#{fields.join}</#{tag}>"
    end

    def labels_xml(labels)
      entries = Array(labels).map do |label|
        "<label>#{xml_element('name', label[:name])}<scope-kind>#{xml_element('name', label[:scope])}</scope-kind></label>"
      end
      "<labels type=\"array\">#{entries.join}</labels>"
    end

    def references_xml(collection, element, references)
      return '' if references.nil?

      entries = references.map do |reference|
        type = NODE_TYPES.fetch(reference[:type]).fetch(1)
        "<#{element} type=\"#{type}\">#{xml_element('id', reference[:id], type: 'integer')}</#{element}>"
      end
      "<#{collection} type=\"array\">#{entries.join}</#{collection}>"
    end

    def value_xml(node)
      case node.fetch(:type)
      when 'ValueString'
        xml_element('value-formatter-id', nil, type: 'integer', nil_value: true) + xml_element('default-string', node[:defaultString])
      when 'ValueFloat'
        xml_element('value-formatter-id', 1, type: 'integer') +
          xml_element('default-float', node[:defaultFloat], type: 'float') +
          xml_element('rangemin', node[:rangemin], type: 'float') +
          xml_element('rangemax', node[:rangemax], type: 'float')
      when 'Value', 'Command'
        xml_element('value-formatter-id', nil, type: 'integer', nil_value: true)
      end
    end

    def defaults_xml(node)
      return unless %w[Mode SubSystem].include?(node.fetch(:type))

      mode = node[:defaultModeId]
      xml_element('default-mode-id', mode, type: 'integer', nil_value: mode.nil?) +
        if node.fetch(:type) == 'Mode'
          value = node[:defaultValueId]
          xml_element('default-value-id', value, type: 'integer', nil_value: value.nil?)
        else
          ''
        end
    end

    def xml_element(name, value, type: nil, nil_value: false)
      attributes = +''
      attributes << " type=\"#{xml_escape(type)}\"" if type
      attributes << ' nil="true"' if nil_value
      content = value.present? ? xml_escape(value) : ''
      "<#{name}#{attributes}>#{content}</#{name}>"
    end

    def xml_escape(value)
      ERB::Util.html_escape(value.to_s)
    end
  end
end
