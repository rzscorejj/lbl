/* src/lib/adminApi.js */
// Funções auxiliares para a camada administrativa usando Supabase
import { supabase } from '../services/supabase';

/**
 * Busca todos os usuários com status 'pendente' na tabela profiles.
 */
export async function fetchPendingUsers() {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('status', 'pendente');
  if (error) {
    console.error('Erro ao buscar usuários pendentes:', error.message);
    return [];
  }
  return data;
}

/**
 * Aprova um usuário pendente, definindo status para 'aprovado' e, opcionalmente, atribuindo um perfil.
 * @param {string} userId - ID do usuário (auth.id)
 * @param {string} perfil - Perfil a ser atribuído (admin|tech|client|resident)
 * @param {string} [condominioId] - ID do condomínio ao qual associar (se aplicável)
 */
export async function approveUser(userId, perfil, condominioId = null) {
  const updates = {
    status: 'aprovado',
    perfil,
  };
  if (condominioId) updates.condominio_id = condominioId;
  const { error } = await supabase.from('profiles').update(updates).eq('id', userId);
  if (error) {
    console.error('Erro ao aprovar usuário:', error.message);
    return { error };
  }
  return { success: true };
}

/**
 * Rejeita um usuário pendente, mudando o status para 'rejeitado'.
 */
export async function rejectUser(userId) {
  const { error } = await supabase.from('profiles').update({ status: 'rejeitado' }).eq('id', userId);
  if (error) {
    console.error('Erro ao rejeitar usuário:', error.message);
    return { error };
  }
  return { success: true };
}

/**
 * Cria um novo condomínio.
 */
export async function createCondominium(condominio) {
  const { data, error } = await supabase.from('condominios').insert([condominio]);
  if (error) {
    console.error('Erro ao criar condomínio:', error.message);
    return { error };
  }
  return { data };
}

/**
 * Cria um novo administrador.
 */
export async function createAdmin(admin) {
  const { data, error } = await supabase.from('profiles').insert([admin]);
  if (error) {
    console.error('Erro ao criar admin:', error.message);
    return { error };
  }
  return { data };
}

/**
 * Cria um novo técnico.
 */
export async function createTechnician(tech) {
  const { data, error } = await supabase.from('profiles').insert([tech]);
  if (error) {
    console.error('Erro ao criar técnico:', error.message);
    return { error };
  }
  return { data };
}
