import { BusinessRule } from '@servicenow/sdk/core'

BusinessRule({
    $id: Now.ID['bcba9234c3659790eb78961d05013184'],
    name: 'NSQ - Request Approval - Enforce Unique',
    table: 'x_2226902_nasaq_request_approval',
    when: 'before',
    action: ['update', 'insert'],
    condition:
        "current.operation() == 'insert' || current.request.changes() || current.entity.changes() || current.approval_round.changes()",
    script: Now.include('./sys_script_bcba9234c3659790eb78961d05013184.server.js'),
})
