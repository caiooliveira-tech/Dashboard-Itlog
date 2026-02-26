import { useState, useMemo } from 'react';
import {
    useReactTable, getCoreRowModel, getSortedRowModel, getFilteredRowModel,
    getPaginationRowModel, flexRender, type ColumnDef, type SortingState,
} from '@tanstack/react-table';
import { ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight, Search, FileDown, FileSpreadsheet } from 'lucide-react';
import { formatCurrency, formatNumber, formatDate, formatDateTime, getStatusLabel, getStatusColor } from '@/utils/formatters';

interface DataTableProps<T extends Record<string, unknown>> {
    /** Aceita qualquer array de colunas; internamente é tratado como ColumnDef<T, unknown>[] para a tabela. */
    columns: ColumnDef<any, unknown>[];
    data: T[];
    isLoading?: boolean;
    onExportPDF?: () => void;
    onExportExcel?: () => void;
    title?: string;
}

export function createColumns<T>(
    configs: Array<{
        accessorKey: string;
        header: string;
        type?: 'text' | 'number' | 'currency' | 'date' | 'datetime' | 'status';
        width?: number;
    }>
): ColumnDef<T, unknown>[] {
    return configs.map((config) => ({
        accessorKey: config.accessorKey,
        header: config.header,
        size: config.width,
        cell: ({ getValue }) => {
            const value = getValue();
            switch (config.type) {
                case 'currency':
                    return <span className="font-medium">{formatCurrency(value as number)}</span>;
                case 'number':
                    return <span className="font-medium">{formatNumber(value as number)}</span>;
                case 'date':
                    return <span>{formatDate(value as string)}</span>;
                case 'datetime':
                    return <span>{formatDateTime(value as string)}</span>;
                case 'status': {
                    const status = value as string;
                    const color = getStatusColor(status);
                    return <span className={`badge badge-${color}`}>{getStatusLabel(status)}</span>;
                }
                default:
                    return <span>{String(value ?? '')}</span>;
            }
        },
    })) as ColumnDef<T, unknown>[];
}

export default function DataTable<T extends Record<string, unknown>>({
    columns, data, isLoading = false, onExportPDF, onExportExcel, title,
}: DataTableProps<T>) {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [globalFilter, setGlobalFilter] = useState('');

    const table = useReactTable({
        data,
        columns: columns as ColumnDef<T, unknown>[],
        state: { sorting, globalFilter },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: { pagination: { pageSize: 10 } },
    });

    const pageCount = table.getPageCount();
    const currentPage = table.getState().pagination.pageIndex;

    if (isLoading) {
        return (
            <div className="table-container p-8">
                <div className="flex items-center justify-center gap-3">
                    <div className="w-5 h-5 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm text-[var(--color-text-secondary)]">Carregando dados...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="table-container animate-fadeIn">
            {/* Table Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border-b border-[var(--color-border)]">
                <div className="flex items-center gap-3 flex-1">
                    {title && <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">{title}</h3>}
                    <div className="flex items-center gap-2 bg-gray-50 border border-[var(--color-border)] rounded-lg px-3 py-1.5 w-64 focus-within:ring-2 focus-within:ring-[var(--color-primary)]/20">
                        <Search size={14} className="text-gray-400" />
                        <input
                            type="text"
                            placeholder="Filtrar..."
                            value={globalFilter}
                            onChange={(e) => setGlobalFilter(e.target.value)}
                            className="bg-transparent border-none outline-none text-sm text-gray-700 placeholder-gray-400 w-full"
                        />
                    </div>
                    <span className="text-xs text-gray-400">{table.getFilteredRowModel().rows.length} registros</span>
                </div>
                <div className="flex items-center gap-2">
                    {onExportPDF && (
                        <button onClick={onExportPDF} className="btn-secondary text-xs">
                            <FileDown size={14} /> PDF
                        </button>
                    )}
                    {onExportExcel && (
                        <button onClick={onExportExcel} className="btn-secondary text-xs">
                            <FileSpreadsheet size={14} /> Excel
                        </button>
                    )}
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id} className="border-b border-[var(--color-border)]">
                                {headerGroup.headers.map((header) => (
                                    <th
                                        key={header.id}
                                        className="px-4 py-3 text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider cursor-pointer hover:bg-gray-50 transition-colors select-none"
                                        onClick={header.column.getToggleSortingHandler()}
                                        style={header.column.getSize() ? { width: header.column.getSize() } : undefined}
                                    >
                                        <div className="flex items-center gap-1">
                                            {flexRender(header.column.columnDef.header, header.getContext())}
                                            {header.column.getIsSorted() === 'asc' ? (
                                                <ArrowUp size={13} className="text-[var(--color-primary)]" />
                                            ) : header.column.getIsSorted() === 'desc' ? (
                                                <ArrowDown size={13} className="text-[var(--color-primary)]" />
                                            ) : (
                                                <ArrowUpDown size={13} className="text-gray-300" />
                                            )}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.map((row) => (
                            <tr key={row.id} className="border-b border-[var(--color-border)] hover:bg-blue-50/30 transition-colors">
                                {row.getVisibleCells().map((cell) => (
                                    <td key={cell.id} className="px-4 py-3 text-sm text-[var(--color-text-primary)]">
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {pageCount > 1 && (
                <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--color-border)]">
                    <div className="text-xs text-gray-500">
                        Página {currentPage + 1} de {pageCount}
                    </div>
                    <div className="flex items-center gap-1">
                        <button
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                            className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        >
                            <ChevronLeft size={16} />
                        </button>
                        {Array.from({ length: Math.min(pageCount, 5) }, (_, i) => {
                            const start = Math.max(0, Math.min(currentPage - 2, pageCount - 5));
                            const page = start + i;
                            return (
                                <button
                                    key={page}
                                    onClick={() => table.setPageIndex(page)}
                                    className={`w-8 h-8 rounded-md text-xs font-medium transition-colors ${page === currentPage
                                            ? 'bg-[var(--color-primary)] text-white'
                                            : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    {page + 1}
                                </button>
                            );
                        })}
                        <button
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                            className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
