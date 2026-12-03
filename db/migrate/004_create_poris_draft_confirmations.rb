class CreatePorisDraftConfirmations < ActiveRecord::Migration[7.2]
  def change
    project_id_limit = connection.columns(:projects).find { |column| column.name == 'id' }.limit
    create_table :cosmosys_poris_draft_confirmations do |t|
      t.integer :project_id, limit: project_id_limit, null: false
      t.string :nonce, limit: 36, null: false
      t.datetime :expires_at, null: false
    end
    add_foreign_key :cosmosys_poris_draft_confirmations, :projects, on_delete: :cascade
    add_index :cosmosys_poris_draft_confirmations, [:project_id, :nonce],
      unique: true, name: 'idx_poris_draft_confirmations_nonce'
    add_index :cosmosys_poris_draft_confirmations, [:project_id, :expires_at],
      name: 'idx_poris_draft_confirmations_expiry'
  end
end
