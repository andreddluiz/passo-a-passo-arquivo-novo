
import React, { useState, useEffect } from 'react';
import { Base } from '../../types';
import { BaseService } from '../../services/base.service';
import { X, Save, AlertTriangle } from 'lucide-react';

interface BaseDialogProps {
  isOpen: boolean;
  onClose: () => void;
  baseToEdit?: Base | null;
}

const BaseDialog: React.FC<BaseDialogProps> = ({ isOpen, onClose, baseToEdit }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    jornada: 8 as 6 | 8,
    numeroTurnos: 4,
    ativa: true
  });

  useEffect(() => {
    if (baseToEdit) {
      setFormData({
        nome: baseToEdit.nome,
        descricao: baseToEdit.descricao,
        jornada: baseToEdit.jornada,
        numeroTurnos: baseToEdit.numeroTurnos,
        ativa: baseToEdit.ativa
      });
    } else {
      setFormData({
        nome: '',
        descricao: '',
        jornada: 8,
        numeroTurnos: 4,
        ativa: true
      });
    }
    setError(null);
  }, [baseToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (baseToEdit) {
        await BaseService.updateBase(baseToEdit.id, formData);
      } else {
        await BaseService.createBase(formData);
      }
      onClose();
    } catch (err: any) {
      setError(err.message || "Erro ao salvar base.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gol-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-gol-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="bg-gol-primary p-6 flex items-center justify-between text-gol-white">
          <h3 className="text-xl font-black uppercase italic tracking-tight">
            {baseToEdit ? 'Editar Base' : 'Nova Base Operacional'}
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-black text-gol-grayMedium uppercase mb-1 ml-1">Código da Base (IATA)</label>
              <input
                type="text"
                required
                maxLength={10}
                className="w-full px-4 py-3 bg-gol-grayLight border-none rounded-xl focus:ring-2 focus:ring-gol-primary outline-none font-bold text-gol-grayDark uppercase placeholder:normal-case"
                placeholder="Ex: POAMX, GRU, CGH"
                value={formData.nome}
                onChange={(e) => setFormData({...formData, nome: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-gol-grayMedium uppercase mb-1 ml-1">Descrição / Nome da Unidade</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 bg-gol-grayLight border-none rounded-xl focus:ring-2 focus:ring-gol-primary outline-none font-medium text-gol-grayDark"
                placeholder="Ex: Porto Alegre - México"
                value={formData.descricao}
                onChange={(e) => setFormData({...formData, descricao: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-gol-grayMedium uppercase mb-1 ml-1">Jornada Padrão</label>
                <select
                  className="w-full px-4 py-3 bg-gol-grayLight border-none rounded-xl focus:ring-2 focus:ring-gol-primary outline-none font-bold text-gol-grayDark"
                  value={formData.jornada}
                  onChange={(e) => setFormData({...formData, jornada: parseInt(e.target.value) as 6 | 8})}
                >
                  <option value={6}>6 Horas</option>
                  <option value={8}>8 Horas</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black text-gol-grayMedium uppercase mb-1 ml-1">Número de Turnos</label>
                <input
                  type="number"
                  min={1}
                  max={4}
                  required
                  className="w-full px-4 py-3 bg-gol-grayLight border-none rounded-xl focus:ring-2 focus:ring-gol-primary outline-none font-bold text-gol-grayDark"
                  value={formData.numeroTurnos}
                  onChange={(e) => setFormData({...formData, numeroTurnos: parseInt(e.target.value)})}
                />
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-gol-grayLight rounded-xl">
              <input
                type="checkbox"
                id="ativa"
                className="w-5 h-5 rounded text-gol-primary focus:ring-gol-primary border-gol-grayMedium/30"
                checked={formData.ativa}
                onChange={(e) => setFormData({...formData, ativa: e.target.checked})}
              />
              <label htmlFor="ativa" className="text-sm font-bold text-gol-grayDark cursor-pointer">Base Ativa para Operações</label>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-xl border border-red-100 flex items-center space-x-2 animate-shake">
              <AlertTriangle size={16} />
              <span>{error}</span>
            </div>
          )}

          <div className="flex space-x-4 pt-4 border-t border-gol-grayLight">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-xl border-2 border-gol-grayMedium/20 text-gol-grayMedium font-black uppercase tracking-widest text-xs hover:bg-gol-grayLight transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gol-primary hover:bg-gol-dark text-gol-white font-black py-3 px-4 rounded-xl shadow-lg shadow-gol-primary/30 transform active:scale-[0.98] transition-all disabled:opacity-50 uppercase tracking-widest text-xs flex items-center justify-center space-x-2"
            >
              {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Save size={16} />}
              <span>{baseToEdit ? 'Atualizar' : 'Salvar Base'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BaseDialog;
