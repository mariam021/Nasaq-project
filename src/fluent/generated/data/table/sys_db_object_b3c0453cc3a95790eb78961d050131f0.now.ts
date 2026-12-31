import {
    BooleanColumn,
    ChoiceColumn,
    DateColumn,
    DecimalColumn,
    GenericColumn,
    IntegerColumn,
    ListColumn,
    OverrideColumn,
    ReferenceColumn,
    StringColumn,
    Table,
} from '@servicenow/sdk/core'

export const x_2226902_nasaq_excavation_request = Table({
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
    audit: true,
    extends: 'task',
    label: 'Excavation Request',
    name: 'x_2226902_nasaq_excavation_request',
    schema: {
        entity: ReferenceColumn({
            label: [
                {
                    label: 'Owning Entity',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 32,
            referenceTable: 'x_2226902_nasaq_entity',
        }),
        from_landmark: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 150,
        }),
        work_days: IntegerColumn({
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
        }),
        district: ReferenceColumn({
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 32,
            readOnly: true,
            readOnlyOption: 'display_read_only',
            referenceTable: 'x_2226902_nasaq_district',
        }),
        work_description: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 1000,
        }),
        to_landmark: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 150,
        }),
        breach_clear_reason: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 500,
        }),
        is_emergency: BooleanColumn({
            default: false,
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 255,
        }),
        street: ReferenceColumn({
            attributes: {
                ref_auto_completer: 'AJAXTableCompleter',
                ref_ac_columns: 'locality;number',
                ref_ac_columns_search: true,
            },
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 32,
            referenceTable: 'x_2226902_nasaq_street',
        }),
        breached: BooleanColumn({
            default: false,
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 255,
        }),
        actual_start_date: DateColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        estimated_start_date: DateColumn({
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
        }),
        backfill_status: ChoiceColumn({
            default: 'pending',
            choices: {
                rework_required: {
                    label: 'Rework Required',
                    sequence: 3,
                },
                handover_accepted: {
                    label: 'Handover Accepted',
                    sequence: 2,
                },
                backfilled_pending_inspection: {
                    label: 'Backfilled - Pending Inspection',
                    sequence: 1,
                },
                pending: {
                    label: 'Pending',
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
            maxLength: 255,
        }),
        handover_notes: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 500,
        }),
        activity_type: ChoiceColumn({
            choices: {
                cable_line_installation: {
                    label: 'Cable/Line Installation',
                    sequence: 0,
                },
                emergency: {
                    label: 'Emergency',
                    sequence: 3,
                },
                maintenance: {
                    label: 'Maintenance',
                    sequence: 1,
                },
                renewal_replacement: {
                    label: 'Renewal & Replacement',
                    sequence: 2,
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
        cancellation_reason: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 500,
        }),
        extension_reason: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 500,
        }),
        estimated_end_date: DateColumn({
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
            readOnly: true,
            readOnlyOption: 'display_read_only',
        }),
        dig_length_m: DecimalColumn({
            label: [
                {
                    label: 'Dig Length (m)',
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 38,
        }),
        actual_end_date: DateColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        plan_image: GenericColumn({
            columnType: 'file_attachment',
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
        }),
        extension_count: IntegerColumn({
            default: '0',
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 255,
            readOnly: true,
            readOnlyOption: 'display_read_only',
        }),
        backfill_date: DateColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        plan_map_type: ListColumn({
            choices: {
                '2d_gis': {
                    label: '2D-GIS',
                    sequence: 0,
                },
                '3d_bim_as_built': {
                    label: '3D-BIM (as-built)',
                    sequence: 1,
                },
                sketch_by_hand: {
                    label: 'Sketch by hand',
                    sequence: 2,
                },
            },
            label: [
                {
                    plural: '',
                },
            ],
            mandatory: true,
            maxLength: 40,
        }),
        state: OverrideColumn({
            baseTable: 'task',
            default: '10',
        }),
    },
})
