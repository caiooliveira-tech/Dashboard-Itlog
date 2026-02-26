import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';

// Lazy-loaded pages
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const ListarEstoque = lazy(() => import('@/pages/estoque/ListarEstoque'));
const HistoricoMovimentacoes = lazy(() => import('@/pages/estoque/HistoricoMovimentacoes'));
const BalancoMes = lazy(() => import('@/pages/estoque/BalancoMes'));
const FaturamentoUnificado = lazy(() => import('@/pages/faturamento/FaturamentoUnificado'));
const NFEntradas = lazy(() => import('@/pages/notas-fiscais/NFEntradas'));
const NFSaidas = lazy(() => import('@/pages/notas-fiscais/NFSaidas'));
const ResgatesUnificado = lazy(() => import('@/pages/pedidos/ResgatesUnificado'));
const Processamento = lazy(() => import('@/pages/pedidos/Processamento'));
const CadastroProdutos = lazy(() => import('@/pages/produtos/CadastroProdutos'));
const AnaliseVendas = lazy(() => import('@/pages/produtos/AnaliseVendas'));
const Campanhas = lazy(() => import('@/pages/configuracao/Campanhas'));
const LojasCupons = lazy(() => import('@/pages/configuracao/LojasCupons'));
const Kits = lazy(() => import('@/pages/configuracao/Kits'));

function PageLoader() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-3 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
        <span className="text-sm text-[var(--color-text-secondary)]">Carregando...</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/estoque/listar" element={<ListarEstoque />} />
            <Route path="/estoque/historico" element={<HistoricoMovimentacoes />} />
            <Route path="/estoque/balanco" element={<BalancoMes />} />
            <Route path="/faturamento/unificado" element={<FaturamentoUnificado />} />
            <Route path="/notas-fiscais/entradas" element={<NFEntradas />} />
            <Route path="/notas-fiscais/saidas" element={<NFSaidas />} />
            <Route path="/pedidos/resgates" element={<ResgatesUnificado />} />
            <Route path="/pedidos/processamento" element={<Processamento />} />
            <Route path="/produtos/cadastro" element={<CadastroProdutos />} />
            <Route path="/produtos/analise-vendas" element={<AnaliseVendas />} />
            <Route path="/configuracao/campanhas" element={<Campanhas />} />
            <Route path="/configuracao/lojas-cupons" element={<LojasCupons />} />
            <Route path="/configuracao/kits" element={<Kits />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
