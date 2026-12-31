import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['fcbc9ef4c3659790eb78961d050131cd'],
    description: 'Allow create for records in x_2226902_nasaq_dispute, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'create',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_dispute',
})
