import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['53a70d67c3115f50eb78961d0501312f'],
    description: 'Allow delete for records in x_2226902_nasaq_nsq_district, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'delete',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_nsq_district',
})
