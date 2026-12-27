import {
    BooleanColumn,
    ChoiceColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
    SystemClassNameColumn,
    Table,
    ListColumn,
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
    extensible: false,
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
            label: 'entity_category',
            mandatory: true,
            maxLength: 40,
        }),
        default_depth_order: IntegerColumn({
            label: 'default_depth_order',
            maxLength: 40,
        }),
        project_prefix: StringColumn({
            label: 'project_prefix',
            maxLength: 10,
        }),
        parent_entity: ReferenceColumn({
            label: 'parent_entity',
            maxLength: 32,
            referenceTable: 'x_2226902_nasaq_nsq_entity',
        }),
        sys_class_name: SystemClassNameColumn({
            default: 'javascript:current.getTableName();',
            label: 'Class',
            maxLength: 80,
        }),
        name: StringColumn({
            label: 'name',
            mandatory: true,
            maxLength: 120,
        }),
        user_group: ReferenceColumn({
            label: 'user_group',
            maxLength: 32,
            referenceTable: 'sys_user_group',
        }),
        auto_register_presence: BooleanColumn({
            default: false,
            label: 'auto_register_presence',
            mandatory: true,
            maxLength: 255,
        }),
        approval_group: ReferenceColumn({
            label: 'approval_group',
            mandatory: true,
            maxLength: 32,
            referenceTable: 'sys_user_group',
        }),
        entity_code: StringColumn({
            label: 'entity_code',
            mandatory: true,
            maxLength: 40,
            unique: true,
        }),
        approver_only: BooleanColumn({
            default: false,
            label: 'approver_only',
            mandatory: true,
            maxLength: 255,
        }),
        active: BooleanColumn({
            default: true,
            label: 'active',
            mandatory: true,
            maxLength: 255,
        }),
        permit_validity_days: IntegerColumn({
            label: 'permit_validity_days',
            mandatory: true,
            maxLength: 40,
        }),
        covered_districts: ListColumn({
            label: [
                {
                    label: 'covered_districts',
                    plural: '',
                },
            ],
            maxLength: 1024,
            referenceTable: 'x_2226902_nasaq_nsq_district',
        }),
    },
    dbObjectId: true,
})
