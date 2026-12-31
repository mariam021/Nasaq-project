import { ChoiceColumn, OverrideColumn, ReferenceColumn, StringColumn, Table } from '@servicenow/sdk/core'

export const x_2226902_nasaq_dispute = Table({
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
    extends: 'task',
    label: 'Field Dispute',
    name: 'x_2226902_nasaq_dispute',
    schema: {
        district: ReferenceColumn({
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 32,
            readOnly: true,
            readOnlyOption: 'display_read_only',
            referenceTable: 'x_2226902_nasaq_district',
        }),
        dispute_category: ChoiceColumn({
            choices: {
                unauthorized_digging: {
                    label: 'Unauthorized Digging',
                    sequence: 1,
                },
                contractor_delay: {
                    label: 'Contractor Delay',
                    sequence: 2,
                },
                schedule_overlap_dispute: {
                    label: 'Schedule Overlap Dispute',
                    sequence: 0,
                },
                utility_damage: {
                    label: 'Utility Damage',
                    sequence: 3,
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
        reporting_entity: ReferenceColumn({
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 32,
            referenceTable: 'x_2226902_nasaq_entity',
        }),
        resolution_notes: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 1000,
        }),
        excavation_request: ReferenceColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 32,
            referenceTable: 'x_2226902_nasaq_excavation_request',
        }),
        description: OverrideColumn({
            baseTable: 'task',
            mandatory: true,
        }),
        state: OverrideColumn({
            baseTable: 'task',
            default: '10',
        }),
        short_description: OverrideColumn({
            baseTable: 'task',
            mandatory: true,
        }),
    },
})
