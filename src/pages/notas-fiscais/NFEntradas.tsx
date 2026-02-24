import { useRef, useMemo } from 'react';
import KPICard from '@/components/charts/KPICard';
import DataTable, { createColumns } from '@/components/tables/DataTable';
import ReportContainer from '@/components/reports/ReportContainer';
import { mockNFEntradasData } from '@/mocks/data';
import { useExportPDF } from '@/hooks/useExportPDF';

type NFEntradaItem = {
    nf: string; data: string; fornecedor: string; tipo: string;
    valor: number; itens: number; status: string;
};

export default function NFEntradas() {
    const reportRef = useRef<HTMLDivElement>(null);
    const { exportToPDF } = useExportPDF();

    const handleExport = () => {
        exportToPDF(reportRef, { filename: 'nf-entradas', title: 'NF Entradas' });
    };

    const columns = useMemo(() => createColumns<NFEntradaItem>([
        { accessorKey: 'nf', header: 'NF' },
        { accessorKey: 'data', header: 'Data', type: 'date' },
        { accessorKey: 'fornecedor', header: 'Fornecedor', width: 200 },
        { accessorKey: 'tipo', header: 'Tipo' },
        { accessorKey: 'valor', header: 'Valor', type: 'currency' },
        { accessorKey: 'itens', header: 'Itens', type: 'number' },
        { accessorKey: 'status', header: 'Status', type: 'status' },
    ]), []);

    return (
        <ReportContainer ref={reportRef} title="NF Entradas" subtitle="Notas fiscais de entrada: Compra, Devolução, Transferência" onExportPDF={handleExport}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {mockNFEntradasData.kpis.map((kpi, i) => (
                    <KPICard key={kpi.label} data={kpi} index={i} />
                ))}
            </div>
            <DataTable columns={columns} data={mockNFEntradasData.items as unknown as Record<string, unknown>[]} title="Notas de Entrada" onExportPDF={handleExport} />
        </ReportContainer>
    );
}
