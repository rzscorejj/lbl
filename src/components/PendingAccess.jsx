import React from 'react';
import { LogOut, Info } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function PendingAccess() {
  const { signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
      <Info className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
      <h2 className="text-2xl font-bold text-white mb-2">Acesso Pendente</h2>
      <p className="text-slate-300 max-w-md mb-6">
        Seu cadastro foi recebido e está aguardando aprovação do administrador. Você receberá um e‑mail assim que o acesso for liberado.
      </p>
      <button
        onClick={handleLogout}
        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary-hover text-white font-semibold rounded-xl hover:scale-105 transition-transform shadow-lg"
      >
        <LogOut className="w-4 h-4" />
        Sair
      </button>
    </div>
  );
}
