
import React, { useState } from 'react';
import { useSettingsStore } from '../store/useSettingsStore';
import { useStore } from '../store/useStore';
import { palettes } from '../theme/themes';
import { SettingsService } from '../services/settings.service';
import { Save, Palette as PaletteIcon, Type, Image as ImageIcon } from 'lucide-react';

const SettingsPage: React.FC = () => {
  const settings = useSettingsStore();
  const { user } = useStore();
  
  const [localName, setLocalName] = useState(settings.systemName);
  const [localLogo, setLocalLogo] = useState(settings.logoUrl);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePaletteSelect = (p: typeof palettes[0]) => {
    settings.setSettings({
      paletteName: p.name,
      primaryColor: p.primary,
      darkColor: p.dark
    });
  };

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await SettingsService.saveSettings(user.base, {
        systemName: localName,
        logoUrl: localLogo,
        paletteName: settings.paletteName,
        primaryColor: settings.primaryColor,
        darkColor: settings.darkColor
      }, user.id);
      
      settings.setSettings({ systemName: localName, logoUrl: localLogo });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (e) {
      alert("Erro ao salvar configurações.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gol-grayDark">Configurações do Sistema</h2>
          <p className="text-gol-grayMedium text-sm">Personalize a identidade visual do seu terminal operacional.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center space-x-2 bg-gol-primary hover:bg-gol-dark text-gol-white px-6 py-2.5 rounded-lg font-bold shadow-lg transition-all active:scale-95 disabled:opacity-50"
        >
          {saving ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Save size={20} />}
          <span>{saving ? 'Salvando...' : 'Salvar Alterações'}</span>
        </button>
      </div>

      {success && (
        <div className="bg-green-100 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center space-x-2">
          <span>✅</span>
          <span>Configurações atualizadas com sucesso para a base {user?.base}!</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Identidade */}
        <div className="bg-gol-white p-6 rounded-xl shadow-sm border border-gol-grayMedium/10 space-y-6">
          <div className="flex items-center space-x-2 border-b border-gol-grayMedium/10 pb-4">
            <Type size={18} className="text-gol-primary" />
            <h3 className="font-bold">Identidade</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gol-grayMedium uppercase mb-2">Nome do Sistema</label>
              <input 
                type="text" 
                value={localName}
                onChange={(e) => setLocalName(e.target.value)}
                className="w-full px-4 py-2 border border-gol-grayMedium/20 rounded-lg focus:ring-2 focus:ring-gol-primary outline-none transition-all"
                placeholder="Ex: ShiftFlow GOL"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gol-grayMedium uppercase mb-2">URL do Logo Customizado</label>
              <div className="flex space-x-2">
                <input 
                  type="text" 
                  value={localLogo}
                  onChange={(e) => setLocalLogo(e.target.value)}
                  className="flex-grow px-4 py-2 border border-gol-grayMedium/20 rounded-lg focus:ring-2 focus:ring-gol-primary outline-none transition-all text-sm"
                  placeholder="https://sua-empresa.com/logo.png"
                />
              </div>
              <p className="text-[10px] text-gol-grayMedium mt-1 italic">*Em produção, utilize o upload para Firebase Storage.</p>
            </div>
          </div>
        </div>

        {/* Visual e Cores */}
        <div className="bg-gol-white p-6 rounded-xl shadow-sm border border-gol-grayMedium/10 space-y-6">
          <div className="flex items-center space-x-2 border-b border-gol-grayMedium/10 pb-4">
            <PaletteIcon size={18} className="text-gol-primary" />
            <h3 className="font-bold">Paleta de Cores</h3>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {palettes.map((p) => (
              <button
                key={p.name}
                onClick={() => handlePaletteSelect(p)}
                className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
                  settings.paletteName === p.name ? 'border-gol-primary bg-gol-primary/5' : 'border-gol-grayMedium/10 hover:border-gol-grayMedium/30'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="flex space-x-1">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: p.primary }}></div>
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: p.dark }}></div>
                  </div>
                  <span className="text-sm font-semibold">{p.name}</span>
                </div>
                {settings.paletteName === p.name && <div className="w-2 h-2 rounded-full bg-gol-primary"></div>}
              </button>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div className="md:col-span-2 bg-gol-grayDark p-8 rounded-xl flex items-center justify-center border-4 border-dashed border-gol-grayMedium/20">
          <div className="bg-gol-white w-full max-w-sm rounded-lg shadow-xl overflow-hidden transform scale-90 md:scale-100">
             <div className="bg-gol-primary p-4 flex items-center space-x-3">
                <div className="w-8 h-8 bg-gol-white rounded flex items-center justify-center font-bold text-gol-primary">
                  {localLogo ? <img src={localLogo} alt="Logo" className="w-full h-full object-contain" /> : 'G'}
                </div>
                <span className="text-gol-white font-bold">{localName}</span>
             </div>
             <div className="p-4 space-y-3">
                <div className="h-4 bg-gol-grayLight rounded w-3/4"></div>
                <div className="h-4 bg-gol-grayLight rounded w-1/2"></div>
                <button className="w-full bg-gol-primary text-white text-xs py-2 rounded font-bold mt-2">BOTÃO PREVIEW</button>
             </div>
          </div>
          <div className="ml-8 text-gol-white hidden lg:block">
            <p className="font-bold opacity-50 uppercase text-xs tracking-widest">Visualização em tempo real</p>
            <p className="text-sm mt-2">O branding será aplicado para todos os usuários da base <span className="text-gol-primary font-bold">{user?.base}</span>.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
