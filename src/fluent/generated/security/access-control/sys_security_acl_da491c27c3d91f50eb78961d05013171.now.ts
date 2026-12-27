import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['da491c27c3d91f50eb78961d05013171'],
    description: 'Allow delete for records in x_2226902_nasaq_nsq_entity, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'delete',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_nsq_entity',
})
