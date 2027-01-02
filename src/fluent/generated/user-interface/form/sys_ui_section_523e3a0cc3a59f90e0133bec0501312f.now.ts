import { default_view, Record } from '@servicenow/sdk/core'

Record({
    $id: Now.ID['523e3a0cc3a59f90e0133bec0501312f'],
    table: 'sys_ui_section',
    data: {
        header: false,
        name: 'x_2226902_nasaq_gas_entity',
        sys_domain: 'global',
        title: true,
        view: default_view,
    },
})
Record({
    $id: Now.ID['32388bbcc3e9d3d0e0133bec050131c5'],
    table: 'sys_ui_element',
    data: {
        element: 'pressure_tier',
        position: 0,
        sys_ui_section: '523e3a0cc3a59f90e0133bec0501312f',
    },
})
Record({
    $id: Now.ID['be388bbcc3e9d3d0e0133bec050131c5'],
    table: 'sys_ui_element',
    data: {
        element: 'entity_category',
        position: 1,
        sys_ui_section: '523e3a0cc3a59f90e0133bec0501312f',
    },
})
Record({
    $id: Now.ID['3e388bbcc3e9d3d0e0133bec050131c6'],
    table: 'sys_ui_element',
    data: {
        element: 'approver_only',
        position: 2,
        sys_ui_section: '523e3a0cc3a59f90e0133bec0501312f',
    },
})
Record({
    $id: Now.ID['ba388bbcc3e9d3d0e0133bec050131c7'],
    table: 'sys_ui_element',
    data: {
        element: 'auto_register_presence',
        position: 3,
        sys_ui_section: '523e3a0cc3a59f90e0133bec0501312f',
    },
})
