import { useRef, useMemo } from 'react';
import KPICard from '@/components/charts/KPICard';
import BarChartComponent from '@/components/charts/BarChart';
import LineChartComponent from '@/components/charts/LineChart';
import PieChartComponent from '@/components/charts/PieChart';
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

    const evolucaoFormatted = useMemo(() => {
        return mockResgatesData.evolucaoDiaria.map((item) => ({
            ...item,
            dia: new Date(item.dia).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
        }));
    }, []);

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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <BarChartComponent title="Resgates por Canal" data={mockResgatesData.resgatesPorCanal} xAxisKey="canal" dataKey="resgates" colorful />
                <LineChartComponent title="Evolução Diária" data={evolucaoFormatted} xAxisKey="dia" series={[{ dataKey: 'resgates', name: 'Resgates', color: '#8B5CF6' }]} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PieChartComponent title="Status dos Pedidos" data={mockResgatesData.statusPedidos} dataKey="value" nameKey="status" />
                <BarChartComponent title="Top 10 Produtos Resgatados" data={mockResgatesData.topProdutosResgatados} xAxisKey="produto" dataKey="resgates" horizontal color="#F97316" />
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
