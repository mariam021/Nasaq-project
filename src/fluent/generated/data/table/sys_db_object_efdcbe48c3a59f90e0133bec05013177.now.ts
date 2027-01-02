import { OverrideColumn, Table } from '@servicenow/sdk/core'

export const x_2226902_nasaq_electricity_transmission_mv_entity = Table({
    actions: {
        read: true,
        update: false,
        delete: false,
        create: false,
    },
    allowClientScripts: false,
    allowConfiguration: false,
    allowNewFields: false,
    allowUiActions: false,
    allowWebServiceAccess: true,
    attributes: {
        enforce_dot_walk_cross_scope_access: true,
    },
    extends: 'x_2226902_nasaq_entity',
    label: 'Electricity Transmission MV Entity',
    name: 'x_2226902_nasaq_electricity_transmission_mv_entity',
    schema: {
        approver_only: OverrideColumn({
            baseTable: 'x_2226902_nasaq_entity',
            default: 'true',
        }),
        entity_category: OverrideColumn({
            baseTable: 'x_2226902_nasaq_entity',
            default: 'utility',
        }),
    },
    createAccessControls: true,
    userRole: 'x_2226902_nasaq.admin',
})
