import React, { useState, useEffect } from 'react';
import { 
  Calendar, Droplets, ShieldCheck, Camera, FileText, ChevronRight, 
  CheckCircle2, ArrowLeft, ArrowRight, Zap, Check, AlertTriangle, AlertCircle 
} from 'lucide-react';
import Database from '../services/database';
import withRole from '../hoc/withRole';

function TechDashboard({ techUser }) {
  const [pools, setPools] = useState([]);
  const [selectedPool, setSelectedPool] = useState(null);
  
  // Wizard Step Control
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  // Estados do formulário de atendimento
  const [ph, setPh] = useState(7.4);
  const [cloro, setCloro] = useState(2.0);
  const [alcalinidade, setAlcalinidade] = useState(100);
  const [temperatura, setTemperatura] = useState(28);
  const [observacoes, setObservacoes] = useState('');
  const [statusFinal, setStatusFinal] = useState('liberada');
  const [proximaVisita, setProximaVisita] = useState('');

  // Checklists (Toggles)
  const [checklist, setChecklist] = useState({
    aspirado: true,
    peneirado: true,
    bordasLimpas: true,
    skimmerLimpo: true,
    retrolavado: false,
    filtrar: true
  });

  // Produtos adicionados
  const [produtosUsados, setProdutosUsados] = useState({
    cloroPo: 0.0,
    clarificante: 0,
    algicida: 0,
    barrilha: 0.0,
    redutorPh: 0
  });

  // Fotos
  const [fotoAntes, setFotoAntes] = useState(Database.SVG_ANTES_SUJA);
  const [fotoDepois, setFotoDepois] = useState(Database.SVG_DEPOIS_LIMPA);

  // Carregar piscinas do banco local
  const loadPools = () => {
    setPools(Database.getPools());
  };

  useEffect(() => {
    loadPools();
    
    // Setar data da próxima visita padrão (daqui a 3 dias)
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + 3);
    setProximaVisita(nextDate.toISOString().substring(0, 10));
  }, []);

  const handleOpenVisit = (pool) => {
    setSelectedPool(pool);
    setStep(1); // Iniciar sempre no passo 1
    // Resetar valores
    setPh(7.4);
    setCloro(2.0);
    setAlcalinidade(100);
    setTemperatura(28);
    setObservacoes('');
    setStatusFinal('liberada');
    setChecklist({
      aspirado: true,
      peneirado: true,
      bordasLimpas: true,
      skimmerLimpo: true,
      retrolavado: false,
      filtrar: true
    });
    setProdutosUsados({
      cloroPo: 0.0,
      clarificante: 0,
      algicida: 0,
      barrilha: 0.0,
      redutorPh: 0
    });
    setFotoAntes(Database.SVG_ANTES_SUJA);
    setFotoDepois(Database.SVG_DEPOIS_LIMPA);
  };

  // Upload e conversão de foto para Base64
  const handlePhotoUpload = (e, target) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (target === 'antes') setFotoAntes(reader.result);
        if (target === 'depois') setFotoDepois(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitReport = (e) => {
    e.preventDefault();

    if (!selectedPool) return;

    // Criar o objeto de relatório
    const reportData = {
      piscinaId: selectedPool.id,
      tecnicoId: techUser?.techId || 't-1',
      ph: parseFloat(ph),
      cloro: parseFloat(cloro),
      alcalinidade: parseInt(alcalinidade) || 100,
      temperatura: parseFloat(temperatura) || 28,
      checklist,
      produtosUsados,
      fotoAntes,
      fotoDepois,
      observacoes: observacoes.trim() || 'Serviço executado em total conformidade com o cronograma.',
      statusFinal,
      proximaVisita: new Date(proximaVisita).toISOString()
    };

    // Salvar relatório
    Database.addReport(reportData);
    
    // Sucesso
    alert(`Visita finalizada com sucesso! A piscina "${selectedPool.nome}" foi atualizada.`);
    
    // Limpar seleção
    setSelectedPool(null);
    loadPools();
  };

  const getClientName = (clientId) => {
    const clients = Database.getClients();
    const c = clients.find(cl => cl.id === clientId);
    return c ? c.nome : 'Cliente';
  };

  // Componente Custom Switch/Toggle
  const ToggleSwitch = ({ checked, onChange, label }) => (
    <div 
      onClick={onChange}
      className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.05] cursor-pointer hover:bg-white/[0.04] transition-all select-none"
    >
      <span className="text-xs font-semibold text-slate-300">{label}</span>
      <div className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-300 ${checked ? 'bg-primary' : 'bg-slate-700'}`}>
        <div className={`bg-white w-5 h-5 rounded-full shadow-md transform duration-300 ${checked ? 'translate-x-5' : 'translate-x-0'}`}></div>
      </div>
    </div>
  );

  const getStepTitle = (currentStep) => {
    switch (currentStep) {
      case 1: return '1. Fotos do Local';
      case 2: return '2. Checklist de Serviços';
      case 3: return '3. Parâmetros Químicos';
      case 4: return '4. Produtos Aplicados';
      case 5: return '5. Parecer & Conclusão';
      default: return '';
    }
  };

  return (
    <div className="animate-fade-in max-w-xl mx-auto px-2 pb-16">
      
      {!selectedPool ? (
        // ================= TELA 1: AGENDA DO DIA =================
        <div className="flex flex-col gap-6">
          <div className="border-b border-primary/10 pb-4 text-left">
            <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary-light px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase mb-2">
              <Calendar className="w-3.5 h-3.5" />
              AGENDA DE ATENDIMENTOS
            </div>
            <h2 className="text-2xl font-extrabold text-white font-title tracking-wide uppercase">MINHA AGENDA</h2>
            <p className="text-xs text-slate-400 mt-1">Selecione uma piscina para realizar a visita e medição técnica</p>
          </div>

          <div className="flex flex-col gap-4">
            {pools.map(pool => (
              <div 
                key={pool.id} 
                onClick={() => handleOpenVisit(pool)}
                className="glass-panel p-5 cursor-pointer hover:border-primary/50 transition-all flex items-center justify-between gap-4 group"
              >
                <div className="text-left">
                  <span className="text-[9px] text-primary uppercase font-bold tracking-wider block mb-1">
                    {getClientName(pool.clienteId)}
                  </span>
                  <strong className="text-base text-white font-title block leading-tight mb-1 group-hover:text-primary-light transition-colors">{pool.nome}</strong>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mt-1.5">
                    <span>Volume: <strong>{pool.volumeLitros?.toLocaleString()} L</strong></span>
                    <span>&bull;</span>
                    <span className="capitalize">{pool.tipoTratamento?.replace('_', ' ')}</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
                    pool.status === 'liberada' 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25' 
                      : pool.status === 'atencao' 
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/25' 
                        : 'bg-red-500/10 text-red-400 border-red-500/25'
                  }`}>
                    {pool.status}
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // ================= TELA 2: FORMULÁRIO DE MANUTENÇÃO (WIZARD EM ETAPAS) =================
        <div className="flex flex-col gap-6">
          
          {/* Header de Voltar */}
          <div className="flex items-center gap-3 border-b border-primary/10 pb-4 text-left">
            <button 
              onClick={() => setSelectedPool(null)}
              className="p-2 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.06] text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest block mb-0.5">Voltar para a Agenda</span>
              <strong className="text-lg text-white font-title block leading-tight">{selectedPool.nome}</strong>
            </div>
          </div>

          {/* INDICADOR DE ETAPAS DO WIZARD (SOFISTICADO!) */}
          <div className="flex items-center justify-between px-2 mb-2">
            {[1, 2, 3, 4, 5].map(i => (
              <React.Fragment key={i}>
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-title border transition-all ${
                    step === i 
                      ? 'bg-primary border-primary text-white scale-110 shadow-lg shadow-cyan-500/20' 
                      : step > i 
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                        : 'bg-white/[0.02] border-white/[0.06] text-slate-500'
                  }`}>
                    {step > i ? <Check className="w-4 h-4" /> : i}
                  </div>
                </div>
                {i < totalSteps && (
                  <div className={`flex-1 h-0.5 mx-2 transition-colors duration-300 ${
                    step > i ? 'bg-emerald-500/30' : 'bg-white/[0.04]'
                  }`}></div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="text-center bg-white/[0.01] border border-white/[0.04] p-3 rounded-xl mb-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-title">
              Etapa Ativa: <span className="text-primary">{getStepTitle(step)}</span>
            </span>
          </div>

          {/* CONTEÚDO DINÂMICO DOS PASSOS */}
          <form onSubmit={handleSubmitReport} className="flex flex-col gap-6">
            
            {/* ETAPA 1: REGISTRO DE FOTOS ANTES/DEPOIS */}
            {step === 1 && (
              <div className="glass-panel p-6 flex flex-col gap-5 animate-fade-in text-left">
                <div className="flex items-center gap-2 mb-1 border-b border-primary/10 pb-3">
                  <Camera className="w-4.5 h-4.5 text-primary" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-title">1. Fotos da Visita</h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  
                  {/* Foto Antes */}
                  <div className="flex flex-col gap-2 text-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Foto de Entrada (Antes)</span>
                    <div className="relative rounded-xl border border-primary/10 overflow-hidden aspect-video bg-[#0c1829] group">
                      <img src={fotoAntes} className="w-full h-full object-cover" alt="Antes" />
                      <label className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer text-white gap-1">
                        <Camera className="w-6 h-6 text-primary-light" />
                        <span className="text-[9px] uppercase font-bold">Substituir</span>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handlePhotoUpload(e, 'antes')} />
                      </label>
                    </div>
                  </div>

                  {/* Foto Depois */}
                  <div className="flex flex-col gap-2 text-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Foto de Saída (Depois)</span>
                    <div className="relative rounded-xl border border-primary/10 overflow-hidden aspect-video bg-[#0c1829] group">
                      <img src={fotoDepois} className="w-full h-full object-cover" alt="Depois" />
                      <label className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer text-white gap-1">
                        <Camera className="w-6 h-6 text-accent-teal" />
                        <span className="text-[9px] uppercase font-bold">Substituir</span>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handlePhotoUpload(e, 'depois')} />
                      </label>
                    </div>
                  </div>

                </div>

                <div className="p-3 bg-white/[0.01] border border-white/[0.05] rounded-xl text-[10px] text-slate-400 leading-normal flex items-start gap-2">
                  <AlertCircle className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Utilize imagens em alta resolução do local para comprovar a conclusão dos checklists de aspiração e purificação biológica.</span>
                </div>
              </div>
            )}

            {/* ETAPA 2: CHECKLIST OPERACIONAL (TOGGLES CUSTOMIZADOS) */}
            {step === 2 && (
              <div className="glass-panel p-6 flex flex-col gap-4 animate-fade-in text-left">
                <div className="flex items-center gap-2 mb-2 border-b border-primary/10 pb-3">
                  <ShieldCheck className="w-4.5 h-4.5 text-primary" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-title">2. Checklist de Serviços</h3>
                </div>
                
                <div className="flex flex-col gap-2.5">
                  <ToggleSwitch 
                    label="Aspiração de Fundo" 
                    checked={checklist.aspirado} 
                    onChange={() => setChecklist({...checklist, aspirado: !checklist.aspirado})} 
                  />
                  <ToggleSwitch 
                    label="Peneiração de Superfície" 
                    checked={checklist.peneirado} 
                    onChange={() => setChecklist({...checklist, peneirado: !checklist.peneirado})} 
                  />
                  <ToggleSwitch 
                    label="Limpeza de Bordas" 
                    checked={checklist.bordasLimpas} 
                    onChange={() => setChecklist({...checklist, bordasLimpas: !checklist.bordasLimpas})} 
                  />
                  <ToggleSwitch 
                    label="Limpeza de Cestos (Skimmer e Pré-filtro)" 
                    checked={checklist.skimmerLimpo} 
                    onChange={() => setChecklist({...checklist, skimmerLimpo: !checklist.skimmerLimpo})} 
                  />
                  <ToggleSwitch 
                    label="Retrolavagem do Filtro" 
                    checked={checklist.retrolavado} 
                    onChange={() => setChecklist({...checklist, retrolavado: !checklist.retrolavado})} 
                  />
                  <ToggleSwitch 
                    label="Manter Filtragem Ligada" 
                    checked={checklist.filtrar} 
                    onChange={() => setChecklist({...checklist, filtrar: !checklist.filtrar})} 
                  />
                </div>
              </div>
            )}

            {/* ETAPA 3: PARÂMETROS QUÍMICOS (INPUTS GRANDES, FÁCEIS PARA TOUCH) */}
            {step === 3 && (
              <div className="glass-panel p-6 flex flex-col gap-5 animate-fade-in text-left">
                <div className="flex items-center gap-2 mb-1 border-b border-primary/10 pb-3">
                  <Zap className="w-4.5 h-4.5 text-primary" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-title">3. Parâmetros Químicos</h3>
                </div>

                {/* pH Slider Ampliado */}
                <div className="flex flex-col gap-2 p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-400">pH da Água (Ideal: 7.2 - 7.6)</span>
                    <strong className="text-base text-primary-light font-title">{ph.toFixed(1)}</strong>
                  </div>
                  <input 
                    type="range" 
                    min="6.0" 
                    max="8.4" 
                    step="0.1" 
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary" 
                    value={ph} 
                    onChange={(e) => setPh(parseFloat(e.target.value))} 
                  />
                </div>

                {/* Cloro Slider Ampliado */}
                <div className="flex flex-col gap-2 p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-400">Cloro Ativo (Ideal: 1.0 - 3.0 ppm)</span>
                    <strong className="text-base text-primary-light font-title">{cloro.toFixed(1)} ppm</strong>
                  </div>
                  <input 
                    type="range" 
                    min="0.0" 
                    max="5.0" 
                    step="0.1" 
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary" 
                    value={cloro} 
                    onChange={(e) => setCloro(parseFloat(e.target.value))} 
                  />
                </div>

                {/* Alcalinidade */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Alcalinidade Total (Ideal: 80 - 120 ppm)</label>
                  <input 
                    type="number" 
                    className="w-full bg-[#0d1b2a]/50 border border-primary/10 rounded-2xl py-3.5 px-4 text-white text-sm outline-none focus:border-primary focus:bg-[#0d1b2a]/80 transition-all font-semibold shadow-inner"
                    placeholder="Ex: 100" 
                    value={alcalinidade} 
                    onChange={(e) => setAlcalinidade(e.target.value)} 
                  />
                </div>

                {/* Temperatura */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Temperatura da Água (°C)</label>
                  <input 
                    type="number" 
                    className="w-full bg-[#0d1b2a]/50 border border-primary/10 rounded-2xl py-3.5 px-4 text-white text-sm outline-none focus:border-primary focus:bg-[#0d1b2a]/80 transition-all font-semibold shadow-inner"
                    placeholder="Ex: 28" 
                    value={temperatura} 
                    onChange={(e) => setTemperatura(e.target.value)} 
                  />
                </div>
              </div>
            )}

            {/* ETAPA 4: PRODUTOS APLICADOS */}
            {step === 4 && (
              <div className="glass-panel p-6 flex flex-col gap-4 animate-fade-in text-left">
                <div className="flex items-center gap-2 mb-1 border-b border-primary/10 pb-3">
                  <FileText className="w-4.5 h-4.5 text-primary" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-title">4. Produtos Aplicados</h3>
                </div>

                <div className="flex flex-col gap-3">
                  
                  {/* Cloro kg */}
                  <div className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-white/[0.01] border border-white/[0.04]">
                    <span className="text-xs font-semibold text-slate-300">Cloro em Pó (kg)</span>
                    <input 
                      type="number" 
                      step="0.1" 
                      className="w-28 bg-[#0d1b2a]/50 border border-primary/10 rounded-xl py-2 px-3 text-center text-white text-xs outline-none focus:border-primary transition-all font-bold" 
                      value={produtosUsados.cloroPo} 
                      onChange={(e) => setProdutosUsados({...produtosUsados, cloroPo: parseFloat(e.target.value) || 0})} 
                    />
                  </div>

                  {/* Clarificante ml */}
                  <div className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-white/[0.01] border border-white/[0.04]">
                    <span className="text-xs font-semibold text-slate-300">Clarificante (ml)</span>
                    <input 
                      type="number" 
                      className="w-28 bg-[#0d1b2a]/50 border border-primary/10 rounded-xl py-2 px-3 text-center text-white text-xs outline-none focus:border-primary transition-all font-bold" 
                      value={produtosUsados.clarificante} 
                      onChange={(e) => setProdutosUsados({...produtosUsados, clarificante: parseInt(e.target.value) || 0})} 
                    />
                  </div>

                  {/* Algicida ml */}
                  <div className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-white/[0.01] border border-white/[0.04]">
                    <span className="text-xs font-semibold text-slate-300">Algicida de Manutenção (ml)</span>
                    <input 
                      type="number" 
                      className="w-28 bg-[#0d1b2a]/50 border border-primary/10 rounded-xl py-2 px-3 text-center text-white text-xs outline-none focus:border-primary transition-all font-bold" 
                      value={produtosUsados.algicida} 
                      onChange={(e) => setProdutosUsados({...produtosUsados, algicida: parseInt(e.target.value) || 0})} 
                    />
                  </div>

                  {/* Barrilha kg */}
                  <div className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-white/[0.01] border border-white/[0.04]">
                    <span className="text-xs font-semibold text-slate-300">Barrilha Leve / pH+ (kg)</span>
                    <input 
                      type="number" 
                      step="0.1" 
                      className="w-28 bg-[#0d1b2a]/50 border border-primary/10 rounded-xl py-2 px-3 text-center text-white text-xs outline-none focus:border-primary transition-all font-bold" 
                      value={produtosUsados.barrilha} 
                      onChange={(e) => setProdutosUsados({...produtosUsados, barrilha: parseFloat(e.target.value) || 0})} 
                    />
                  </div>

                  {/* Redutor de pH ml */}
                  <div className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-white/[0.01] border border-white/[0.04]">
                    <span className="text-xs font-semibold text-slate-300">Redutor de pH (ml)</span>
                    <input 
                      type="number" 
                      className="w-28 bg-[#0d1b2a]/50 border border-primary/10 rounded-xl py-2 px-3 text-center text-white text-xs outline-none focus:border-primary transition-all font-bold" 
                      value={produtosUsados.redutorPh} 
                      onChange={(e) => setProdutosUsados({...produtosUsados, redutorPh: parseInt(e.target.value) || 0})} 
                    />
                  </div>

                </div>
              </div>
            )}

            {/* ETAPA 5: PARECER, STATUS & DATA PRÓXIMA VISITA (FINALIZAÇÃO COM DESTAQUE) */}
            {step === 5 && (
              <div className="glass-panel p-6 flex flex-col gap-4 animate-fade-in text-left">
                <div className="flex items-center gap-2 mb-1 border-b border-primary/10 pb-3">
                  <CheckCircle2 className="w-4.5 h-4.5 text-accent-teal" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-title">5. Conclusão da Visita</h3>
                </div>

                {/* Status Final da Piscina */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Parecer / Status Final da Piscina</label>
                  <select 
                    className="w-full bg-[#0d1b2a]/50 border border-primary/10 rounded-2xl py-3.5 px-4 text-white text-sm outline-none focus:border-primary focus:bg-[#0d1b2a]/80 cursor-pointer"
                    value={statusFinal} 
                    onChange={(e) => setStatusFinal(e.target.value)}
                  >
                    <option value="liberada">Liberada (Água Cristalina e Segura)</option>
                    <option value="atencao">Atenção (Necessita Ajustes Químicos/Filtração)</option>
                    <option value="interditada">Interditada (Ação Química / Decantação / Manutenção)</option>
                  </select>
                </div>

                {/* Observações */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Observações Técnicas / Parecer</label>
                  <textarea 
                    className="w-full h-24 bg-[#0d1b2a]/50 border border-primary/10 rounded-2xl py-3.5 px-4 text-white text-sm outline-none placeholder-slate-600 focus:border-primary focus:bg-[#0d1b2a]/80 resize-none shadow-inner"
                    placeholder="Descreva detalhes específicos da manutenção, cor da água, processos executados..." 
                    value={observacoes} 
                    onChange={(e) => setObservacoes(e.target.value)}
                  ></textarea>
                </div>

                {/* Data Próxima Visita */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Próxima Visita Técnica Agendada</label>
                  <input 
                    type="date" 
                    className="w-full bg-[#0d1b2a]/50 border border-primary/10 rounded-2xl py-3.5 px-4 text-white text-sm outline-none focus:border-primary focus:bg-[#0d1b2a]/80 font-bold" 
                    value={proximaVisita} 
                    onChange={(e) => setProximaVisita(e.target.value)} 
                  />
                </div>

                {/* Botão de Finalização */}
                <button 
                  type="submit" 
                  className="w-full py-4 mt-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-extrabold rounded-2xl shadow-xl shadow-emerald-500/10 hover:shadow-emerald-500/25 hover:scale-[1.02] active:scale-100 transition-all duration-300 text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Finalizar Relatório e Lançar
                </button>
              </div>
            )}

            {/* BOTÕES DE NAVEGAÇÃO DO WIZARD */}
            <div className="flex gap-4 no-print mt-2">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="flex-1 py-3.5 px-5 bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.08] hover:border-slate-500 text-slate-200 hover:text-white font-semibold rounded-2xl transition-all duration-300 text-xs flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Passo Anterior
                </button>
              )}
              {step < totalSteps && (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="flex-1 py-3.5 px-5 bg-gradient-to-r from-primary to-primary-hover text-white font-bold rounded-2xl shadow-lg hover:scale-[1.01] transition-all duration-300 text-xs flex items-center justify-center gap-2"
                >
                  Próximo Passo
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

          </form>

        </div>
      )}

    </div>
  );
}
export default withRole(TechDashboard, ['tech']);
