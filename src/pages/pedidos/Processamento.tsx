import { useRef, useMemo } from 'react';
import KPICard from '@/components/charts/KPICard';
import DataTable, { createColumns } from '@/components/tables/DataTable';
import ReportContainer from '@/components/reports/ReportContainer';
import { mockProcessamentoData } from '@/mocks/data';
import { useExportPDF } from '@/hooks/useExportPDF';

type ProcessamentoItem = {
    id: string; data: string; tipo: string; origem?: string; destino?: string;
    registros: number; status: string; duracao: string;
};

export default function Processamento() {
    const reportRef = useRef<HTMLDivElement>(null);
    const { exportToPDF } = useExportPDF();

    const handleExport = () => {
        exportToPDF(reportRef, { filename: 'processamento-pedidos', title: 'Processamento de Pedidos' });
    };

    const columns = useMemo(() => createColumns<ProcessamentoItem>([
        { accessorKey: 'id', header: 'ID' },
        { accessorKey: 'data', header: 'Data', type: 'date' },
        { accessorKey: 'tipo', header: 'Tipo' },
        { accessorKey: 'origem', header: 'Origem/Destino', width: 180 },
        { accessorKey: 'registros', header: 'Registros', type: 'number' },
        { accessorKey: 'status', header: 'Status', type: 'status' },
        { accessorKey: 'duracao', header: 'Duração' },
    ]), []);

    return (
        <ReportContainer ref={reportRef} title="Processamento de Pedidos" subtitle="Importações e exportações de pedidos" onExportPDF={handleExport}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {mockProcessamentoData.kpis.map((kpi, i) => (
                    <KPICard key={kpi.label} data={kpi} index={i} />
                ))}
            </div>
            <DataTable<ProcessamentoItem>
                columns={columns}
                data={mockProcessamentoData.items as ProcessamentoItem[]}
                title="Processamentos"
                onExportPDF={handleExport}
            />
        </ReportContainer>
    );
}
