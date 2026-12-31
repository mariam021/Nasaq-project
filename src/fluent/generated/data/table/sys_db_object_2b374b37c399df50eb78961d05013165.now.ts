import {
    BooleanColumn,
    ChoiceColumn,
    DateColumn,
    DecimalColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
    Table,
} from '@servicenow/sdk/core'

export const x_2226902_nasaq_street = Table({
    actions: {
        read: true,
        update: true,
        delete: false,
        create: true,
    },
    allowClientScripts: true,
    allowConfiguration: false,
    allowNewFields: true,
    allowUiActions: true,
    allowWebServiceAccess: true,
    attributes: {
        enforce_dot_walk_cross_scope_access: true,
    },
    display: 'name',
    index: [
        {
            name: 'index',
            unique: true,
            element: ['district', 'name', 'locality'],
        },
        {
            name: 'index2',
            unique: false,
            element: ['public_highway', 'district'],
        },
    ],
    label: 'Street',
    name: 'x_2226902_nasaq_street',
    schema: {
        asphalt_layers: IntegerColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        requires_eaaf_approval: BooleanColumn({
            default: false,
            label: [
                {
                    label: 'Requires EAAF Approval',
                    plural: '',
                },
            ],
            maxLength: 255,
            readOnly: true,
            readOnlyOption: 'display_read_only',
        }),
        width_m: DecimalColumn({
            label: [
                {
                    label: 'Width (m)',
                    plural: '',
                },
            ],
            maxLength: 38,
        }),
        number: StringColumn({
            attributes: {
                edge_encryption_enabled: true,
            },
            default: 'javascript:global.getNextObjNumberPadded();',
            maxLength: 40,
            readOnly: true,
            readOnlyOption: 'display_read_only',
        }),
        name: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 150,
        }),
        district: ReferenceColumn({
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 32,
            referenceTable: 'x_2226902_nasaq_district',
        }),
        paving_kind: ChoiceColumn({
            choices: {
                dirt_road: {
                    label: 'Dirt Road',
                    sequence: 0,
                    dependentValue: 'unpaved',
                },
                interlocking_paver_road: {
                    label: 'Interlocking Paver Road',
                    sequence: 5,
                    dependentValue: 'paved',
                },
                asphalt_road: {
                    label: 'Asphalt Road',
                    sequence: 3,
                    dependentValue: 'paved',
                },
                gravel_road: {
                    label: 'Gravel Road',
                    sequence: 1,
                    dependentValue: 'unpaved',
                },
                sand_road: {
                    label: 'Sand Road',
                    sequence: 2,
                    dependentValue: 'unpaved',
                },
                cobblestone_road: {
                    label: 'Cobblestone Road',
                    sequence: 6,
                    dependentValue: 'paved',
                },
                concrete_road: {
                    label: 'Concrete Road',
                    sequence: 4,
                    dependentValue: 'paved',
                },
            },
            dropdown: 'dropdown_without_none',
            dependent: 'surface_state',
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
        }),
        planned_pave_month: DateColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        has_fire_lines: BooleanColumn({
            default: false,
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 255,
        }),
        public_highway: BooleanColumn({
            default: false,
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 255,
            readOnly: true,
            readOnlyOption: 'display_read_only',
        }),
        active: BooleanColumn({
            default: true,
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 255,
        }),
        locality: StringColumn({
            default: 'None',
            label: [
                {
                    label: 'Locality / Area',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 80,
        }),
        surface_state: ChoiceColumn({
            choices: {
                unpaved: {
                    label: 'Unpaved',
                    sequence: 1,
                },
                paved: {
                    label: 'Paved',
                    sequence: 0,
                },
            },
            dropdown: 'dropdown_without_none',
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
        }),
        has_rain_drains: BooleanColumn({
            default: false,
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 255,
        }),
        length_m: DecimalColumn({
            label: [
                {
                    label: 'Length (m)',
                    plural: '',
                },
            ],
            maxLength: 38,
        }),
    },
})
