import { default_view, List } from '@servicenow/sdk/core'

List({
    table: 'x_2226902_nasaq_roads_entity',
    view: default_view,
    columns: [
        'name',
        'active',
        'approver_only',
        'auto_register_presence',
        'covered_districts',
        'default_depth_order',
        'district',
        'entity_category',
        'entity_code',
        'parent_entity',
    ],
})
