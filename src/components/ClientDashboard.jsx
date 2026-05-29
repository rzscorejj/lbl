import React, { useState, useEffect } from 'react';
import { MessageSquare, FileText, Calendar, Eye, Image as ImageIcon, Sparkles, ChevronDown, Award, TrendingUp, Clock, AlertCircle } from 'lucide-react';
import Database from '../services/database';
import PoolStatusCard from './PoolStatusCard';
import ParameterGauge from './ParameterGauge';
import MaintenanceReport from './MaintenanceReport';

import withRole from '../hoc/withRole';

function ClientDashboard({ clientUser }) {
  const [pools, setPools] = useState([]);
  const [selectedPool, setSelectedPool] = useState(null);
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [clientInfo, setClientInfo] = useState(null);

  useEffect(() => {
    if (clientUser?.clientId) {
      const client = Database.getClientById(clientUser.clientId);
      setClientInfo(client);
      
      const clientPools = Database.getPoolsByClient(clientUser.clientId);
      setPools(clientPools);
      
      if (clientPools.length > 0) {
        setSelectedPool(clientPools[0]);
      }
    }
  }, [clientUser]);

  useEffect(() => {
    if (selectedPool) {
      const poolReports = Database.getReportsByPool(selectedPool.id);
      setReports(poolReports);
    }
  }, [selectedPool]);

  const handlePoolChange = (poolId) => {
    const p = pools.find(po => po.id === poolId);
    if (p) setSelectedPool(p);
  };

  const latestReport = reports.length > 0 ? reports[0] : null;

  const getWhatsAppLink = () => {
    if (!clientInfo || !selectedPool) return 'https://wa.me/5511999998888';
    
    const statusText = selectedPool.status === 'liberada' ? 'LIBERADA' : 
                       selectedPool.status === 'atencao' ? 'EM ATENÇÃO' : 'INTERDITADA';
                       
    const msg = `Olá LBLI Piscinas! Sou o síndico/responsável do ${clientInfo.nome} e estou acompanhando a piscina "${selectedPool.nome}". Status atual no painel: ${statusText}. Gostaria de solicitar suporte comercial/operacional.`;
    return `https://wa.me/5511999998888?text=${encodeURIComponent(msg)}`;
  };

  const formatDate = (isoString) => {
    if (!isoString) return '---';
    return new Date(isoString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  // Gerador de Gráfico SVG nativo premium para histórico de pH e Cloro
  const renderSvgChart = () => {
    if (reports.length < 2) {
      return (
        <div className="flex flex-col items-center justify-center h-48 bg-white/[0.01] border border-white/[0.04] rounded-2xl text-slate-500 text-xs gap-2">
          <AlertCircle className="w-5 h-5 text-slate-600" />
          <span>Dados de histórico insuficientes para gerar o gráfico.</span>
        </div>
      );
    }

    // Pegar no máximo as últimas 5 medições em ordem cronológica (esquerda para a direita)
    const chartData = [...reports].slice(0, 5).reverse();
    
    const width = 500;
    const height = 150;
    const padding = 25;
    
    const getX = (index) => padding + (index * (width - 2 * padding)) / (chartData.length - 1);
    
    // pH varia entre 6.0 e 8.5
    const getPhY = (val) => {
      const min = 6.0;
      const max = 8.5;
      const clamped = Math.max(min, Math.min(max, val));
      return height - padding - ((clamped - min) * (height - 2 * padding)) / (max - min);
    };

    // Cloro varia entre 0.0 e 5.0
    const getCloroY = (val) => {
      const min = 0.0;
      const max = 4.0;
      const clamped = Math.max(min, Math.min(max, val));
      return height - padding - ((clamped - min) * (height - 2 * padding)) / (max - min);
    };

    // Construção dos caminhos das linhas (Smooth Curves)
    let phPath = "";
    let cloroPath = "";

    chartData.forEach((d, i) => {
      const x = getX(i);
      const yPh = getPhY(d.ph || 7.4);
      const yCloro = getCloroY(d.cloro || 2.0);

      if (i === 0) {
        phPath = `M ${x} ${yPh}`;
        cloroPath = `M ${x} ${yCloro}`;
      } else {
        phPath += ` L ${x} ${yPh}`;
        cloroPath += ` L ${x} ${yCloro}`;
      }
    });

    return (
      <div className="w-full flex flex-col gap-4">
        <div className="relative w-full overflow-hidden bg-[#0a1424]/40 border border-primary/10 rounded-2xl p-4">
          
          {/* Legenda do Gráfico */}
          <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider mb-2 text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 bg-primary inline-block"></span> pH da Água
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 bg-accent-teal inline-block"></span> Cloro Ativo (ppm)
            </span>
          </div>

          <svg className="w-full h-auto" viewBox={`0 0 ${width} ${height}`} fill="none">
            {/* Grid Lines */}
            <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="rgba(255,255,255,0.03)" strokeDasharray="3" />
            <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="rgba(255,255,255,0.03)" strokeDasharray="3" />
            <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="rgba(255,255,255,0.08)" />

            {/* Linha do pH */}
            <path d={phPath} stroke="var(--color-primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            {/* Linha do Cloro */}
            <path d={cloroPath} stroke="var(--color-accent-teal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

            {/* Pontos de Intersecção */}
            {chartData.map((d, i) => {
              const x = getX(i);
              const yPh = getPhY(d.ph || 7.4);
              const yCloro = getCloroY(d.cloro || 2.0);
              return (
                <g key={d.id}>
                  {/* pH Point */}
                  <circle cx={x} cy={yPh} r="4" fill="var(--color-primary)" stroke="#0a1424" strokeWidth="1.5" />
                  <text x={x} y={yPh - 8} fontSize="8" fill="#fff" fontWeight="bold" textAnchor="middle">{d.ph?.toFixed(1)}</text>
                  
                  {/* Cloro Point */}
                  <circle cx={x} cy={yCloro} r="4" fill="var(--color-accent-teal)" stroke="#0a1424" strokeWidth="1.5" />
                  <text x={x} y={yCloro - 8} fontSize="8" fill="#fff" fontWeight="bold" textAnchor="middle">{d.cloro?.toFixed(1)}</text>
                  
                  {/* Data Text */}
                  <text x={x} y={height - 6} fontSize="7" fill="var(--color-text-muted)" textAnchor="middle" fontWeight="bold">
                    {formatDate(d.dataManutencao).substring(0, 5)}
                  </text>
                </g>
              );
            })}
          </svg>

        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6 md:gap-8 animate-fade-in pb-12">
      
      {/* ================= TOPBAR DO CLIENTE ================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-primary/10 pb-6">
        <div>
          <span className="text-[10px] text-primary uppercase font-black tracking-widest block mb-1">
            Painel do Cliente LBLI
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white font-title tracking-wide uppercase leading-tight">
            {clientInfo?.nome || 'Área do Cliente'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">Acompanhamento operacional, químico e fotográfico da sua piscina</p>
        </div>

        {/* SELETOR DE PISCINAS (Caso haja mais de uma) */}
        {pools.length > 1 && (
          <div className="relative shrink-0">
            <select 
              onChange={(e) => handlePoolChange(e.target.value)} 
              value={selectedPool?.id}
              className="w-full md:w-56 bg-[#0a1424] border border-primary/15 hover:border-primary/40 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-200 outline-none cursor-pointer appearance-none pr-10 font-title shadow-lg"
            >
              {pools.map(p => (
                <option key={p.id} value={p.id} style={{ backgroundColor: '#060c13', color: '#fff' }}>
                  {p.nome}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        )}
      </div>

      {selectedPool ? (
        <>
          {/* ================= SEÇÃO DE VISUALIZAÇÃO PRINCIPAL ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Coluna da Esquerda (8 cols): Capa, Status e Gauges */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Card Capa Grande com Foto da Piscina representativa premium */}
              <div className="relative rounded-2xl h-48 md:h-64 overflow-hidden border border-primary/15 shadow-xl flex items-end p-6 bg-gradient-to-t from-black via-black/40 to-transparent">
                
                {/* Imagem representativa sutil em background CSS */}
                <div className="absolute inset-0 z-0 bg-[#0c2340] bg-cover bg-center" style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg viewBox='0 0 800 400' xmlns='http://www.w3.org/2000/svg'><defs><linearGradient id='p' x1='0%25' y1='0%25' x2='100%25' y2='100%25'><stop offset='0%25' stop-color='%2300b4d8' stop-opacity='0.25'/><stop offset='100%25' stop-color='%230a1424' stop-opacity='0.9'/></linearGradient></defs><rect width='100%25' height='100%25' fill='url(%23p)'/><path d='M 0 250 Q 200 200 400 250 T 800 250 L 800 400 L 0 400 Z' fill='%2390e0ef' fill-opacity='0.08'/><circle cx='650' cy='120' r='80' fill='%2306d6a0' fill-opacity='0.03'/></svg>")` }}></div>
                
                {/* Overlay Gradiente de Proteção */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#060c13] via-[#060c13]/30 to-transparent z-10"></div>
                
                <div className="relative z-20 flex flex-col gap-1.5 text-left">
                  <div className="inline-flex items-center gap-1 bg-primary/20 text-primary-light px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider border border-primary/30 w-fit">
                    <Award className="w-3.5 h-3.5" />
                    Piscina LBLI Monitorada
                  </div>
                  <h3 className="text-xl md:text-2xl font-extrabold text-white font-title mt-1.5 leading-none">
                    {selectedPool.nome}
                  </h3>
                  <div className="flex items-center gap-4 text-xs text-slate-300 mt-2 font-medium">
                    <span>Volume: <strong className="text-white">{selectedPool.volumeLitros?.toLocaleString()} L</strong></span>
                    <span>&bull;</span>
                    <span className="capitalize">Tratamento: <strong className="text-white">{selectedPool.tipoTratamento?.replace('_', ' ')}</strong></span>
                  </div>
                </div>
              </div>

              {/* Card de Status (Liberada / Atenção / Interditada) */}
              <PoolStatusCard 
                status={selectedPool.status} 
                ultimaManutencao={selectedPool.ultimaManutencao} 
                proximaVisita={selectedPool.proximaVisita} 
              />

              {/* Gauges dos Parâmetros Químicos */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider font-title">Parâmetros Atuais da Água</h4>
                </div>
                
                {latestReport ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <ParameterGauge label="pH da Água" value={latestReport.ph} type="ph" />
                    <ParameterGauge label="Cloro Ativo" value={latestReport.cloro} type="cloro" />
                    <ParameterGauge label="Alcalinidade" value={latestReport.alcalinidade} type="alcalinidade" />
                    <ParameterGauge label="Temperatura" value={latestReport.temperatura} type="temperatura" />
                  </div>
                ) : (
                  <div className="glass-panel p-8 text-center text-slate-500 text-xs">
                    Sem registros químicos recentes lançados para esta piscina.
                  </div>
                )}
              </div>

            </div>

            {/* Coluna da Direita (4 cols): Ações, Gráfico e WhatsApp */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Card Ações Rápidas & WhatsApp */}
              <div className="glass-panel p-6 bg-[#0a1424]/70 flex flex-col gap-4">
                <div className="flex items-center gap-2 border-b border-primary/10 pb-3">
                  <MessageSquare className="w-4.5 h-4.5 text-accent-teal" />
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider font-title">Ações e Suporte</h4>
                </div>
                
                <p className="text-xs text-slate-400 leading-relaxed">
                  Deseja solicitar suporte operacional urgente, agendar uma limpeza extra ou ajustar visitas? Fale direto pelo canal oficial do WhatsApp da LBLI.
                </p>

                <a 
                  href={getWhatsAppLink()} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold rounded-2xl shadow-lg shadow-emerald-500/10 hover:scale-[1.02] transition-transform text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  Enviar WhatsApp de Alerta
                </a>

                {latestReport && (
                  <button 
                    onClick={() => setSelectedReport(latestReport)}
                    className="w-full py-3.5 bg-gradient-to-r from-primary to-primary-hover text-white font-bold rounded-2xl shadow-lg shadow-cyan-500/10 hover:scale-[1.02] transition-transform text-xs flex items-center justify-center gap-2 cursor-pointer border border-primary/20"
                  >
                    <FileText className="w-4 h-4" />
                    Gerar PDF do Relatório
                  </button>
                )}
              </div>

              {/* Histórico Químico em Gráfico Sparkline */}
              <div className="glass-panel p-6 bg-[#0a1424]/70 flex flex-col gap-4">
                <div className="flex items-center gap-2 border-b border-primary/10 pb-3">
                  <TrendingUp className="w-4.5 h-4.5 text-primary" />
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider font-title">Histórico de Análise</h4>
                </div>
                {renderSvgChart()}
              </div>

            </div>

          </div>

          {/* ================= FOTOS ANTES / DEPOIS E TIMELINE ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2">
            
            {/* Galeria de Fotos Antes/Depois (Esquerda - 8 cols) */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4.5 h-4.5 text-primary" />
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-title">Galeria de Manutenção Recente</h4>
              </div>

              {latestReport && (latestReport.fotoAntes || latestReport.fotoDepois) ? (
                <div className="glass-panel p-5 bg-[#0a1424]/40">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {latestReport.fotoAntes && (
                      <div className="relative rounded-xl overflow-hidden aspect-video border border-primary/10 shadow-inner bg-bg-dark">
                        <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase text-amber-400 border-l-2 border-amber-400 z-10">
                          Antes
                        </span>
                        <img src={latestReport.fotoAntes} className="w-full h-full object-cover" alt="Antes" />
                      </div>
                    )}
                    {latestReport.fotoDepois && (
                      <div className="relative rounded-xl overflow-hidden aspect-video border border-primary/10 shadow-inner bg-bg-dark">
                        <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase text-emerald-400 border-l-2 border-emerald-400 z-10">
                          Depois
                        </span>
                        <img src={latestReport.fotoDepois} className="w-full h-full object-cover" alt="Depois" />
                      </div>
                    )}
                  </div>
                  {latestReport.observacoes && (
                    <div className="text-xs text-slate-300 mt-4 bg-white/[0.02] border border-white/[0.04] p-3.5 rounded-xl leading-relaxed">
                      <strong className="text-white text-[11px] uppercase tracking-wider block mb-1">Parecer do Técnico:</strong> 
                      {latestReport.observacoes}
                    </div>
                  )}
                </div>
              ) : (
                <div className="glass-panel p-8 text-center text-slate-500 text-xs">
                  Sem registros de fotos disponíveis para a última visita.
                </div>
              )}
            </div>

            {/* Linha do tempo de Visitas (Direita - 4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4.5 h-4.5 text-accent-teal" />
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-title">Linha de Visitas</h4>
              </div>

              <div className="glass-panel p-5 bg-[#0a1424]/70 flex flex-col gap-5">
                {reports.slice(0, 3).map((rep, idx) => (
                  <div key={rep.id} className="flex gap-3 text-left relative group">
                    {/* Linha conectora vertical */}
                    {idx < Math.min(reports.length, 3) - 1 && (
                      <div className="absolute left-2 top-5 bottom-0 w-0.5 bg-primary/15 group-hover:bg-primary/30 transition-colors"></div>
                    )}
                    
                    <div className={`w-4.5 h-4.5 rounded-full shrink-0 flex items-center justify-center border mt-0.5 z-10 transition-colors ${
                      rep.statusFinal === 'liberada' 
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                        : rep.statusFinal === 'atencao' 
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                          : 'bg-red-500/10 border-red-500/30 text-red-400'
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] font-bold text-slate-400">{formatDate(rep.dataManutencao)}</span>
                      <strong className="text-xs text-white leading-tight capitalize">Visita Concluída ({rep.statusFinal})</strong>
                      <span className="text-[10px] text-slate-500 truncate max-w-[200px]">
                        {rep.observacoes || 'Manutenção de rotina executada com sucesso.'}
                      </span>
                    </div>
                  </div>
                ))}

                {reports.length === 0 && (
                  <div className="text-center text-slate-500 text-xs py-4">
                    Nenhuma visita registrada na linha do tempo.
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* ================= TABELA DE HISTÓRICO COMPLETO ================= */}
          <div className="flex flex-col gap-4 mt-6">
            <div className="flex items-center gap-2">
              <Calendar className="w-4.5 h-4.5 text-primary" />
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-title">Histórico Geral de Manutenções</h4>
            </div>

            <div className="glass-panel overflow-hidden border border-primary/10">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-white/[0.02] border-b border-primary/10 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                      <th className="p-4">Data Visita</th>
                      <th className="p-4">pH da Água</th>
                      <th className="p-4">Cloro Ativo</th>
                      <th className="p-4">Alcalinidade</th>
                      <th className="p-4">Estado Final</th>
                      <th className="p-4 text-center">Relatório PDF</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reports.map(rep => (
                      <tr key={rep.id} className="border-b border-white/[0.04] hover:bg-white/[0.01] transition-colors text-slate-300">
                        <td className="p-4 font-bold text-white">{formatDate(rep.dataManutencao)}</td>
                        <td className="p-4 font-semibold">{rep.ph?.toFixed(1)}</td>
                        <td className="p-4 font-semibold">{rep.cloro?.toFixed(1)} ppm</td>
                        <td className="p-4 font-semibold">{rep.alcalinidade} ppm</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
                            rep.statusFinal === 'liberada' 
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25' 
                              : rep.statusFinal === 'atencao' 
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/25' 
                                : 'bg-red-500/10 text-red-400 border-red-500/25'
                          }`}>
                            {rep.statusFinal}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <button 
                            onClick={() => setSelectedReport(rep)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.02] hover:bg-primary/10 border border-white/[0.06] hover:border-primary/30 text-slate-300 hover:text-white transition-all font-semibold text-[10px] cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Visualizar Relatório
                          </button>
                        </td>
                      </tr>
                    ))}

                    {reports.length === 0 && (
                      <tr>
                        <td colSpan="6" className="p-8 text-center text-slate-500 text-xs">
                          Nenhum histórico ou registro de visita para esta piscina no LocalStorage.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="glass-panel p-10 text-center text-slate-500 text-sm">
          Nenhuma piscina ativa e monitorada vinculada a esta conta.
        </div>
      )}

      {/* ================= MODAL DO RELATÓRIO PDF ================= */}
      {selectedReport && (
        <MaintenanceReport 
          report={selectedReport}
          pool={selectedPool}
          client={clientInfo}
          tech={Database.getTechById(selectedReport.tecnicoId)}
          onClose={() => setSelectedReport(null)}
        />
      )}

    </div>
  );
}
export default withRole(ClientDashboard, ['client']);

