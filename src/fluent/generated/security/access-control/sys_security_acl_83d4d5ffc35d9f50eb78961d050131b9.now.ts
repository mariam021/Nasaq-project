import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['83d4d5ffc35d9f50eb78961d050131b9'],
    description: 'Allow write for records in x_2226902_nasaq_entity, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'write',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_entity',
})
