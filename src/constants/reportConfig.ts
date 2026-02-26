import type { ModuleConfig } from '@/types/reports';

export const MODULES: ModuleConfig[] = [
    {
        id: 'estoque',
        label: 'Estoque',
        icon: 'Package',
        path: '/estoque',
        children: [
            { id: 'listar-estoque', label: 'Listar Estoque', path: '/estoque/listar', icon: 'Boxes' },
            { id: 'balanco-mes', label: 'Balanço do Mês', path: '/estoque/balanco', icon: 'Calendar' },
            { id: 'historico-movimentacoes', label: 'Histórico de Movimentações', path: '/estoque/historico', icon: 'History' },
        ],
    },
    {
        id: 'faturamento',
        label: 'Faturamento',
        icon: 'DollarSign',
        path: '/faturamento',
        children: [
            { id: 'faturamento-unificado', label: 'Relatório Faturamento', path: '/faturamento/unificado', icon: 'Receipt' },
        ],
    },
    {
        id: 'notas_fiscais',
        label: 'Notas Fiscais',
        icon: 'FileText',
        path: '/notas-fiscais',
        children: [
            { id: 'nf-entradas', label: 'NF Entradas', path: '/notas-fiscais/entradas', icon: 'ArrowDownLeft' },
            { id: 'nf-saidas', label: 'NF Saídas', path: '/notas-fiscais/saidas', icon: 'ArrowUpRight' },
        ],
    },
    {
        id: 'pedidos',
        label: 'Pedidos',
        icon: 'ShoppingCart',
        path: '/pedidos',
        children: [
            { id: 'resgates', label: 'Resgates Unificado', path: '/pedidos/resgates', icon: 'Gift' },
            { id: 'processamento', label: 'Processamento', path: '/pedidos/processamento', icon: 'RefreshCw' },
        ],
    },
    {
        id: 'produtos',
        label: 'Produtos',
        icon: 'Tag',
        path: '/produtos',
        children: [
            { id: 'cadastro-produtos', label: 'Cadastro de Produtos', path: '/produtos/cadastro', icon: 'ClipboardList' },
            { id: 'analise-vendas', label: 'Análise de Vendas', path: '/produtos/analise-vendas', icon: 'TrendingUp' },
        ],
    },
    {
        id: 'configuracao',
        label: 'Configuração',
        icon: 'Settings',
        path: '/configuracao',
        children: [
            { id: 'campanhas', label: 'Campanhas', path: '/configuracao/campanhas', icon: 'Megaphone' },
            { id: 'lojas-cupons', label: 'Lojas e Cupons', path: '/configuracao/lojas-cupons', icon: 'Store' },
            { id: 'kits', label: 'Kits', path: '/configuracao/kits', icon: 'Layers' },
        ],
    },
];
