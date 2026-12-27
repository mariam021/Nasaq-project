import { default_view, Record } from '@servicenow/sdk/core'

Record({
    $id: Now.ID['2aa7c967c3115f50eb78961d0501310f'],
    table: 'sys_ui_section',
    data: {
        header: false,
        name: 'x_2226902_nasaq_nsq_district',
        sys_domain: 'global',
        title: true,
        view: default_view,
    },
})
Record({
    $id: Now.ID['93898d67c3115f50eb78961d05013189'],
    table: 'sys_ui_element',
    data: {
        element: 'number',
        position: 0,
        sys_ui_section: '2aa7c967c3115f50eb78961d0501310f',
    },
})
Record({
    $id: Now.ID['1f898d67c3115f50eb78961d0501318a'],
    table: 'sys_ui_element',
    data: {
        element: 'has_idsc',
        position: 1,
        sys_ui_section: '2aa7c967c3115f50eb78961d0501310f',
    },
})
Record({
    $id: Now.ID['9b898d67c3115f50eb78961d0501318b'],
    table: 'sys_ui_element',
    data: {
        element: 'governorate',
        position: 2,
        sys_ui_section: '2aa7c967c3115f50eb78961d0501310f',
    },
})
