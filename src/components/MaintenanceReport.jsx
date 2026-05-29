import React from 'react';
import { Printer, Calendar, ShieldCheck, XCircle, Droplets, MapPin, Eye, FileText, Check, AlertTriangle, X } from 'lucide-react';

export default function MaintenanceReport({ report, pool, client, tech, onClose }) {
  if (!report || !pool || !client) return null;

  const formatDate = (isoString) => {
    if (!isoString) return '---';
    return new Date(isoString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatVisitDate = (isoString) => {
    if (!isoString) return '---';
    return new Date(isoString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getStatusLabel = (status) => {
    switch (status?.toLowerCase()) {
      case 'liberada': return 'LIBERADA PARA USO';
      case 'atencao': return 'ATENÇÃO - AJUSTES EM REAÇÃO';
      case 'interditada': return 'INTERDITADA PARA TRATAMENTO';
      default: return 'SEM REGISTROS';
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Tratamento de parse de objetos
  const checklist = typeof report.checklist === 'string' 
    ? JSON.parse(report.checklist) 
    : report.checklist;
    
  const produtosUsados = typeof report.produtosUsados === 'string'
    ? JSON.parse(report.produtosUsados)
    : report.produtosUsados;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in no-print-backdrop">
      
      {/* Container Principal */}
      <div className="glass-panel w-full max-w-3xl bg-[#0a1424]/95 border border-primary/20 overflow-hidden shadow-2xl relative my-8">
        
        {/* Header no-print (Barra de Ações do Visualizador) */}
        <div className="no-print flex items-center justify-between px-6 py-4.5 border-b border-primary/10 bg-white/[0.01]">
          <div className="flex items-center gap-2 text-primary-light">
            <FileText className="w-5 h-5" />
            <span className="font-title font-extrabold text-xs tracking-wider uppercase">RELATÓRIO DE MANUTENÇÃO</span>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={handlePrint}
              className="px-4 py-2 bg-gradient-to-r from-primary to-primary-hover hover:scale-102 text-white font-bold text-xs rounded-xl shadow-lg transition-transform flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Imprimir / PDF
            </button>
            <button 
              onClick={onClose}
              className="px-4 py-2 bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] hover:border-slate-500 text-slate-300 hover:text-white transition-all text-xs font-semibold rounded-xl cursor-pointer"
            >
              Fechar
            </button>
          </div>
        </div>

        {/* ================= CONTEÚDO IMPRIMÍVEL ================= */}
        <div className="print-report-container p-6 md:p-8 overflow-y-auto max-h-[80vh]">
          
          {/* Header Corporativo do PDF */}
          <div className="print-header flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 border-b border-primary/10 gap-4 text-left">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-accent-teal flex items-center justify-center shadow-lg">
                <Droplets className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-black text-white font-title tracking-wider leading-none">LBLI PISCINAS</h2>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-extrabold block mt-1">Gestão de Manutenção de Alto Padrão</span>
              </div>
            </div>
            
            <div className="text-left md:text-right flex flex-col gap-0.5">
              <span className="text-[9px] text-slate-500 uppercase block font-bold tracking-wider">Código de Controle</span>
              <strong className="text-xs text-primary-light font-title uppercase">#{report.id?.toUpperCase().substring(0, 8)}</strong>
              <span className="text-[10px] text-slate-400 font-semibold">{formatDate(report.dataManutencao)}</span>
            </div>
          </div>

          {/* Dados do Cliente e da Piscina */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4.5 mb-6 text-left">
            
            {/* Dados Cliente */}
            <div className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.04] flex flex-col gap-2">
              <h3 className="text-[10px] font-bold text-primary uppercase tracking-widest block border-b border-white/[0.04] pb-1.5 font-title">DADOS DO CLIENTE</h3>
              <div className="flex flex-col gap-1.5 text-xs text-slate-300">
                <strong className="text-sm text-white font-bold block">{client.nome}</strong>
                <span>Responsável: <strong className="text-slate-100">{client.responsavel}</strong></span>
                <span className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                  {client.endereco}
                </span>
              </div>
            </div>

            {/* Dados Piscina */}
            <div className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.04] flex flex-col gap-2">
              <h3 className="text-[10px] font-bold text-primary uppercase tracking-widest block border-b border-white/[0.04] pb-1.5 font-title">DADOS DA PISCINA</h3>
              <div className="flex flex-col gap-1.5 text-xs text-slate-300">
                <strong className="text-sm text-white font-bold block">{pool.nome}</strong>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <span>Volume: <strong className="text-slate-100">{pool.volumeLitros?.toLocaleString()} L</strong></span>
                  <span>Água: <strong className="text-slate-100 capitalize">{pool.tipoAgua}</strong></span>
                  <span>Tratamento: <strong className="text-slate-100 uppercase text-[10px]">{pool.tipoTratamento?.replace('_', ' ')}</strong></span>
                  <span>Técnico: <strong className="text-slate-100">{tech?.nome || 'Thiago Silva'}</strong></span>
                </div>
              </div>
            </div>

          </div>

          {/* Destaque do Status Final */}
          <div className={`p-4 rounded-xl mb-6 text-center border font-title font-extrabold text-xs tracking-wider uppercase ${
            report.statusFinal === 'liberada' 
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
              : report.statusFinal === 'atencao' 
                ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' 
                : 'bg-red-500/10 border-red-500/20 text-red-400'
          }`}>
            Status de Qualidade: {getStatusLabel(report.statusFinal)}
          </div>

          {/* Medição de Parâmetros */}
          <div className="mb-6 text-left">
            <h3 className="text-[10px] font-bold text-primary-light uppercase tracking-widest mb-3 font-title">PARÂMETROS QUÍMICOS IDENTIFICADOS</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              {/* pH */}
              <div className="p-3.5 rounded-xl bg-[#0d1b2a]/50 border border-primary/10 text-center shadow-inner">
                <span className="text-[9px] text-slate-500 uppercase block font-bold tracking-wider">pH da Água</span>
                <strong className="text-xl text-white font-title block my-1">{report.ph?.toFixed(1)}</strong>
                <span className={`inline-block text-[8px] font-extrabold px-2 py-0.5 rounded-full border ${
                  report.ph >= 7.2 && report.ph <= 7.6 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15' 
                    : 'bg-red-500/10 text-red-400 border-red-500/15'
                }`}>
                  {report.ph >= 7.2 && report.ph <= 7.6 ? 'Ideal' : report.ph < 7.2 ? 'Ácido' : 'Alcalino'}
                </span>
              </div>

              {/* Cloro */}
              <div className="p-3.5 rounded-xl bg-[#0d1b2a]/50 border border-primary/10 text-center shadow-inner">
                <span className="text-[9px] text-slate-500 uppercase block font-bold tracking-wider">Cloro Ativo</span>
                <strong className="text-xl text-white font-title block my-1">{report.cloro?.toFixed(1)} ppm</strong>
                <span className={`inline-block text-[8px] font-extrabold px-2 py-0.5 rounded-full border ${
                  report.cloro >= 1.0 && report.cloro <= 3.0 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15' 
                    : 'bg-red-500/10 text-red-400 border-red-500/15'
                }`}>
                  {report.cloro >= 1.0 && report.cloro <= 3.0 ? 'Ideal' : report.cloro < 1.0 ? 'Baixo' : 'Alto'}
                </span>
              </div>

              {/* Alcalinidade */}
              <div className="p-3.5 rounded-xl bg-[#0d1b2a]/50 border border-primary/10 text-center shadow-inner">
                <span className="text-[9px] text-slate-500 uppercase block font-bold tracking-wider">Alcalinidade</span>
                <strong className="text-xl text-white font-title block my-1">{report.alcalinidade} ppm</strong>
                <span className={`inline-block text-[8px] font-extrabold px-2 py-0.5 rounded-full border ${
                  report.alcalinidade >= 80 && report.alcalinidade <= 120 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15' 
                    : 'bg-red-500/10 text-red-400 border-red-500/15'
                }`}>
                  {report.alcalinidade >= 80 && report.alcalinidade <= 120 ? 'Ideal' : report.alcalinidade < 80 ? 'Baixa' : 'Alta'}
                </span>
              </div>

              {/* Temperatura */}
              <div className="p-3.5 rounded-xl bg-[#0d1b2a]/50 border border-primary/10 text-center shadow-inner">
                <span className="text-[9px] text-slate-500 uppercase block font-bold tracking-wider">Temperatura</span>
                <strong className="text-xl text-white font-title block my-1">{report.temperatura ? `${report.temperatura}°C` : 'N/A'}</strong>
                <span className="inline-block text-[8px] font-bold text-slate-400 bg-white/5 border border-white/5 px-2 py-0.5 rounded-full">
                  Agradável
                </span>
              </div>

            </div>
          </div>

          {/* Serviços e Produtos Químicos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 text-left">
            
            {/* Checklist */}
            <div className="p-4.5 rounded-xl bg-white/[0.01] border border-white/[0.04]">
              <h3 className="text-[10px] font-bold text-primary uppercase tracking-widest mb-3 font-title border-b border-white/[0.04] pb-2">CHECKLIST DE OPERAÇÕES</h3>
              <ul className="flex flex-col gap-2.5 text-xs text-slate-300">
                <li className="flex items-center justify-between">
                  <span>Aspiração de Fundo</span>
                  {checklist?.aspirado ? <strong className="text-accent-teal font-extrabold">✔ Executado</strong> : <span className="text-slate-500 font-semibold">Não Necessário</span>}
                </li>
                <li className="flex items-center justify-between">
                  <span>Peneiração da Água</span>
                  {checklist?.peneirado ? <strong className="text-accent-teal font-extrabold">✔ Executado</strong> : <span className="text-slate-500 font-semibold">Não Necessário</span>}
                </li>
                <li className="flex items-center justify-between">
                  <span>Limpeza das Bordas</span>
                  {checklist?.bordasLimpas ? <strong className="text-accent-teal font-extrabold">✔ Executado</strong> : <span className="text-slate-500 font-semibold">Não Necessário</span>}
                </li>
                <li className="flex items-center justify-between">
                  <span>Limpeza de Skimmer/Pré-Filtro</span>
                  {checklist?.skimmerLimpo ? <strong className="text-accent-teal font-extrabold">✔ Executado</strong> : <span className="text-slate-500 font-semibold">Não Necessário</span>}
                </li>
                <li className="flex items-center justify-between">
                  <span>Retrolavagem do Filtro</span>
                  {checklist?.retrolavado ? <strong className="text-accent-teal font-extrabold">✔ Executado</strong> : <span className="text-slate-500 font-semibold">Não Necessário</span>}
                </li>
                <li className="flex items-center justify-between">
                  <span>Filtragem em Funcionamento</span>
                  {checklist?.filtrar ? <strong className="text-accent-teal font-extrabold">✔ Ativada</strong> : <span className="text-slate-500 font-semibold">Inativo</span>}
                </li>
              </ul>
            </div>

            {/* Produtos Aplicados */}
            <div className="p-4.5 rounded-xl bg-white/[0.01] border border-white/[0.04]">
              <h3 className="text-[10px] font-bold text-primary uppercase tracking-widest mb-3 font-title border-b border-white/[0.04] pb-2">DOSAGEM QUÍMICA RECOMENDADA</h3>
              <ul className="flex flex-col gap-2.5 text-xs text-slate-300">
                <li className="flex items-center justify-between">
                  <span>Cloro em Pó (kg)</span>
                  <strong className="text-white font-semibold">{produtosUsados?.cloroPo > 0 ? `${produtosUsados.cloroPo} kg` : '---'}</strong>
                </li>
                <li className="flex items-center justify-between">
                  <span>Clarificante / Auxiliar (ml)</span>
                  <strong className="text-white font-semibold">{produtosUsados?.clarificante > 0 ? `${produtosUsados.clarificante} ml` : '---'}</strong>
                </li>
                <li className="flex items-center justify-between">
                  <span>Algicida de Choque/Manutenção (ml)</span>
                  <strong className="text-white font-semibold">{produtosUsados?.algicida > 0 ? `${produtosUsados.algicida} ml` : '---'}</strong>
                </li>
                <li className="flex items-center justify-between">
                  <span>Barrilha Leve (kg)</span>
                  <strong className="text-white font-semibold">{produtosUsados?.barrilha > 0 ? `${produtosUsados.barrilha} kg` : '---'}</strong>
                </li>
                {produtosUsados?.redutorPh > 0 && (
                  <li className="flex items-center justify-between">
                    <span>Redutor de pH (ml)</span>
                    <strong className="text-white font-semibold">{produtosUsados.redutorPh} ml</strong>
                  </li>
                )}
              </ul>
            </div>

          </div>

          {/* Imagens Comparativas Antes e Depois */}
          {(report.fotoAntes || report.fotoDepois) && (
            <div className="mb-6 text-left">
              <h3 className="text-[10px] font-bold text-primary-light uppercase tracking-widest mb-3 font-title">REGISTRO FOTOGRÁFICO DE CONFORMIDADE</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {report.fotoAntes && (
                  <div className="relative rounded-xl overflow-hidden aspect-video border border-primary/10 shadow-inner bg-bg-dark">
                    <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-0.5 rounded-md text-[9px] font-bold uppercase text-amber-400 border-l-2 border-amber-400 z-10">
                      Antes da Visita
                    </span>
                    <img src={report.fotoAntes} className="w-full h-full object-cover" alt="Antes" />
                  </div>
                )}
                {report.fotoDepois && (
                  <div className="relative rounded-xl overflow-hidden aspect-video border border-primary/10 shadow-inner bg-bg-dark">
                    <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-0.5 rounded-md text-[9px] font-bold uppercase text-emerald-400 border-l-2 border-emerald-400 z-10">
                      Saída (Depois)
                    </span>
                    <img src={report.fotoDepois} className="w-full h-full object-cover" alt="Depois" />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Observações Técnicas */}
          {report.observacoes && (
            <div className="p-4.5 rounded-xl bg-white/[0.01] border border-white/[0.04] mb-6 text-left">
              <h3 className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2 font-title">OBSERVAÇÕES E PARECER TÉCNICO</h3>
              <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                {report.observacoes}
              </p>
            </div>
          )}

          {/* Rodapé do Relatório */}
          <div className="border-t border-primary/10 pt-6 mt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 font-medium">
            <div>
              <span>Próxima Visita Técnica Agendada: <strong className="text-white font-title text-xs">{formatVisitDate(report.proximaVisita || report.dataManutencao)}</strong></span>
            </div>
            <div className="text-center sm:text-right">
              <span>LBLI Piscinas &bull; Canal de Atendimento: {client.whatsapp}</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
