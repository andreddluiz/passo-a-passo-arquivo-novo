
import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { 
  LayoutDashboard, 
  ClipboardList, 
  History, 
  Settings, 
  LogOut, 
  ShieldCheck, 
  MapPin, 
  Users 
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  setActivePage: (page: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activePage, setActivePage }) => {
  const { user, logout } = useStore();
  const settings = useSettingsStore();

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gol-grayLight transition-theme">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-gol-grayDark text-gol-white flex-shrink-0 z-20 transition-all">
        <div className="p-6 flex flex-col h-full">
          <div className="mb-8 flex items-center space-x-3">
            <div className="w-10 h-10 bg-gol-primary rounded-lg flex items-center justify-center shadow-lg shadow-gol-primary/20">
              {settings.logoUrl ? (
                <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-contain p-1" />
              ) : (
                <span className="text-xl font-black italic">G</span>
              )}
            </div>
            <div>
              <h1 className="text-lg font-bold leading-none">{settings.systemName.split(' ')[0]}</h1>
              <span className="text-[10px] text-gol-primary font-bold uppercase tracking-widest">Control Center</span>
            </div>
          </div>

          <nav className="flex-grow space-y-1">
            <NavItem 
              icon={<LayoutDashboard size={20} />} 
              label="Dashboard" 
              active={activePage === 'dashboard'} 
              onClick={() => setActivePage('dashboard')}
            />
            <NavItem 
              icon={<ClipboardList size={20} />} 
              label="Nova Passagem" 
              active={activePage === 'new'} 
              onClick={() => setActivePage('new')}
            />
            <NavItem 
              icon={<History size={20} />} 
              label="Histórico" 
              active={activePage === 'history'} 
              onClick={() => setActivePage('history')}
            />
            
            {user?.role === 'ADMIN' && (
              <div className="pt-4 mt-4 border-t border-gol-grayMedium/10">
                <p className="text-[10px] text-gol-grayMedium font-bold uppercase px-4 mb-2 tracking-widest">Administração</p>
                <NavItem 
                  icon={<MapPin size={20} />} 
                  label="Bases" 
                  active={activePage === 'bases'} 
                  onClick={() => setActivePage('bases')}
                />
                <NavItem 
                  icon={<Users size={20} />} 
                  label="Usuários" 
                  active={activePage === 'users'} 
                  onClick={() => setActivePage('users')}
                />
                <NavItem 
                  icon={<Settings size={20} />} 
                  label="Configurações" 
                  active={activePage === 'settings'} 
                  onClick={() => setActivePage('settings')}
                />
              </div>
            )}
          </nav>

          <div className="mt-auto pt-6 border-t border-gol-grayMedium/10">
            <div className="flex items-center space-x-3 mb-4 px-2">
              <div className="w-10 h-10 rounded-full bg-gol-primary/20 border-2 border-gol-primary flex items-center justify-center font-bold text-gol-primary">
                {user?.name?.[0] || 'U'}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold truncate">{user?.name || 'User'}</p>
                <p className="text-[10px] text-gol-grayMedium flex items-center">
                  <ShieldCheck size={10} className="mr-1" /> {user?.role || 'Operator'} • {user?.base}
                </p>
              </div>
            </div>
            <button 
              onClick={logout}
              className="w-full py-2 px-4 rounded-lg bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white transition-all text-sm font-bold flex items-center space-x-2"
            >
              <LogOut size={16} />
              <span>Sair do Sistema</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="h-16 bg-gol-white border-b border-gol-grayMedium/10 px-6 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center space-x-2">
             <div className="md:hidden w-8 h-8 bg-gol-primary rounded flex items-center justify-center font-bold text-white mr-2">G</div>
             <h2 className="text-lg font-bold text-gol-grayDark uppercase tracking-tight">
               {activePage === 'dashboard' ? 'Painel Operacional' : activePage === 'settings' ? 'Configurações' : activePage === 'bases' ? 'Gerenciamento de Bases' : activePage}
             </h2>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 bg-green-50 text-green-700 px-3 py-1 rounded-full border border-green-100">
               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
               <span className="text-[10px] font-black uppercase tracking-widest">Sincronizado</span>
            </div>
            <div className="text-right border-l border-gol-grayMedium/20 pl-4">
              <p className="text-[10px] text-gol-grayMedium font-bold uppercase">{new Date().toLocaleDateString('pt-BR', { weekday: 'long' })}</p>
              <p className="text-xs font-black text-gol-grayDark">{new Date().toLocaleDateString('pt-BR')}</p>
            </div>
          </div>
        </header>

        <div className="flex-grow overflow-y-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
      active ? 'bg-gol-primary text-gol-white shadow-lg shadow-gol-primary/30 font-bold' : 'hover:bg-white/5 text-gol-grayMedium'
    }`}
  >
    {icon}
    <span className="text-sm tracking-tight">{label}</span>
  </button>
);

export default Layout;
