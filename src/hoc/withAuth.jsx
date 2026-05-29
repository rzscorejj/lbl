import React from 'react';
import { useAuth } from '../hooks/useAuth';
import Login from '../components/Login';

/**
 * withAuth HOC
 * Wraps a component and ensures the user is authenticated before rendering.
 * If the authentication state is loading, a spinner is shown.
 * If the user is not logged in, the Login component is rendered.
 */
export default function withAuth(WrappedComponent) {
  return function AuthenticatedComponent(props) {
    const { user, loading } = useAuth();

    if (loading) {
      return (
        <div className="flex items-center justify-center h-screen text-white">
          Carregando...
        </div>
      );
    }

    if (!user) {
      return <Login />; // Or you could redirect to a login route
    }

    // User is authenticated – render the wrapped component
    return <WrappedComponent {...props} />;
  };
}
