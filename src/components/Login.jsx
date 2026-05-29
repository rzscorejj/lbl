import React, { useState } from 'react';
import { Mail, Lock, LogIn, Droplets, Eye, Info } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { signIn } = useAuth();

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }
    const { error: loginError } = await signIn(email, password);
    if (loginError) {
      setError(loginError.message || 'Falha ao fazer login.');
    } else {
      // sucesso: the auth listener will update user/profile globally
      // optionally invoke callback with updated user profile
      if (onLoginSuccess) {
        // get current session profile via supabase (handled by parent effect)
        onLoginSuccess(null);
      }
    }
  };

  const handleQuickLogin = () => {
    // Quick login removed for production version
    setError('Login rápido não está disponível na versão de produção.');
  };

  return (
    <div className="max-w-md mx-auto my-16 px-4 md:px-0 w-full animate-fade-in flex flex-col justify-center min-h-[70vh]">
      {/* Container Principal em Glassmorphism */}
      <div className="glass-panel p-8 bg-[#0a1424]/80 border border-primary/20 relative overflow-hidden shadow-2xl">
        {/* Glow Decorativo de Topo */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-primary-light to-accent-teal" />
        {/* Logo Decorativa */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary to-accent-teal flex items-center justify-center shadow-lg shadow-cyan-500/20 mb-3 border-4 border-[#0a1424]">
            <Droplets className="w-10 h-10 text-white animate-pulse" />
          </div>
          <h2 className="text-2xl font-black text-white font-title tracking-wider">ACESSAR PLATAFORMA</h2>
          <p className="text-xs text-slate-400 mt-1.5 text-center leading-relaxed max-w-[280px]">
            Painel integrado de controle químico e operacional LBLI Piscinas
          </p>
        </div>
        {error && (
          <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold mb-6 text-center flex items-center justify-center gap-2">
            <Info className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {/* Formulário de Login */}
        <form onSubmit={handleLoginSubmit} className="flex flex-col gap-5">
          {/* Email Group */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Endereço de E-mail</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <Mail className="w-4.5 h-4.5" />
              </span>
              <input
                type="email"
                className="w-full bg-[#0d1b2a]/50 border border-primary/10 rounded-2xl py-3.5 pl-12 pr-4 text-white text-sm outline-none placeholder-slate-600 focus:border-primary focus:bg-[#0d1b2a]/80 focus:ring-4 focus:ring-primary/10 transition-all duration-300 shadow-inner"
                placeholder="exemplo@lblpiscinas.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          {/* Senha Group */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Senha de Acesso</label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[10px] font-bold text-primary hover:text-primary-light transition-colors uppercase tracking-wider"
              >
                {showPassword ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <Lock className="w-4.5 h-4.5" />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                className="w-full bg-[#0d1b2a]/50 border border-primary/10 rounded-2xl py-3.5 pl-12 pr-12 text-white text-sm outline-none placeholder-slate-600 focus:border-primary focus:bg-[#0d1b2a]/80 focus:ring-4 focus:ring-primary/10 transition-all duration-300 shadow-inner"
                placeholder="Digite sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 cursor-pointer hover:text-white transition-colors" onClick={() => setShowPassword(!showPassword)}>
                <Eye className="w-4.5 h-4.5" />
              </span>
            </div>
          </div>
          {/* Botão Entrar */}
          <button
            type="submit"
            className="w-full py-4 mt-2 bg-gradient-to-r from-primary to-primary-hover hover:from-primary hover:to-accent-teal text-white font-bold rounded-2xl shadow-xl shadow-cyan-500/10 hover:shadow-cyan-500/25 hover:scale-[1.02] active:scale-100 transition-all duration-300 text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogIn className="w-4.5 h-4.5" />
            Entrar no Sistema
          </button>
        </form>
        {/* Divisor */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-primary/10" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-[#0a1424] px-4.5 py-1 rounded-full text-[9px] uppercase font-black text-slate-500 tracking-widest border border-primary/10">ou</span>
          </div>
        </div>
        {/* Botão Solicitar Acesso */}
        <button
          type="button"
          onClick={handleQuickLogin}
          className="w-full py-3 bg-gradient-to-r from-primary/30 to-primary/20 text-slate-400 font-medium rounded-2xl hover:from-primary/40 hover:to-primary/30 transition-colors duration-300"
        >
          Solicitar acesso
        </button>
      </div>
    </div>
  );
}
