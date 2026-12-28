import {
    BooleanColumn,
    ChoiceColumn,
    IntegerColumn,
    ListColumn,
    ReferenceColumn,
    StringColumn,
    SystemClassNameColumn,
    Table,
} from '@servicenow/sdk/core'

export const x_2226902_nasaq_entity = Table({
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
    display: 'name',
    extensible: true,
    index: [
        {
            name: 'index',
            unique: false,
            element: 'approver_only',
        },
        {
            name: 'index2',
            unique: true,
            element: 'entity_code',
        },
        {
            name: 'index3',
            unique: false,
            element: 'parent_entity',
        },
        {
            name: 'index4',
            unique: false,
            element: 'sys_class_name',
        },
        {
            name: 'index5',
            unique: false,
            element: 'user_group',
        },
    ],
    label: 'Participating Entity',
    name: 'x_2226902_nasaq_entity',
    schema: {
        entity_category: ChoiceColumn({
            choices: {
                district: {
                    label: 'District',
                    sequence: 4,
                },
                eaaf: {
                    label: 'EAAF',
                    sequence: 2,
                },
                petroleum: {
                    label: 'Petroleum',
                    sequence: 3,
                },
                roads: {
                    label: 'Roads',
                    sequence: 1,
                },
                idsc: {
                    label: 'IDSC',
                    sequence: 5,
                },
                utility: {
                    label: 'Utility',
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
        active: BooleanColumn({
            default: true,
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 255,
        }),
        covered_districts: ListColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 1024,
            referenceTable: 'x_2226902_nasaq_district',
        }),
        name: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 120,
        }),
        permit_validity_days: IntegerColumn({
            label: [
                {
                    label: 'Permit Validity (Days)',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
        }),
        auto_register_presence: BooleanColumn({
            default: false,
            label: [
                {
                    label: 'Auto-Register Presence',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 255,
        }),
        parent_entity: ReferenceColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 32,
            referenceTable: 'x_2226902_nasaq_entity',
        }),
        project_prefix: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 10,
        }),
        default_depth_order: IntegerColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        entity_code: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
            unique: true,
        }),
        user_group: ReferenceColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 32,
            referenceTable: 'sys_user_group',
        }),
        sys_class_name: SystemClassNameColumn({
            default: 'javascript:current.getTableName();',
            label: 'Class',
            maxLength: 80,
        }),
        approver_only: BooleanColumn({
            default: false,
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 32,
        }),
    },
})
