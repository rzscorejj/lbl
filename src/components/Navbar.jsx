import React, { useState, useEffect } from 'react';
import { 
  LogOut, User, Menu, X, Droplets, 
  LayoutDashboard, Users, Calendar, 
  FileText, Settings, Plus, Bell, ChevronDown, CheckCircle2, AlertTriangle, XOctagon 
} from 'lucide-react';
import Database from '../services/database';
import Button from './Button';
import './Navbar.css';
export default function Navbar({ user, onLogout, activeTab, setActiveTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [poolStatusSummary, setPoolStatusSummary] = useState({ text: 'Status Geral', color: 'text-emerald-400', bg: 'bg-emerald-500/10' });

  // Carregar status da piscina do cliente ou estatísticas gerais do admin/tech
  useEffect(() => {
    if (!user) return;

    if (user.perfil === 'admin' || user.perfil === 'tech') {
      const pools = Database.getPools();
      const interd = pools.filter(p => p.status === 'interditada').length;
      const atenc = pools.filter(p => p.status === 'atencao').length;
      
      if (interd > 0) {
        setPoolStatusSummary({ 
          text: `${interd} Interditada${interd > 1 ? 's' : ''}`, 
          color: 'text-red-400', 
          bg: 'bg-red-500/10',
          icon: <XOctagon className="w-3.5 h-3.5" />
        });
      } else if (atenc > 0) {
        setPoolStatusSummary({ 
          text: `${atenc} em Atenção`, 
          color: 'text-amber-400', 
          bg: 'bg-amber-500/10',
          icon: <AlertTriangle className="w-3.5 h-3.5" />
        });
      } else {
        setPoolStatusSummary({ 
          text: 'Tudo Estável', 
          color: 'text-emerald-400', 
          bg: 'bg-emerald-500/10',
          icon: <CheckCircle2 className="w-3.5 h-3.5" />
        });
      }
    } else if (user.clientId) {
      const clientPools = Database.getPoolsByClient(user.clientId);
      if (clientPools.length > 0) {
        const pool = clientPools[0];
        if (pool.status === 'liberada') {
          setPoolStatusSummary({ 
            text: 'Liberada para Uso', 
            color: 'text-emerald-400', 
            bg: 'bg-emerald-500/10',
            icon: <CheckCircle2 className="w-3.5 h-3.5" />
          });
        } else if (pool.status === 'atencao') {
          setPoolStatusSummary({ 
            text: 'Atenção aos Dados', 
            color: 'text-amber-400', 
            bg: 'bg-amber-500/10',
            icon: <AlertTriangle className="w-3.5 h-3.5" />
          });
        } else {
          setPoolStatusSummary({ 
            text: 'Interditada', 
            color: 'text-red-400', 
            bg: 'bg-red-500/10',
            icon: <XOctagon className="w-3.5 h-3.5" />
          });
        }
      }
    }
  }, [user, activeTab]);

  const getProfileBadgeLabel = (role) => {
    switch (role) {
      case 'admin': return 'Gestor LBLI';
      case 'tech': return 'Técnico LBLI';
      case 'client': return 'Responsável';
      case 'resident': return 'Morador';
      default: return 'Visitante';
    }
  };

  const getSidebarLinks = () => {
    if (!user) {
      return [
        { id: 'landing', label: 'Apresentação', icon: <Droplets className="w-4 h-4" /> },
        { id: 'login', label: 'Entrar', icon: <User className="w-4 h-4" /> }
      ];
    }

    switch (user.perfil) {
      case 'admin':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'clients', label: 'Clientes', icon: <Users className="w-4 h-4" /> },
          { id: 'reports', label: 'Relatórios', icon: <FileText className="w-4 h-4" /> },
          { id: 'settings', label: 'Configurações', icon: <Settings className="w-4 h-4" /> }
        ];
      case 'tech':
        return [
          { id: 'dashboard', label: 'Minha Agenda', icon: <Calendar className="w-4 h-4" /> },
          { id: 'reports', label: 'Histórico Envios', icon: <FileText className="w-4 h-4" /> },
          { id: 'settings', label: 'Configurações', icon: <Settings className="w-4 h-4" /> }
        ];
      case 'client':
        return [
          { id: 'dashboard', label: 'Status da Piscina', icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'history', label: 'Histórico Visitas', icon: <FileText className="w-4 h-4" /> },
          { id: 'settings', label: 'Configurações', icon: <Settings className="w-4 h-4" /> }
        ];
      case 'resident':
        return [
          { id: 'dashboard', label: 'Estado da Piscina', icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'settings', label: 'Configurações', icon: <Settings className="w-4 h-4" /> }
        ];
      default:
        return [];
    }
  };

  const links = getSidebarLinks();

  const handleLinkClick = (tabId) => {
    if (tabId === 'settings') {
      alert('Funcionalidade de Configurações está simulada e ativa no dashboard premium.');
      return;
    }
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  // Se não estiver logado, renderiza apenas uma barra de topo simplificada
  if (!user) {
    return (
      <header className="navbar-header">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => handleLinkClick('landing')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-accent-teal flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-base text-white font-title tracking-wider">LBLI</span>
                <span className="font-normal text-[9px] bg-cyan-500/10 text-primary px-1.5 py-0.5 rounded border border-cyan-500/20">PISCINAS</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={() => handleLinkClick('landing')}
              className={`text-sm font-medium transition-colors ${activeTab === 'landing' ? 'text-primary' : 'text-slate-400 hover:text-white'}`}
            >
              Apresentação
            </button>
            <button 
              onClick={() => handleLinkClick('login')}
              className="px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-primary to-primary-hover rounded-xl shadow-lg shadow-cyan-500/20 hover:scale-105 transition-transform"
            >
              Acessar Painel
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      {/* ================= DESKTOP SIDEBAR ================= */}
      <aside className="navbar-sidebar">
        
        {/* LOGO AREA */}
        <div className="p-6 border-b border-primary/10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent-teal flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Droplets className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="font-extrabold text-lg text-white font-title tracking-wider leading-none">LBLI</span>
              <span className="font-bold text-[8px] bg-primary/10 text-primary-light px-1 py-0.5 rounded border border-primary/25">PISCINAS</span>
            </div>
            <span className="text-[9px] text-slate-500 font-semibold font-title tracking-widest uppercase block mt-1">Gestão Premium</span>
          </div>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="flex-1 px-4 py-6 flex flex-col gap-1.5 overflow-y-auto">
          {links.map(link => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`navbar-link ${activeTab === link.id ? 'active' : ''}`}
            >
              <span className={`transition-colors duration-200 ${
                activeTab === link.id ? 'text-primary' : 'text-slate-400 group-hover:text-primary-light'
              }`}>
                {link.icon}
              </span>
              {link.label}
            </button>
          ))}
        </nav>

        {/* LOGGED USER CARD */}
        <div className="p-4 border-t border-primary/10 bg-white/[0.01]">
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary-light text-sm font-bold font-title">
              {user.nome.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <span className="block text-xs font-bold text-white truncate">{user.nome}</span>
              <span className="block text-[9px] font-bold text-accent-teal uppercase tracking-wider mt-0.5">
                {getProfileBadgeLabel(user.perfil)}
              </span>
            </div>
            <button 
              onClick={onLogout}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
              title="Sair do sistema"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

      </aside>

      {/* ================= DESKTOP STICKY TOPBAR ================= */}
      <header className="navbar-topbar">
        
        {/* Lado Esquerdo: Contexto Ativo */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 font-semibold hidden sm:inline">Unidade:</span>
          <span className="text-sm font-extrabold text-white bg-white/[0.03] border border-white/[0.08] px-3 py-1.5 rounded-xl flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>
            {user.perfil === 'admin' ? 'Painel Central LBLI' : user.perfil === 'tech' ? 'Operações de Campo' : 'Condomínio / Residência'}
          </span>
        </div>

        {/* Lado Direito: Notificações, Status e Avatar */}
        <div className="flex items-center gap-4">
          
          {/* Status Geral / Indicador de Saúde da Água */}
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold font-title ${poolStatusSummary.bg} ${poolStatusSummary.color} border border-white/[0.04] shadow-inner`}>
            {poolStatusSummary.icon}
            <span>{poolStatusSummary.text}</span>
          </div>

          {/* Botão Ação Rápida (Ex: Novo Relatório) */}
          {(user.perfil === 'admin' || user.perfil === 'tech') && (
            <Button
              variant="primary"
              onClick={() => handleLinkClick('dashboard')}
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Nova Visita</span>
            </Button>
          )}

          {/* Notificações */}
          <button className="p-2 rounded-xl bg-white/[0.02] border border-white/[0.06] text-slate-400 hover:text-white transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-accent-teal rounded-full"></span>
          </button>

          {/* Avatar Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center gap-2 p-1 rounded-xl hover:bg-white/[0.03] transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-[#0a1424] border border-primary/20 flex items-center justify-center text-primary-light font-bold font-title">
                {user.nome.charAt(0)}
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-[#0a1424] border border-primary/10 rounded-2xl shadow-xl p-2 flex flex-col gap-1 z-50">
                <div className="px-3 py-2 border-b border-white/[0.05]">
                  <span className="block text-xs font-bold text-white truncate">{user.nome}</span>
                  <span className="block text-[9px] text-slate-500">{user.email}</span>
                </div>
                <button 
                  onClick={() => { setProfileDropdownOpen(false); handleLinkClick('settings'); }} 
                  className="w-full text-left text-xs font-semibold px-3 py-2 text-slate-300 hover:bg-white/[0.03] hover:text-white rounded-xl transition-all"
                >
                  Meu Perfil
                </button>
                <button 
                  onClick={onLogout} 
                  className="w-full text-left text-xs font-semibold px-3 py-2 text-red-400 hover:bg-red-500/10 rounded-xl transition-all flex items-center gap-2"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sair do Sistema
                </button>
              </div>
            )}
          </div>

        </div>

      </header>

      {/* ================= MOBILE BOTTOM MENU DOCK ================= */}
      <nav className="navbar-mobile">
        {links.map(link => (
          <button
            key={link.id}
            onClick={() => handleLinkClick(link.id)}
            className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-xl transition-all ${
              activeTab === link.id
                ? 'text-primary'
                : 'text-slate-400'
            }`}
          >
            {link.icon}
            <span className="text-[9px] font-bold tracking-tight uppercase leading-none">{link.label.split(' ')[0]}</span>
          </button>
        ))}
        <button 
          onClick={onLogout}
          className="flex flex-col items-center justify-center gap-1 py-1 px-3 text-slate-400 hover:text-red-400"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-[9px] font-bold tracking-tight uppercase leading-none">Sair</span>
        </button>
      </nav>

      {/* MOBILE HEADER TOPBAR (LOGO + NOTIFICATIONS) */}
      <header className="navbar-mobile-header">
        <div className="flex items-center gap-2" onClick={() => handleLinkClick('landing')}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent-teal flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Droplets className="w-4 h-4 text-white" />
          </div>
          <span className="font-extrabold text-sm text-white font-title tracking-wider">LBLI PISCINAS</span>
        </div>

        <div className="flex items-center gap-2">
          <div className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${poolStatusSummary.bg} ${poolStatusSummary.color}`}>
            {poolStatusSummary.text}
          </div>
          <button className="p-1.5 rounded-lg bg-white/[0.02] border border-white/[0.04] text-slate-400 hover:text-white">
            <Bell className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>
    </>
  );
}
