// src/hoc/withRole.jsx
import React from 'react';
import { useAuth } from '../hooks/useAuth';

/**
 * Higher‑order component that protege um componente verificando a role (perfil) do usuário.
 * @param {React.ComponentType} WrappedComponent – componente que será renderizado se a permissão for válida.
 * @param {string[]} allowedRoles – array de perfis permitidos (ex.: ['admin','tech']).
 */
export function withRole(WrappedComponent, allowedRoles) {
  return function RoleProtected(props) {
    const { profile, loading } = useAuth();

    if (loading) {
      return (
        <div className="flex items-center justify-center h-screen text-white">
          Carregando...
        </div>
      );
    }

    // Usuário não autenticado ou perfil não carregado
    if (!profile) {
      return (
        <div className="flex items-center justify-center h-screen text-white">
          Acesso restrito. Por favor, faça login.
        </div>
      );
    }

    const hasAccess = allowedRoles.includes(profile.perfil);
    if (!hasAccess) {
      return (
        <div className="flex items-center justify-center h-screen text-white">
          Você não tem permissão para acessar esta área.
        </div>
      );
    }

    // Renderiza o componente original
    return <WrappedComponent {...props} />;
  };
}
