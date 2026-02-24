import { useRef, useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import KPICard from '@/components/charts/KPICard';
import DataTable, { createColumns } from '@/components/tables/DataTable';
import ReportContainer from '@/components/reports/ReportContainer';
import { mockEstoqueData, mockHistoricoMovimentacoesData } from '@/mocks/data';
import { useExportPDF } from '@/hooks/useExportPDF';
import { useExportExcel } from '@/hooks/useExportExcel';
import { formatDateTime } from '@/utils/formatters';
import { Filter, RotateCcw } from 'lucide-react';

type EstoqueItem = {
    sku: string;
    nome: string;
    referencia: string;
    tipo: string;
    quantidade: number;
    ncm: string;
    ean: string;
    dataValidade: string;
    comprador: string;
    unidade: string;
    valorUnitario: number;
    valorTotal: number;
    ultimaAlteracao: string;
    dataInclusao: string;
};

const KPIS_SEM_CRITICOS = mockEstoqueData.kpis.filter((k) => k.label !== 'Itens Críticos');

const TIPOS = ['999999', 'Normal'];

const dataHoraRelatorio = new Date().toISOString();

function getValidadeRangeUltimos30Dias() {
    const hoje = new Date();
    const daqui30 = new Date(hoje);
    daqui30.setDate(daqui30.getDate() + 30);
    return {
        from: hoje.toISOString().split('T')[0],
        to: daqui30.toISOString().split('T')[0],
    };
}

function getLastDayOfMonth(year: number, month: number): string {
    const lastDay = new Date(year, month, 0);
    return lastDay.toISOString().split('T')[0];
}

function buildEstoqueBalancoBymonth(year: number, month: number): EstoqueItem[] {
    const lastDay = getLastDayOfMonth(year, month);
    const endOfDay = `${lastDay}T23:59:59`;

    const movimentosAteData = mockHistoricoMovimentacoesData.items
        .filter((m) => m.data <= endOfDay)
        .sort((a, b) => b.data.localeCompare(a.data));

    const saldoPorSku = new Map<string, number>();
    const nomePorSku = new Map<string, string>();
    for (const m of movimentosAteData) {
        if (!saldoPorSku.has(m.sku)) {
            saldoPorSku.set(m.sku, m.saldoAtual);
            nomePorSku.set(m.sku, m.nomeProduto);
        }
    }

    return mockEstoqueData.items
        .filter((item) => item.dataInclusao <= lastDay && saldoPorSku.has(item.sku))
        .map((item) => {
            const quantidade = saldoPorSku.get(item.sku) ?? 0;
            const valorTotal = quantidade * item.valorUnitario;
            return {
                ...item,
                quantidade,
                valorTotal,
            };
        });
}

export default function ListarEstoque() {
    const reportRef = useRef<HTMLDivElement>(null);
    const tableRef = useRef<HTMLDivElement>(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const proximosVencimento = searchParams.get('proximosVencimento') === '1';

    const [dateValidadeFrom, setDateValidadeFrom] = useState('');
    const [dateValidadeTo, setDateValidadeTo] = useState('');
    const [tipoFilter, setTipoFilter] = useState('');
    const [balancoMes, setBalancoMes] = useState('');

    const { exportToPDF } = useExportPDF();
    const { exportToExcel } = useExportExcel();

    useEffect(() => {
        if (proximosVencimento) {
            const range = getValidadeRangeUltimos30Dias();
            setDateValidadeFrom(range.from);
            setDateValidadeTo(range.to);
        }
    }, [proximosVencimento]);

    const handleLimparFiltros = () => {
        setDateValidadeFrom('');
        setDateValidadeTo('');
        setTipoFilter('');
        setBalancoMes('');
        setSearchParams({});
    };

    const handleProximosVencimentoClick = () => {
        setSearchParams({ proximosVencimento: '1' });
        const range = getValidadeRangeUltimos30Dias();
        setDateValidadeFrom(range.from);
        setDateValidadeTo(range.to);
        setTimeout(() => tableRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    };

    const handleExport = () => {
        exportToPDF(reportRef, {
            filename: 'relatorio-listar-estoque',
            title: 'Relatório — Listar Estoque',
            orientation: 'landscape',
        });
    };

    const columnsConfig = useMemo(() => [
        { accessorKey: 'sku', header: 'SKU' },
        { accessorKey: 'nome', header: 'Nome', width: 280 },
        { accessorKey: 'tipo', header: 'Tipo' },
        { accessorKey: 'quantidade', header: 'Qtd Estoque', type: 'number' as const },
        { accessorKey: 'ncm', header: 'NCM' },
        { accessorKey: 'ean', header: 'EAN' },
        { accessorKey: 'dataValidade', header: 'Validade', type: 'date' as const },
        { accessorKey: 'unidade', header: 'Unidade' },
        { accessorKey: 'valorUnitario', header: 'Vlr Unitário', type: 'currency' as const },
        { accessorKey: 'valorTotal', header: 'Vlr Total', type: 'currency' as const },
        { accessorKey: 'ultimaAlteracao', header: 'Última Alteração', type: 'date' as const },
        { accessorKey: 'dataInclusao', header: 'Data Inclusão', type: 'date' as const },
    ], []);

    const columns = useMemo(() => createColumns<EstoqueItem>(columnsConfig), [columnsConfig]);

    const filteredItems = useMemo(() => {
        let items: EstoqueItem[];

        if (balancoMes) {
            const [year, month] = balancoMes.split('-').map(Number);
            items = buildEstoqueBalancoBymonth(year, month);
        } else {
            items = [...mockEstoqueData.items];
        }

        if (dateValidadeFrom) {
            items = items.filter((i) => i.dataValidade >= dateValidadeFrom);
        }
        if (dateValidadeTo) {
            items = items.filter((i) => i.dataValidade <= dateValidadeTo);
        }
        if (tipoFilter) {
            items = items.filter((i) => i.tipo === tipoFilter);
        }
        return items;
    }, [balancoMes, dateValidadeFrom, dateValidadeTo, tipoFilter]);

    const handleExportExcel = () => {
        const suffix = balancoMes ? `-balanco-${balancoMes}` : '';
        exportToExcel(
            filteredItems as unknown as Record<string, unknown>[],
            columnsConfig,
            `listar-estoque${suffix}`
        );
    };

    const balancoLabel = balancoMes
        ? new Date(balancoMes + '-01').toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
        : null;

    return (
        <ReportContainer ref={reportRef} title="Listar Estoque" subtitle="Posição completa do estoque">
            <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)] bg-blue-50 border border-blue-100 rounded-lg px-4 py-2 w-fit">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                <span>Relatório gerado em: <strong>{formatDateTime(dataHoraRelatorio)}</strong></span>
            </div>

            {/* KPIs - sem Itens Críticos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {KPIS_SEM_CRITICOS.map((kpi, i) => (
                    <KPICard
                        key={kpi.label}
                        data={kpi}
                        index={i}
                        onClick={kpi.label === 'Próx. Vencimento' ? handleProximosVencimentoClick : undefined}
                    />
                ))}
            </div>

            {/* Filtros */}
            <div className="bg-white border border-[var(--color-border)] rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <Filter size={18} className="text-[var(--color-text-secondary)]" />
                        <span className="text-sm font-semibold text-[var(--color-text-primary)]">Filtros</span>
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
                        <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">Validade - Data inicial</label>
                        <input
                            type="date"
                            value={dateValidadeFrom}
                            onChange={(e) => setDateValidadeFrom(e.target.value)}
                            className="px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">Validade - Data final</label>
                        <input
                            type="date"
                            value={dateValidadeTo}
                            onChange={(e) => setDateValidadeTo(e.target.value)}
                            className="px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">Tipo</label>
                        <select
                            value={tipoFilter}
                            onChange={(e) => setTipoFilter(e.target.value)}
                            className="px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm min-w-[120px]"
                        >
                            <option value="">Todos</option>
                            {TIPOS.map((t) => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">Balanço do mês</label>
                        <input
                            type="month"
                            value={balancoMes}
                            onChange={(e) => setBalancoMes(e.target.value)}
                            className="px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm"
                            title="Posição do estoque no último dia do mês selecionado"
                        />
                        {balancoMes && (
                            <span className="ml-2 text-xs text-[var(--color-text-secondary)]">
                                Posição em {new Date(balancoMes + '-01').toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                            </span>
                        )}
                    </div>
                </div>
                <p className="mt-3 text-xs text-[var(--color-text-secondary)]">
                    {filteredItems.length} itens
                </p>
            </div>

            {/* Data Table */}
            <div ref={tableRef}>
                <DataTable
                    columns={columns}
                    data={filteredItems as unknown as Record<string, unknown>[]}
                    title={balancoLabel ? `Itens em Estoque — Balanço ${balancoLabel}` : 'Itens em Estoque'}
                    onExportPDF={handleExport}
                    onExportExcel={handleExportExcel}
                />
            </div>
        </ReportContainer>
    );
}
