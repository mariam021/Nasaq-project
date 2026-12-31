import { OverrideColumn, ReferenceColumn, Table } from '@servicenow/sdk/core'

export const x_2226902_nasaq_idsc_entity = Table({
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
    index: [
        {
            name: 'index',
            unique: false,
            element: 'district',
        },
    ],
    label: 'IDSC Entity',
    name: 'x_2226902_nasaq_idsc_entity',
    schema: {
        district: ReferenceColumn({
            mandatory: true,
            maxLength: 32,
            referenceTable: 'x_2226902_nasaq_district',
            unique: true,
        }),
        entity_category: OverrideColumn({
            baseTable: 'x_2226902_nasaq_entity',
            default: 'idsc',
        }),
        approver_only: OverrideColumn({
            baseTable: 'x_2226902_nasaq_entity',
            default: 'true',
        }),
    },
    createAccessControls: true,
    userRole: 'x_2226902_nasaq.admin',
})
