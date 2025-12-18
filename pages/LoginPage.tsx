
import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { AuthService } from '../services/auth.service';
import { Lock, User as UserIcon, Eye, EyeOff, UserPlus, HelpCircle } from 'lucide-react';
import RegisterPage from './Auth/RegisterPage';
import ForgotPasswordPage from './Auth/ForgotPasswordPage';

const LoginPage: React.FC = () => {
  const [view, setView] = useState<'login' | 'register' | 'forgot'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const { setUser, setLoading, loading, setError, error } = useStore();
  const { systemName, logoUrl } = useSettingsStore();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validação de entrada
    if (username.length < 5) {
      setError("Username deve ter no mínimo 5 caracteres.");
      return;
    }
    if (password.length < 8) {
      setError("Sua senha deve conter no mínimo 8 caracteres.");
      return;
    }

    setLoading(true);
    try {
      const userProfile = await AuthService.login(username, password);
      setUser(userProfile);
    } catch (err: any) {
      let msg = "Credenciais inválidas.";
      if (err.code === 'auth/wrong-password') msg = "Senha incorreta.";
      if (err.message === 'Usuário não encontrado.') msg = "Usuário não localizado no sistema GOL.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (view === 'register') return <RegisterPage onBack={() => setView('login')} />;
  if (view === 'forgot') return <ForgotPasswordPage onBack={() => setView('login')} />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gol-grayDark p-4 relative overflow-hidden transition-theme">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gol-primary/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gol-primary/10 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-md z-10 animate-in fade-in zoom-in duration-500">
        <div className="bg-gol-white rounded-3xl shadow-2xl overflow-hidden border border-white/10 backdrop-blur-sm">
          <div className="bg-gol-primary p-10 text-center relative">
            <div className="w-20 h-20 bg-gol-white rounded-2xl mx-auto shadow-xl flex items-center justify-center mb-6 transform -rotate-6 transition-transform hover:rotate-0 cursor-pointer">
              {logoUrl ? (
                <img src={logoUrl} alt="Logo" className="w-full h-full object-contain p-2" />
              ) : (
                <span className="text-4xl font-black italic text-gol-primary">G</span>
              )}
            </div>
            <h1 className="text-2xl font-black text-gol-white tracking-tight uppercase italic leading-none">
              {systemName}
            </h1>
            <p className="text-gol-white/70 text-[10px] mt-2 font-bold tracking-[0.2em] uppercase">
              Operational Handover System
            </p>
          </div>

          <div className="p-10">
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-black text-gol-grayMedium uppercase ml-1">Usuário / RE</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gol-grayMedium" size={18} />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value.toLowerCase())}
                    className="w-full pl-10 pr-4 py-3 bg-gol-grayLight border-none rounded-xl focus:ring-2 focus:ring-gol-primary outline-none transition-all font-medium"
                    placeholder="Ex: carine.soares"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                   <label className="text-xs font-black text-gol-grayMedium uppercase">Senha de Acesso</label>
                   <button 
                    type="button" 
                    onClick={() => setView('forgot')}
                    className="text-[10px] font-bold text-gol-primary hover:underline flex items-center space-x-1"
                   >
                     <HelpCircle size={10} />
                     <span>Esqueceu?</span>
                   </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gol-grayMedium" size={18} />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-12 py-3 bg-gol-grayLight border-none rounded-xl focus:ring-2 focus:ring-gol-primary outline-none transition-all font-medium"
                    placeholder="••••••••"
                    required
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gol-grayMedium hover:text-gol-primary transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 text-red-600 text-[10px] font-black rounded-xl border border-red-100 flex items-center space-x-2 animate-shake">
                  <span>⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gol-primary hover:bg-gol-dark text-gol-white font-black py-4 rounded-xl shadow-xl shadow-gol-primary/30 transform active:scale-[0.98] transition-all disabled:opacity-50 uppercase tracking-widest text-sm flex items-center justify-center space-x-2"
              >
                {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : 'Iniciar Sessão'}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-gol-grayLight flex flex-col items-center space-y-4">
              <button 
                onClick={() => setView('register')}
                className="flex items-center space-x-2 text-xs font-bold text-gol-grayMedium hover:text-gol-primary transition-colors"
              >
                <UserPlus size={16} />
                <span>Não possui conta? <span className="text-gol-primary underline">Solicitar acesso</span></span>
              </button>

              <div className="text-center">
                <p className="text-[9px] text-gol-grayMedium font-bold uppercase tracking-[0.2em]">
                  GOL Linhas Aéreas • Eficiência Operacional
                </p>
                <p className="text-[8px] text-gol-grayMedium/50 mt-1 uppercase">Restricted to Authorized Personnel Only</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
