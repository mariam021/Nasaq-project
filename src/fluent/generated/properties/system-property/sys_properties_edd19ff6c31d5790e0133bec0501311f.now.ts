import { Property } from '@servicenow/sdk/core'

Property({
    $id: Now.ID['edd19ff6c31d5790e0133bec0501311f'],
    name: 'x_2226902_nasaq.nsq.permit.expiry_reminder_days',
    value: '7,1,0',
    description:
        'Comma-separated exact offset days before nsq_request_approval.permit_expiry_date for pre-start Approved renewal reminders (prevents daily spam).',
    ignoreCache: true,
})
