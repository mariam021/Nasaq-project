import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['87a7c967c3115f50eb78961d050131b1'],
    description: 'Allow read for records in x_2226902_nasaq_nsq_district, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'read',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_nsq_district',
})
