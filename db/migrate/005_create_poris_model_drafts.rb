class CreatePorisModelDrafts < ActiveRecord::Migration[7.2]
  def up
    issue_id_limit = connection.columns(:issues).find { |column| column.name == 'id' }.limit
    create_table :cosmosys_poris_model_drafts do |t|
      t.integer :issue_id, limit: issue_id_limit, null: false, index: {unique: true}
      t.text :workspace, null: false
      t.integer :lock_version, default: 0, null: false
    end
    add_foreign_key :cosmosys_poris_model_drafts, :issues, on_delete: :cascade

    template = tracker_class.find_by!(csys_key: 'poris_sys')
    tracker = tracker_class.find_or_create_by!(csys_key: 'poris_draft') do |item|
      item.name = 'prDraft'
      item.csys_item_kind = 'poris_draft'
      item.default_status_id = template.default_status_id
    end
    workflow_class.where(tracker_id: template.id).find_each do |rule|
      workflow_class.create!(rule.attributes.except('id').merge('tracker_id' => tracker.id))
    end
    Cosmosys::RequiredProjectTrackersConsolidator.call
  end

  def down
    tracker = tracker_class.find_by(csys_key: 'poris_draft')
    if tracker
      raise ActiveRecord::IrreversibleMigration, 'Remove PORIS draft items before removing the draft tracker' if Issue.where(tracker: tracker).exists?

      workflow_class.where(tracker_id: tracker.id).delete_all
      Cosmosys::RequiredProjectTrackersConsolidator::Assignment.where(tracker_id: tracker.id).delete_all
      tracker.destroy!
    end
    drop_table :cosmosys_poris_model_drafts
  end

  private

  def tracker_class
    @tracker_class ||= Class.new(ActiveRecord::Base) { self.table_name = 'trackers' }
  end

  def workflow_class
    @workflow_class ||= Class.new(ActiveRecord::Base) do
      self.table_name = 'workflows'
      self.inheritance_column = :_disabled_type
    end
  end
end
