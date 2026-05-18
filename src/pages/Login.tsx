import React, { useState, useEffect } from 'react';
import { useCRM } from '../hooks/useCRM';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { LogIn, Lock, Mail, CheckCircle2 } from 'lucide-react';

export default function Login() {
  const { login, user } = useCRM();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulating API call
    setTimeout(() => {
      if (email === 'admin' && password === '1234') {
        login(email);
      } else {
        setError('Usuário ou senha incorretos.');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm space-y-8"
      >
        <div className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-primary-container/20 rounded-3xl flex items-center justify-center text-primary mb-6">
            <CheckCircle2 size={32} />
          </div>
          <h1 className="text-3xl font-black text-primary tracking-tight">SereneCRM</h1>
          <p className="text-on-surface-variant text-sm font-medium">Bem-vindo ao seu fluxo de eficiência.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
              <input 
                type="text" 
                required
                placeholder="Usuário (admin)" 
                className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl text-sm font-medium text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary-container transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
              <input 
                type="password" 
                required
                placeholder="Senha (1234)" 
                className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl text-sm font-medium text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary-container transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error && (
              <motion.p 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="text-error text-[11px] font-bold px-2"
              >
                {error}
              </motion.p>
            )}
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-on-primary py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-all disabled:opacity-70"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <LogIn size={20} />
                Entrar no Sistema
              </>
            )}
          </button>
        </form>

        <div className="text-center">
          <p className="text-xs text-outline font-medium">
            Esqueceu sua senha? <span className="text-primary font-bold cursor-pointer">Recuperar</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
