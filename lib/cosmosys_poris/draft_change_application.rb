require_relative 'draft_change_plan'

module CosmosysPoris
  class DraftChangeApplication
    Invalid = DraftChangePlan::Invalid
    ARCH_REFERENCES = {
      'CosmosysPorisArch::Binding' => %i[system_id component_id],
      'CosmosysPorisArch::ParameterLink' => %i[parameter_id dof_id],
      'CosmosysPorisArch::CommandPolicy' => %i[command_id]
    }.freeze

    def initialize(project, user, plan)
      @project = project
      @user = user
      @plan = plan
      ids = plan.initial.items.values.map { |row| row.fetch('source_id') }
      by_id = Issue.visible(user).where(id: ids).includes(:project, :tracker).index_by(&:id)
      @items = plan.initial.items.transform_values { |row| by_id[row.fetch('source_id')] }
      @initial_keys_by_id = @items.compact.invert.transform_keys(&:id)
      @relations = IssueRelation.where(issue_from_id: ids).or(IssueRelation.where(issue_to_id: ids)).to_a
      @trackers = project.trackers.index_by(&:csys_item_kind)
      @creatable_tracker_ids = Issue.allowed_target_trackers(project, user).ids
    end

    def blockers
      return [] if @plan.operations.empty?
      return ['Inicia sesión con permisos de edición para aplicar el programa.'] unless @user.logged?

      @plan.operations.flat_map do |operation|
        problem = operation_blocker(operation)
        messages = if problem
                     [problem]
                   elsif operation[:action] == :drop
                     pending_drop(operation.fetch(:key), describe: false).pluck(:message)
                   else
                     []
                   end
        messages.map { |message| "#{operation.fetch(:line)} — #{message}" }
      end
    end

    def pending_drop(key, describe: true)
      issue = @items[key]
      return [] unless issue

      actions = @plan.operations.group_by { |operation| operation.fetch(:action) }
      detached = (Array(actions[:drop]) + Array(actions[:move])).pluck(:key).to_set
      unlinks = Array(actions[:unlink]).pluck(:edge).to_set
      drop_blockers(issue, detached, unlinks, @relations, describe: describe)
    end

    def apply!
      problems = blockers
      raise Invalid, problems.join("\n") if problems.any?

      @plan.operations.each do |operation|
        execute!(operation)
      rescue ActiveRecord::RecordInvalid, ActiveRecord::RecordNotDestroyed => error
        raise Invalid, "#{operation.fetch(:line)} — #{error.record.errors.full_messages.to_sentence.presence || error.message}"
      end
    end

    private

    def editable_scope?(key)
      row = @plan.initial.items[key] || @plan.final.items.fetch(key)
      row['project'] == "p#{@project.id}" && !row['boundary'] && (!row['source_id'] || @items[key])
    end

    def operation_blocker(operation)
      key, parent, action = operation.values_at(:key, :parent, :action)
      targets = operation[:edge]&.drop(1) || [key, parent].compact
      return 'Hay ítems fuera del ámbito editable del proyecto.' unless targets.all? { |target| editable_scope?(target) }
      if (parent || action == :move) && !@user.allowed_to?(:manage_subtasks, @project)
        return 'Falta permiso para gestionar subítems.'
      end

      issue = @items[key]
      case action
      when :add
        tracker = @trackers[operation.fetch(:type)]
        return 'El tipo no tiene un tracker activo con estado inicial en el proyecto.' unless tracker&.default_status
        unless @user.allowed_to?(:add_issues, @project) && @creatable_tracker_ids.include?(tracker.id)
          return 'Falta permiso para crear este tipo de ítem.'
        end
      when :move, :rename, :value
        if issue
          return 'Falta permiso para editar el ítem.' unless issue.attributes_editable?(@user)

          fields = case action
                   when :move then ['parent_issue_id']
                   when :rename then ['subject']
                   when :value then operation.fetch(:attributes).keys
                   end
          return 'El tracker o el flujo de trabajo restringen la edición de esos campos.' if
            (fields - issue.safe_attribute_names(@user)).any?
        end
      when :drop
        return 'Falta permiso para borrar el ítem.' unless issue.deletable?(@user)
        if issue.cosmosys_item_kind.value(:physical_delete_policy, issue) == 'admin_only' && !@user.admin?
          return 'Este tipo reserva el borrado físico a administradores.'
        end
      when :unlink, :priority, :link
        return 'Falta permiso para gestionar relaciones.' unless @user.allowed_to?(:manage_issue_relations, @project)
        relation = @relations.find { |row| edge_for(row) == operation[:edge] }
        if action != :link && !relation&.deletable?(@user)
          return 'La relación ha cambiado o no se puede editar.'
        end
      end
      nil
    end

    def edge_for(relation)
      from = @initial_keys_by_id[relation.issue_from_id]
      to = @initial_keys_by_id[relation.issue_to_id]
      return unless from && to

      from, to = [from, to].sort if relation.relation_type == 'relates'
      [relation.relation_type, from, to]
    end

    def drop_blockers(issue, detached, unlinks, relations, describe: false)
      problems = []
      if Issue.where(parent_id: issue.id).pluck(:id).any? { |id| !detached.include?(@initial_keys_by_id[id]) }
        problems << {message: 'Quedan hijos sin mover o retirar de forma explícita.'}
      end
      remaining = relations.select { |relation| incident?(relation, issue) && !unlinks.include?(edge_for(relation)) }
      problems << relation_blocker(issue, remaining, describe: describe) if remaining.any?

      if issue.cosmosys_defines_project_data?
        problems << {message: 'El ítem define datos de proyecto y debe gestionarse desde su ficha.'}
      end

      dependencies = Issue.reflect_on_all_associations.select do |association|
        association.options[:dependent] && !%i[children relations_from relations_to].include?(association.name)
      end
      association_names = dependencies.map(&:name) | %i[attachments watchers custom_values cosmosys_catalog_refs]
      if association_names.any? { |name| issue.association(name).scope.exists? } || arch_references?(issue)
        problems << {message: 'El ítem tiene datos asociados (por ejemplo, historial, adjuntos o enlaces de arquitectura).'}
      end
      problems
    end

    def relation_blocker(issue, remaining, describe:)
      return {message: 'Quedan relaciones sin retirar de forma explícita.'} unless describe

      outside = remaining.any? { |relation| !edge_for(relation)&.drop(1)&.all? { |key| editable_scope?(key) } }
      message = if outside
                  'No puedes retirar el nodo desde este borrador porque tiene relaciones con ítems fuera del ámbito editable.'
                elsif remaining.any? { |relation| !DraftEditor::RELATION_TYPES.include?(relation.relation_type) }
                  'No puedes retirar el nodo desde este borrador porque tiene relaciones que la consola no puede editar.'
                else
                  'Retira primero las relaciones del nodo.'
                end
      visible = remaining.select { |relation| relation.visible?(@user) && relation.issue_from && relation.issue_to }
      descriptions = visible.map { |relation| describe_relation(relation) }
      descriptions << 'Hay relaciones que tu cuenta no puede consultar.' if visible.size < remaining.size
      {message: message, relations: descriptions, issue_id: issue.id}
    end

    def describe_relation(relation)
      from, to = [relation.issue_from, relation.issue_to].map do |item|
        label = [item.csid, item.subject].compact.join(' · ')
        key = @initial_keys_by_id[item.id]
        key && editable_scope?(key) ? label : "#{label} (fuera del ámbito editable)"
      end
      operator = DraftChangePlan::OPERATORS[relation.relation_type]
      operator ? "#{from} #{operator} #{to}" : "#{from} → #{to} (#{relation.relation_type})"
    end

    def arch_references?(issue)
      ARCH_REFERENCES.any? do |name, columns|
        model = name.safe_constantize
        model && columns.any? { |column| model.where(column => issue.id).exists? }
      end
    end

    def incident?(relation, issue)
      relation.issue_from_id == issue.id || relation.issue_to_id == issue.id
    end

    def execute!(operation)
      key, parent, action = operation.values_at(:key, :parent, :action)
      issue = @items[key]
      case action
      when :add
        tracker = @trackers.fetch(operation.fetch(:type))
        issue = Issue.new(project: @project, tracker: tracker, status: tracker.default_status, author: @user,
          subject: operation.fetch(:subject), parent_issue_id: @items[parent]&.id)
        issue.save!
        @items[key] = issue
      when :move, :rename, :value
        issue.reload
        issue.init_journal(@user)
        case action
        when :move then issue.parent_issue_id = @items[parent]&.id
        when :rename then issue.subject = operation.fetch(:subject)
        when :value then issue.assign_attributes(operation.fetch(:attributes))
        end
        issue.save!
      when :drop
        issue.reload
        relations = IssueRelation.where(issue_from_id: issue.id).or(IssueRelation.where(issue_to_id: issue.id))
        problems = drop_blockers(issue, Set.new, Set.new, relations)
        raise Invalid, "#{operation.fetch(:line)} — #{problems.pluck(:message).join(' ')}" if problems.any?

        issue.destroy!
      when :unlink, :priority, :link
        type, from, to = operation.fetch(:edge)
        from_id = @items.fetch(from).id
        to_id = @items.fetch(to).id
        from_id, to_id = [from_id, to_id].sort if type == 'relates'
        relation_scope = IssueRelation.where(issue_from_id: from_id, issue_to_id: to_id, relation_type: type)
        case action
        when :unlink then relation_scope.lock.first!.destroy!
        when :priority then relation_scope.lock.first!.update!(delay: operation[:delay])
        when :link then relation_scope.create!(delay: operation[:delay])
        end
      end
    end
  end
end
