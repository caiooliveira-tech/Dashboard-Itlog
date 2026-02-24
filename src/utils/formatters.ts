export function formatCurrency(value: number): string {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(value);
}

export function formatNumber(value: number): string {
    return new Intl.NumberFormat('pt-BR').format(value);
}

export function formatPercentage(value: number): string {
    return new Intl.NumberFormat('pt-BR', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    }).format(value / 100);
}

export function formatCompactNumber(value: number): string {
    if (value >= 1_000_000) {
        return `${(value / 1_000_000).toFixed(1)}M`;
    }
    if (value >= 1_000) {
        return `${(value / 1_000).toFixed(1)}K`;
    }
    return formatNumber(value);
}

export function formatValue(value: number, format: 'number' | 'currency' | 'percentage'): string {
    switch (format) {
        case 'currency': return formatCurrency(value);
        case 'percentage': return formatPercentage(value);
        default: return formatNumber(value);
    }
}

export function formatDate(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString('pt-BR');
}

export function formatDateTime(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleString('pt-BR');
}

export function truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

export function getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
        normal: 'Normal',
        critico: 'Crítico',
        sem_estoque: 'Sem Estoque',
        com_estoque: 'Com Estoque',
        pendente: 'Pendente',
        processando: 'Processando',
        entregue: 'Entregue',
        cancelado: 'Cancelado',
        autorizada: 'Autorizada',
        vencido: 'Vencido',
        proximo_30: 'Vence em 30 dias',
        proximo_60: 'Vence em 60 dias',
        proximo_90: 'Vence em 90 dias',
        ok: 'OK',
        ativo: 'Ativo',
        inativo: 'Inativo',
    };
    return labels[status] || status;
}

export function getStatusColor(status: string): 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'orange' | 'gray' {
    const colors: Record<string, 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'orange' | 'gray'> = {
        normal: 'green',
        critico: 'red',
        sem_estoque: 'gray',
        com_estoque: 'green',
        pendente: 'yellow',
        processando: 'blue',
        entregue: 'green',
        cancelado: 'red',
        autorizada: 'green',
        vencido: 'red',
        ativo: 'green',
        inativo: 'gray',
        ok: 'green',
    };
    return colors[status] || 'gray';
}
