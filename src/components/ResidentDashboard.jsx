import React, { useState, useEffect } from 'react';
import { Calendar, ShieldAlert, Sparkles, CheckCircle, FlameKindling, Info, Droplets } from 'lucide-react';
import Database from '../services/database';
import withRole from '../hoc/withRole';

function ResidentDashboard({ residentUser }) {
  const [pool, setPool] = useState(null);
  const [clientInfo, setClientInfo] = useState(null);

  useEffect(() => {
    if (residentUser?.clientId) {
      const client = Database.getClientById(residentUser.clientId);
      setClientInfo(client);
      
      const pools = Database.getPoolsByClient(residentUser.clientId);
      if (pools.length > 0) {
        setPool(pools[0]);
      }
    }
  }, [residentUser]);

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

  const getStatusDisplay = () => {
    switch (pool?.status?.toLowerCase()) {
      case 'liberada':
        return {
          icon: <CheckCircle className="w-14 h-14 text-accent-teal" />,
          title: 'LIBERADA PARA BANHO',
          alertClass: 'border-emerald-500/20 bg-emerald-500/5 text-accent-teal',
          message: 'A água está limpa, saudável e livre de bactérias. Parâmetros ideais para uso da sua família!'
        };
      case 'atencao':
        return {
          icon: <Info className="w-14 h-14 text-status-atencao" />,
          title: 'LIBERADA COM AJUSTES',
          alertClass: 'border-amber-500/20 bg-amber-500/5 text-status-atencao',
          message: 'A piscina está liberada, mas alguns parâmetros químicos estão em processo de ajuste de rotina.'
        };
      case 'interditada':
        return {
          icon: <ShieldAlert className="w-14 h-14 text-status-interditada" />,
          title: 'INTERDITADA PARA BANHO',
          alertClass: 'border-red-500/20 bg-red-500/5 text-status-interditada',
          message: 'A piscina está interditada para tratamento químico intensivo. Por favor, aguarde a reação dos produtos para sua segurança biológica.'
        };
      default:
        return {
          icon: <Info className="w-14 h-14 text-slate-500" />,
          title: 'SEM DADOS RECENTES',
          alertClass: 'border-white/5 bg-white/[0.01] text-slate-400',
          message: 'Sem dados operacionais registrados recentemente para esta piscina.'
        };
    }
  };

  const statusConfig = getStatusDisplay();

  return (
    <div className="max-w-md mx-auto my-6 md:my-10 px-4 w-full animate-fade-in text-left">
      
      {/* Container Principal */}
      <div className="glass-panel p-6 md:p-8 bg-[#0a1424]/90 border border-primary/20 relative overflow-hidden shadow-2xl">
        
        {/* Glow Decorativo de Topo */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-primary-light to-accent-teal"></div>

        {/* Wave background animation if pool is liberada */}
        {pool?.status === 'liberada' && (
          <div className="absolute bottom-0 left-0 right-0 h-10 overflow-hidden pointer-events-none opacity-20 z-0">
            <div className="wave-bg"></div>
          </div>
        )}

        <div className="flex flex-col items-center text-center relative z-10">
          <span className="text-[9px] text-primary uppercase font-black tracking-widest block mb-1">
            {clientInfo?.nome || 'Condomínio Residencial'}
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-white font-title tracking-wide mb-6">
            ESTADO DA PISCINA
          </h2>

          {pool ? (
            <div className="w-full flex flex-col items-center gap-5 my-2">
              
              {/* Ícone de Status Circular */}
              <div className="p-4 rounded-3xl bg-white/[0.02] border border-white/[0.06] shadow-inner flex items-center justify-center">
                {statusConfig.icon}
              </div>

              {/* Quadro de Alerta / Informações */}
              <div className={`p-5 rounded-2xl border w-full text-center flex flex-col gap-2 ${statusConfig.alertClass}`}>
                <strong className="text-base font-extrabold font-title tracking-wider block">
                  {statusConfig.title}
                </strong>
                <p className="text-xs leading-relaxed text-slate-300">
                  {statusConfig.message}
                </p>
              </div>

              {/* Informação Operacional de Rodapé */}
              <div className="w-full grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-primary/10 text-left">
                <div>
                  <span className="text-[9px] text-slate-500 uppercase block font-bold tracking-wider">Piscina</span>
                  <strong className="text-xs text-white capitalize">{pool.nome}</strong>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-slate-500 uppercase block font-bold tracking-wider">Última Visita</span>
                  <strong className="text-xs text-white font-semibold">{formatDate(pool.ultimaManutencao).substring(0, 10)}</strong>
                </div>
              </div>

            </div>
          ) : (
            <div className="p-8 text-center text-slate-500 text-xs">
              Nenhuma piscina ativa cadastrada para este condomínio.
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
export default withRole(ResidentDashboard, ['resident']);
