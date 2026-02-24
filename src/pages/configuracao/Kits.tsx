import { useRef, useState, useMemo } from 'react';
import DataTable, { createColumns } from '@/components/tables/DataTable';
import ReportContainer from '@/components/reports/ReportContainer';
import { mockKitsData } from '@/mocks/data';
import { useExportPDF } from '@/hooks/useExportPDF';

type KitItem = {
    id: string; nome: string; tipo: string; componentes: number;
    disponivel: number; montados: number; status: string;
};

const tabs = [
    { id: 'todos', label: 'Todos' },
    { id: 'Estoque Parcial', label: 'Estoque Parcial' },
    { id: 'Troca Automática', label: 'Troca Automática' },
];

export default function Kits() {
    const reportRef = useRef<HTMLDivElement>(null);
    const { exportToPDF } = useExportPDF();
    const [activeTab, setActiveTab] = useState('todos');

    const handleExport = () => {
        exportToPDF(reportRef, { filename: 'kits', title: 'Kits' });
    };

    const filteredData = useMemo(() => {
        if (activeTab === 'todos') return mockKitsData.items;
        return mockKitsData.items.filter((item) => item.tipo === activeTab);
    }, [activeTab]);

    const columns = useMemo(() => createColumns<KitItem>([
        { accessorKey: 'id', header: 'ID' },
        { accessorKey: 'nome', header: 'Kit', width: 220 },
        { accessorKey: 'tipo', header: 'Tipo' },
        { accessorKey: 'componentes', header: 'Componentes', type: 'number' },
        { accessorKey: 'disponivel', header: 'Disponível', type: 'number' },
        { accessorKey: 'montados', header: 'Montados', type: 'number' },
        { accessorKey: 'status', header: 'Status', type: 'status' },
    ]), []);

    return (
        <ReportContainer ref={reportRef} title="Kits" subtitle="Estoque Parcial e Troca Automática" onExportPDF={handleExport}>
            <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
                {tabs.map((tab) => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-white text-[var(--color-primary)] shadow-sm' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >{tab.label}</button>
                ))}
            </div>
            <DataTable columns={columns} data={filteredData as unknown as Record<string, unknown>[]} title="Kits" onExportPDF={handleExport} />
        </ReportContainer>
    );
}
