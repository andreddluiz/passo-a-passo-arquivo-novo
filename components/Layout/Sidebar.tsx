
import React from 'react';
import { useStore } from '../../store/useStore';
import { useSettingsStore } from '../../store/useSettingsStore';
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

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage }) => {
  const { user, logout } = useStore();
  const settings = useSettingsStore();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'new', label: 'Nova Passagem', icon: <ClipboardList size={20} /> },
    { id: 'history', label: 'Histórico', icon: <History size={20} /> },
  ];

  const adminItems = [
    { id: 'bases', label: 'Bases', icon: <MapPin size={20} /> },
    { id: 'users', label: 'Usuários', icon: <Users size={20} /> },
    { id: 'settings', label: 'Configurações', icon: <Settings size={20} /> },
  ];

  return (
    <aside className="w-full md:w-64 bg-gol-grayDark text-gol-white flex-shrink-0 z-20 transition-all h-full">
      <div className="p-6 flex flex-col h-full">
        {/* Logo Section */}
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

        {/* Navigation */}
        <nav className="flex-grow space-y-1">
          {navItems.map(item => (
            <NavItem 
              key={item.id}
              icon={item.icon} 
              label={item.label} 
              active={activePage === item.id} 
              onClick={() => setActivePage(item.id)}
            />
          ))}
          
          {user?.role === 'ADMIN' && (
            <div className="pt-4 mt-4 border-t border-gol-grayMedium/10">
              <p className="text-[10px] text-gol-grayMedium font-bold uppercase px-4 mb-2 tracking-widest">Administração</p>
              {adminItems.map(item => (
                <NavItem 
                  key={item.id}
                  icon={item.icon} 
                  label={item.label} 
                  active={activePage === item.id} 
                  onClick={() => setActivePage(item.id)}
                />
              ))}
            </div>
          )}
        </nav>

        {/* User Info & Logout */}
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
            <span>Encerrar Turno</span>
          </button>
        </div>
      </div>
    </aside>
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

export default Sidebar;
