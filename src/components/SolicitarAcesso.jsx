import React, { useState } from 'react';
import { Mail, Phone, User, Home, Building, UserCheck, Info } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function SolicitarAcesso({ onSuccess }) {
  const { signUp } = useAuth();
  const [form, setForm] = useState({
    nome: '',
    email: '',
    telefone: '',
    tipo_usuario: 'morador',
    condominio_nome: '',
    bloco_apto: '',
    observacoes: '',
    senha: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const {
      nome,
      email,
      telefone,
      tipo_usuario,
      condominio_nome,
      bloco_apto,
      observacoes,
      senha,
    } = form;
    if (!nome || !email || !senha) {
      setError('Preencha nome, e‑mail e senha.');
      return;
    }
    const { error: signupError } = await signUp({
      email,
      password: senha,
      nome,
      telefone,
      tipo_usuario,
      condominio_id: null, // será associado após aprovação
      residencia: condominio_nome,
      bloco_apto,
      observacoes,
    });
    if (signupError) {
      setError(signupError.message || 'Falha ao solicitar acesso.');
    } else {
      setSuccess(true);
      if (onSuccess) onSuccess();
    }
  };

  if (success) {
    return (
      <div className="p-6 bg-[#0a1424]/80 border border-primary/20 rounded-2xl text-center text-slate-300">
        <Info className="w-6 h-6 mx-auto mb-2 text-primary" />
        <h2 className="text-xl font-bold mb-2">Solicitação enviada</h2>
        <p>Sua conta está pendente de aprovação. Você receberá um e‑mail quando for liberada.</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto my-12 p-6 glass-panel">
      <h2 className="text-2xl font-black text-white mb-6 text-center">Solicitar acesso</h2>
      {error && (
        <div className="p-3 rounded bg-red-500/10 text-red-400 mb-4 text-sm">
          <Info className="inline w-4 h-4 mr-1" /> {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Nome */}
        <div className="flex items-center gap-3 bg-[#0d1b2a]/50 rounded-2xl p-2">
          <User className="w-5 h-5 text-primary" />
          <input
            type="text"
            name="nome"
            placeholder="Nome completo"
            className="flex-1 bg-transparent text-white placeholder-slate-600"
            value={form.nome}
            onChange={handleChange}
            required
          />
        </div>
        {/* Email */}
        <div className="flex items-center gap-3 bg-[#0d1b2a]/50 rounded-2xl p-2">
          <Mail className="w-5 h-5 text-primary" />
          <input
            type="email"
            name="email"
            placeholder="e‑mail"
            className="flex-1 bg-transparent text-white placeholder-slate-600"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        {/* Senha */}
        <div className="flex items-center gap-3 bg-[#0d1b2a]/50 rounded-2xl p-2">
          <Lock className="w-5 h-5 text-primary" />
          <input
            type="password"
            name="senha"
            placeholder="Senha"
            className="flex-1 bg-transparent text-white placeholder-slate-600"
            value={form.senha}
            onChange={handleChange}
            required
          />
        </div>
        {/* Telefone */}
        <div className="flex items-center gap-3 bg-[#0d1b2a]/50 rounded-2xl p-2">
          <Phone className="w-5 h-5 text-primary" />
          <input
            type="tel"
            name="telefone"
            placeholder="Telefone"
            className="flex-1 bg-transparent text-white placeholder-slate-600"
            value={form.telefone}
            onChange={handleChange}
          />
        </div>
        {/* Tipo de Usuário */}
        <div className="flex items-center gap-3 bg-[#0d1b2a]/50 rounded-2xl p-2">
          <UserCheck className="w-5 h-5 text-primary" />
          <select
            name="tipo_usuario"
            className="flex-1 bg-transparent text-white"
            value={form.tipo_usuario}
            onChange={handleChange}
          >
            <option value="morador">Morador</option>
            <option value="tech">Técnico</option>
            <option value="admin">Admin</option>
            <option value="carl" >Síndico</option>
          </select>
        </div>
        {/* Condomínio */}
        <div className="flex items-center gap-3 bg-[#0d1b2a]/50 rounded-2xl p-2">
          <Building className="w-5 h-5 text-primary" />
          <input
            type="text"
            name="condominio_nome"
            placeholder="Condomínio / Residência"
            className="flex-1 bg-transparent text-white placeholder-slate-600"
            value={form.condominio_nome}
            onChange={handleChange}
          />
        </div>
        {/* Bloco/Apto */}
        <div className="flex items-center gap-3 bg-[#0d1b2a]/50 rounded-2xl p-2">
          <Home className="w-5 h-5 text-primary" />
          <input
            type="text"
            name="bloco_apto"
            placeholder="Bloco / Apartamento"
            className="flex-1 bg-transparent text-white placeholder-slate-600"
            value={form.bloco_apto}
            onChange={handleChange}
          />
        </div>
        {/* Observações */}
        <textarea
          name="observacoes"
          placeholder="Observações (opcional)"
          className="w-full bg-[#0d1b2a]/50 border border-primary/10 rounded-2xl p-2 text-white placeholder-slate-600"
          rows={3}
          value={form.observacoes}
          onChange={handleChange}
        />
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-primary to-primary-hover text-white rounded-2xl transition-colors"
        >
          Enviar solicitação
        </button>
      </form>
    </div>
  );
}
