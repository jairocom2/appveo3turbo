import React, { useState } from 'react';
import { User } from '../types';

const VeoLogo: React.FC = () => (
    <div className="flex items-center justify-center space-x-3 mb-4">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 0L24.899 15.101H40L27.5505 24.4385L32.4495 39.5395L20 30.201L7.55051 39.5395L12.4495 24.4385L0 15.101H15.101L20 0Z" fill="url(#paint0_linear_1_2)"/>
            <defs>
                <linearGradient id="paint0_linear_1_2" x1="20" y1="0" x2="20" y2="40" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0dc9bd"/>
                    <stop offset="1" stopColor="#02cf4a"/>
                </linearGradient>
            </defs>
        </svg>
        <span className="text-3xl font-bold text-white tracking-wider">VEO Packs</span>
    </div>
);

interface RegisterProps {
  onRegister: (newUser: Omit<User, 'id' | 'role' | 'blocked'>) => { success: boolean, message: string };
  onGoToLogin: () => void;
}

const Register: React.FC<RegisterProps> = ({ onRegister, onGoToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password) {
        setError('Por favor, preencha todos os campos.');
        return;
    }
    const result = onRegister({ name, email, password });
    if (!result.success) {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-dark p-4">
      <div className="w-full max-w-md bg-[#16161d] p-8 rounded-2xl shadow-[0_0_40px_rgba(13,201,189,0.3)] border border-white/10">
        <VeoLogo />
        <p className="text-center text-brand-subtext mb-8">
          Crie sua conta para acessar os prompts.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <p className="text-red-500 text-sm text-center bg-red-500/10 p-2 rounded-md">{error}</p>}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-brand-subtext mb-2">
              Nome
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu Nome Completo"
              className="w-full bg-[#0B0B12] border border-white/10 rounded-lg py-3 px-4 text-brand-text placeholder-brand-subtext focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all duration-300"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-brand-subtext mb-2">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="w-full bg-[#0B0B12] border border-white/10 rounded-lg py-3 px-4 text-brand-text placeholder-brand-subtext focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all duration-300"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-brand-subtext mb-2">
              Senha
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#0B0B12] border border-white/10 rounded-lg py-3 px-4 text-brand-text placeholder-brand-subtext focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all duration-300"
            />
          </div>
          <button
            type="submit"
            className="w-full flex items-center justify-center py-3 px-4 rounded-lg font-semibold text-white transition-all duration-300 ease-in-out bg-gradient-to-r from-brand-teal to-brand-green hover:from-brand-teal-hover hover:to-brand-green-hover transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark focus:ring-brand-teal"
          >
            Criar Conta
          </button>
        </form>
        <p className="mt-8 text-center text-sm text-brand-subtext">
          Já tem uma conta?{' '}
          <button onClick={onGoToLogin} className="font-semibold text-brand-teal hover:underline focus:outline-none">
            Faça login
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;
