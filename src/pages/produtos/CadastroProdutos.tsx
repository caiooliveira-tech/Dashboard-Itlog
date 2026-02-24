import { useRef, useState, useMemo } from 'react';
import KPICard from '@/components/charts/KPICard';
import DataTable, { createColumns } from '@/components/tables/DataTable';
import ReportContainer from '@/components/reports/ReportContainer';
import { mockProdutosData } from '@/mocks/data';
import { useExportPDF } from '@/hooks/useExportPDF';

type ProdutoItem = {
    sku: string; nome: string; marca: string; categoria: string;
    custo: number; preco: number; peso: number; altura: number;
    largura: number; comprimento: number; status: string;
};

const tabs = [
    { id: 'completa', label: 'Completa' },
    { id: 'wms', label: 'WMS' },
    { id: 'custos', label: 'Custos' },
    { id: 'precos_campanha', label: 'Preços Campanha' },
    { id: 'dimensoes', label: 'Dimensões' },
];

export default function CadastroProdutos() {
    const reportRef = useRef<HTMLDivElement>(null);
    const { exportToPDF } = useExportPDF();
    const [activeTab, setActiveTab] = useState('completa');

    const handleExport = () => {
        exportToPDF(reportRef, { filename: 'cadastro-produtos', title: 'Cadastro de Produtos', orientation: 'landscape' });
    };

    const columns = useMemo(() => {
        const base = [
            { accessorKey: 'sku', header: 'SKU' },
            { accessorKey: 'nome', header: 'Produto', width: 280 },
            { accessorKey: 'marca', header: 'Marca' },
            { accessorKey: 'categoria', header: 'Categoria' },
        ];

        if (activeTab === 'custos' || activeTab === 'completa' || activeTab === 'precos_campanha') {
            base.push(
                { accessorKey: 'custo', header: 'Custo', type: 'currency' } as any,
                { accessorKey: 'preco', header: 'Preço', type: 'currency' } as any,
            );
        }
        if (activeTab === 'dimensoes' || activeTab === 'wms' || activeTab === 'completa') {
            base.push(
                { accessorKey: 'peso', header: 'Peso (kg)', type: 'number' } as any,
                { accessorKey: 'altura', header: 'Alt (cm)', type: 'number' } as any,
                { accessorKey: 'largura', header: 'Larg (cm)', type: 'number' } as any,
                { accessorKey: 'comprimento', header: 'Comp (cm)', type: 'number' } as any,
            );
        }
        base.push({ accessorKey: 'status', header: 'Status', type: 'status' } as any);
        return createColumns<ProdutoItem>(base);
    }, [activeTab]);

    return (
        <ReportContainer ref={reportRef} title="Cadastro de Produtos" subtitle="Gestão completa do catálogo de produtos" onExportPDF={handleExport}>
            <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
                {tabs.map((tab) => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-white text-[var(--color-primary)] shadow-sm' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >{tab.label}</button>
                ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {mockProdutosData.kpis.map((kpi, i) => (
                    <KPICard key={kpi.label} data={kpi} index={i} />
                ))}
            </div>
            <DataTable<ProdutoItem>
                columns={columns}
                data={mockProdutosData.items as ProdutoItem[]}
                title="Produtos"
                onExportPDF={handleExport}
            />
        </ReportContainer>
    );
}
