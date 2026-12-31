import { ChoiceSet } from '@servicenow/sdk/core'

ChoiceSet({
    table: 'x_2226902_nasaq_excavation_request',
    field: 'state',
    choices: {
        10: {
            label: 'Submitted',
            sequence: 10,
        },
        20: {
            label: 'Under Review',
            sequence: 20,
        },
        30: {
            label: 'Approved',
            sequence: 30,
        },
        40: {
            label: 'Rejected',
            sequence: 40,
        },
        50: {
            label: 'In Progress',
            sequence: 50,
        },
        60: {
            label: 'Pending Handover',
            sequence: 60,
        },
        70: {
            label: 'Completed',
            sequence: 70,
        },
        80: {
            label: 'Cancelled',
            sequence: 80,
        },
    },
})
