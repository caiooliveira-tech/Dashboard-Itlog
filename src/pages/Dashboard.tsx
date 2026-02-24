import { useRef, useMemo } from 'react';
import KPICard from '@/components/charts/KPICard';
import BarChartComponent from '@/components/charts/BarChart';
import LineChartComponent from '@/components/charts/LineChart';
import PieChartComponent from '@/components/charts/PieChart';
import AreaChartComponent from '@/components/charts/AreaChart';
import { mockDashboardData } from '@/mocks/data';
import { useExportPDF } from '@/hooks/useExportPDF';
import ReportContainer from '@/components/reports/ReportContainer';

export default function Dashboard() {
    const reportRef = useRef<HTMLDivElement>(null);
    const { exportToPDF } = useExportPDF();

    const handleExport = () => {
        exportToPDF(reportRef, {
            filename: 'dashboard-itlog',
            title: 'Dashboard Principal - ItLog',
        });
    };

    const pedidosDiariosFormatted = useMemo(() => {
        return mockDashboardData.pedidosDiarios.map((item) => ({
            ...item,
            dia: new Date(item.dia).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
        }));
    }, []);

    return (
        <ReportContainer
            ref={reportRef}
            title="Dashboard"
            subtitle="Visão geral dos indicadores ItLog"
            onExportPDF={handleExport}
        >
            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {mockDashboardData.kpis.map((kpi, i) => (
                    <KPICard key={kpi.label} data={kpi} index={i} />
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LineChartComponent
                    title="Evolução de Faturamento (12 meses)"
                    data={mockDashboardData.faturamentoMensal}
                    xAxisKey="mes"
                    series={[{ dataKey: 'valor', name: 'Faturamento', color: '#3B82F6' }]}
                    formatAsCurrency
                />
                <BarChartComponent
                    title="Top 10 Produtos Vendidos"
                    data={mockDashboardData.topProdutos}
                    xAxisKey="nome"
                    dataKey="quantidade"
                    colorful
                />
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PieChartComponent
                    title="Distribuição por Canal"
                    data={mockDashboardData.distribuicaoCanal}
                    dataKey="value"
                    nameKey="canal"
                />
                <AreaChartComponent
                    title="Pedidos por Dia (últimos 30 dias)"
                    data={pedidosDiariosFormatted}
                    xAxisKey="dia"
                    dataKey="pedidos"
                    color="#8B5CF6"
                />
            </div>
        </ReportContainer>
    );
}
