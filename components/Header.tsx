
import React from 'react';
import type { View } from '../App';

interface HeaderProps {
  currentView: View;
  setView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  const commonButtonClasses = "px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500";
  const activeButtonClasses = "bg-indigo-600 text-white shadow-sm";
  const inactiveButtonClasses = "bg-white text-slate-700 hover:bg-slate-50";

  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-600" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.103 0-2 .897-2 2v14c0 1.103.897 2 2 2h14c1.103 0 2-.897 2-2V5c0-1.103-.897-2-2-2zM5 19V5h14l.002 14H5z"></path><path d="M7 7h2v2H7zm0 4h2v2H7zm0 4h2v2H7zm4-8h6v2h-6zm0 4h6v2h-6zm0 4h6v2h-6z"></path></svg>
            <h1 className="text-2xl font-bold text-slate-800 ml-2" style={{fontFamily: "'Kalam', cursive"}}>TaskBoard</h1>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setView('dashboard')}
              className={`${commonButtonClasses} ${currentView === 'dashboard' ? activeButtonClasses : inactiveButtonClasses}`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setView('form')}
              className={`${commonButtonClasses} ${currentView === 'form' ? activeButtonClasses : inactiveButtonClasses}`}
            >
              Add Task
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
