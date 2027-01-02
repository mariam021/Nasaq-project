import { default_view, List } from '@servicenow/sdk/core'

List({
    table: 'x_2226902_nasaq_district',
    view: default_view,
    columns: [
        'number',
        'name',
        'active',
        'approver_only',
        'auto_register_presence',
        'covered_districts',
        'default_depth_order',
        'entity_category',
        'entity_code',
        'governorate',
    ],
})
