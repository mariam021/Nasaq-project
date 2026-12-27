import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['7d49d827c3d91f50eb78961d050131c0'],
    description: 'Allow read for records in x_2226902_nasaq_nsq_entity, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'read',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_nsq_entity',
})
