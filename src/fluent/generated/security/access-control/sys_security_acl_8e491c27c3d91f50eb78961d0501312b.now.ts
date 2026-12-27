import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['8e491c27c3d91f50eb78961d0501312b'],
    description: 'Allow write for records in x_2226902_nasaq_nsq_entity, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'write',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_nsq_entity',
})
