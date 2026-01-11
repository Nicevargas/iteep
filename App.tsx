
import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import { ViewState } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');

  const navigate = (newView: ViewState) => {
    setView(newView);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen">
      {view === 'landing' && <LandingPage onEnterSystem={() => navigate('login')} />}
      {view === 'login' && (
        <LoginPage 
          onLogin={() => navigate('dashboard')} 
          onBack={() => navigate('landing')} 
        />
      )}
      {view === 'dashboard' && <Dashboard onLogout={() => navigate('landing')} />}
    </div>
  );
};

export default App;
