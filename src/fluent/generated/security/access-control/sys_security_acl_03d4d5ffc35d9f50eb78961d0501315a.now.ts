import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['03d4d5ffc35d9f50eb78961d0501315a'],
    description: 'Allow read for records in x_2226902_nasaq_entity, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'read',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_entity',
})
