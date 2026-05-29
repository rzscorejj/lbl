import React from 'react';
import { Droplet, AlertTriangle, XOctagon, CheckCircle2 } from 'lucide-react';

export default function PoolStatusCard({ status, ultimaManutencao, proximaVisita }) {
  const getStatusConfig = () => {
    switch (status?.toLowerCase()) {
      case 'liberada':
        return {
          icon: <CheckCircle2 className="w-10 h-10 text-emerald-400" />,
          title: 'Liberada para Uso',
          description: 'A água da piscina foi tratada e todos os parâmetros químicos (pH, cloro e alcalinidade) estão rigorosamente na faixa ideal de biossegurança.',
          badgeClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
          badgeText: 'Estável & Segura',
          color: '#06d6a0',
          bgGradient: 'linear-gradient(135deg, rgba(6, 214, 160, 0.04) 0%, rgba(0, 180, 216, 0.08) 100%)'
        };
      case 'atencao':
        return {
          icon: <AlertTriangle className="w-10 h-10 text-amber-400 animate-pulse" />,
          title: 'Atenção aos Parâmetros',
          description: 'A água está própria para banho, mas alguns índices químicos passaram por dosagens corretivas de rotina e estão em fase de estabilização.',
          badgeClass: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
          badgeText: 'Sob Ajustes',
          color: '#ffb703',
          bgGradient: 'linear-gradient(135deg, rgba(255, 183, 3, 0.04) 0%, rgba(0, 180, 216, 0.08) 100%)'
        };
      case 'interditada':
        return {
          icon: <XOctagon className="w-10 h-10 text-red-400" />,
          title: 'Interditada para Banho',
          description: 'A piscina está passando por tratamento intensivo de decantação ou choque químico. Por favor, aguarde a liberação do técnico piscineiro.',
          badgeClass: 'bg-red-500/10 text-red-400 border-red-500/25',
          badgeText: 'Ação Química',
          color: '#ef233c',
          bgGradient: 'linear-gradient(135deg, rgba(239, 35, 60, 0.04) 0%, rgba(0, 180, 216, 0.08) 100%)'
        };
      default:
        return {
          icon: <Droplet className="w-10 h-10 text-slate-400" />,
          title: 'Sem Dados Lançados',
          description: 'Não há registros de análises químicas ou intervenções operacionais cadastradas nas últimas 48 horas para esta piscina.',
          badgeClass: 'bg-white/5 text-slate-400 border-white/10',
          badgeText: 'Sem Relatórios',
          color: '#6b859e',
          bgGradient: 'rgba(16, 28, 48, 0.45)'
        };
    }
  };

  const config = getStatusConfig();

  const formatDate = (isoString) => {
    if (!isoString) return 'Não agendada';
    return new Date(isoString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div 
      className="glass-panel p-6 relative overflow-hidden transition-all duration-300 hover:shadow-xl text-left" 
      style={{ 
        background: config.bgGradient,
        borderLeft: `4px solid ${config.color}`
      }}
    >
      <div className="flex flex-col sm:flex-row items-start gap-5">
        {/* Ícone Redondo */}
        <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.04] flex items-center justify-center shrink-0 shadow-inner">
          {config.icon}
        </div>
        
        <div className="flex-1">
          {/* Título e Badge */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
            <h3 className="text-lg md:text-xl font-extrabold text-white font-title tracking-tight">{config.title}</h3>
            <div>
              <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider border ${config.badgeClass}`}>
                {config.badgeText}
              </span>
            </div>
          </div>
          
          {/* Descrição */}
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-5 max-w-2xl">
            {config.description}
          </p>
          
          {/* Rodapé Cronograma */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4.5 border-t border-primary/10">
            <div>
              <span className="text-[9px] text-slate-500 uppercase tracking-widest block font-bold mb-1">Última Manutenção</span>
              <strong className="text-xs md:text-sm text-slate-200 font-semibold">{formatDate(ultimaManutencao)}</strong>
            </div>
            <div>
              <span className="text-[9px] text-slate-500 uppercase tracking-widest block font-bold mb-1">Próxima Visita Técnica</span>
              <strong className="text-xs md:text-sm text-primary-light font-semibold">{formatDate(proximaVisita)}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
