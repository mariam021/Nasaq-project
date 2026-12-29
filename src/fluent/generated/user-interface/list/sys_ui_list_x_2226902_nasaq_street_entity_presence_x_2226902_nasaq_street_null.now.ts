import { default_view, List } from '@servicenow/sdk/core'

List({
    table: 'x_2226902_nasaq_street_entity_presence',
    view: default_view,
    parent: 'x_2226902_nasaq_street',
    columns: ['entity', 'depth_order', 'source', 'created_by_entity'],
})
