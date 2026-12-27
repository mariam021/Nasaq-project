import { BooleanColumn, ChoiceColumn, StringColumn, Table } from '@servicenow/sdk/core'

export const x_2226902_nasaq_nsq_district = Table({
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
    extends: 'x_2226902_nasaq_nsq_entity',
    label: [
        {
            label: 'nsq_district',
            plural: 'nsq_district s',
        },
    ],
    name: 'x_2226902_nasaq_nsq_district',
    schema: {
        has_idsc: BooleanColumn({
            default: true,
            label: [
                {
                    label: 'has_idsc',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 255,
        }),
        number: StringColumn({
            attributes: {
                edge_encryption_enabled: true,
            },
            default: 'javascript:global.getNextObjNumberPadded();',
            maxLength: 40,
        }),
        governorate: ChoiceColumn({
            choices: {
                giza: {
                    label: 'Giza',
                    sequence: 1,
                },
                cairo: {
                    label: 'Cairo',
                    sequence: 0,
                },
            },
            dropdown: 'dropdown_without_none',
            label: [
                {
                    label: 'governorate',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
        }),
    },
})
