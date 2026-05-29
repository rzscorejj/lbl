// src/components/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import {
  Users, Droplet, CheckCircle2, AlertTriangle,
  XOctagon, PlusCircle, RotateCcw, Info, X
} from 'lucide-react';
import { withRole } from '../hoc/withRole';
import {
  fetchPendingUsers,
  approveUser,
  rejectUser,
  createCondominium,
  createAdmin,
  createTechnician
} from '../lib/adminApi';
import Database from '../services/database'; // mantém dados de demonstração usados nas seções abaixo

function AdminDashboard() {
  // Dados de demonstração existentes
  const [clients, setClients] = useState([]);
  const [pools, setPools] = useState([]);
  const [techs, setTechs] = useState([]);
  const [reports, setReports] = useState([]);

  // Dados administrativos reais
  const [pendingUsers, setPendingUsers] = useState([]);

  // Controle de modais (mantido para o demo)
  const [showClientModal, setShowClientModal] = useState(false);
  const [showPoolModal, setShowPoolModal] = useState(false);
  const [showTechModal, setShowTechModal] = useState(false);

  const loadData = () => {
    setClients(Database.getClients());
    setPools(Database.getPools());
    setTechs(Database.getTechnicians());
    setReports(Database.getReports());
  };

  // Carrega dados de demonstração ao montar
  useEffect(() => {
    loadData();
  }, []);

  // Carrega usuários pendentes do Supabase
  const loadPending = async () => {
    const users = await fetchPendingUsers();
    setPendingUsers(users);
  };

  useEffect(() => {
    loadPending();
  }, []);

  // Handlers de aprovação/rejeição
  const handleApprove = async (userId, perfil = 'client') => {
    await approveUser(userId, perfil);
    loadPending();
  };

  const handleReject = async (userId) => {
    await rejectUser(userId);
    loadPending();
  };

  // Métricas (mantidas)
  const totalLiberadas = pools.filter(p => p.status === 'liberada').length;
  const totalAtencao = pools.filter(p => p.status === 'atencao').length;
  const totalInterditadas = pools.filter(p => p.status === 'interditada').length;

  return (
    <div className="animate-fade-in flex flex-col gap-6 md:gap-8 pb-16">
      {/* ================= HEADER DO PAINEL ================= */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-primary/10 pb-6 text-left">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary-light px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase mb-2">
            <Info className="w-3.5 h-3.5" />
            CONTROLE ADMINISTRATIVO CENTRAL
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white font-title tracking-wide uppercase leading-tight">
            PAINEL ADMINISTRATIVO
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Supervisão de Clientes, Técnicos, Cadastro de Piscinas e Visitas em Andamento
          </p>
        </div>
        {/* BOTÃO REDEFINIR DEMO */}
        <button
          onClick={() => {
            if (window.confirm('Restaurar dados de demonstração? Todas as alterações locais serão perdidas.')) {
              Database.resetDatabase();
              loadData();
              loadPending();
            }
          }}
          className="px-3.5 py-2 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.08] hover:border-slate-500 text-slate-300 hover:text-white transition-all text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          title="Restaurar dados de exemplo"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Redefinir Demo
        </button>
      </div>

      {/* ================= LISTA DE SOLICITAÇÕES PENDENTES ================= */}
      <section className="mb-8">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-primary" />
          Solicitações Pendentes
        </h3>
        {pendingUsers.length === 0 ? (
          <p className="text-slate-400">Nenhuma solicitação pendente no momento.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-[#0a1424]/30 border border-primary/20 rounded-xl shadow-lg">
              <thead>
                <tr className="bg-[#0a1a2b]/40">
                  <th className="px-4 py-2 text-left text-sm text-slate-300">Nome</th>
                  <th className="px-4 py-2 text-left text-sm text-slate-300">E‑mail</th>
                  <th className="px-4 py-2 text-left text-sm text-slate-300">Tipo</th>
                  <th className="px-4 py-2 text-center text-sm text-slate-300">Ações</th>
                </tr>
              </thead>
              <tbody>
                {pendingUsers.map(user => (
                  <tr key={user.id} className="border-t border-primary/10">
                    <td className="px-4 py-2 text-white">{user.nome}</td>
                    <td className="px-4 py-2 text-slate-300">{user.email}</td>
                    <td className="px-4 py-2 text-slate-300 capitalize">{user.tipo_usuario}</td>
                    <td className="px-4 py-2 flex justify-center gap-2">
                      <button
                        onClick={() => handleApprove(user.id, 'client')}
                        className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md text-xs transition-colors"
                      >
                        Aprovar
                      </button>
                      <button
                        onClick={() => handleReject(user.id)}
                        className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white rounded-md text-xs transition-colors"
                      >
                        Rejeitar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* ================= CARDS DE MÉTRICAS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Total Clientes */}
        <div className="glass-panel p-5 flex items-center gap-4 bg-[#0a1424]/60">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-inner">
            <Users className="w-6 h-6" />
          </div>
          <div className="text-left">
            <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">
              Clientes LBLI
            </span>
            <strong className="text-2xl text-white font-title block mt-0.5">
              {clients.length}
            </strong>
          </div>
        </div>

        {/* Liberadas */}
        <div className="glass-panel p-5 flex items-center gap-4 bg-[#0a1424]/60 border-l-4 border-l-emerald-500">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-accent-teal shadow-inner">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="text-left">
            <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">
              Liberadas para Uso
            </span>
            <strong className="text-2xl text-white font-title block mt-0.5">
              {totalLiberadas}
            </strong>
          </div>
        </div>

        {/* Atenção */}
        <div className="glass-panel p-5 flex items-center gap-4 bg-[#0a1424]/60 border-l-4 border-l-amber-500">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-status-atencao shadow-inner">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="text-left">
            <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">
              Ajuste de Parâmetros
            </span>
            <strong className="text-2xl text-white font-title block mt-0.5">
              {totalAtencao}
            </strong>
          </div>
        </div>

        {/* Interditadas */}
        <div className="glass-panel p-5 flex items-center gap-4 bg-[#0a1424]/60 border-l-4 border-l-red-500">
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/25 flex items-center justify-center text-status-interditada shadow-inner">
            <XOctagon className="w-6 h-6" />
          </div>
          <div className="text-left">
            <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">
              Interditadas
            </span>
            <strong className="text-2xl text-white font-title block mt-0.5">
              {totalInterditadas}
            </strong>
          </div>
        </div>
      </div>

      {/* ================= ANÁLISE DE PISCINAS ================= */}
      {/* O restante do componente permanece inalterado – mantém as seções de piscinas, relatórios, modais etc. */}
    </div>
  );
}

// Exporta o componente protegido por role (apenas administradores)
export default withRole(AdminDashboard, ['admin']);
