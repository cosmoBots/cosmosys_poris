get 'projects/:project_id/poris',
    to: 'cosmosys_poris/viewer#show',
    as: 'project_poris_viewer'
get 'projects/:project_id/poris/model',
    to: 'cosmosys_poris/viewer#model',
    as: 'project_poris_model'
get 'projects/:project_id/poris/draft',
    to: 'cosmosys_poris/draft_editor#show',
    as: 'project_poris_draft'
post 'projects/:project_id/poris/draft',
     to: 'cosmosys_poris/draft_editor#command'
post 'projects/:project_id/poris/draft/review',
     to: 'cosmosys_poris/draft_editor#review',
     as: 'review_project_poris_draft'
post 'projects/:project_id/poris/draft/apply',
     to: 'cosmosys_poris/draft_editor#apply',
     as: 'apply_project_poris_draft'
post 'projects/:project_id/poris/draft/save',
     to: 'cosmosys_poris/draft_editor#save',
     as: 'save_project_poris_draft'
get 'projects/:project_id/poris/panel',
    to: 'cosmosys_poris/viewer#panel',
    as: 'project_poris_panel'
get 'projects/:project_id/poris/issue-preview/:section',
    to: 'cosmosys_poris/viewer#issue_preview',
    as: 'project_poris_issue_preview',
    constraints: { section: /requirements|validation/ }
get 'projects/:project_id/poris/issue-sidebar/:issue_id',
    to: 'cosmosys_poris/viewer#issue_sidebar',
    as: 'project_poris_issue_sidebar'
get 'projects/:project_id/poris/tabs/:tab',
    to: 'cosmosys_poris/viewer#tab',
    as: 'project_poris_tab',
    constraints: { tab: /configuration|requirements|validation|constructor|automated_validation/ }
post 'projects/:project_id/poris/commit',
     to: 'cosmosys_poris/viewer#commit',
     as: 'commit_project_poris_state'
post 'projects/:project_id/poris/validation/run',
     to: 'cosmosys_poris/viewer#run_validation',
     as: 'run_project_poris_validation'
get 'projects/:project_id/poris/datums',
    to: 'cosmosys_poris/viewer#datum_preflight',
    as: 'project_poris_datum_preflight'
post 'projects/:project_id/poris/datums/refresh',
     to: 'cosmosys_poris/viewer#refresh_project_datums', as: 'refresh_project_poris_datums'
get 'projects/:project_id/poris/issues/:issue_id/datums',
    to: 'cosmosys_poris/viewer#issue_datums', as: 'poris_issue_datums'
post 'projects/:project_id/poris/issues/:issue_id/datums/refresh',
     to: 'cosmosys_poris/viewer#refresh_issue_datums', as: 'refresh_poris_issue_datums'
post 'projects/:project_id/poris/datums',
     to: 'cosmosys_poris/viewer#generate_datums',
     as: 'generate_project_poris_datums'
