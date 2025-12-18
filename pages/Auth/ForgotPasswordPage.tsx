
import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { AuthService } from '../../services/auth.service';
import { Mail, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';

interface ForgotPasswordPageProps {
  onBack: () => void;
}

const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onBack }) => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const { setLoading, loading, setError, error } = useStore();

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await AuthService.forgotPassword(email);
      setSent(true);
    } catch (err: any) {
      setError("Verifique se o e-mail está correto e tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gol-grayDark p-4 relative">
      <div className="w-full max-w-md z-10 bg-gol-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-gol-primary p-6 flex items-center justify-between">
          <button onClick={onBack} className="text-gol-white hover:bg-white/20 p-2 rounded-full transition-all">
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-xl font-black text-gol-white uppercase italic tracking-tight">Recuperar Acesso</h2>
          <div className="w-10"></div>
        </div>

        <div className="p-10">
          {!sent ? (
            <form onSubmit={handleReset} className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gol-primary/10 text-gol-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail size={32} />
                </div>
                <p className="text-sm text-gol-grayDark font-medium">
                  Informe seu e-mail corporativo cadastrado para receber as instruções de redefinição.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-gol-grayMedium uppercase ml-1">E-mail Corporativo</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gol-grayMedium" size={18} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gol-grayLight border-none rounded-xl focus:ring-2 focus:ring-gol-primary outline-none transition-all font-medium"
                    placeholder="nome@gol.com.br"
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-xl border border-red-100 flex items-center space-x-2">
                  <span>⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gol-primary hover:bg-gol-dark text-gol-white font-black py-4 rounded-xl shadow-xl shadow-gol-primary/30 transform active:scale-[0.98] transition-all disabled:opacity-50 uppercase tracking-widest text-sm flex items-center justify-center space-x-2"
              >
                {loading ? 'Enviando...' : (
                  <>
                    <Send size={18} />
                    <span>Enviar Link de Resgate</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="text-center space-y-6 py-4 animate-in zoom-in duration-300">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={48} />
              </div>
              <div>
                <h3 className="text-xl font-black text-gol-grayDark uppercase">E-mail Enviado!</h3>
                <p className="text-sm text-gol-grayMedium mt-2">
                  Verifique sua caixa de entrada (e spam) em <span className="text-gol-grayDark font-bold">{email}</span>. 
                  Siga as instruções para criar sua nova senha.
                </p>
              </div>
              <button
                onClick={onBack}
                className="w-full py-3 px-4 rounded-xl border-2 border-gol-primary text-gol-primary font-black uppercase tracking-widest text-xs hover:bg-gol-primary hover:text-white transition-all"
              >
                Voltar ao Início
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
