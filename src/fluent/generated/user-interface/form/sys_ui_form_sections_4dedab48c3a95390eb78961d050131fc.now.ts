import { default_view, Form } from '@servicenow/sdk/core'

Form({
    table: 'x_2226902_nasaq_street_entity_presence',
    view: default_view,
    sections: [
        {
            caption: '',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        {
                            field: 'street',
                            type: 'table_field',
                        },
                        {
                            field: 'entity',
                            type: 'table_field',
                        },
                        {
                            field: 'depth_order',
                            type: 'table_field',
                        },
                        {
                            field: 'source',
                            type: 'table_field',
                        },
                    ],
                    rightElements: [
                        {
                            field: 'deactivation_reason',
                            type: 'table_field',
                        },
                        {
                            field: 'created_by_entity',
                            type: 'table_field',
                        },
                        {
                            field: 'active',
                            type: 'table_field',
                        },
                    ],
                },
            ],
            title: true,
        },
        {
            caption: 'Notes & Activity',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        {
                            field: 'field_notes',
                            type: 'table_field',
                        },
                        {
                            type: 'formatter',
                            formatterRef: 'Activities_Filtered',
                        },
                    ],
                },
            ],
        },
    ],
})
