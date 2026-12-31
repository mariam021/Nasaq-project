import { BooleanColumn, ChoiceColumn, StringColumn, Table } from '@servicenow/sdk/core'

export const x_2226902_nasaq_district = Table({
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
    extends: 'x_2226902_nasaq_entity',
    index: [
        {
            name: 'index',
            unique: true,
            element: 'number',
        },
    ],
    label: 'District',
    name: 'x_2226902_nasaq_district',
    schema: {
        number: StringColumn({
            attributes: {
                edge_encryption_enabled: true,
            },
            default: 'javascript:global.getNextObjNumberPadded();',
            maxLength: 40,
            readOnly: true,
            readOnlyOption: 'display_read_only',
            unique: true,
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
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
        }),
        has_idsc: BooleanColumn({
            default: true,
            label: [
                {
                    label: 'Has IDSC',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 255,
        }),
    },
    dbObjectId: true,
})
