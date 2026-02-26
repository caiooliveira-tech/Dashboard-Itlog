import { useRef, useMemo } from 'react';
import KPICard from '@/components/charts/KPICard';
import DataTable, { createColumns } from '@/components/tables/DataTable';
import ReportContainer from '@/components/reports/ReportContainer';
import { mockResgatesData } from '@/mocks/data';
import { useExportPDF } from '@/hooks/useExportPDF';

type ResgateItem = {
    id: string; data: string; cliente: string; canal: string;
    produto: string; quantidade: number; valor: number; status: string; uf: string;
};

export default function ResgatesUnificado() {
    const reportRef = useRef<HTMLDivElement>(null);
    const { exportToPDF } = useExportPDF();

    const handleExport = () => {
        exportToPDF(reportRef, { filename: 'resgates-unificado', title: 'Resgates Unificado', orientation: 'landscape' });
    };

    const columns = useMemo(() => createColumns<ResgateItem>([
        { accessorKey: 'id', header: 'ID' },
        { accessorKey: 'data', header: 'Data', type: 'date' },
        { accessorKey: 'cliente', header: 'Cliente', width: 160 },
        { accessorKey: 'canal', header: 'Canal' },
        { accessorKey: 'produto', header: 'Produto', width: 200 },
        { accessorKey: 'quantidade', header: 'Qtd', type: 'number' },
        { accessorKey: 'valor', header: 'Valor', type: 'currency' },
        { accessorKey: 'status', header: 'Status', type: 'status' },
        { accessorKey: 'uf', header: 'UF' },
    ]), []);

    return (
        <ReportContainer ref={reportRef} title="Resgates Unificado" subtitle="Resgates por canal: Cinemark, Amazon, Intelbras" onExportPDF={handleExport}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {mockResgatesData.kpis.map((kpi, i) => (
                    <KPICard key={kpi.label} data={kpi} index={i} />
                ))}
            </div>
            <DataTable<ResgateItem>
                columns={columns}
                data={mockResgatesData.items as ResgateItem[]}
                title="Resgates"
                onExportPDF={handleExport}
            />
        </ReportContainer>
    );
}
