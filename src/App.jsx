import React from 'react';
import LandingPage from './components/LandingPage';
import SolicitarAcesso from './components/SolicitarAcesso';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import TechDashboard from './components/TechDashboard';
import ClientDashboard from './components/ClientDashboard';
import ResidentDashboard from './components/ResidentDashboard';
import PendingAccess from './components/PendingAccess';
import { supabase } from './lib/supabase';
import { fetchUserProfile } from './lib/api';

export default function App() {
  const { user, profile, loading, signOut, setSession } = useAuth();
  const [activeTab, setActiveTab] = React.useState('dashboard');

  // Recupera sessão persistente do Supabase ao montar
  React.useEffect(() => {
    const fetchSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const prof = await fetchUserProfile(session.user.id);
        setSession(prof);
        setActiveTab('dashboard');
      }
    };
    fetchSession();
  }, []);

  const handleLoginSuccess = async (userData) => {
    const prof = await fetchUserProfile(userData.id);
    setSession(prof);
    setActiveTab('dashboard');
  };

  const handleLogout = async () => {
    await signOut();
    setActiveTab('landing');
  };

  const renderContent = () => {
    if (loading) return <div className="flex items-center justify-center h-screen text-white">Carregando...</div>;
    if (!user) {
      return <Login onLoginSuccess={handleLoginSuccess} />;
    }
    // If user profile exists and status is pending, show pending access component
    if (profile && profile.status === 'pendente') {
      return <PendingAccess />;
    }
    switch (activeTab) {
      case 'landing':
        return <LandingPage onStartDemo={() => setActiveTab('login')} />;
      case 'dashboard':
      case 'clients':
      case 'techs':
      case 'reports':
      case 'history':
        switch (profile?.perfil) {
          case 'admin':
            return <AdminDashboard />;
          case 'tech':
            return <TechDashboard techUser={user} />;
          case 'client':
            return <ClientDashboard clientUser={user} />;
          case 'resident':
            return <ResidentDashboard residentUser={user} />;
          default:
            return <LandingPage onStartDemo={() => setActiveTab('login')} />;
        }
      default:
        return <LandingPage onStartDemo={() => setActiveTab('login')} />;
    }
  };

  return (
    <div className={`min-h-screen bg-bg-dark text-slate-100 flex flex-col transition-all duration-300 ${user ? 'md:pl-64 pt-16 pb-20 md:pb-6' : 'pt-16'}`}>
      {/* Barra de Navegação Premium */}
      <Navbar 
        user={user} 
        onLogout={handleLogout} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />
      
      {/* Área Principal de Conteúdo */}
      <main className={`flex-1 flex flex-col ${
        user ? 'w-full max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8' : 'w-full'
      }`}>
        {renderContent()}
      </main>
    </div>
  );
}
