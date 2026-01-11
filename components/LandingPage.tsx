
import React from 'react';

interface LandingPageProps {
  onEnterSystem: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnterSystem }) => {
  return (
    <div className="bg-[#0f172a] text-white">
      {/* Header */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-600 rounded-full flex items-center justify-center font-bold text-xl">
            IT
          </div>
          <span className="text-xl font-bold tracking-tight">ITEEP <span className="font-light text-gray-400">Escola de Profetas</span></span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#" className="hover:text-yellow-500 transition">Desde</a>
          <a href="#" className="hover:text-yellow-500 transition">Módulos</a>
          <a href="#" className="hover:text-yellow-500 transition">Carga Horária</a>
          <a href="#" className="hover:text-yellow-500 transition">Formados</a>
        </div>
        <button 
          onClick={onEnterSystem}
          className="bg-yellow-600 hover:bg-yellow-700 text-white px-5 py-2 rounded-md text-sm font-semibold transition"
        >
          Acessar Sistema →
        </button>
      </nav>

      {/* Hero */}
      <header className="relative py-24 md:py-40 flex flex-col items-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-600/30 blur-[120px] rounded-full"></div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 relative z-10">Escola de Profetas</h1>
        <p className="text-xl md:text-2xl text-yellow-500 italic mb-8 relative z-10 font-serif">"A Palavra é a Maior Profecia"</p>
        <p className="max-w-2xl text-gray-300 mb-12 relative z-10 leading-relaxed">
          Sistema de Gestão Acadêmica do curso Bacharel em Teologia Livre. Excelência no ensino teológico desde 2003. Gerencie sua jornada de conhecimento bíblico com facilidade.
        </p>
        <div className="flex gap-4 relative z-10">
          <button 
            onClick={onEnterSystem}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105"
          >
            Entrar no Sistema
          </button>
          <button className="border border-white/20 hover:bg-white/10 px-8 py-3 rounded-full font-bold transition">
            Saiba Mais
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full max-w-4xl relative z-10">
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
            <h3 className="text-4xl font-bold text-yellow-500 mb-2">2003</h3>
            <p className="text-gray-400 uppercase text-xs tracking-widest font-bold">Desde</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
            <h3 className="text-4xl font-bold text-yellow-500 mb-2">30</h3>
            <p className="text-gray-400 uppercase text-xs tracking-widest font-bold">Módulos</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
            <h3 className="text-4xl font-bold text-yellow-500 mb-2">2520h</h3>
            <p className="text-gray-400 uppercase text-xs tracking-widest font-bold">Carga Horária</p>
          </div>
        </div>
      </header>

      {/* Services Section */}
      <section className="bg-white text-gray-900 py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Sistema Completo de Gestão</h2>
          <p className="text-gray-500 mb-16 text-lg">Tudo o que você precisa para gerenciar alunos, documentos, frequência e pagamentos em um só lugar.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<UsersIcon />}
              title="Gestão de Alunos"
              description="Cadastro completo, matrículas, documentos e acompanhamento individual de cada aluno."
            />
            <FeatureCard 
              icon={<CalendarIcon />}
              title="Controle de Frequência"
              description="Lista de chamada digital, histórico de presenças e relatórios por módulo e disciplina."
            />
            <FeatureCard 
              icon={<BankIcon />}
              title="Gestão Financeira"
              description="Mensalidades, recibos automáticos, controle de inadimplência e relatórios financeiros."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0f172a] py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-block p-4 rounded-full bg-yellow-600/10 mb-6">
            <StarIcon className="w-8 h-8 text-yellow-500" />
          </div>
          <h2 className="text-4xl font-bold mb-6">Pronto para começar?</h2>
          <p className="text-gray-400 text-lg mb-10">Acesse o sistema de gestão acadêmica e gerencie sua jornada no curso de Bacharel em Teologia Livre.</p>
          <button 
            onClick={onEnterSystem}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-10 py-4 rounded-md font-bold text-lg transition flex items-center gap-3 mx-auto"
          >
            Acessar Agora <ArrowRightIcon />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6 md:px-12 bg-[#080d1a]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h3 className="text-xl font-bold mb-2">ITEEP - Escola de Profetas</h3>
            <p className="text-sm text-gray-500">Instituto Teológico Logos & Rhema</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-xs text-gray-500 mb-2">© 2003-2025 ITEEP. Todos os direitos reservados.</p>
            <p className="text-xs text-gray-500">secretaria@iteep.com.br | (37) 99149-XXXX</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="text-left p-8 bg-gray-50 rounded-2xl hover:bg-yellow-50 transition-colors group">
    <div className="mb-6 p-4 inline-block bg-white rounded-xl shadow-sm group-hover:bg-yellow-100 transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

// SVGs
const UsersIcon = () => (
  <svg className="w-8 h-8 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const CalendarIcon = () => (
  <svg className="w-8 h-8 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const BankIcon = () => (
  <svg className="w-8 h-8 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const StarIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

export default LandingPage;
