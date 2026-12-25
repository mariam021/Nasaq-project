import { Property } from '@servicenow/sdk/core'

Property({
    $id: Now.ID['06215bb6c31d5790e0133bec050131ce'],
    name: 'x_2226902_nasaq.nsq.coordination.execution_window_days',
    value: '365',
    description:
        'Proximity window (in days) for auto-creating/linking an Execution (Current-Year) Coordination Case when 2+ active requests exist on a street.',
    type: 'integer',
    ignoreCache: true,
})
