import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['34d0853cc3a95790eb78961d050131a3'],
    description:
        'Allow read for records in x_2226902_nasaq_excavation_request, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'read',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_excavation_request',
})
