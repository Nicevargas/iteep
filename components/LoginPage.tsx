
import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: () => void;
  onBack: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBack }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0f172a]">
      {/* Left side branding */}
      <div className="hidden md:flex flex-1 flex-col justify-center items-center p-12 text-white bg-gradient-to-br from-[#0f172a] to-[#1e293b] border-r border-white/5">
        <div className="relative mb-8">
           <div className="w-32 h-32 bg-yellow-600 rounded-full flex items-center justify-center font-bold text-4xl shadow-2xl">
              IT
           </div>
           <div className="absolute -inset-4 border border-yellow-600/30 rounded-full animate-pulse"></div>
        </div>
        <h1 className="text-4xl font-bold mb-2">Escola de Profetas</h1>
        <p className="text-yellow-500 font-serif mb-12">"A Palavra é a Maior Profecia"</p>
        
        <div className="grid grid-cols-3 gap-8 text-center w-full max-w-sm">
           <div>
              <p className="text-2xl font-bold">2003</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">Desde</p>
           </div>
           <div>
              <p className="text-2xl font-bold">30</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">Módulos</p>
           </div>
           <div>
              <p className="text-2xl font-bold">2520h</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">Carga</p>
           </div>
        </div>
      </div>

      {/* Right side form */}
      <div className="flex-1 bg-white flex flex-col justify-center px-6 py-12 md:px-24">
        <button 
          onClick={onBack}
          className="absolute top-8 right-8 text-gray-400 hover:text-gray-600 flex items-center gap-2 text-sm transition"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Voltar para o site
        </button>

        <div className="max-w-md w-full mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Bem-vindo de volta</h2>
            <p className="text-gray-500">Acesse sua conta do ITEEP Escola de Profetas</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">E-mail</label>
              <div className="relative">
                <input 
                  type="email" 
                  defaultValue="claudia.barreto@exemplo.com"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 outline-none transition"
                  placeholder="seu@email.com"
                />
                <svg className="w-5 h-5 absolute right-4 top-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">Senha</label>
                <a href="#" className="text-xs text-yellow-600 hover:text-yellow-700 font-medium">Esqueceu a senha?</a>
              </div>
              <div className="relative">
                <input 
                  type="password" 
                  defaultValue="********"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 outline-none transition"
                  placeholder="Sua senha"
                />
                <svg className="w-5 h-5 absolute right-4 top-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full py-4 rounded-lg bg-yellow-600 hover:bg-yellow-700 text-white font-bold transition flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Entrando...
                </>
              ) : 'Entrar'}
            </button>
          </form>

          <p className="mt-10 text-center text-sm text-gray-500">
            Ainda não tem uma conta? <a href="#" className="text-yellow-600 font-bold hover:underline">Cadastre-se</a>
          </p>

          <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col gap-4">
             <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="bg-yellow-100 p-2 rounded-lg">
                   <svg className="w-5 h-5 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                   </svg>
                </div>
                <div>
                   <p className="text-xs font-bold text-gray-900">Suporte Técnico</p>
                   <p className="text-[10px] text-gray-500">Horário comercial: 08:00 às 18:00</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
