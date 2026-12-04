require 'redmine'

Redmine::Plugin.register :cosmosys_poris do
  name 'cosmoSys PORIS'
  author 'cosmoBots.eu'
  description 'PORIS model profiles and tooling for cosmoSys.'
  version '0.2.13'
  url 'https://cosmobots.eu'
  author_url 'https://cosmobots.eu'

  requires_redmine_plugin :cosmosys, version_or_higher: '0.2.16'

  permission :view_poris_model,
             { 'cosmosys_poris/viewer' => %i[show model panel tab issue_preview issue_sidebar commit run_validation datum_preflight generate_datums issue_datums refresh_issue_datums refresh_project_datums],
               'cosmosys_poris/draft_editor' => %i[show command review apply save] },
             public: true,
             read: true

  menu :project_menu, :cosmosys_poris_viewer,
       { controller: 'cosmosys_poris/viewer', action: 'show' },
       caption: 'PORIS',
       after: :cosmosys,
       param: :project_id,
       permission: :view_poris_model,
       if: proc { |project| project&.csys_project_profile == 'poris' }
end

require_dependency 'issue'
require_dependency 'issue_relation'
require_dependency 'tracker'
require_dependency File.expand_path('lib/cosmosys_poris/profile_registration', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/model_yaml_dialect', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/issue_patch', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/associated_datums', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/ods_fields', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/issue_relation_patch', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/option_relations', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/model_selector', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/model_definition', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/model_xml_exporter', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/runtime_model', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/runtime_execution_adapters', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/runtime_state_observers', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/spec_preview', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/project_spec_preview', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/ruby_code_preview', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/validation_run_plan', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/project_datum_generator', __dir__)
require_dependency File.expand_path('lib/cosmosys_poris/hooks', __dir__)

require_dependency 'application_controller'
require_dependency File.expand_path('lib/cosmosys_poris/runtime_session_store', __dir__)
migrate_poris_sessions = proc do
  unless ApplicationController < CosmosysPoris::RuntimeSessionMigration
    ApplicationController.include CosmosysPoris::RuntimeSessionMigration
  end
end
migrate_poris_sessions.call
Rails.application.config.to_prepare(&migrate_poris_sessions)
