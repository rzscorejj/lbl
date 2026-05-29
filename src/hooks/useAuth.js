// src/hooks/useAuth.js
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../services/supabase';

/**
 * Hook customizado que encapsula toda a lógica de autenticação via Supabase.
 * - Mantém o usuário autenticado (auth.user) e seu perfil (`profiles` table).
 * - Expondo funções de login, logout, registro, reset de senha.
 * - Atualiza o estado ao detectar mudanças de sessão.
 */
export function useAuth() {
  const [session, setSession] = useState(null); // supabase session object
  const [user, setUser] = useState(null);       // auth user (from supabase.auth)
  const [profile, setProfile] = useState(null); // dados da tabela profiles
  const [loading, setLoading] = useState(true);

  // Carrega o perfil do usuário a partir da tabela "profiles"
  const fetchProfile = useCallback(async (userId) => {
    if (!userId) {
      setProfile(null);
      return;
    }
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (error && error.code !== 'PGRST116') {
      console.error('Erro ao buscar perfil:', error.message);
      setProfile(null);
    } else {
      setProfile(data);
    }
  }, []);

  // Listener de mudanças de sessão (login/logout)
  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, currentSession) => {
        setSession(currentSession);
        setUser(currentSession?.user ?? null);
        await fetchProfile(currentSession?.user?.id);
        setLoading(false);
      }
    );
    // Verifica sessão ao montar
    (async () => {
      const { data: { session: existingSession } } = await supabase.auth.getSession();
      setSession(existingSession);
      setUser(existingSession?.user ?? null);
      await fetchProfile(existingSession?.user?.id);
      setLoading(false);
    })();
    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, [fetchProfile]);

  // Função de login
  const signIn = async (email, password) => {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) console.error('Erro ao fazer login:', error.message);
    setLoading(false);
    return { error };
  };

  // Função de logout
  const signOut = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signOut();
    if (error) console.error('Erro ao logout:', error.message);
    setLoading(false);
    return { error };
  };

  // Função de registro (cria registro na tabela profiles)
  const signUp = async ({ email, password, nome, telefone, tipo_usuario, condominio_id, residencia, bloco_apto, observacoes }) => {
    setLoading(true);
    // Cria usuário via Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({ email, password });
    if (authError) {
      console.error('Erro ao registrar usuário:', authError.message);
      setLoading(false);
      return { error: authError };
    }
    // Cria perfil vinculado ao usuário recém criado
    const { error: profileError } = await supabase.from('profiles').insert({
      id: authData.user.id,
      nome,
      telefone,
      tipo_usuario,
      status: 'pendente',
      condominio_id,
      residencia,
      bloco_apto,
      observacoes,
    });
    if (profileError) console.error('Erro ao criar perfil:', profileError.message);
    setLoading(false);
    return { error: profileError || authError };
  };

  // Função de reset de senha
  const resetPassword = async (email) => {
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + '/login', // ajustável conforme rota de login
    });
    if (error) console.error('Erro ao solicitar reset de senha:', error.message);
    setLoading(false);
    return { error };
  };

  return {
    user,
    profile,
    session,
    loading,
    signIn,
    signOut,
    signUp,
    resetPassword,
  };
}
