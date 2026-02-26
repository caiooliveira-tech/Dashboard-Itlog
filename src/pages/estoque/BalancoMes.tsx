import { useRef, useMemo, useState } from 'react';
import DataTable, { createColumns } from '@/components/tables/DataTable';
import ReportContainer from '@/components/reports/ReportContainer';
import { mockEstoqueData, mockHistoricoMovimentacoesData } from '@/mocks/data';
import { useExportPDF } from '@/hooks/useExportPDF';
import { useExportExcel } from '@/hooks/useExportExcel';
import { formatDateTime } from '@/utils/formatters';
import { Calendar, FileDown } from 'lucide-react';

type BalancoRow = {
    codigo: string;
    descricao: string;
    comprador: string;
    ncm: string;
    unidade: string;
    quantidade: number;
    valorCompra: number;
    valorTotal: number;
    dataHora: string;
};

function getLastDayOfMonth(year: number, month: number): string {
    const lastDay = new Date(year, month, 0);
    return lastDay.toISOString().split('T')[0];
}

function buildBalancoMes(year: number, month: number): BalancoRow[] {
    const lastDay = getLastDayOfMonth(year, month);
    const endOfDay = `${lastDay}T23:59:59`;
    const dataHoraBalanco = endOfDay;

    const movimentosAteData = mockHistoricoMovimentacoesData.items
        .filter((m) => m.data <= endOfDay)
        .sort((a, b) => b.data.localeCompare(a.data));

    const saldoPorSku = new Map<string, number>();
    for (const m of movimentosAteData) {
        if (!saldoPorSku.has(m.sku)) saldoPorSku.set(m.sku, m.saldoAtual);
    }

    return mockEstoqueData.items
        .filter((item) => item.dataInclusao <= lastDay && saldoPorSku.has(item.sku))
        .map((item) => {
            const quantidade = saldoPorSku.get(item.sku) ?? 0;
            const valorTotal = quantidade * item.valorUnitario;
            return {
                codigo: item.sku,
                descricao: item.nome,
                comprador: item.comprador,
                ncm: item.ncm,
                unidade: item.unidade,
                quantidade,
                valorCompra: item.valorUnitario,
                valorTotal,
                dataHora: dataHoraBalanco,
            };
        });
}

const COLUMNS_CONFIG = [
    { accessorKey: 'codigo', header: 'Código' },
    { accessorKey: 'descricao', header: 'Descrição', width: 280 },
    { accessorKey: 'comprador', header: 'Comprador' },
    { accessorKey: 'ncm', header: 'NCM' },
    { accessorKey: 'unidade', header: 'Unidade' },
    { accessorKey: 'quantidade', header: 'Quantidade', type: 'number' as const },
    { accessorKey: 'valorCompra', header: 'Valor Compra', type: 'currency' as const },
    { accessorKey: 'valorTotal', header: 'Valor Total', type: 'currency' as const },
    { accessorKey: 'dataHora', header: 'Data/Hora', type: 'datetime' as const },
];

export default function BalancoMes() {
    const reportRef = useRef<HTMLDivElement>(null);
    const [mesSelecionado, setMesSelecionado] = useState('');
    const [resultado, setResultado] = useState<BalancoRow[] | null>(null);

    const { exportToPDF } = useExportPDF();
    const { exportToExcel } = useExportExcel();

    const handleGerar = () => {
        if (!mesSelecionado) return;
        const [year, month] = mesSelecionado.split('-').map(Number);
        setResultado(buildBalancoMes(year, month));
    };

    const handleExportPDF = () => {
        exportToPDF(reportRef, {
            filename: `balanco-estoque-${mesSelecionado || 'mes'}`,
            title: resultado?.length
                ? `Balanço do Estoque — ${new Date(mesSelecionado + '-01').toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}`
                : 'Balanço do Estoque',
            orientation: 'landscape',
        });
    };

    const handleExportExcel = () => {
        if (!resultado?.length) return;
        exportToExcel(
            resultado as unknown as Record<string, unknown>[],
            COLUMNS_CONFIG,
            `balanco-estoque-${mesSelecionado}`
        );
    };

    const columns = useMemo(() => createColumns<BalancoRow>(COLUMNS_CONFIG), []);

    const dataHoraLabel = resultado?.length && mesSelecionado
        ? formatDateTime(getLastDayOfMonth(
            Number(mesSelecionado.slice(0, 4)),
            Number(mesSelecionado.slice(5, 7))
        ) + 'T23:59:59')
        : null;

    return (
        <ReportContainer
            ref={reportRef}
            title="Balanço do Mês"
            subtitle="Posição de estoque no último dia do mês selecionado"
            onExportPDF={handleExportPDF}
            onExportExcel={resultado?.length ? handleExportExcel : undefined}
        >
            <div className="bg-white border border-[var(--color-border)] rounded-xl p-4 shadow-sm max-w-2xl">
                <div className="flex items-end gap-3 flex-wrap">
                    <div>
                        <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">Mês</label>
                        <input
                            type="month"
                            value={mesSelecionado}
                            onChange={(e) => setMesSelecionado(e.target.value)}
                            className="px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={handleGerar}
                        disabled={!mesSelecionado}
                        className="flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg font-medium text-sm hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                    >
                        <Calendar size={18} />
                        Gerar
                    </button>
                </div>
                {dataHoraLabel && (
                    <p className="mt-3 text-xs text-[var(--color-text-secondary)]">
                        Posição em <strong>{dataHoraLabel}</strong>
                    </p>
                )}
            </div>

            {resultado && (
                <>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                        {resultado.length} itens no balanço
                    </p>
                    <DataTable<BalancoRow>
                        columns={columns}
                        data={resultado}
                        title={`Balanço — ${mesSelecionado ? new Date(mesSelecionado + '-01').toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }) : 'Mês'}`}
                        onExportPDF={handleExportPDF}
                        onExportExcel={handleExportExcel}
                    />
                </>
            )}

            {!resultado && (
                <div className="flex flex-col items-center justify-center py-12 text-center text-[var(--color-text-secondary)]">
                    <FileDown size={48} className="opacity-40 mb-3" />
                    <p className="text-sm">Selecione o mês e clique em <strong>Gerar</strong> para listar o balanço.</p>
                </div>
            )}
        </ReportContainer>
    );
}
