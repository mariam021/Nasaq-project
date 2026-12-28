import {
    BooleanColumn,
    ChoiceColumn,
    GenericColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
    Table,
} from '@servicenow/sdk/core'

export const x_2226902_nasaq_street_entity_presence = Table({
    actions: {
        read: true,
        update: true,
        delete: false,
        create: true,
    },
    allowClientScripts: true,
    allowConfiguration: false,
    allowNewFields: true,
    allowUiActions: true,
    allowWebServiceAccess: true,
    attributes: {
        enforce_dot_walk_cross_scope_access: true,
    },
    audit: true,
    index: [
        {
            name: 'index',
            unique: false,
            element: 'created_by_entity',
        },
        {
            name: 'index2',
            unique: false,
            element: 'entity',
        },
        {
            name: 'index3',
            unique: false,
            element: ['street', 'active'],
        },
        {
            name: 'index4',
            unique: true,
            element: ['street', 'entity'],
        },
    ],
    label: 'Street Entity Presence',
    name: 'x_2226902_nasaq_street_entity_presence',
    schema: {
        entity: ReferenceColumn({
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 32,
            referenceTable: 'x_2226902_nasaq_entity',
        }),
        street: ReferenceColumn({
            attributes: {
                ref_auto_completer: 'AJAXTableCompleter',
                ref_ac_columns: 'locality;number',
                ref_ac_columns_search: true,
            },
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 32,
            referenceTable: 'x_2226902_nasaq_street',
        }),
        active: BooleanColumn({
            default: true,
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 255,
        }),
        created_by_entity: ReferenceColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 32,
            referenceTable: 'x_2226902_nasaq_entity',
        }),
        deactivation_reason: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 500,
        }),
        field_notes: GenericColumn({
            columnType: 'journal_input',
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        depth_order: IntegerColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        source: ChoiceColumn({
            choices: {
                initial_district_load: {
                    label: 'Initial District Load',
                    sequence: 0,
                },
                auto_request_completion: {
                    label: 'Auto Request Completion',
                    sequence: 1,
                },
                admin_correction: {
                    label: 'Admin Correction',
                    sequence: 2,
                },
            },
            dropdown: 'dropdown_without_none',
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
        }),
    },
})
