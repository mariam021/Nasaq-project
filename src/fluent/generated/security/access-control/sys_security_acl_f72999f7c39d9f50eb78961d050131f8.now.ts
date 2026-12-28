import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['f72999f7c39d9f50eb78961d050131f8'],
    description: 'Allow delete for records in x_2226902_nasaq_district, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'delete',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_district',
})
