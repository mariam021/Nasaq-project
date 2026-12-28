import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['7ed495ffc35d9f50eb78961d0501316f'],
    description: 'Allow create for records in x_2226902_nasaq_entity, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'create',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_entity',
})
