import { useRef, useMemo } from 'react';
import KPICard from '@/components/charts/KPICard';
import LineChartComponent from '@/components/charts/LineChart';
import DataTable, { createColumns } from '@/components/tables/DataTable';
import ReportContainer from '@/components/reports/ReportContainer';
import { mockAnaliseVendasData } from '@/mocks/data';
import { useExportPDF } from '@/hooks/useExportPDF';

type AnaliseItem = {
    sku: string; nome: string; mediaQtd: number; mediaValor: number; tendencia: string;
};

export default function AnaliseVendas() {
    const reportRef = useRef<HTMLDivElement>(null);
    const { exportToPDF } = useExportPDF();

    const handleExport = () => {
        exportToPDF(reportRef, { filename: 'analise-vendas', title: 'Análise de Vendas' });
    };

    const columns = useMemo(() => createColumns<AnaliseItem>([
        { accessorKey: 'sku', header: 'SKU' },
        { accessorKey: 'nome', header: 'Produto', width: 220 },
        { accessorKey: 'mediaQtd', header: 'Média Qtd', type: 'number' },
        { accessorKey: 'mediaValor', header: 'Média Valor', type: 'currency' },
        { accessorKey: 'tendencia', header: 'Tendência', type: 'status' },
    ]), []);

    return (
        <ReportContainer ref={reportRef} title="Análise de Vendas" subtitle="Médias mensais e tendências de vendas" onExportPDF={handleExport}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {mockAnaliseVendasData.kpis.map((kpi, i) => (
                    <KPICard key={kpi.label} data={kpi} index={i} />
                ))}
            </div>
            <LineChartComponent
                title="Vendas Mensais"
                data={mockAnaliseVendasData.mediasMensais}
                xAxisKey="mes"
                series={[{ dataKey: 'vendas', name: 'Vendas', color: '#22C55E' }]}
                formatAsCurrency
            />
            <DataTable<AnaliseItem>
                columns={columns}
                data={mockAnaliseVendasData.items as AnaliseItem[]}
                title="Análise por Produto"
                onExportPDF={handleExport}
            />
        </ReportContainer>
    );
}
