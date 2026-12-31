import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['2b7c0e34c3e19790eb78961d0501314d'],
    description:
        'Allow read for records in x_2226902_nasaq_request_approval, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'read',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_request_approval',
})
