import { useRef, useState, useMemo } from 'react';
import type { ColumnDef } from '@tanstack/react-table';
import DataTable from '@/components/tables/DataTable';
import ReportContainer from '@/components/reports/ReportContainer';
import { mockHistoricoMovimentacoesData } from '@/mocks/data';
import { useExportPDF } from '@/hooks/useExportPDF';
import { useExportExcel } from '@/hooks/useExportExcel';
import { formatNumber, formatDateTime } from '@/utils/formatters';
import { Search, X, Filter, RotateCcw } from 'lucide-react';

type MovimentacaoItem = {
    id: string;
    sku: string;
    nomeProduto: string;
    data: string;
    tipo: string;
    quantidade: number;
    saldoAnterior: number;
    saldoAtual: number;
    responsavel: string;
    motivo: string;
    documentoRef: string;
    notaFiscal: string;
    lote: string;
    observacao: string;
};

const MOTIVOS = [
    'Compra - NF Entrada',
    'Venda - Pedido RSG',
    'Venda - Pedido Campanha',
    'Ajuste de inventário',
    'Devolução de cliente',
    'Transferência entre CDs',
];

const COLUMNS_CONFIG_EXPORT = [
    { accessorKey: 'data', header: 'Data / Hora', type: 'date' as const },
    { accessorKey: 'tipo', header: 'Tipo' },
    { accessorKey: 'sku', header: 'SKU' },
    { accessorKey: 'nomeProduto', header: 'Produto' },
    { accessorKey: 'quantidade', header: 'Quantidade', type: 'number' as const },
    { accessorKey: 'saldoAnterior', header: 'Saldo Anterior', type: 'number' as const },
    { accessorKey: 'saldoAtual', header: 'Saldo Atual', type: 'number' as const },
    { accessorKey: 'responsavel', header: 'Responsável' },
    { accessorKey: 'motivo', header: 'Motivo' },
    { accessorKey: 'notaFiscal', header: 'Nota Fiscal' },
    { accessorKey: 'observacao', header: 'Observação' },
];

function createHistoricoColumns(): ColumnDef<MovimentacaoItem, unknown>[] {
    return [
        { accessorKey: 'data', header: 'Data / Hora', cell: ({ getValue }) => <span>{formatDateTime(getValue() as string)}</span> },
        { accessorKey: 'tipo', header: 'Tipo', cell: ({ getValue }) => <span>{String(getValue() ?? '')}</span> },
        { accessorKey: 'sku', header: 'SKU', cell: ({ getValue }) => <span>{String(getValue() ?? '')}</span> },
        { accessorKey: 'nomeProduto', header: 'Produto', size: 260, cell: ({ getValue }) => <span>{String(getValue() ?? '')}</span> },
        {
            accessorKey: 'quantidade',
            header: 'Quantidade',
            cell: ({ getValue }) => {
                const qty = getValue() as number;
                const isEntrada = qty > 0;
                const isSaida = qty < 0;
                return (
                    <span className={`font-medium ${isEntrada ? 'text-green-600' : ''} ${isSaida ? 'text-red-600' : ''}`}>
                        {isEntrada ? '+' : ''}{formatNumber(qty)}
                    </span>
                );
            },
        },
        { accessorKey: 'saldoAnterior', header: 'Saldo Anterior', cell: ({ getValue }) => <span className="font-medium">{formatNumber(getValue() as number)}</span> },
        { accessorKey: 'saldoAtual', header: 'Saldo Atual', cell: ({ getValue }) => <span className="font-medium">{formatNumber(getValue() as number)}</span> },
        { accessorKey: 'responsavel', header: 'Responsável', cell: ({ getValue }) => <span>{String(getValue() ?? '')}</span> },
        { accessorKey: 'motivo', header: 'Motivo', cell: ({ getValue }) => <span>{String(getValue() ?? '')}</span> },
        { accessorKey: 'notaFiscal', header: 'Nota Fiscal', cell: ({ getValue }) => <span>{String(getValue() ?? '')}</span> },
        { accessorKey: 'observacao', header: 'Observação', size: 220, cell: ({ getValue }) => <span>{String(getValue() ?? '')}</span> },
    ];
}

export default function HistoricoMovimentacoes() {
    const reportRef = useRef<HTMLDivElement>(null);
    const { exportToPDF } = useExportPDF();
    const { exportToExcel } = useExportExcel();
    const [searchInput, setSearchInput] = useState('');
    const [searchedProduct, setSearchedProduct] = useState<string | null>(null);
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [motivoFilter, setMotivoFilter] = useState('');

    const handleSearch = () => {
        const term = searchInput.trim();
        if (term) setSearchedProduct(term);
    };

    const handleClearSearch = () => {
        setSearchInput('');
        setSearchedProduct(null);
        setDateFrom('');
        setDateTo('');
        setMotivoFilter('');
    };

    const handleLimparFiltros = () => {
        setDateFrom('');
        setDateTo('');
        setMotivoFilter('');
    };

    const handleExport = () => {
        exportToPDF(reportRef, {
            filename: 'relatorio-historico-movimentacoes',
            title: 'Relatório — Histórico de Movimentações',
            orientation: 'landscape',
        });
    };

    const handleExportExcel = () => {
        exportToExcel(
            filteredItems as unknown as Record<string, unknown>[],
            COLUMNS_CONFIG_EXPORT,
            `historico-movimentacoes-${searchedProduct || 'geral'}`
        );
    };

    const filteredItems = useMemo(() => {
        if (!searchedProduct) return [];
        const term = searchedProduct.toLowerCase().trim();
        let items = mockHistoricoMovimentacoesData.items.filter(
            (item) =>
                item.nomeProduto.toLowerCase().includes(term) ||
                item.sku.toLowerCase().includes(term)
        );
        if (dateFrom) {
            items = items.filter((item) => item.data >= `${dateFrom}T00:00:00`);
        }
        if (dateTo) {
            const endOfDay = `${dateTo}T23:59:59`;
            items = items.filter((item) => item.data <= endOfDay);
        }
        if (motivoFilter) {
            items = items.filter((item) => item.motivo === motivoFilter);
        }
        return items;
    }, [searchedProduct, dateFrom, dateTo, motivoFilter]);

    const columns = useMemo(() => createHistoricoColumns(), []);

    return (
        <ReportContainer ref={reportRef} title="Histórico de Movimentações" subtitle="Rastreamento de entradas, saídas e ajustes de estoque">
            {/* Search bar */}
            <div className="bg-white border border-[var(--color-border)] rounded-xl p-4 shadow-sm animate-fadeIn">
                <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2">
                    Pesquisar Produto
                </label>
                <div className="flex gap-2 max-w-2xl">
                    <div className="relative flex-1">
                        <input
                            type="text"
                            placeholder="Digite o nome ou SKU do produto..."
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-lg text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)] transition-all"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={handleSearch}
                        disabled={!searchInput.trim()}
                        className="flex items-center gap-2 px-4 py-2.5 bg-[var(--color-primary)] text-white rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                    >
                        <Search size={18} />
                        Pesquisar
                    </button>
                    {searchedProduct && (
                        <button
                            type="button"
                            onClick={handleClearSearch}
                            className="flex items-center gap-2 px-3 py-2.5 border border-[var(--color-border)] rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                        >
                            <X size={18} />
                            Limpar
                        </button>
                    )}
                </div>
            </div>

            {/* Resultado e filtros - exibidos apenas após busca */}
            {searchedProduct && (
                <>
                    {/* Filtros por data e motivo */}
                    <div className="bg-white border border-[var(--color-border)] rounded-xl p-4 shadow-sm animate-fadeIn">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <Filter size={18} className="text-[var(--color-text-secondary)]" />
                                <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                                    Filtrar resultados
                                </span>
                            </div>
                            <button
                                type="button"
                                onClick={handleLimparFiltros}
                                className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-gray-600 border border-[var(--color-border)] rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <RotateCcw size={14} />
                                Limpar filtros
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <div>
                                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">Data inicial</label>
                                <input
                                    type="date"
                                    value={dateFrom}
                                    onChange={(e) => setDateFrom(e.target.value)}
                                    className="px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">Data final</label>
                                <input
                                    type="date"
                                    value={dateTo}
                                    onChange={(e) => setDateTo(e.target.value)}
                                    className="px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">Motivo</label>
                                <select
                                    value={motivoFilter}
                                    onChange={(e) => setMotivoFilter(e.target.value)}
                                    className="px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm min-w-[200px]"
                                >
                                    <option value="">Todos</option>
                                    {MOTIVOS.map((m) => (
                                        <option key={m} value={m}>{m}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <p className="mt-3 text-xs text-[var(--color-text-secondary)]">
                            {filteredItems.length} movimentação(ões) para "<strong>{searchedProduct}</strong>"
                        </p>
                    </div>

                    {/* Tabela de histórico */}
                    <DataTable
                        columns={columns}
                        data={filteredItems as unknown as Record<string, unknown>[]}
                        title={`Histórico de movimentações - "${searchedProduct}"`}
                        onExportPDF={handleExport}
                        onExportExcel={handleExportExcel}
                    />
                </>
            )}
        </ReportContainer>
    );
}
