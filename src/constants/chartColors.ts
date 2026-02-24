export const CHART_COLORS = {
    blue: '#3B82F6',
    green: '#22C55E',
    yellow: '#EAB308',
    red: '#EF4444',
    purple: '#8B5CF6',
    orange: '#F97316',
    cyan: '#06B6D4',
    pink: '#EC4899',
    indigo: '#6366F1',
    teal: '#14B8A6',
} as const;

export const CHART_COLOR_ARRAY = [
    '#3B82F6', '#22C55E', '#EAB308', '#EF4444',
    '#8B5CF6', '#F97316', '#06B6D4', '#EC4899',
    '#6366F1', '#14B8A6',
];

export const STATUS_COLORS: Record<string, string> = {
    normal: '#22C55E',
    critico: '#EF4444',
    sem_estoque: '#94A3B8',
    pendente: '#EAB308',
    processando: '#3B82F6',
    entregue: '#22C55E',
    cancelado: '#EF4444',
    autorizada: '#22C55E',
    vencido: '#EF4444',
};

export const KPI_COLORS = {
    blue: { bg: '#EFF6FF', icon: '#3B82F6', text: '#1E40AF' },
    green: { bg: '#F0FDF4', icon: '#22C55E', text: '#166534' },
    yellow: { bg: '#FEFCE8', icon: '#EAB308', text: '#854D0E' },
    red: { bg: '#FEF2F2', icon: '#EF4444', text: '#991B1B' },
    purple: { bg: '#FAF5FF', icon: '#8B5CF6', text: '#6B21A8' },
    orange: { bg: '#FFF7ED', icon: '#F97316', text: '#9A3412' },
} as const;
