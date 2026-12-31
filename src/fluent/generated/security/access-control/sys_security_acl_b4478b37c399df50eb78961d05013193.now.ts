import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['b4478b37c399df50eb78961d05013193'],
    description: 'Allow read for records in x_2226902_nasaq_street, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'read',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_street',
})
