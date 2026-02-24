import React, { useState, useMemo } from 'react';

// === MOCK DATA ===
const mockData = [
  { nf: 1288554, chave: '35260105563343000188550010012885541669758928', dataEmissao: '2026-01-13', status: 'AUTORIZADA', cfop: '6949', natureza: 'REMESSA DE BRINDE', valorNota: 0, campanha: 'LATAM - GOPOINTS', destinatario: 'CARLOS SILVA', cpfCnpj: '123.456.789-00', uf: 'SP', sku: '37640X', valorProduto: 45.9, valorFrete: 12.5, valorPedido: 58.4, pedidoParceiro: '67492625', tipoRegistro: 'resgate' },
  { nf: 1271682, chave: '35251205563343000188550010012716821648405447', dataEmissao: '2025-12-23', status: 'AUTORIZADA', cfop: '5405', natureza: 'VENDA MERCADORIA', valorNota: 618.6, campanha: 'BI WORLDWIDE - VENDAS', destinatario: 'MARIA SANTOS', cpfCnpj: '987.654.321-00', uf: 'RJ', sku: '36799X', valorProduto: 580.0, valorFrete: 38.6, valorPedido: 618.6, pedidoParceiro: '67218932', tipoRegistro: 'resgate' },
  { nf: 1284154, chave: '35260105563343000188550010012841541669758928', dataEmissao: '2026-01-09', status: 'AUTORIZADA', cfop: '6911', natureza: 'REMESSA DE BRINDE', valorNota: 1.0, campanha: 'FAMILHÃO - MERCEARIA VENDA', destinatario: 'ALAIDE MAGALHAES', cpfCnpj: '111.222.333-44', uf: 'PA', sku: '22774X', valorProduto: 1.0, valorFrete: 0, valorPedido: 100, pedidoParceiro: '9012603910', tipoRegistro: 'resgate' },
  { nf: 1272036, chave: '35251205563343000188550010012720361648405447', dataEmissao: '2025-12-23', status: 'CANCELADA', cfop: '6949', natureza: 'REMESSA DE BRINDE', valorNota: 0, campanha: 'DIGI NESTLÉ - TO PODENDO', destinatario: 'HELBERT JUNIOR', cpfCnpj: '555.666.777-88', uf: 'MG', sku: '38001X', valorProduto: 89.9, valorFrete: 15.0, valorPedido: 104.9, pedidoParceiro: '3451037628', tipoRegistro: 'resgate' },
  { nf: 1284280, chave: '35260105563343000188550010012842801887743642', dataEmissao: '2026-01-09', status: 'AUTORIZADA', cfop: '5911', natureza: 'REMESSA DE BRINDE', valorNota: 1.0, campanha: 'FAMILHÃO - MERCEARIA VENDA', destinatario: 'MARIA GORETE TAVARES', cpfCnpj: '222.333.444-55', uf: 'MA', sku: '22777X', valorProduto: 1.0, valorFrete: 59.57, valorPedido: 100, pedidoParceiro: '9012603888', tipoRegistro: 'resgate' },
  { nf: 1285001, chave: '35260105563343000188550010012850011234567890', dataEmissao: '2026-01-10', status: 'AUTORIZADA', cfop: '5102', natureza: 'VENDA MERCADORIA', valorNota: 342.5, campanha: 'CINEMARK - VENDAS', destinatario: 'JOÃO PEDRO LIMA', cpfCnpj: '333.444.555-66', uf: 'SP', sku: '40120X', valorProduto: 320.0, valorFrete: 22.5, valorPedido: 342.5, pedidoParceiro: 'CIN-20260110', tipoRegistro: 'resgate' },
  { nf: 1285102, chave: '35260105563343000188550010012851021234567891', dataEmissao: '2026-01-10', status: 'AUTORIZADA', cfop: '6108', natureza: 'VENDA MERCADORIA', valorNota: 155.0, campanha: 'VTEX - LL LOYALTY', destinatario: 'ANA BEATRIZ COSTA', cpfCnpj: '444.555.666-77', uf: 'PR', sku: '37457X', valorProduto: 140.0, valorFrete: 15.0, valorPedido: 155.0, pedidoParceiro: 'LLL-B0E20BBC', tipoRegistro: 'resgate' },
  { nf: 1285200, chave: '35260105563343000188550010012852001234567892', dataEmissao: '2026-01-11', status: 'AUTORIZADA', cfop: '6949', natureza: 'REMESSA DE PRÊMIO', valorNota: 0, campanha: 'INTELBRAS PONTUA - REMESSA', destinatario: 'ROBERTO FERNANDES', cpfCnpj: '555.666.777-88', uf: 'SC', sku: '41003X', valorProduto: 250.0, valorFrete: 0, valorPedido: 250.0, pedidoParceiro: 'INT-78899', tipoRegistro: 'resgate' },
];

const campanhas = [...new Set(mockData.map((d) => d.campanha))].sort() as string[];
const ufs = [...new Set(mockData.map((d) => d.uf))].sort() as string[];
const cfops = [...new Set(mockData.map((d) => d.cfop))].sort() as string[];
const statusList = ['AUTORIZADA', 'CANCELADA', 'TRANSMITIR'];

// === ICONS ===
const FilterIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></svg>;
const ChevronDown = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>;
const ChevronRight = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>;
const XIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>;
const SearchIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>;
const TableIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>;
const BarChartIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20V10M18 20V4M6 20v-4"/></svg>;

const formatCurrency = (v: number | null | undefined) => v != null ? `R$ ${Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : '—';

type MockRow = typeof mockData[0];

// === DROPDOWN FILTER ===
function MultiSelect({ label, options, selected, onChange }: { label: string; options: string[]; selected: string[]; onChange: (v: string[]) => void }) {
  const [open, setOpen] = useState(false);
  const toggle = (val: string) => {
    onChange(selected.includes(val) ? selected.filter((s) => s !== val) : [...selected, val]);
  };
  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(!open)}
        type="button"
        style={{
          display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px',
          background: selected.length > 0 ? '#EEF2FF' : '#fff',
          border: selected.length > 0 ? '1.5px solid #6366F1' : '1px solid #D1D5DB',
          borderRadius: 8, fontSize: 13, color: '#374151', cursor: 'pointer', minWidth: 120,
          fontFamily: "'DM Sans', sans-serif", transition: 'all 0.15s',
        }}
      >
        <span style={{ flex: 1, textAlign: 'left', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {selected.length === 0 ? label : `${label} (${selected.length})`}
        </span>
        <ChevronDown />
      </button>
      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 90 }} aria-hidden="true" />
          <div
            style={{
              position: 'absolute', top: 'calc(100% + 4px)', left: 0, zIndex: 100, minWidth: 220,
              background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, boxShadow: '0 10px 40px rgba(0,0,0,0.12)',
              maxHeight: 260, overflowY: 'auto', padding: 4,
            }}
          >
            {options.map((opt) => (
              <label
                key={opt}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', borderRadius: 6,
                  cursor: 'pointer', fontSize: 13, color: '#374151', fontFamily: "'DM Sans', sans-serif",
                  background: selected.includes(opt) ? '#F5F3FF' : 'transparent',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = selected.includes(opt) ? '#EDE9FE' : '#F9FAFB'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = selected.includes(opt) ? '#F5F3FF' : 'transparent'; }}
              >
                <input type="checkbox" checked={selected.includes(opt)} onChange={() => toggle(opt)} style={{ accentColor: '#6366F1', width: 15, height: 15 }} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{opt}</span>
              </label>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// === EXPANDABLE ROW DETAIL ===
function DetailRow({ label, value, mono, highlight }: { label: string; value: string | number | null | undefined; mono?: boolean; highlight?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', fontSize: 12.5, fontFamily: "'DM Sans', sans-serif" }}>
      <span style={{ color: '#64748B' }}>{label}</span>
      <span
        style={{
          color: highlight ? '#6366F1' : '#1E293B', fontWeight: highlight ? 700 : 500,
          fontFamily: mono ? "'JetBrains Mono', monospace" : "'DM Sans', sans-serif",
          fontSize: mono ? 10.5 : 12.5, maxWidth: mono ? 280 : 'auto',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}
      >
        {value ?? '—'}
      </span>
    </div>
  );
}

function RowDetail({ row }: { row: MockRow }) {
  return (
    <tr>
      <td colSpan={8} style={{ padding: 0 }}>
        <div
          style={{
            background: 'linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%)',
            padding: '16px 24px', borderBottom: '2px solid #E2E8F0',
            animation: 'slideDown 0.2s ease-out',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#6366F1', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>Identificação</div>
              <DetailRow label="Chave de Acesso" value={row.chave} mono />
              <DetailRow label="CPF/CNPJ" value={row.cpfCnpj} />
              <DetailRow label="Pedido Parceiro" value={row.pedidoParceiro} />
              <DetailRow label="Tipo Registro" value={row.tipoRegistro} />
            </div>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#6366F1', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>Operação</div>
              <DetailRow label="Natureza" value={row.natureza} />
              <DetailRow label="SKU" value={row.sku} />
              <DetailRow label="Campanha" value={row.campanha} />
            </div>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#6366F1', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>Valores Detalhados</div>
              <DetailRow label="Valor Produto" value={formatCurrency(row.valorProduto)} />
              <DetailRow label="Valor Frete" value={formatCurrency(row.valorFrete)} />
              <DetailRow label="Valor Pedido" value={formatCurrency(row.valorPedido)} />
              <DetailRow label="Valor Nota" value={formatCurrency(row.valorNota)} highlight />
            </div>
          </div>
        </div>
      </td>
    </tr>
  );
}

// === KPI CARD ===
function KpiCard({ label, value, sub, color }: { label: string; value: string | number; sub?: string; color?: string }) {
  return (
    <div
      style={{
        background: '#fff', borderRadius: 12, padding: '16px 20px',
        border: '1px solid #E5E7EB', flex: 1, minWidth: 160,
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
      }}
    >
      <div style={{ fontSize: 11, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 800, color: color || '#1E293B', marginTop: 4, fontFamily: "'DM Sans', sans-serif" }}>{value}</div>
      {sub && <div style={{ fontSize: 11.5, color: '#64748B', marginTop: 2, fontFamily: "'DM Sans', sans-serif" }}>{sub}</div>}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, { bg: string; text: string; dot: string }> = {
    AUTORIZADA: { bg: '#ECFDF5', text: '#065F46', dot: '#10B981' },
    CANCELADA: { bg: '#FEF2F2', text: '#991B1B', dot: '#EF4444' },
    TRANSMITIR: { bg: '#FFFBEB', text: '#92400E', dot: '#F59E0B' },
  };
  const c = colors[status] ?? colors.TRANSMITIR;
  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px',
        borderRadius: 20, fontSize: 11.5, fontWeight: 600, background: c.bg, color: c.text,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.dot }} />
      {status}
    </span>
  );
}

// === MAIN ===
const opCols = [
  { key: 'expand', label: '', w: 40 },
  { key: 'nf', label: 'Nº NF', w: 90 },
  { key: 'dataEmissao', label: 'Emissão', w: 95 },
  { key: 'status', label: 'Status', w: 100 },
  { key: 'destinatario', label: 'Destinatário', w: null as number | null },
  { key: 'campanha', label: 'Campanha', w: 200 },
  { key: 'uf', label: 'UF', w: 45 },
  { key: 'valorNota', label: 'Valor NF', w: 110 },
];

const gerCols = [
  { key: 'campanha', label: 'Campanha', w: null as number | null },
  { key: 'qtd', label: 'Qtd NFs', w: 80 },
  { key: 'autorizadas', label: 'Autorizadas', w: 100 },
  { key: 'canceladas', label: 'Canceladas', w: 100 },
  { key: 'valorNotas', label: 'Valor Notas', w: 130 },
  { key: 'valorPedidos', label: 'Valor Pedidos', w: 130 },
];

export default function FaturamentoUnificado() {
  const [activeView, setActiveView] = useState<'operacional' | 'gerencial'>('operacional');
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [showFilters, setShowFilters] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string[]>([]);
  const [filterCampanha, setFilterCampanha] = useState<string[]>([]);
  const [filterUf, setFilterUf] = useState<string[]>([]);
  const [filterCfop, setFilterCfop] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return mockData.filter((d) => {
      if (filterStatus.length && !filterStatus.includes(d.status)) return false;
      if (filterCampanha.length && !filterCampanha.includes(d.campanha)) return false;
      if (filterUf.length && !filterUf.includes(d.uf)) return false;
      if (filterCfop.length && !filterCfop.includes(d.cfop)) return false;
      if (searchTerm) {
        const s = searchTerm.toLowerCase();
        return d.destinatario.toLowerCase().includes(s) || String(d.nf).includes(s) || d.campanha.toLowerCase().includes(s);
      }
      return true;
    });
  }, [filterStatus, filterCampanha, filterUf, filterCfop, searchTerm]);

  const activeFilters = filterStatus.length + filterCampanha.length + filterUf.length + filterCfop.length + (searchTerm ? 1 : 0);

  const clearFilters = () => {
    setFilterStatus([]);
    setFilterCampanha([]);
    setFilterUf([]);
    setFilterCfop([]);
    setSearchTerm('');
  };

  const totals = useMemo(
    () => ({
      notas: filtered.length,
      valorNotas: filtered.reduce((a, d) => a + (d.valorNota || 0), 0),
      valorPedidos: filtered.reduce((a, d) => a + (d.valorPedido || 0), 0),
      autorizadas: filtered.filter((d) => d.status === 'AUTORIZADA').length,
      canceladas: filtered.filter((d) => d.status === 'CANCELADA').length,
    }),
    [filtered]
  );

  const gerData = useMemo(() => {
    const map: Record<string, { campanha: string; qtd: number; autorizadas: number; canceladas: number; valorNotas: number; valorPedidos: number }> = {};
    filtered.forEach((d) => {
      if (!map[d.campanha]) map[d.campanha] = { campanha: d.campanha, qtd: 0, autorizadas: 0, canceladas: 0, valorNotas: 0, valorPedidos: 0 };
      map[d.campanha].qtd++;
      if (d.status === 'AUTORIZADA') map[d.campanha].autorizadas++;
      if (d.status === 'CANCELADA') map[d.campanha].canceladas++;
      map[d.campanha].valorNotas += d.valorNota || 0;
      map[d.campanha].valorPedidos += d.valorPedido || 0;
    });
    return Object.values(map).sort((a, b) => b.valorPedidos - a.valorPedidos);
  }, [filtered]);

  return (
    <div
      style={{
        minHeight: '100%',
        background: 'linear-gradient(180deg, #F8FAFC 0%, #EEF2FF 100%)',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
        @keyframes slideDown { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        table { border-collapse: collapse; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 3px; }
      `}</style>

      {/* HEADER */}
      <div
        style={{
          background: '#fff',
          borderBottom: '1px solid #E2E8F0',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 20,
          borderRadius: 12,
          border: '1px solid #E5E7EB',
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: '#0F172A', letterSpacing: -0.5 }}>Relatório Faturamento</h1>
          <p style={{ margin: '2px 0 0', fontSize: 13, color: '#64748B' }}>Relatório unificado — Notas Fiscais, Campanhas e Valores</p>
        </div>
        <div style={{ display: 'flex', gap: 2, background: '#F1F5F9', borderRadius: 10, padding: 3 }}>
          {[
            { id: 'operacional' as const, label: 'Visão Operacional', icon: <TableIcon /> },
            { id: 'gerencial' as const, label: 'Visão Gerencial', icon: <BarChartIcon /> },
          ].map((v) => (
            <button
              key={v.id}
              onClick={() => setActiveView(v.id)}
              type="button"
              style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px',
                border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif", transition: 'all 0.15s',
                background: activeView === v.id ? '#fff' : 'transparent',
                color: activeView === v.id ? '#4F46E5' : '#64748B',
                boxShadow: activeView === v.id ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
              }}
            >
              {v.icon}
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '0 0 20px' }}>
        {/* KPIs */}
        <div style={{ display: 'flex', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>
          <KpiCard label="Total de NFs" value={totals.notas.toLocaleString('pt-BR')} sub={`${totals.autorizadas} autorizadas`} color="#1E293B" />
          <KpiCard label="Valor Notas" value={formatCurrency(totals.valorNotas)} color="#4F46E5" />
          <KpiCard label="Valor Pedidos" value={formatCurrency(totals.valorPedidos)} color="#0891B2" />
          <KpiCard label="Canceladas" value={totals.canceladas} sub={totals.notas > 0 ? `${((totals.canceladas / totals.notas) * 100).toFixed(1)}% do total` : '—'} color={totals.canceladas > 0 ? '#DC2626' : '#64748B'} />
        </div>

        {/* FILTER BAR */}
        <div
          style={{
            background: '#fff',
            borderRadius: 12,
            border: '1px solid #E5E7EB',
            marginBottom: 20,
            overflow: 'hidden',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 16px',
              borderBottom: showFilters ? '1px solid #F1F5F9' : 'none',
            }}
          >
            <button
              onClick={() => setShowFilters(!showFilters)}
              type="button"
              style={{
                display: 'flex', alignItems: 'center', gap: 6, background: 'none',
                border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600,
                color: '#374151', fontFamily: "'DM Sans', sans-serif",
              }}
            >
              <FilterIcon />
              Filtros
              {activeFilters > 0 && (
                <span
                  style={{
                    background: '#6366F1', color: '#fff', borderRadius: 10,
                    padding: '1px 7px', fontSize: 11, fontWeight: 700,
                  }}
                >
                  {activeFilters}
                </span>
              )}
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {activeFilters > 0 && (
                <button
                  onClick={clearFilters}
                  type="button"
                  style={{
                    display: 'flex', alignItems: 'center', gap: 4, background: 'none',
                    border: 'none', cursor: 'pointer', fontSize: 12, color: '#6366F1',
                    fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  <XIcon /> Limpar filtros
                </button>
              )}
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8', pointerEvents: 'none' }}>
                  <SearchIcon />
                </div>
                <input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar NF, destinatário, campanha..."
                  style={{
                    border: '1px solid #D1D5DB', borderRadius: 8, padding: '7px 12px 7px 30px',
                    fontSize: 13, width: 280, fontFamily: "'DM Sans', sans-serif",
                    outline: 'none',
                  }}
                />
              </div>
            </div>
          </div>

          {showFilters && (
            <div style={{ padding: '12px 16px', display: 'flex', gap: 10, flexWrap: 'wrap', animation: 'slideDown 0.15s ease-out' }}>
              <MultiSelect label="Status" options={statusList} selected={filterStatus} onChange={setFilterStatus} />
              <MultiSelect label="Campanha" options={campanhas} selected={filterCampanha} onChange={setFilterCampanha} />
              <MultiSelect label="UF" options={ufs} selected={filterUf} onChange={setFilterUf} />
              <MultiSelect label="CFOP" options={cfops} selected={filterCfop} onChange={setFilterCfop} />
            </div>
          )}
        </div>

        {/* TABLE */}
        <div
          style={{
            background: '#fff',
            borderRadius: 12,
            border: '1px solid #E5E7EB',
            overflow: 'hidden',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}
        >
          {activeView === 'operacional' ? (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#F8FAFC', borderBottom: '2px solid #E2E8F0' }}>
                    {opCols.map((c) => (
                      <th
                        key={c.key}
                        style={{
                          padding: '10px 12px', textAlign: c.key === 'valorNota' ? 'right' : 'left',
                          fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase',
                          letterSpacing: 0.5, whiteSpace: 'nowrap',
                          width: c.w ?? 'auto', fontFamily: "'DM Sans', sans-serif",
                        }}
                      >
                        {c.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((row, i) => (
                    <React.Fragment key={row.nf}>
                      <tr
                        onClick={() => setExpandedRow(expandedRow === i ? null : i)}
                        style={{
                          borderBottom: '1px solid #F1F5F9', cursor: 'pointer',
                          background: expandedRow === i ? '#FAFAFE' : i % 2 === 0 ? '#fff' : '#FCFCFD',
                          transition: 'background 0.1s',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = '#F8FAFF'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = expandedRow === i ? '#FAFAFE' : i % 2 === 0 ? '#fff' : '#FCFCFD'; }}
                      >
                        <td style={{ padding: '10px 12px', color: '#94A3B8', width: 40 }}>{expandedRow === i ? <ChevronDown /> : <ChevronRight />}</td>
                        <td style={{ padding: '10px 12px', fontWeight: 600, color: '#1E293B', fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5 }}>{row.nf}</td>
                        <td style={{ padding: '10px 12px', color: '#475569', whiteSpace: 'nowrap' }}>{new Date(row.dataEmissao).toLocaleDateString('pt-BR')}</td>
                        <td style={{ padding: '10px 12px' }}><StatusBadge status={row.status} /></td>
                        <td style={{ padding: '10px 12px', color: '#1E293B', fontWeight: 500 }}>{row.destinatario}</td>
                        <td style={{ padding: '10px 12px', color: '#475569', fontSize: 12, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{row.campanha}</td>
                        <td style={{ padding: '10px 12px', color: '#475569', textAlign: 'center', fontWeight: 600 }}>{row.uf}</td>
                        <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, color: '#1E293B', fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5 }}>{formatCurrency(row.valorNota)}</td>
                      </tr>
                      {expandedRow === i && <RowDetail row={row} />}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#F8FAFC', borderBottom: '2px solid #E2E8F0' }}>
                    {gerCols.map((c) => (
                      <th
                        key={c.key}
                        style={{
                          padding: '10px 14px', textAlign: c.key === 'campanha' ? 'left' : 'right',
                          fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase',
                          letterSpacing: 0.5, whiteSpace: 'nowrap',
                          width: c.w ?? 'auto', fontFamily: "'DM Sans', sans-serif",
                        }}
                      >
                        {c.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {gerData.map((row, i) => (
                    <tr
                      key={row.campanha}
                      style={{
                        borderBottom: '1px solid #F1F5F9',
                        background: i % 2 === 0 ? '#fff' : '#FCFCFD',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#F8FAFF'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = i % 2 === 0 ? '#fff' : '#FCFCFD'; }}
                    >
                      <td style={{ padding: '10px 14px', fontWeight: 600, color: '#1E293B' }}>{row.campanha}</td>
                      <td style={{ padding: '10px 14px', textAlign: 'right', color: '#475569' }}>{row.qtd}</td>
                      <td style={{ padding: '10px 14px', textAlign: 'right', color: '#065F46', fontWeight: 500 }}>{row.autorizadas}</td>
                      <td style={{ padding: '10px 14px', textAlign: 'right', color: row.canceladas > 0 ? '#DC2626' : '#475569', fontWeight: row.canceladas > 0 ? 600 : 400 }}>{row.canceladas}</td>
                      <td style={{ padding: '10px 14px', textAlign: 'right', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, color: '#1E293B' }}>{formatCurrency(row.valorNotas)}</td>
                      <td style={{ padding: '10px 14px', textAlign: 'right', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, color: '#4F46E5' }}>{formatCurrency(row.valorPedidos)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div
            style={{
              padding: '10px 16px', borderTop: '1px solid #F1F5F9',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              fontSize: 12.5, color: '#64748B', fontFamily: "'DM Sans', sans-serif",
            }}
          >
            <span>{filtered.length} registro{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}</span>
            <span style={{ fontSize: 11, color: '#94A3B8' }}>Clique na linha para expandir detalhes</span>
          </div>
        </div>
      </div>
    </div>
  );
}
