export type ModuleType =
    | 'estoque'
    | 'faturamento'
    | 'notas_fiscais'
    | 'pedidos'
    | 'produtos'
    | 'configuracao';

export interface SelectOption {
    value: string;
    label: string;
}

export interface FilterConfig {
    id: string;
    label: string;
    type: 'date_range' | 'select' | 'multi_select' | 'text' | 'number_range';
    options?: SelectOption[];
    defaultValue?: unknown;
    required?: boolean;
}

export interface KPIConfig {
    id: string;
    label: string;
    valueKey: string;
    format: 'number' | 'currency' | 'percentage';
    icon: string;
    color: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'orange';
    trend?: {
        compareKey: string;
        type: 'increase_good' | 'decrease_good';
    };
}

export interface SeriesConfig {
    dataKey: string;
    name: string;
    color: string;
}

export interface ChartConfig {
    id: string;
    title: string;
    type: 'bar' | 'line' | 'pie' | 'area' | 'horizontal_bar';
    dataKey: string;
    xAxisKey?: string;
    nameKey?: string;
    series?: SeriesConfig[];
    height?: number;
}

export interface ColumnConfig {
    id: string;
    header: string;
    accessorKey: string;
    type: 'text' | 'number' | 'currency' | 'date' | 'status' | 'badge';
    sortable?: boolean;
    filterable?: boolean;
    width?: number;
}

export interface ReportConfig {
    id: string;
    name: string;
    module: ModuleType;
    icon: string;
    path: string;
    filters: FilterConfig[];
    kpis: KPIConfig[];
    charts: ChartConfig[];
    columns: ColumnConfig[];
}

export interface KPIData {
    label: string;
    value: number;
    format: 'number' | 'currency' | 'percentage';
    icon: string;
    color: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'orange';
    change?: number;
    changeLabel?: string;
}

export interface ModuleConfig {
    id: ModuleType;
    label: string;
    icon: string;
    path: string;
    children: {
        id: string;
        label: string;
        path: string;
        icon: string;
    }[];
}
