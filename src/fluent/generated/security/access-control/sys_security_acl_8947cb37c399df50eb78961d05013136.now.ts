import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['8947cb37c399df50eb78961d05013136'],
    description: 'Allow delete for records in x_2226902_nasaq_street, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'delete',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_street',
})
