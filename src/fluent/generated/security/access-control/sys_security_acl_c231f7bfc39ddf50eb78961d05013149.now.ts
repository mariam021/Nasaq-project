import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['c231f7bfc39ddf50eb78961d05013149'],
    description:
        'Allow read for records in x_2226902_nasaq_street_entity_presence, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'read',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_street_entity_presence',
})
