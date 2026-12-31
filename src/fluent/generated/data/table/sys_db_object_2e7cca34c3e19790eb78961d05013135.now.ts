import {
    BooleanColumn,
    ChoiceColumn,
    DateColumn,
    DateTimeColumn,
    IntegerColumn,
    OverrideColumn,
    ReferenceColumn,
    StringColumn,
    Table,
} from '@servicenow/sdk/core'

export const x_2226902_nasaq_request_approval = Table({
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
    label: 'Request Approval',
    name: 'x_2226902_nasaq_request_approval',
    schema: {
        request: ReferenceColumn({
            label: [
                {
                    label: 'Excavation Request',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 32,
            referenceTable: 'x_2226902_nasaq_excavation_request',
        }),
        entity: ReferenceColumn({
            label: [
                {
                    label: 'Approving Entity',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 32,
            referenceTable: 'x_2226902_nasaq_entity',
        }),
        approval_round: IntegerColumn({
            default: '1',
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 255,
        }),
        approver: ReferenceColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 32,
            referenceTable: 'sys_user',
        }),
        escalated_14d: BooleanColumn({
            default: false,
            label: [
                {
                    label: 'Escalated (14d)',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 255,
        }),
        permit_expiry_date: DateColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        decision_date: DateTimeColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 255,
        }),
        status: ChoiceColumn({
            default: 'pending',
            choices: {
                cancelled: {
                    label: 'Cancelled',
                    sequence: 3,
                },
                approved: {
                    label: 'Approved',
                    sequence: 1,
                },
                pending: {
                    label: 'Pending',
                    sequence: 0,
                },
                rejected: {
                    label: 'Rejected',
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
            maxLength: 255,
        }),
        rejection_reason: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 500,
        }),
        assignment_group: OverrideColumn({
            baseTable: 'task',
            mandatory: true,
        }),
    },
})
