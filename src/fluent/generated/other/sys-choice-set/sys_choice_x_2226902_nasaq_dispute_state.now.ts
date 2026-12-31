import { ChoiceSet } from '@servicenow/sdk/core'

ChoiceSet({
    table: 'x_2226902_nasaq_dispute',
    field: 'state',
    choices: {
        10: {
            label: 'New',
            sequence: 10,
        },
        20: {
            label: 'In Progress',
            sequence: 20,
        },
        30: {
            label: 'Resolved',
            sequence: 30,
        },
        40: {
            label: 'Closed',
            sequence: 40,
        },
    },
})
