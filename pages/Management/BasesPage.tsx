
import React, { useState, useEffect } from 'react';
import { useBaseStore } from '../../store/useBaseStore';
import { BaseService } from '../../services/base.service';
import { Base } from '../../types';
import BaseDialog from '../../components/Management/BaseDialog';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  MapPin, 
  Clock, 
  Layers, 
  AlertCircle 
} from 'lucide-react';

const BasesPage: React.FC = () => {
  const { bases, setBases, searchQuery, setSearchQuery, loading } = useBaseStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedBase, setSelectedBase] = useState<Base | null>(null);

  // Inscrição em tempo real
  useEffect(() => {
    const unsubscribe = BaseService.subscribeToBases((data) => {
      setBases(data);
    });
    return () => unsubscribe();
  }, [setBases]);

  const handleEdit = (base: Base) => {
    setSelectedBase(base);
    setIsDialogOpen(true);
  };

  const handleCreate = () => {
    setSelectedBase(null);
    setIsDialogOpen(true);
  };

  const handleDelete = async (base: Base) => {
    if (window.confirm(`Tem certeza que deseja excluir a base ${base.nome}? Esta ação não pode ser desfeita.`)) {
      try {
        await BaseService.deleteBase(base.id);
      } catch (err) {
        alert("Erro ao excluir base.");
      }
    }
  };

  const filteredBases = bases.filter(b => 
    b.nome.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.descricao.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-gol-grayDark uppercase italic tracking-tight flex items-center">
            <MapPin className="mr-2 text-gol-primary" size={24} />
            Gerenciamento - Bases
          </h2>
          <p className="text-gol-grayMedium text-sm font-medium">Cadastre e configure as filiais operacionais do sistema.</p>
        </div>
        <button
          onClick={handleCreate}
          className="bg-gol-primary hover:bg-gol-dark text-gol-white px-6 py-3 rounded-xl font-black shadow-xl shadow-gol-primary/20 flex items-center space-x-2 transition-all active:scale-95 uppercase tracking-widest text-xs"
        >
          <Plus size={18} />
          <span>Nova Base</span>
        </button>
      </div>

      <div className="bg-gol-white rounded-2xl shadow-sm border border-gol-grayMedium/10 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gol-grayMedium/10 bg-gol-grayLight/30 flex items-center">
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gol-grayMedium" size={18} />
            <input
              type="text"
              placeholder="Buscar base por nome ou descrição..."
              className="w-full pl-10 pr-4 py-2 bg-gol-white border border-gol-grayMedium/20 rounded-lg focus:ring-2 focus:ring-gol-primary outline-none text-sm transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="ml-auto text-[10px] font-bold text-gol-grayMedium uppercase">
            Total: {filteredBases.length} Bases
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gol-grayLight/50 text-[10px] font-black text-gol-grayMedium uppercase tracking-widest border-b border-gol-grayMedium/10">
                <th className="px-6 py-4">Base (IATA)</th>
                <th className="px-6 py-4">Descrição</th>
                <th className="px-6 py-4">Jornada</th>
                <th className="px-6 py-4">Turnos</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gol-grayMedium/10 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="w-8 h-8 border-2 border-gol-primary border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                    <span className="text-xs font-bold text-gol-grayMedium uppercase tracking-widest">Carregando Bases...</span>
                  </td>
                </tr>
              ) : filteredBases.length > 0 ? (
                filteredBases.map((base) => (
                  <tr key={base.id} className="hover:bg-gol-grayLight/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-black text-gol-primary tracking-tight">{base.nome}</div>
                    </td>
                    <td className="px-6 py-4 font-medium text-gol-grayDark">{base.descricao}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-xs font-bold text-gol-grayMedium">
                        <Clock size={14} className="mr-1" />
                        {base.jornada}h
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-xs font-bold text-gol-grayMedium">
                        <Layers size={14} className="mr-1" />
                        {base.numeroTurnos} Turnos
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        base.ativa 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gol-grayMedium/10 text-gol-grayMedium'
                      }`}>
                        {base.ativa ? 'Ativa' : 'Inativa'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleEdit(base)}
                          className="p-2 text-gol-grayMedium hover:text-gol-primary hover:bg-gol-primary/10 rounded-lg transition-all"
                          title="Editar Base"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(base)}
                          className="p-2 text-gol-grayMedium hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          title="Excluir Base"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center text-gol-grayMedium">
                    <AlertCircle size={32} className="mx-auto mb-2 opacity-20" />
                    <p className="font-bold">Nenhuma base encontrada.</p>
                    <p className="text-xs">Tente ajustar sua busca ou cadastrar uma nova base.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <BaseDialog 
        isOpen={isDialogOpen} 
        onClose={() => setIsDialogOpen(false)} 
        baseToEdit={selectedBase}
      />
    </div>
  );
};

export default BasesPage;
