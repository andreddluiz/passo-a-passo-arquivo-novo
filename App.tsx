
import React, { useState, useEffect } from 'react';
import { useStore } from './store/useStore';
import { useSettingsStore } from './store/useSettingsStore';
import MainLayout from './components/Layout/MainLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import SettingsPage from './pages/SettingsPage';
import BasesPage from './pages/Management/BasesPage';
import PrivateRoute from './components/Auth/PrivateRoute';
import { SettingsService } from './services/settings.service';
import { AuthService } from './services/auth.service';

const App: React.FC = () => {
  const { isAuthenticated, isInitializing, user, setUser, setInitializing } = useStore();
  const { loadSettings } = useSettingsStore();
  const [activePage, setActivePage] = useState('dashboard');

  useEffect(() => {
    const unsubscribe = AuthService.subscribeToAuthChanges((profile) => {
      setUser(profile);
      setInitializing(false);
    });
    return () => unsubscribe();
  }, [setUser, setInitializing]);

  useEffect(() => {
    if (isAuthenticated && user?.base) {
      const unsubscribe = SettingsService.subscribeToSettings(user.base, (settings) => {
        loadSettings(settings);
      });
      return () => unsubscribe();
    }
  }, [isAuthenticated, user?.base, loadSettings]);

  if (isInitializing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gol-grayDark">
        <div className="w-16 h-16 border-4 border-gol-primary border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-gol-white/50 text-xs font-bold uppercase tracking-[0.3em] animate-pulse">Sincronizando GOL Cloud...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <PrivateRoute>
      <MainLayout activePage={activePage} setActivePage={setActivePage}>
        {activePage === 'dashboard' && <DashboardPage />}
        {activePage === 'settings' && <SettingsPage />}
        {activePage === 'bases' && <BasesPage />}
        
        {activePage === 'users' && (
          <div className="p-12 text-center text-gol-grayMedium animate-in slide-in-from-bottom-4 duration-500 bg-white rounded-2xl shadow-sm border border-gol-grayMedium/10">
            <p className="text-3xl mb-4">👥</p>
            <h2 className="text-xl font-bold text-gol-grayDark italic">Gestão de Colaboradores</h2>
            <p className="text-sm max-w-md mx-auto mt-2 text-gol-grayMedium">Módulo em desenvolvimento. Aqui você poderá gerenciar permissões e perfis vinculados à base {user?.base}.</p>
          </div>
        )}

        {(activePage === 'new' || activePage === 'history') && (
          <div className="p-12 text-center text-gol-grayMedium animate-in slide-in-from-bottom-4 duration-500 bg-white rounded-2xl shadow-sm border border-gol-grayMedium/10">
            <p className="text-3xl mb-4">✈️</p>
            <h2 className="text-xl font-bold text-gol-grayDark italic">Módulo de Operações</h2>
            <p className="text-sm max-w-md mx-auto mt-2 text-gol-grayMedium">Funcionalidades de log e histórico em integração com os serviços de base.</p>
          </div>
        )}
      </MainLayout>
    </PrivateRoute>
  );
};

export default App;
