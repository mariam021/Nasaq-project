import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['632999f7c39d9f50eb78961d050131cb'],
    description: 'Allow write for records in x_2226902_nasaq_district, for users with role x_2226902_nasaq.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'write',
    roles: ['x_2226902_nasaq.admin'],
    table: 'x_2226902_nasaq_district',
})
