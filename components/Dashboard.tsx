
import React, { useState } from 'react';
import { Student, PaymentStatus, ClassSchedule } from '../types';

const Dashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const students: Student[] = [
    { id: '1', name: 'Maria Silva Santos', registration: '700100', status: 'Ativo' },
    { id: '2', name: 'João Pedro Oliveira', registration: '700101', status: 'Ativo' },
    { id: '3', name: 'Fernanda Rodrigues', registration: '700102', status: 'Ativo' },
    { id: '4', name: 'Carlos Eduardo Lima', registration: '700103', status: 'Inativo' },
  ];

  const payments: PaymentStatus[] = [
    { id: '1', studentName: 'Maria Silva Santos', dueDate: '10 Jan 2026', amount: 250, status: 'Pago' },
    { id: '2', studentName: 'João Pedro Oliveira', dueDate: '10 Jan 2026', amount: 250, status: 'Pendente' },
    { id: '3', studentName: 'Carlos Eduardo Lima', dueDate: '10 Dez 2025', amount: 250, status: 'Atrasado' },
    { id: '4', studentName: 'Ana Beatriz Costa', dueDate: '10 Jan 2026', amount: 250, status: 'Pago' },
  ];

  const upcomingClasses: ClassSchedule[] = [
    { id: '1', module: 'Módulo 3', subject: 'Cristologia I e II', teacher: 'Rabino Marcos Barreto', date: '18 Jan', time: '08:00 - 12:00' },
    { id: '2', module: 'Módulo 3', subject: 'Pneumatologia', teacher: 'Pra. Cláudia Barreto', date: '25 Jan', time: '08:00 - 12:00' },
    { id: '3', module: 'Módulo 3', subject: 'Angelologia', teacher: 'Rabino Marcos Barreto', date: '01 Fev', time: '08:00 - 12:00' },
  ];

  const menuItems = [
    { name: 'Dashboard', icon: <HomeIcon /> },
    { name: 'Alunos', icon: <UsersIcon /> },
    { name: 'Matrículas', icon: <DocIcon /> },
    { name: 'Frequência', icon: <CheckIcon /> },
    { name: 'Grade Curricular', icon: <GridIcon /> },
    { name: 'Financeiro', icon: <BankIcon /> },
    { name: 'Documentos', icon: <FolderIcon /> },
    { name: 'Contratos', icon: <DocIcon /> },
    { name: 'Notificações', icon: <BellIcon /> },
    { name: 'Configurações', icon: <SettingsIcon /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-[#0f172a] text-white flex flex-col transition-all duration-300 relative z-20`}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-yellow-600 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xs">IT</div>
          {sidebarOpen && <span className="font-bold whitespace-nowrap">ITEEP <span className="font-light text-gray-400">Pro</span></span>}
        </div>

        <nav className="flex-1 overflow-y-auto px-3 space-y-1 py-4">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveMenu(item.name)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-colors group ${activeMenu === item.name ? 'bg-yellow-600 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              {sidebarOpen && <span className="text-sm font-medium">{item.name}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
          >
            <LogOutIcon />
            {sidebarOpen && <span className="text-sm font-medium">Sair</span>}
          </button>
          
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden md:flex absolute -right-3 top-20 bg-yellow-600 text-white p-1 rounded-full shadow-lg border-2 border-white hover:scale-110 transition-transform"
          >
             {sidebarOpen ? <ChevronLeftIcon /> : <ChevronRightIcon />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center gap-4 w-full max-w-xl">
             <div className="relative w-full">
                <input 
                  type="text" 
                  placeholder="Buscar alunos, documentos..."
                  className="w-full bg-gray-100 border-none rounded-full py-2 px-10 text-sm focus:ring-2 focus:ring-yellow-500/20"
                />
                <SearchIcon className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
             </div>
          </div>
          
          <div className="flex items-center gap-6">
             <div className="hidden md:block text-right">
                <p className="text-sm font-bold text-gray-900">Pra. Cláudia Barreto</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Diretora Acadêmica</p>
             </div>
             <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-700 font-bold border border-yellow-200">
                CB
             </div>
          </div>
        </header>

        {/* Dashboard Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Bem-vinda, Pra. Cláudia</h1>
            <p className="text-gray-500">Aqui está o resumo do ITEEP Escola de Profetas para hoje.</p>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
             <StatCard title="Total de Alunos" value="156" change="+12% este mês" icon={<UsersIcon className="w-6 h-6" />} color="bg-blue-50 text-blue-600" />
             <StatCard title="Matrículas Novas" value="24" change="+8% este mês" icon={<GradIcon className="w-6 h-6" />} color="bg-green-50 text-green-600" />
             <StatCard title="Receita Mensal" value="R$ 39.000" change="+5% este mês" icon={<BankIcon className="w-6 h-6" />} color="bg-yellow-50 text-yellow-600" />
             <StatCard title="Próxima Aula" value="18 Jan" change="Cristologia I e II" icon={<CalendarIcon className="w-6 h-6" />} color="bg-purple-50 text-purple-600" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Alunos */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                   <h3 className="text-lg font-bold text-gray-900">Alunos Recentes</h3>
                   <button className="text-sm text-yellow-600 font-medium hover:underline">Ver todos →</button>
                </div>
                <div className="space-y-4">
                  {students.map((student) => (
                    <div key={student.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-gray-500">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{student.name}</p>
                          <p className="text-xs text-gray-500">Matrícula: {student.registration}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${student.status === 'Ativo' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {student.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Status */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                   <h3 className="text-lg font-bold text-gray-900">Status de Pagamentos</h3>
                   <button className="text-sm text-yellow-600 font-medium hover:underline">Ver todos →</button>
                </div>
                <div className="overflow-x-auto">
                   <table className="w-full">
                      <thead>
                        <tr className="text-left text-xs text-gray-400 uppercase tracking-widest border-b border-gray-50">
                          <th className="pb-4 font-semibold">Aluno</th>
                          <th className="pb-4 font-semibold">Vencimento</th>
                          <th className="pb-4 font-semibold">Valor</th>
                          <th className="pb-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        {payments.map((p) => (
                          <tr key={p.id} className="border-b border-gray-50 last:border-0">
                            <td className="py-4 font-medium text-gray-900">{p.studentName}</td>
                            <td className="py-4 text-gray-500">{p.dueDate}</td>
                            <td className="py-4 font-bold text-gray-900">R$ {p.amount.toFixed(2)}</td>
                            <td className="py-4">
                               <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                                 p.status === 'Pago' ? 'bg-green-100 text-green-700' :
                                 p.status === 'Pendente' ? 'bg-yellow-100 text-yellow-700' :
                                 'bg-red-100 text-red-700'
                               }`}>
                                 {p.status}
                               </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                   </table>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Upcoming Classes */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Próximas Aulas</h3>
                <div className="space-y-6">
                  {upcomingClasses.map((cls) => (
                    <div key={cls.id} className="relative pl-4 border-l-2 border-yellow-500">
                      <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">{cls.module}</p>
                      <h4 className="font-bold text-gray-900 mb-1">{cls.subject}</h4>
                      <p className="text-xs text-gray-600 mb-2">{cls.teacher}</p>
                      <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400">
                         <span className="flex items-center gap-1"><CalendarIcon className="w-3 h-3" /> {cls.date}</span>
                         <span className="flex items-center gap-1"><ClockIcon className="w-3 h-3" /> {cls.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Statistics Summary */}
              <div className="bg-[#0f172a] p-6 rounded-2xl text-white">
                <h3 className="text-lg font-bold mb-6">Estatísticas Rápidas</h3>
                <div className="space-y-6">
                   <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                         <span className="text-gray-400">Taxa de Frequência</span>
                         <span className="text-yellow-500 font-bold">87%</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                         <div className="h-full bg-yellow-500 w-[87%]"></div>
                      </div>
                   </div>
                   <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                         <span className="text-gray-400">Adimplência</span>
                         <span className="text-green-500 font-bold">92%</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                         <div className="h-full bg-green-500 w-[92%]"></div>
                      </div>
                   </div>
                   <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                         <span className="text-gray-400">Módulos Concluídos (média)</span>
                         <span className="text-blue-500 font-bold">12/30</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                         <div className="h-full bg-blue-500 w-[40%]"></div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const StatCard = ({ title, value, change, icon, color }: { title: string, value: string, change: string, icon: React.ReactNode, color: string }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start justify-between group hover:shadow-md transition-shadow">
     <div>
        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">{title}</p>
        <h4 className="text-2xl font-bold text-gray-900 mb-1">{value}</h4>
        <p className="text-xs font-medium text-gray-500">{change}</p>
     </div>
     <div className={`p-3 rounded-xl ${color}`}>
        {icon}
     </div>
  </div>
);

// Icons
const HomeIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const UsersIcon = ({ className = "w-5 h-5" }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
const DocIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const CheckIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>;
const GridIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>;
const BankIcon = ({ className = "w-5 h-5" }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
const FolderIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>;
const BellIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;
const SettingsIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const LogOutIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>;
const ChevronLeftIcon = () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>;
const ChevronRightIcon = () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>;
const SearchIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const CalendarIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const ClockIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const GradIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>;

export default Dashboard;
