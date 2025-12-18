
import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { AuthService } from '../../services/auth.service';
import { User, ShieldCheck, Mail, Lock, User as UserIcon, ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';

interface RegisterPageProps {
  onBack: () => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    base: 'GRU'
  });
  
  const { setLoading, loading, setError, error } = useStore();
  const [strength, setStrength] = useState(0);

  // Validação de força de senha
  useEffect(() => {
    let s = 0;
    if (formData.password.length >= 8) s++;
    if (/[A-Z]/.test(formData.password)) s++;
    if (/[a-z]/.test(formData.password)) s++;
    if (/[0-9]/.test(formData.password)) s++;
    if (/[^A-Za-z0-9]/.test(formData.password)) s++;
    setStrength(s);
  }, [formData.password]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validações básicas
    if (formData.password !== formData.confirmPassword) {
      setError("As senhas não conferem.");
      return;
    }
    if (strength < 4) {
      setError("A senha não atinge os requisitos mínimos de segurança.");
      return;
    }
    if (!/^[a-z0-9.]+$/.test(formData.username)) {
      setError("Username deve conter apenas letras minúsculas, números e pontos.");
      return;
    }

    setLoading(true);
    try {
      await AuthService.register({
        name: formData.name,
        username: formData.username,
        email: formData.email,
        base: formData.base
      }, formData.password);
      // O App.tsx detectará a mudança de estado e redirecionará
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gol-grayDark p-4 relative overflow-y-auto py-12">
      <div className="w-full max-w-lg z-10 bg-gol-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-gol-primary p-6 flex items-center justify-between">
          <button onClick={onBack} className="text-gol-white hover:bg-white/20 p-2 rounded-full transition-all">
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-xl font-black text-gol-white uppercase italic">Criar Conta ShiftFlow</h2>
          <div className="w-10"></div>
        </div>

        <form onSubmit={handleRegister} className="p-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="space-y-1">
                <label className="text-[10px] font-black text-gol-grayMedium uppercase ml-1">Nome Completo</label>
                <div className="relative">
                  <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-gol-grayMedium" size={16} />
                  <input
                    type="text"
                    required
                    className="w-full pl-10 pr-4 py-2 bg-gol-grayLight border-none rounded-xl focus:ring-2 focus:ring-gol-primary outline-none text-sm font-medium"
                    placeholder="Ex: Carine Soares"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
             </div>
             <div className="space-y-1">
                <label className="text-[10px] font-black text-gol-grayMedium uppercase ml-1">Username / RE</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gol-grayMedium" size={16} />
                  <input
                    type="text"
                    required
                    className="w-full pl-10 pr-4 py-2 bg-gol-grayLight border-none rounded-xl focus:ring-2 focus:ring-gol-primary outline-none text-sm font-medium"
                    placeholder="carine.soares"
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value.toLowerCase()})}
                  />
                </div>
             </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-gol-grayMedium uppercase ml-1">E-mail Corporativo</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gol-grayMedium" size={16} />
              <input
                type="email"
                required
                className="w-full pl-10 pr-4 py-2 bg-gol-grayLight border-none rounded-xl focus:ring-2 focus:ring-gol-primary outline-none text-sm font-medium"
                placeholder="nome@gol.com.br"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="space-y-1">
                <label className="text-[10px] font-black text-gol-grayMedium uppercase ml-1">Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gol-grayMedium" size={16} />
                  <input
                    type="password"
                    required
                    className="w-full pl-10 pr-4 py-2 bg-gol-grayLight border-none rounded-xl focus:ring-2 focus:ring-gol-primary outline-none text-sm font-medium"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>
             </div>
             <div className="space-y-1">
                <label className="text-[10px] font-black text-gol-grayMedium uppercase ml-1">Confirmar Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gol-grayMedium" size={16} />
                  <input
                    type="password"
                    required
                    className="w-full pl-10 pr-4 py-2 bg-gol-grayLight border-none rounded-xl focus:ring-2 focus:ring-gol-primary outline-none text-sm font-medium"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  />
                </div>
             </div>
          </div>

          {/* Strength Meter */}
          <div className="space-y-2 py-2">
            <div className="flex justify-between items-center text-[10px] font-bold uppercase text-gol-grayMedium">
              <span>Força da Senha</span>
              <span className={strength >= 4 ? 'text-green-600' : 'text-orange-500'}>
                {strength < 3 ? 'Fraca' : strength < 5 ? 'Média' : 'Forte'}
              </span>
            </div>
            <div className="flex space-x-1 h-1">
              {[1, 2, 3, 4, 5].map((idx) => (
                <div key={idx} className={`flex-grow rounded-full transition-all duration-500 ${idx <= strength ? (strength >= 4 ? 'bg-green-500' : 'bg-orange-500') : 'bg-gol-grayMedium/20'}`}></div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
              <Requirement met={formData.password.length >= 8} label="8+ caracteres" />
              <Requirement met={/[A-Z]/.test(formData.password)} label="Letra Maiúscula" />
              <Requirement met={/[0-9]/.test(formData.password)} label="Número" />
              <Requirement met={/[^A-Za-z0-9]/.test(formData.password)} label="Símbolo" />
            </div>
          </div>

          <div className="bg-gol-grayLight/50 p-4 rounded-xl border border-gol-grayMedium/10">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input type="checkbox" required className="w-4 h-4 rounded text-gol-primary focus:ring-gol-primary border-gol-grayMedium/30" />
              <span className="text-[10px] text-gol-grayDark font-medium">
                Li e concordo com os Termos de Segurança e Ética Digital da GOL Linhas Aéreas.
              </span>
            </label>
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-[10px] font-black rounded-xl border border-red-100 flex items-center space-x-2 animate-shake">
              <XCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gol-primary hover:bg-gol-dark text-gol-white font-black py-4 rounded-xl shadow-xl shadow-gol-primary/30 transform active:scale-[0.98] transition-all disabled:opacity-50 uppercase tracking-widest text-sm flex items-center justify-center space-x-2"
          >
            {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : 'Criar minha conta'}
          </button>
        </form>
      </div>
    </div>
  );
};

const Requirement = ({ met, label }: { met: boolean; label: string }) => (
  <div className={`flex items-center space-x-1 text-[9px] font-bold ${met ? 'text-green-600' : 'text-gol-grayMedium'}`}>
    {met ? <CheckCircle2 size={10} /> : <div className="w-2.5 h-2.5 rounded-full border border-current"></div>}
    <span>{label}</span>
  </div>
);

export default RegisterPage;
