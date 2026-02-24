import { useRef, useMemo } from 'react';
import KPICard from '@/components/charts/KPICard';
import DataTable, { createColumns } from '@/components/tables/DataTable';
import ReportContainer from '@/components/reports/ReportContainer';
import { mockNFSaidasData } from '@/mocks/data';
import { useExportPDF } from '@/hooks/useExportPDF';

type NFSaidaItem = {
    nf: string; data: string; cliente: string; tipo: string;
    valor: number; itens: number; status: string;
};

export default function NFSaidas() {
    const reportRef = useRef<HTMLDivElement>(null);
    const { exportToPDF } = useExportPDF();

    const handleExport = () => {
        exportToPDF(reportRef, { filename: 'nf-saidas', title: 'NF Saídas' });
    };

    const columns = useMemo(() => createColumns<NFSaidaItem>([
        { accessorKey: 'nf', header: 'NF' },
        { accessorKey: 'data', header: 'Data', type: 'date' },
        { accessorKey: 'cliente', header: 'Cliente', width: 200 },
        { accessorKey: 'tipo', header: 'Tipo' },
        { accessorKey: 'valor', header: 'Valor', type: 'currency' },
        { accessorKey: 'itens', header: 'Itens', type: 'number' },
        { accessorKey: 'status', header: 'Status', type: 'status' },
    ]), []);

    return (
        <ReportContainer ref={reportRef} title="NF Saídas" subtitle="Notas fiscais de saída: Venda, Brinde, Remessa" onExportPDF={handleExport}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {mockNFSaidasData.kpis.map((kpi, i) => (
                    <KPICard key={kpi.label} data={kpi} index={i} />
                ))}
            </div>
            <DataTable<NFSaidaItem>
                columns={columns}
                data={mockNFSaidasData.items as NFSaidaItem[]}
                title="Notas de Saída"
                onExportPDF={handleExport}
            />
        </ReportContainer>
    );
}
