
import React from 'react';
import { useStore } from '../../store/useStore';

interface PrivateRouteProps {
  children: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const { isAuthenticated, isInitializing } = useStore();

  if (isInitializing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gol-grayLight">
        <div className="w-16 h-16 border-4 border-gol-primary border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-gol-grayMedium font-bold animate-pulse uppercase tracking-widest text-xs">
          Validando Credenciais GOL...
        </p>
      </div>
    );
  }

  // Se não estiver autenticado, o App.tsx já redirecionará para a LoginPage 
  // via renderização condicional, mas este componente reforça a estrutura.
  return <>{isAuthenticated ? children : null}</>;
};

export default PrivateRoute;
