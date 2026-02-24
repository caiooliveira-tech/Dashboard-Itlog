import { useRef, useMemo } from 'react';
import DataTable, { createColumns } from '@/components/tables/DataTable';
import ReportContainer from '@/components/reports/ReportContainer';
import { mockCampanhasData } from '@/mocks/data';
import { useExportPDF } from '@/hooks/useExportPDF';
import { formatNumber } from '@/utils/formatters';

type CampanhaItem = {
    id: string; nome: string; inicio: string; fim: string;
    status: string; produtos: number; resgates: number;
};

export default function Campanhas() {
    const reportRef = useRef<HTMLDivElement>(null);
    const { exportToPDF } = useExportPDF();

    const handleExport = () => {
        exportToPDF(reportRef, { filename: 'campanhas', title: 'Campanhas' });
    };

    const columns = useMemo(() => createColumns<CampanhaItem>([
        { accessorKey: 'id', header: 'ID' },
        { accessorKey: 'nome', header: 'Campanha', width: 200 },
        { accessorKey: 'inicio', header: 'Início', type: 'date' },
        { accessorKey: 'fim', header: 'Fim', type: 'date' },
        { accessorKey: 'status', header: 'Status', type: 'status' },
        { accessorKey: 'produtos', header: 'Produtos', type: 'number' },
        { accessorKey: 'resgates', header: 'Resgates', type: 'number' },
    ]), []);

    const stats = mockCampanhasData.items;
    const ativas = stats.filter((c) => c.status === 'ativo').length;
    const totalResgates = stats.reduce((acc, c) => acc + c.resgates, 0);

    return (
        <ReportContainer ref={reportRef} title="Campanhas" subtitle="Gerenciamento de campanhas ativas e encerradas" onExportPDF={handleExport}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="kpi-card">
                    <div className="flex-1">
                        <p className="text-xs font-medium text-[var(--color-text-muted)] uppercase">Total Campanhas</p>
                        <p className="text-xl font-bold text-[var(--color-text-primary)]">{stats.length}</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="flex-1">
                        <p className="text-xs font-medium text-[var(--color-text-muted)] uppercase">Campanhas Ativas</p>
                        <p className="text-xl font-bold text-green-600">{ativas}</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="flex-1">
                        <p className="text-xs font-medium text-[var(--color-text-muted)] uppercase">Total Resgates</p>
                        <p className="text-xl font-bold text-[var(--color-text-primary)]">{formatNumber(totalResgates)}</p>
                    </div>
                </div>
            </div>
            <DataTable columns={columns} data={stats as unknown as Record<string, unknown>[]} title="Campanhas" onExportPDF={handleExport} />
        </ReportContainer>
    );
}
