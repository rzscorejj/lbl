// src/lib/api.js
// Funções auxiliares para comunicação com o backend Supabase
import { supabase } from './supabase';

/**
 * Busca o perfil completo do usuário a partir da tabela `profiles`.
 * Retorna o objeto de perfil ou null se não existir.
 */
export async function fetchUserProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  if (error) {
    console.error('Erro ao buscar perfil do usuário:', error.message);
    return null;
  }
  return data;
}
