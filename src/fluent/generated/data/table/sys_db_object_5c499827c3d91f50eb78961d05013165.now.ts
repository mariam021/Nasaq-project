import {
    BooleanColumn,
    ChoiceColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
    SystemClassNameColumn,
    Table,
} from '@servicenow/sdk/core'

export const x_2226902_nasaq_nsq_entity = Table({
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
            element: 'approval_group',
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
    label: 'Nsq Entity',
    name: 'x_2226902_nasaq_nsq_entity',
    schema: {
        entity_category: ChoiceColumn({
            choices: {
                utility: {
                    label: 'utility',
                    sequence: 0,
                },
                eaaf: {
                    label: 'eaaf',
                    sequence: 2,
                },
                petroleum: {
                    label: 'petroleum',
                    sequence: 3,
                },
                idsc: {
                    label: 'idsc',
                    sequence: 5,
                },
                roads: {
                    label: 'roads',
                    sequence: 1,
                },
                district: {
                    label: 'district',
                    sequence: 4,
                },
            },
            dropdown: 'dropdown_without_none',
            label: [
                {
                    label: 'entity_category',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
        }),
        default_depth_order: IntegerColumn({
            label: [
                {
                    label: 'default_depth_order',
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        project_prefix: StringColumn({
            label: [
                {
                    label: 'project_prefix',
                    plural: '',
                },
            ],
            maxLength: 10,
        }),
        parent_entity: ReferenceColumn({
            label: [
                {
                    label: 'parent_entity',
                    plural: '',
                },
            ],
            maxLength: 32,
            referenceTable: 'x_2226902_nasaq_nsq_entity',
        }),
        sys_class_name: SystemClassNameColumn({
            default: 'javascript:current.getTableName();',
            label: 'Class',
            maxLength: 80,
        }),
        name: StringColumn({
            label: [
                {
                    label: 'name',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 120,
        }),
        user_group: ReferenceColumn({
            label: [
                {
                    label: 'user_group',
                    plural: '',
                },
            ],
            maxLength: 32,
            referenceTable: 'sys_user_group',
        }),
        auto_register_presence: BooleanColumn({
            default: false,
            label: [
                {
                    label: 'auto_register_presence',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 255,
        }),
        approval_group: ReferenceColumn({
            label: [
                {
                    label: 'approval_group',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 32,
            referenceTable: 'sys_user_group',
        }),
        entity_code: StringColumn({
            label: [
                {
                    label: 'entity_code',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
            unique: true,
        }),
        approver_only: BooleanColumn({
            default: false,
            label: [
                {
                    label: 'approver_only',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 255,
        }),
        active: BooleanColumn({
            default: true,
            label: [
                {
                    label: 'active',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 255,
        }),
        permit_validity_days: IntegerColumn({
            label: [
                {
                    label: 'permit_validity_days',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
        }),
    },
})
