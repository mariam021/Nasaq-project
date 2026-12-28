import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['64478b37c399df50eb78961d05013118'],
    description: 'Allow create for records in x_2226902_nasaq_street, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'create',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_street',
})
