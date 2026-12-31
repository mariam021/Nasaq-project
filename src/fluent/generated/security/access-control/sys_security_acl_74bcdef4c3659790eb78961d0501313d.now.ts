import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['74bcdef4c3659790eb78961d0501313d'],
    description: 'Allow read for records in x_2226902_nasaq_dispute, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'read',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_dispute',
})
