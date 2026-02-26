import { useCallback } from 'react';
import { formatCurrency, formatNumber, formatDate, formatDateTime } from '@/utils/formatters';

type ColumnConfig = {
    accessorKey: string;
    header: string;
    type?: 'text' | 'number' | 'currency' | 'date' | 'datetime' | 'status';
};

function escapeCsvValue(value: unknown): string {
    if (value == null) return '';
    const str = String(value);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
}

function formatCellValue(value: unknown, type?: string): string {
    if (value == null) return '';
    switch (type) {
        case 'currency':
            return typeof value === 'number' ? formatCurrency(value) : String(value);
        case 'number':
            return typeof value === 'number' ? formatNumber(value) : String(value);
        case 'date':
            return formatDate(value as string);
        case 'datetime':
            return formatDateTime(value as string);
        default:
            return String(value ?? '');
    }
}

export function useExportExcel() {
    const exportToExcel = useCallback(
        (data: Record<string, unknown>[], columns: ColumnConfig[], filename: string) => {
            if (!data.length || !columns.length) return;

            const headers = columns.map((c) => escapeCsvValue(c.header));
            const rows = data.map((row) =>
                columns.map((col) => {
                    const value = row[col.accessorKey];
                    return escapeCsvValue(formatCellValue(value, col.type));
                }).join(',')
            );

            const csvContent = [headers.join(','), ...rows].join('\r\n');
            const BOM = '\uFEFF'; // UTF-8 BOM para Excel reconhecer acentos
            const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${filename}.csv`;
            link.click();
            URL.revokeObjectURL(url);
        },
        []
    );

    return { exportToExcel };
}
