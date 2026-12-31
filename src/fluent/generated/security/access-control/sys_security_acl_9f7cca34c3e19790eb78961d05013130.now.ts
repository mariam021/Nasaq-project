import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['9f7cca34c3e19790eb78961d05013130'],
    description:
        'Allow create for records in x_2226902_nasaq_request_approval, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'create',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_request_approval',
})
