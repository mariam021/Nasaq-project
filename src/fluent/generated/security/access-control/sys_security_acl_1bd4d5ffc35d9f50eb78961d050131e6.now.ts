import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['1bd4d5ffc35d9f50eb78961d050131e6'],
    description: 'Allow delete for records in x_2226902_nasaq_entity, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'delete',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_entity',
})
