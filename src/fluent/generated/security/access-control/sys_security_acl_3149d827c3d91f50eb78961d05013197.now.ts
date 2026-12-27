import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['3149d827c3d91f50eb78961d05013197'],
    description: 'Allow create for records in x_2226902_nasaq_nsq_entity, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'create',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_nsq_entity',
})
