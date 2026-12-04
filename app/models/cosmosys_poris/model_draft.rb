module CosmosysPoris
  # The storage contract belongs to the draft item. Its source is a model scope,
  # so deleting a source item does not delete the user's saved work.
  class ModelDraft < ActiveRecord::Base
    self.table_name = 'cosmosys_poris_model_drafts'
    belongs_to :issue
    serialize :workspace, coder: JSON, type: Hash
  end
end
