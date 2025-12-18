
import React from 'react';
import { useStore } from '../../store/useStore';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  const { user } = useStore();

  return (
    <header className="h-16 bg-gol-white border-b border-gol-grayMedium/10 px-6 flex items-center justify-between sticky top-0 z-10 transition-theme">
      <div className="flex items-center space-x-2">
         <div className="md:hidden w-8 h-8 bg-gol-primary rounded flex items-center justify-center font-bold text-white mr-2">G</div>
         <h2 className="text-lg font-bold text-gol-grayDark uppercase tracking-tight">
           {title}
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
  );
};

export default Header;
