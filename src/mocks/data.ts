// ============================================================
// MOCK DATA — Comprehensive mock data for all ItLog Dashboard modules
// ============================================================

// Helper to generate date strings
function daysAgo(n: number): string {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d.toISOString().split('T')[0];
}

// ===================== DASHBOARD =====================
export const mockDashboardData = {
    kpis: [
        { label: 'Total Pedidos Hoje', value: 347, format: 'number' as const, icon: 'ShoppingCart', color: 'blue' as const, change: 12.5, changeLabel: 'vs ontem' },
        { label: 'Faturamento do Mês', value: 1847500, format: 'currency' as const, icon: 'DollarSign', color: 'green' as const, change: 8.3, changeLabel: 'vs mês anterior' },
        { label: 'Itens em Estoque', value: 28473, format: 'number' as const, icon: 'Package', color: 'purple' as const, change: -2.1, changeLabel: 'vs semana passada' },
        { label: 'Pedidos Pendentes', value: 56, format: 'number' as const, icon: 'Clock', color: 'yellow' as const, change: -15.4, changeLabel: 'vs ontem' },
    ],
    faturamentoMensal: [
        { mes: 'Mar', valor: 980000 }, { mes: 'Abr', valor: 1120000 }, { mes: 'Mai', valor: 1050000 },
        { mes: 'Jun', valor: 1280000 }, { mes: 'Jul', valor: 1150000 }, { mes: 'Ago', valor: 1320000 },
        { mes: 'Set', valor: 1180000 }, { mes: 'Out', valor: 1450000 }, { mes: 'Nov', valor: 1680000 },
        { mes: 'Dez', valor: 2100000 }, { mes: 'Jan', valor: 1520000 }, { mes: 'Fev', valor: 1847500 },
    ],
    topProdutos: [
        { nome: 'Panettone Bauducco 908g', quantidade: 4520 },
        { nome: 'Kit Tramontina 5pç', quantidade: 3890 },
        { nome: 'Ingresso Cinemark', quantidade: 3450 },
        { nome: 'Echo Dot Amazon', quantidade: 2980 },
        { nome: 'Câmera Intelbras WiFi', quantidade: 2650 },
        { nome: 'Caixa Bombom Nestlé', quantidade: 2340 },
        { nome: 'Fone JBL Tune', quantidade: 2120 },
        { nome: 'Kit Ferramentas Bosch', quantidade: 1890 },
        { nome: 'Smart Band Xiaomi', quantidade: 1650 },
        { nome: 'Cafeteira Nespresso', quantidade: 1420 },
    ],
    distribuicaoCanal: [
        { canal: 'Cinemark', value: 35 },
        { canal: 'Amazon', value: 28 },
        { canal: 'Intelbras', value: 18 },
        { canal: 'Direto', value: 12 },
        { canal: 'Outros', value: 7 },
    ],
    pedidosDiarios: Array.from({ length: 30 }, (_, i) => ({
        dia: daysAgo(29 - i),
        pedidos: Math.floor(Math.random() * 200) + 250,
    })),
};

// ===================== ESTOQUE =====================
export const mockEstoqueData = {
    kpis: [
        { label: 'Total SKUs Ativos', value: 2847, format: 'number' as const, icon: 'Package', color: 'blue' as const, change: 3.2, changeLabel: 'novos SKUs' },
        { label: 'Valor em Estoque', value: 12500000, format: 'currency' as const, icon: 'DollarSign', color: 'green' as const, change: 5.7, changeLabel: 'vs mês anterior' },
        { label: 'Itens Críticos', value: 23, format: 'number' as const, icon: 'AlertTriangle', color: 'red' as const, change: -8.0, changeLabel: 'vs semana anterior' },
        { label: 'Próx. Vencimento', value: 45, format: 'number' as const, icon: 'Calendar', color: 'yellow' as const, change: 12.0, changeLabel: 'próximos 30 dias' },
    ],
    estoquePorMarca: [
        { marca: 'Tramontina', quantidade: 4500 }, { marca: 'Cinemark', quantidade: 3800 },
        { marca: 'Bauducco', quantidade: 3200 }, { marca: 'Nestlé', quantidade: 2900 },
        { marca: 'Intelbras', quantidade: 2500 }, { marca: 'JBL', quantidade: 2100 },
        { marca: 'Bosch', quantidade: 1800 }, { marca: 'Xiaomi', quantidade: 1500 },
        { marca: 'Amazon', quantidade: 1200 }, { marca: 'Nespresso', quantidade: 950 },
    ],
    distribuicaoStatus: [
        { status: 'Normal', value: 2500, fill: '#22C55E' },
        { status: 'Crítico', value: 23, fill: '#EF4444' },
        { status: 'Sem Estoque', value: 324, fill: '#94A3B8' },
    ],
    evolucaoEstoque: [
        { mes: 'Set', valor: 10200000 }, { mes: 'Out', valor: 10800000 },
        { mes: 'Nov', valor: 11500000 }, { mes: 'Dez', valor: 13200000 },
        { mes: 'Jan', valor: 12100000 }, { mes: 'Fev', valor: 12500000 },
    ],
    divergencias: [
        { produto: 'Panettone 908g', divergencia: 45 }, { produto: 'Kit Tramontina', divergencia: 32 },
        { produto: 'Echo Dot', divergencia: 28 }, { produto: 'Câmera Intelbras', divergencia: 22 },
        { produto: 'Fone JBL', divergencia: 18 },
    ],
    items: [
        { sku: '37640X', nome: 'BAUDUCCO - PANETTONE TRADICIONAL 908G', referencia: 'A1-01', tipo: 'Normal', quantidade: 150, ncm: '1905.20.90', ean: '7891152506457', dataValidade: '2026-03-15', comprador: 'Carlos Mendes', unidade: 'UN', valorUnitario: 45.90, valorTotal: 6885.00, ultimaAlteracao: '2026-02-18T14:32:00', dataInclusao: '2025-09-10T09:15:00' },
        { sku: '28451B', nome: 'TRAMONTINA - KIT FACAS 5 PEÇAS', referencia: 'B2-04', tipo: '999999', quantidade: 230, ncm: '8211.91.00', ean: '7891112345678', dataValidade: '2028-12-31', comprador: 'Ana Paula Silva', unidade: 'KIT', valorUnitario: 89.90, valorTotal: 20677.00, ultimaAlteracao: '2026-02-17T10:20:00', dataInclusao: '2025-08-22T11:30:00' },
        { sku: '19283C', nome: 'INTELBRAS - CÂMERA WIFI IM5 SC', referencia: 'C3-12', tipo: 'Normal', quantidade: 5, ncm: '8525.80.29', ean: '4716461234567', dataValidade: '2027-06-20', comprador: 'Roberto Alves', unidade: 'UN', valorUnitario: 299.90, valorTotal: 1499.50, ultimaAlteracao: '2026-02-18T16:45:00', dataInclusao: '2025-11-05T14:00:00' },
        { sku: '45671D', nome: 'JBL - FONE TUNE 520BT', referencia: 'D1-08', tipo: '999999', quantidade: 0, ncm: '8518.30.00', ean: '6925281998765', dataValidade: '2028-01-10', comprador: 'Fernanda Costa', unidade: 'UN', valorUnitario: 249.90, valorTotal: 0, ultimaAlteracao: '2026-02-15T08:10:00', dataInclusao: '2025-10-18T16:45:00' },
        { sku: '67823E', nome: 'NESTLÉ - CAIXA BOMBOM 400G', referencia: 'A3-02', tipo: 'Normal', quantidade: 890, ncm: '1806.90.00', ean: '7891000315903', dataValidade: '2026-04-30', comprador: 'Carlos Mendes', unidade: 'CX', valorUnitario: 22.50, valorTotal: 20025.00, ultimaAlteracao: '2026-02-19T09:00:00', dataInclusao: '2025-07-14T10:30:00' },
        { sku: '34512F', nome: 'AMAZON - ECHO DOT 5ª GERAÇÃO', referencia: 'E2-06', tipo: '999999', quantidade: 12, ncm: '8518.40.00', ean: '0840268944376', dataValidade: '2029-12-31', comprador: 'Ana Paula Silva', unidade: 'UN', valorUnitario: 349.90, valorTotal: 4198.80, ultimaAlteracao: '2026-02-16T11:25:00', dataInclusao: '2025-12-01T08:00:00' },
        { sku: '90874G', nome: 'BOSCH - KIT FERRAMENTAS 100PÇ', referencia: 'F1-03', tipo: 'Normal', quantidade: 340, ncm: '8205.59.00', ean: '3165140512367', dataValidade: '2030-01-01', comprador: 'Roberto Alves', unidade: 'KIT', valorUnitario: 189.90, valorTotal: 64566.00, ultimaAlteracao: '2026-02-14T13:50:00', dataInclusao: '2025-06-20T15:20:00' },
        { sku: '12345H', nome: 'XIAOMI - SMART BAND 8', referencia: 'G2-10', tipo: '999999', quantidade: 78, ncm: '9102.12.00', ean: '6934177789012', dataValidade: '2028-03-15', comprador: 'Fernanda Costa', unidade: 'UN', valorUnitario: 199.90, valorTotal: 15592.20, ultimaAlteracao: '2026-02-18T07:30:00', dataInclusao: '2025-10-03T09:45:00' },
        { sku: '56789I', nome: 'CINEMARK - INGRESSO 2D INTEIRA', referencia: 'H1-01', tipo: 'Normal', quantidade: 2500, ncm: '4911.99.00', ean: '7899876543210', dataValidade: '2026-12-31', comprador: 'Carlos Mendes', unidade: 'UN', valorUnitario: 32.00, valorTotal: 80000.00, ultimaAlteracao: '2026-02-19T10:15:00', dataInclusao: '2025-05-01T08:00:00' },
        { sku: '11223J', nome: 'NESPRESSO - CÁPSULAS VARIETY 50UN', referencia: 'I3-05', tipo: '999999', quantidade: 420, ncm: '0901.21.00', ean: '7630039615420', dataValidade: '2026-08-20', comprador: 'Ana Paula Silva', unidade: 'CX', valorUnitario: 129.90, valorTotal: 54558.00, ultimaAlteracao: '2026-02-17T15:40:00', dataInclusao: '2025-08-10T12:00:00' },
        { sku: '44556K', nome: 'SONY - HEADSET PS5 PULSE 3D', referencia: 'J1-07', tipo: 'Normal', quantidade: 3, ncm: '8518.30.00', ean: '7118461556789', dataValidade: '2028-05-10', comprador: 'Roberto Alves', unidade: 'UN', valorUnitario: 499.90, valorTotal: 1499.70, ultimaAlteracao: '2026-02-13T17:00:00', dataInclusao: '2025-11-25T10:10:00' },
        { sku: '77889L', nome: 'LOGITECH - MOUSE MX MASTER 3S', referencia: 'K2-09', tipo: '999999', quantidade: 0, ncm: '8471.60.52', ean: '5099206099845', dataValidade: '2029-01-15', comprador: 'Fernanda Costa', unidade: 'UN', valorUnitario: 599.90, valorTotal: 0, ultimaAlteracao: '2026-02-10T09:20:00', dataInclusao: '2025-09-30T14:30:00' },
    ],
};

// ===================== HISTÓRICO DE MOVIMENTAÇÕES =====================
export const mockHistoricoMovimentacoesData = {
    kpis: [
        { label: 'Total Entradas', value: 4523, format: 'number' as const, icon: 'ArrowDownLeft', color: 'green' as const, change: 8.5, changeLabel: 'vs mês anterior' },
        { label: 'Total Saídas', value: 3891, format: 'number' as const, icon: 'ArrowUpRight', color: 'blue' as const, change: 12.3, changeLabel: 'vs mês anterior' },
        { label: 'Saldo Líquido', value: 632, format: 'number' as const, icon: 'TrendingUp', color: 'purple' as const, change: 3.1, changeLabel: 'positivo' },
        { label: 'Movimentações Hoje', value: 47, format: 'number' as const, icon: 'RefreshCw', color: 'orange' as const, change: 15.0, changeLabel: 'vs ontem' },
    ],
    movimentacoesMensais: [
        { mes: 'Set', entradas: 3200, saidas: 2800 }, { mes: 'Out', entradas: 3600, saidas: 3100 },
        { mes: 'Nov', entradas: 4100, saidas: 3500 }, { mes: 'Dez', entradas: 5200, saidas: 4800 },
        { mes: 'Jan', entradas: 3800, saidas: 3400 }, { mes: 'Fev', entradas: 4523, saidas: 3891 },
    ],
    tipoMovimentacao: [
        { tipo: 'Entrada (Compra)', value: 45, fill: '#22C55E' },
        { tipo: 'Saída (Venda)', value: 30, fill: '#3B82F6' },
        { tipo: 'Transferência', value: 12, fill: '#8B5CF6' },
        { tipo: 'Ajuste', value: 8, fill: '#EAB308' },
        { tipo: 'Devolução', value: 5, fill: '#EF4444' },
    ],
    items: [
        { id: 'MOV-001001', sku: '37640X', nomeProduto: 'BAUDUCCO - PANETTONE TRADICIONAL 908G', data: '2026-02-19T10:30:00', tipo: 'Entrada', quantidade: 200, saldoAnterior: 150, saldoAtual: 350, responsavel: 'Carlos Mendes', motivo: 'Compra - NF Entrada', documentoRef: 'OC-2026-0456', notaFiscal: '001.234.890', lote: 'LOT-2026-0089', observacao: 'Reposição de estoque para Páscoa' },
        { id: 'MOV-001002', sku: '37640X', nomeProduto: 'BAUDUCCO - PANETTONE TRADICIONAL 908G', data: '2026-02-18T16:45:00', tipo: 'Saída', quantidade: -50, saldoAnterior: 200, saldoAtual: 150, responsavel: 'Fernanda Costa', motivo: 'Venda - Pedido RSG', documentoRef: 'RSG-001300', notaFiscal: '000.125.510', lote: 'LOT-2025-0234', observacao: '' },
        { id: 'MOV-001003', sku: '28451B', nomeProduto: 'TRAMONTINA - KIT FACAS 5 PEÇAS', data: '2026-02-18T14:20:00', tipo: 'Entrada', quantidade: 100, saldoAnterior: 130, saldoAtual: 230, responsavel: 'Ana Paula Silva', motivo: 'Compra - NF Entrada', documentoRef: 'OC-2026-0451', notaFiscal: '001.234.885', lote: 'LOT-2026-0088', observacao: 'Lote novo do fornecedor' },
        { id: 'MOV-001004', sku: '19283C', nomeProduto: 'INTELBRAS - CÂMERA WIFI IM5 SC', data: '2026-02-18T11:00:00', tipo: 'Saída', quantidade: -15, saldoAnterior: 20, saldoAtual: 5, responsavel: 'Roberto Alves', motivo: 'Venda - Pedido RSG', documentoRef: 'RSG-001298', notaFiscal: '000.125.508', lote: 'LOT-2025-0180', observacao: 'Estoque atingiu nível crítico' },
        { id: 'MOV-001005', sku: '67823E', nomeProduto: 'NESTLÉ - CAIXA BOMBOM 400G', data: '2026-02-18T09:30:00', tipo: 'Ajuste', quantidade: -10, saldoAnterior: 900, saldoAtual: 890, responsavel: 'Carlos Mendes', motivo: 'Ajuste de inventário', documentoRef: 'INV-2026-012', notaFiscal: '', lote: 'LOT-2025-0150', observacao: 'Divergência identificada na contagem' },
        { id: 'MOV-001006', sku: '45671D', nomeProduto: 'JBL - FONE TUNE 520BT', data: '2026-02-17T16:00:00', tipo: 'Saída', quantidade: -8, saldoAnterior: 8, saldoAtual: 0, responsavel: 'Fernanda Costa', motivo: 'Venda - Pedido RSG', documentoRef: 'RSG-001290', notaFiscal: '000.125.502', lote: 'LOT-2025-0200', observacao: 'Produto zerado — aguardando reposição' },
        { id: 'MOV-001007', sku: '34512F', nomeProduto: 'AMAZON - ECHO DOT 5ª GERAÇÃO', data: '2026-02-17T14:10:00', tipo: 'Devolução', quantidade: 2, saldoAnterior: 10, saldoAtual: 12, responsavel: 'Ana Paula Silva', motivo: 'Devolução de cliente', documentoRef: 'DEV-2026-0034', notaFiscal: '000.125.498', lote: 'LOT-2025-0210', observacao: 'Produto devolvido lacrado' },
        { id: 'MOV-001008', sku: '90874G', nomeProduto: 'BOSCH - KIT FERRAMENTAS 100PÇ', data: '2026-02-17T10:45:00', tipo: 'Transferência', quantidade: -20, saldoAnterior: 360, saldoAtual: 340, responsavel: 'Roberto Alves', motivo: 'Transferência entre CDs', documentoRef: 'TRF-2026-0015', notaFiscal: '000.125.495', lote: 'LOT-2025-0120', observacao: 'Transferência para CD Curitiba' },
        { id: 'MOV-001009', sku: '12345H', nomeProduto: 'XIAOMI - SMART BAND 8', data: '2026-02-16T15:30:00', tipo: 'Entrada', quantidade: 50, saldoAnterior: 28, saldoAtual: 78, responsavel: 'Fernanda Costa', motivo: 'Compra - NF Entrada', documentoRef: 'OC-2026-0445', notaFiscal: '001.234.878', lote: 'LOT-2026-0085', observacao: '' },
        { id: 'MOV-001010', sku: '56789I', nomeProduto: 'CINEMARK - INGRESSO 2D INTEIRA', data: '2026-02-16T11:20:00', tipo: 'Saída', quantidade: -300, saldoAnterior: 2800, saldoAtual: 2500, responsavel: 'Carlos Mendes', motivo: 'Venda - Pedido Campanha', documentoRef: 'CMP-003-LOT45', notaFiscal: '000.125.490', lote: 'LOT-2026-0080', observacao: 'Programa Fidelidade — lote de ingressos' },
        { id: 'MOV-001011', sku: '11223J', nomeProduto: 'NESPRESSO - CÁPSULAS VARIETY 50UN', data: '2026-02-15T13:00:00', tipo: 'Entrada', quantidade: 150, saldoAnterior: 270, saldoAtual: 420, responsavel: 'Ana Paula Silva', motivo: 'Compra - NF Entrada', documentoRef: 'OC-2026-0440', notaFiscal: '001.234.872', lote: 'LOT-2026-0082', observacao: 'Reposição programada' },
        { id: 'MOV-001012', sku: '44556K', nomeProduto: 'SONY - HEADSET PS5 PULSE 3D', data: '2026-02-15T09:10:00', tipo: 'Saída', quantidade: -2, saldoAnterior: 5, saldoAtual: 3, responsavel: 'Roberto Alves', motivo: 'Venda - Pedido RSG', documentoRef: 'RSG-001285', notaFiscal: '000.125.488', lote: 'LOT-2025-0190', observacao: '' },
        { id: 'MOV-001013', sku: '77889L', nomeProduto: 'LOGITECH - MOUSE MX MASTER 3S', data: '2026-02-14T17:40:00', tipo: 'Saída', quantidade: -4, saldoAnterior: 4, saldoAtual: 0, responsavel: 'Fernanda Costa', motivo: 'Venda - Pedido RSG', documentoRef: 'RSG-001280', notaFiscal: '000.125.485', lote: 'LOT-2025-0175', observacao: 'Produto zerado — sem previsão de reposição' },
        { id: 'MOV-001014', sku: '37640X', nomeProduto: 'BAUDUCCO - PANETTONE TRADICIONAL 908G', data: '2026-02-14T08:00:00', tipo: 'Entrada', quantidade: 100, saldoAnterior: 100, saldoAtual: 200, responsavel: 'Carlos Mendes', motivo: 'Compra - NF Entrada', documentoRef: 'OC-2026-0438', notaFiscal: '001.234.868', lote: 'LOT-2026-0078', observacao: '' },
        { id: 'MOV-001015', sku: '28451B', nomeProduto: 'TRAMONTINA - KIT FACAS 5 PEÇAS', data: '2026-02-13T14:50:00', tipo: 'Ajuste', quantidade: 5, saldoAnterior: 125, saldoAtual: 130, responsavel: 'Ana Paula Silva', motivo: 'Ajuste de inventário', documentoRef: 'INV-2026-010', notaFiscal: '', lote: 'LOT-2025-0165', observacao: 'Unidades encontradas na recontagem' },
    ],
};

// ===================== FATURAMENTO =====================
export const mockFaturamentoData = {
    kpis: [
        { label: 'Faturamento Total', value: 1847500, format: 'currency' as const, icon: 'DollarSign', color: 'green' as const, change: 8.3, changeLabel: 'vs mês anterior' },
        { label: 'NFs Emitidas', value: 1243, format: 'number' as const, icon: 'FileText', color: 'blue' as const, change: 5.1, changeLabel: 'vs mês anterior' },
        { label: 'Ticket Médio', value: 1486.32, format: 'currency' as const, icon: 'TrendingUp', color: 'purple' as const, change: 3.0, changeLabel: 'vs mês anterior' },
        { label: 'NFs Canceladas', value: 18, format: 'number' as const, icon: 'XCircle', color: 'red' as const, change: -22.0, changeLabel: 'redução' },
    ],
    faturamentoDiario: Array.from({ length: 28 }, (_, i) => ({
        dia: daysAgo(27 - i),
        valor: Math.floor(Math.random() * 80000) + 40000,
    })),
    faturamentoCampanha: [
        { campanha: 'Natal 2025', valor: 520000 }, { campanha: 'Black Friday', valor: 380000 },
        { campanha: 'Programa Fidelidade', valor: 290000 }, { campanha: 'Incentivo Q1', valor: 245000 },
        { campanha: 'Promo Verão', valor: 198000 }, { campanha: 'Outros', valor: 214500 },
    ],
    distribuicaoCFOP: [
        { cfop: '5.102 - Venda', value: 62 }, { cfop: '6.102 - Interestadual', value: 22 },
        { cfop: '5.910 - Brinde', value: 10 }, { cfop: '5.949 - Remessa', value: 6 },
    ],
    comparativoMensal: [
        { mes: 'Jan', atual: 1520000, anterior: 1380000 }, { mes: 'Fev', atual: 1847500, anterior: 1420000 },
        { mes: 'Mar', atual: 0, anterior: 1550000 }, { mes: 'Abr', atual: 0, anterior: 1280000 },
        { mes: 'Mai', atual: 0, anterior: 1350000 }, { mes: 'Jun', atual: 0, anterior: 1480000 },
    ],
    items: [
        { nf: '000.125.487', data: '2026-02-18', cliente: 'Cinemark Brasil', campanha: 'Programa Fidelidade', valor: 45800, cfop: '5.102', status: 'autorizada', uf: 'SP' },
        { nf: '000.125.488', data: '2026-02-18', cliente: 'Amazon BR', campanha: 'Incentivo Q1', valor: 32500, cfop: '6.102', status: 'autorizada', uf: 'AM' },
        { nf: '000.125.489', data: '2026-02-17', cliente: 'Intelbras SA', campanha: 'Natal 2025', valor: 18900, cfop: '5.102', status: 'cancelada', uf: 'SC' },
        { nf: '000.125.490', data: '2026-02-17', cliente: 'Distribuidora XYZ', campanha: 'Promo Verão', valor: 67200, cfop: '5.102', status: 'autorizada', uf: 'RJ' },
        { nf: '000.125.491', data: '2026-02-16', cliente: 'Loja ABC Ltda', campanha: 'Black Friday', valor: 12450, cfop: '5.910', status: 'pendente', uf: 'MG' },
        { nf: '000.125.492', data: '2026-02-16', cliente: 'Tech Solutions', campanha: 'Incentivo Q1', valor: 89300, cfop: '6.102', status: 'autorizada', uf: 'PR' },
        { nf: '000.125.493', data: '2026-02-15', cliente: 'Mega Imports', campanha: 'Natal 2025', valor: 23400, cfop: '5.949', status: 'autorizada', uf: 'SP' },
        { nf: '000.125.494', data: '2026-02-15', cliente: 'Rede Confort', campanha: 'Programa Fidelidade', valor: 56700, cfop: '5.102', status: 'autorizada', uf: 'BA' },
    ],
};

// ===================== NOTAS FISCAIS =====================
export const mockNFEntradasData = {
    kpis: [
        { label: 'NFs Recebidas', value: 456, format: 'number' as const, icon: 'ArrowDownLeft', color: 'blue' as const, change: 4.2, changeLabel: 'vs mês anterior' },
        { label: 'Valor Total Entradas', value: 3250000, format: 'currency' as const, icon: 'DollarSign', color: 'green' as const, change: 6.8, changeLabel: 'vs mês anterior' },
        { label: 'Devoluções', value: 34, format: 'number' as const, icon: 'RotateCcw', color: 'yellow' as const, change: -12.0, changeLabel: 'redução' },
        { label: 'Pendentes', value: 8, format: 'number' as const, icon: 'Clock', color: 'red' as const, change: -33.0, changeLabel: 'redução' },
    ],
    items: [
        { nf: '001.234.567', data: '2026-02-18', fornecedor: 'Bauducco SA', tipo: 'Compra', valor: 125000, itens: 48, status: 'autorizada' },
        { nf: '001.234.568', data: '2026-02-17', fornecedor: 'Tramontina', tipo: 'Compra', valor: 89500, itens: 120, status: 'autorizada' },
        { nf: '001.234.569', data: '2026-02-17', fornecedor: 'Nestlé Brasil', tipo: 'Devolução', valor: 5600, itens: 12, status: 'autorizada' },
        { nf: '001.234.570', data: '2026-02-16', fornecedor: 'CD São Paulo', tipo: 'Transferência', valor: 234000, itens: 350, status: 'pendente' },
        { nf: '001.234.571', data: '2026-02-16', fornecedor: 'JBL Electronics', tipo: 'Compra', valor: 67800, itens: 85, status: 'autorizada' },
        { nf: '001.234.572', data: '2026-02-15', fornecedor: 'Intelbras SA', tipo: 'Compra', valor: 156000, itens: 200, status: 'autorizada' },
    ],
};

export const mockNFSaidasData = {
    kpis: [
        { label: 'NFs Emitidas', value: 1243, format: 'number' as const, icon: 'ArrowUpRight', color: 'blue' as const, change: 5.1, changeLabel: 'vs mês anterior' },
        { label: 'Valor Total Saídas', value: 1847500, format: 'currency' as const, icon: 'DollarSign', color: 'green' as const, change: 8.3, changeLabel: 'vs mês anterior' },
        { label: 'Brindes', value: 89, format: 'number' as const, icon: 'Gift', color: 'purple' as const, change: 15.0, changeLabel: 'vs mês anterior' },
        { label: 'Remessas', value: 42, format: 'number' as const, icon: 'Truck', color: 'orange' as const, change: 2.4, changeLabel: 'vs mês anterior' },
    ],
    items: [
        { nf: '000.125.487', data: '2026-02-18', cliente: 'Cinemark Brasil', tipo: 'Venda', valor: 45800, itens: 32, status: 'autorizada' },
        { nf: '000.125.488', data: '2026-02-18', cliente: 'Amazon BR', tipo: 'Venda', valor: 32500, itens: 18, status: 'autorizada' },
        { nf: '000.125.489', data: '2026-02-17', cliente: 'Promo Natal', tipo: 'Brinde', valor: 8900, itens: 50, status: 'autorizada' },
        { nf: '000.125.490', data: '2026-02-17', cliente: 'CD Curitiba', tipo: 'Remessa', valor: 67200, itens: 45, status: 'autorizada' },
        { nf: '000.125.491', data: '2026-02-16', cliente: 'Loja ABC', tipo: 'Venda', valor: 12450, itens: 8, status: 'pendente' },
    ],
};

// ===================== PEDIDOS =====================
export const mockResgatesData = {
    kpis: [
        { label: 'Total de Resgates', value: 8934, format: 'number' as const, icon: 'Gift', color: 'blue' as const, change: 12.5, changeLabel: 'vs mês anterior' },
        { label: 'Resgates Entregues', value: 7845, format: 'number' as const, icon: 'CheckCircle', color: 'green' as const, change: 14.2, changeLabel: 'vs mês anterior' },
        { label: 'Resgates Pendentes', value: 567, format: 'number' as const, icon: 'Clock', color: 'yellow' as const, change: -8.3, changeLabel: 'redução' },
        { label: 'Taxa de Conversão', value: 87.8, format: 'percentage' as const, icon: 'TrendingUp', color: 'purple' as const, change: 2.1, changeLabel: 'vs mês anterior' },
    ],
    resgatesPorCanal: [
        { canal: 'Cinemark', resgates: 3120 }, { canal: 'Amazon', resgates: 2480 },
        { canal: 'Intelbras', resgates: 1650 }, { canal: 'Direto', resgates: 1084 },
        { canal: 'Outros', resgates: 600 },
    ],
    evolucaoDiaria: Array.from({ length: 30 }, (_, i) => ({
        dia: daysAgo(29 - i),
        resgates: Math.floor(Math.random() * 150) + 200,
    })),
    statusPedidos: [
        { status: 'Entregue', value: 7845, fill: '#22C55E' },
        { status: 'Processando', value: 522, fill: '#3B82F6' },
        { status: 'Pendente', value: 567, fill: '#EAB308' },
    ],
    topProdutosResgatados: [
        { produto: 'Ingresso Cinemark 2D', resgates: 2840 },
        { produto: 'Echo Dot 5ª Gen', resgates: 1560 },
        { produto: 'Kit Facas Tramontina', resgates: 1230 },
        { produto: 'Câmera Intelbras WiFi', resgates: 980 },
        { produto: 'Fone JBL Tune 520BT', resgates: 870 },
    ],
    items: [
        { id: 'RSG-001245', data: '2026-02-18', cliente: 'João Silva', canal: 'Cinemark', produto: 'Ingresso 2D Inteira', quantidade: 2, valor: 64, status: 'entregue', uf: 'SP' },
        { id: 'RSG-001246', data: '2026-02-18', cliente: 'Maria Souza', canal: 'Amazon', produto: 'Echo Dot 5ª Gen', quantidade: 1, valor: 349.9, status: 'processando', uf: 'RJ' },
        { id: 'RSG-001247', data: '2026-02-17', cliente: 'Pedro Santos', canal: 'Intelbras', produto: 'Câmera WiFi IM5', quantidade: 1, valor: 299.9, status: 'pendente', uf: 'SC' },
        { id: 'RSG-001248', data: '2026-02-17', cliente: 'Ana Costa', canal: 'Cinemark', produto: 'Combo Pipoca + Refri', quantidade: 1, valor: 42, status: 'entregue', uf: 'MG' },
        { id: 'RSG-001249', data: '2026-02-16', cliente: 'Lucas Oliveira', canal: 'Amazon', produto: 'Smart Band Xiaomi 8', quantidade: 1, valor: 199.9, status: 'cancelado', uf: 'PR' },
        { id: 'RSG-001250', data: '2026-02-16', cliente: 'Fernanda Lima', canal: 'Direto', produto: 'Kit Ferramentas Bosch', quantidade: 1, valor: 189.9, status: 'entregue', uf: 'BA' },
        { id: 'RSG-001251', data: '2026-02-15', cliente: 'Ricardo Mendes', canal: 'Cinemark', produto: 'Ingresso 3D', quantidade: 4, valor: 176, status: 'entregue', uf: 'SP' },
        { id: 'RSG-001252', data: '2026-02-15', cliente: 'Camila Rocha', canal: 'Intelbras', produto: 'DVR 8 Canais', quantidade: 1, valor: 899.9, status: 'processando', uf: 'GO' },
    ],
};

export const mockProcessamentoData = {
    kpis: [
        { label: 'Total Processados', value: 5623, format: 'number' as const, icon: 'RefreshCw', color: 'blue' as const, change: 7.8, changeLabel: 'vs mês anterior' },
        { label: 'Importações', value: 3412, format: 'number' as const, icon: 'ArrowDownLeft', color: 'green' as const, change: 9.2, changeLabel: 'vs mês anterior' },
        { label: 'Exportações', value: 2211, format: 'number' as const, icon: 'ArrowUpRight', color: 'purple' as const, change: 5.8, changeLabel: 'vs mês anterior' },
        { label: 'Em Erro', value: 14, format: 'number' as const, icon: 'AlertTriangle', color: 'red' as const, change: -42.0, changeLabel: 'redução' },
    ],
    items: [
        { id: 'PRC-8901', data: '2026-02-18', tipo: 'Importação', origem: 'API Cinemark', registros: 245, status: 'processado', duracao: '2min 34s' },
        { id: 'PRC-8902', data: '2026-02-18', tipo: 'Exportação', destino: 'SAP', registros: 180, status: 'processado', duracao: '1min 12s' },
        { id: 'PRC-8903', data: '2026-02-17', tipo: 'Importação', origem: 'API Amazon', registros: 567, status: 'erro', duracao: '0min 45s' },
        { id: 'PRC-8904', data: '2026-02-17', tipo: 'Exportação', destino: 'WMS', registros: 890, status: 'processado', duracao: '3min 56s' },
        { id: 'PRC-8905', data: '2026-02-16', tipo: 'Importação', origem: 'Planilha Manual', registros: 34, status: 'pendente', duracao: '-' },
    ],
};

// ===================== PRODUTOS =====================
export const mockProdutosData = {
    kpis: [
        { label: 'Total Produtos', value: 3456, format: 'number' as const, icon: 'Tag', color: 'blue' as const, change: 2.5, changeLabel: 'novos cadastros' },
        { label: 'Produtos Ativos', value: 2847, format: 'number' as const, icon: 'CheckCircle', color: 'green' as const, change: 1.8, changeLabel: 'vs mês anterior' },
        { label: 'Custo Médio', value: 125.4, format: 'currency' as const, icon: 'DollarSign', color: 'purple' as const, change: -3.2, changeLabel: 'redução' },
        { label: 'Sem Preço', value: 67, format: 'number' as const, icon: 'AlertTriangle', color: 'red' as const, change: -15.0, changeLabel: 'redução' },
    ],
    items: [
        { sku: '37640X', nome: 'BAUDUCCO - PANETTONE TRADICIONAL 908G', marca: 'Bauducco', categoria: 'Alimentos', custo: 28.5, preco: 45.9, peso: 0.908, altura: 15, largura: 15, comprimento: 15, status: 'ativo' },
        { sku: '28451B', nome: 'TRAMONTINA - KIT FACAS 5 PEÇAS', marca: 'Tramontina', categoria: 'Utensílios', custo: 52.3, preco: 89.9, peso: 1.2, altura: 8, largura: 35, comprimento: 12, status: 'ativo' },
        { sku: '19283C', nome: 'INTELBRAS - CÂMERA WIFI IM5 SC', marca: 'Intelbras', categoria: 'Tecnologia', custo: 175.0, preco: 299.9, peso: 0.35, altura: 12, largura: 8, comprimento: 8, status: 'ativo' },
        { sku: '45671D', nome: 'JBL - FONE TUNE 520BT', marca: 'JBL', categoria: 'Tecnologia', custo: 145.0, preco: 249.9, peso: 0.22, altura: 18, largura: 17, comprimento: 7, status: 'inativo' },
        { sku: '67823E', nome: 'NESTLÉ - CAIXA BOMBOM 400G', marca: 'Nestlé', categoria: 'Alimentos', custo: 13.5, preco: 22.5, peso: 0.4, altura: 5, largura: 22, comprimento: 18, status: 'ativo' },
        { sku: '34512F', nome: 'AMAZON - ECHO DOT 5ª GERAÇÃO', marca: 'Amazon', categoria: 'Tecnologia', custo: 210.0, preco: 349.9, peso: 0.304, altura: 8.9, largura: 10, comprimento: 10, status: 'ativo' },
        { sku: '90874G', nome: 'BOSCH - KIT FERRAMENTAS 100PÇ', marca: 'Bosch', categoria: 'Ferramentas', custo: 112.0, preco: 189.9, peso: 3.5, altura: 12, largura: 45, comprimento: 30, status: 'ativo' },
        { sku: '12345H', nome: 'XIAOMI - SMART BAND 8', marca: 'Xiaomi', categoria: 'Tecnologia', custo: 115.0, preco: 199.9, peso: 0.027, altura: 4.8, largura: 2.2, comprimento: 1.2, status: 'ativo' },
    ],
};

export const mockAnaliseVendasData = {
    kpis: [
        { label: 'Total Vendido', value: 2345600, format: 'currency' as const, icon: 'TrendingUp', color: 'green' as const, change: 11.2, changeLabel: 'vs mês anterior' },
        { label: 'Unidades Vendidas', value: 18934, format: 'number' as const, icon: 'ShoppingCart', color: 'blue' as const, change: 8.7, changeLabel: 'vs mês anterior' },
        { label: 'Média Diária', value: 83771, format: 'currency' as const, icon: 'BarChart3', color: 'purple' as const, change: 4.2, changeLabel: 'vs mês anterior' },
        { label: 'Ticket Médio', value: 123.85, format: 'currency' as const, icon: 'Receipt', color: 'orange' as const, change: 2.3, changeLabel: 'vs mês anterior' },
    ],
    mediasMensais: [
        { mes: 'Set', vendas: 1480000 }, { mes: 'Out', vendas: 1620000 },
        { mes: 'Nov', vendas: 1890000 }, { mes: 'Dez', vendas: 2560000 },
        { mes: 'Jan', vendas: 1950000 }, { mes: 'Fev', vendas: 2345600 },
    ],
    items: [
        { sku: '37640X', nome: 'Panettone 908g', mediaQtd: 540, mediaValor: 24786, tendencia: 'alta' },
        { sku: '56789I', nome: 'Ingresso Cinemark', mediaQtd: 1200, mediaValor: 38400, tendencia: 'estavel' },
        { sku: '28451B', nome: 'Kit Facas Tramontina', mediaQtd: 380, mediaValor: 34162, tendencia: 'alta' },
        { sku: '34512F', nome: 'Echo Dot 5ª Gen', mediaQtd: 290, mediaValor: 101471, tendencia: 'alta' },
        { sku: '19283C', nome: 'Câmera Intelbras WiFi', mediaQtd: 210, mediaValor: 62979, tendencia: 'baixa' },
    ],
};

// ===================== CONFIGURAÇÃO =====================
export const mockCampanhasData = {
    items: [
        { id: 'CMP-001', nome: 'Natal 2025', inicio: '2025-11-15', fim: '2025-12-31', status: 'ativo', produtos: 145, resgates: 3420 },
        { id: 'CMP-002', nome: 'Black Friday', inicio: '2025-11-20', fim: '2025-11-30', status: 'encerrado', produtos: 89, resgates: 5670 },
        { id: 'CMP-003', nome: 'Programa Fidelidade', inicio: '2025-01-01', fim: '2026-12-31', status: 'ativo', produtos: 234, resgates: 12890 },
        { id: 'CMP-004', nome: 'Incentivo Q1 2026', inicio: '2026-01-01', fim: '2026-03-31', status: 'ativo', produtos: 67, resgates: 2340 },
        { id: 'CMP-005', nome: 'Promo Verão', inicio: '2026-01-15', fim: '2026-03-15', status: 'ativo', produtos: 42, resgates: 1890 },
        { id: 'CMP-006', nome: 'Dia das Mães 2026', inicio: '2026-04-15', fim: '2026-05-12', status: 'planejado', produtos: 0, resgates: 0 },
    ],
};

export const mockLojasCuponsData = {
    items: [
        { id: 'LJ-001', nome: 'Loja Virtual SP', tipo: 'Virtual', cuponsAtivos: 23, cuponsUsados: 1567, desconto: '10%', status: 'ativo' },
        { id: 'LJ-002', nome: 'Loja Cinemark SP', tipo: 'Física', cuponsAtivos: 45, cuponsUsados: 3240, desconto: '15%', status: 'ativo' },
        { id: 'LJ-003', nome: 'E-commerce Amazon', tipo: 'Virtual', cuponsAtivos: 12, cuponsUsados: 890, desconto: '5%', status: 'ativo' },
        { id: 'LJ-004', nome: 'Pop-up Natal', tipo: 'Temporária', cuponsAtivos: 0, cuponsUsados: 2340, desconto: '20%', status: 'encerrado' },
        { id: 'LJ-005', nome: 'Loja Intelbras SC', tipo: 'Física', cuponsAtivos: 8, cuponsUsados: 456, desconto: '12%', status: 'ativo' },
    ],
};

export const mockKitsData = {
    items: [
        { id: 'KIT-001', nome: 'Kit Churrasco Premium', tipo: 'Estoque Parcial', componentes: 5, disponivel: 120, montados: 45, status: 'ativo' },
        { id: 'KIT-002', nome: 'Kit Cinema Experience', tipo: 'Troca Automática', componentes: 3, disponivel: 350, montados: 200, status: 'ativo' },
        { id: 'KIT-003', nome: 'Kit Home Office', tipo: 'Estoque Parcial', componentes: 4, disponivel: 0, montados: 80, status: 'sem_estoque' },
        { id: 'KIT-004', nome: 'Kit Café Gourmet', tipo: 'Troca Automática', componentes: 6, disponivel: 89, montados: 340, status: 'ativo' },
        { id: 'KIT-005', nome: 'Kit Presente Natal', tipo: 'Estoque Parcial', componentes: 8, disponivel: 15, montados: 1200, status: 'critico' },
    ],
};
