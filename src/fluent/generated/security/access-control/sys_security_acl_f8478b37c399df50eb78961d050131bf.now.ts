import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['f8478b37c399df50eb78961d050131bf'],
    description: 'Allow write for records in x_2226902_nasaq_street, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'write',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_street',
})
