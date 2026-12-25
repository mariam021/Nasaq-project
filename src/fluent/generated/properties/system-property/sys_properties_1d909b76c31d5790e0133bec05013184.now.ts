import { Property } from '@servicenow/sdk/core'

Property({
    $id: Now.ID['1d909b76c31d5790e0133bec05013184'],
    name: 'x_2226902_nasaq.nsq.request.max_horizon_days',
    value: '365',
    description:
        'Maximum days ahead allowed for nsq_excavation_request.estimated_start_date (caps requests to current funded execution year; multi-year plans belong in nsq_project).',
    type: 'integer',
    ignoreCache: true,
})
