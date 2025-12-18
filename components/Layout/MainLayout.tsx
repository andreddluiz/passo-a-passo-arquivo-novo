
import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

interface MainLayoutProps {
  children: React.ReactNode;
  activePage: string;
  setActivePage: (page: string) => void;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children, activePage, setActivePage }) => {
  const getPageTitle = () => {
    switch (activePage) {
      case 'dashboard': return 'Painel Operacional';
      case 'settings': return 'Configurações do Sistema';
      case 'bases': return 'Gerenciamento de Bases';
      case 'users': return 'Gestão de Usuários';
      case 'new': return 'Registro de Turno';
      case 'history': return 'Logs Históricos';
      default: return activePage;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gol-grayLight transition-theme">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="flex-grow flex flex-col min-w-0 h-screen overflow-hidden">
        <Header title={getPageTitle()} />
        <main className="flex-grow overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
