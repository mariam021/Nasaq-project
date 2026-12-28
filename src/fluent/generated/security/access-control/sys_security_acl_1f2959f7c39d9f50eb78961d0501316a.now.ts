import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['1f2959f7c39d9f50eb78961d0501316a'],
    description: 'Allow create for records in x_2226902_nasaq_district, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'create',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_district',
})
