import { useRef, useMemo } from 'react';
import DataTable, { createColumns } from '@/components/tables/DataTable';
import ReportContainer from '@/components/reports/ReportContainer';
import { mockLojasCuponsData } from '@/mocks/data';
import { useExportPDF } from '@/hooks/useExportPDF';

type LojaItem = {
    id: string; nome: string; tipo: string; cuponsAtivos: number;
    cuponsUsados: number; desconto: string; status: string;
};

export default function LojasCupons() {
    const reportRef = useRef<HTMLDivElement>(null);
    const { exportToPDF } = useExportPDF();

    const handleExport = () => {
        exportToPDF(reportRef, { filename: 'lojas-cupons', title: 'Lojas e Cupons' });
    };

    const columns = useMemo(() => createColumns<LojaItem>([
        { accessorKey: 'id', header: 'ID' },
        { accessorKey: 'nome', header: 'Loja', width: 200 },
        { accessorKey: 'tipo', header: 'Tipo' },
        { accessorKey: 'cuponsAtivos', header: 'Cupons Ativos', type: 'number' },
        { accessorKey: 'cuponsUsados', header: 'Usados', type: 'number' },
        { accessorKey: 'desconto', header: 'Desconto' },
        { accessorKey: 'status', header: 'Status', type: 'status' },
    ]), []);

    return (
        <ReportContainer ref={reportRef} title="Lojas e Cupons" subtitle="Gerenciamento de lojas e cupons de desconto" onExportPDF={handleExport}>
            <DataTable columns={columns} data={mockLojasCuponsData.items as unknown as Record<string, unknown>[]} title="Lojas e Cupons" onExportPDF={handleExport} />
        </ReportContainer>
    );
}
