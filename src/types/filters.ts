export interface DateRange {
    inicio: Date;
    fim: Date;
}

export interface EstoqueFilters {
    periodo: DateRange;
    tipoVisao: 'posicao_atual' | 'fechamento_mensal' | 'divergencias' | 'validade' | 'ocorrencias';
    categoriaEstoque: 'normal' | 'especial_999999' | 'todos';
    marca: string[];
    status: 'com_estoque' | 'sem_estoque' | 'critico' | 'todos';
    validade: 'vencido' | 'proximo_30' | 'proximo_60' | 'proximo_90' | 'ok' | 'todos';
}

export interface FaturamentoFilters {
    periodo: DateRange;
    nivelDetalhe: 'resumido' | 'por_campanha' | 'detalhado' | 'status_nfe';
    campanha: string[];
    statusNFe: 'autorizada' | 'cancelada' | 'pendente' | 'todas';
    cfop: string[];
    cliente: string[];
    ufDestino: string[];
}

export interface NFFilters {
    periodo: DateRange;
    tipo: string;
    fornecedor: string[];
    status: string;
}

export interface ResgatesFilters {
    periodo: DateRange;
    canal: 'cinemark' | 'amazon' | 'intelbras' | 'todos';
    status: 'pendente' | 'processando' | 'entregue' | 'cancelado' | 'todos';
    tipoResgate: 'padrao' | 'voucher' | 'todos';
    uf: string[];
    campanha: string[];
}

export interface ProcessamentoFilters {
    periodo: DateRange;
    tipo: 'importacao' | 'exportacao' | 'todos';
    status: 'pendente' | 'processado' | 'erro' | 'todos';
}

export interface ProdutosFilters {
    visao: 'completa' | 'wms' | 'custos' | 'precos_campanha' | 'dimensoes';
    marca: string[];
    categoria: string[];
    status: 'ativo' | 'inativo' | 'todos';
}

export interface ActiveFilters {
    [reportId: string]: {
        [filterId: string]: unknown;
    };
}

export interface SavedFilter {
    id: string;
    name: string;
    reportId: string;
    filters: Record<string, unknown>;
    createdAt: Date;
    isDefault?: boolean;
}
