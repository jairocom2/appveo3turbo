import React from 'react';
import { User } from '../types';

interface HeaderProps {
    user: User;
    onLogout: () => void;
    onGoToLibrary: () => void;
    onAddPrompt: () => void;
    onManageUsers: () => void;
}

const VeoLogo: React.FC<{ onClick: () => void }> = ({ onClick }) => (
    <div className="flex items-center space-x-2 cursor-pointer" onClick={onClick}>
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 0L24.899 15.101H40L27.5505 24.4385L32.4495 39.5395L20 30.201L7.55051 39.5395L12.4495 24.4385L0 15.101H15.101L20 0Z" fill="url(#paint0_linear_1_2)"/>
            <defs>
                <linearGradient id="paint0_linear_1_2" x1="20" y1="0" x2="20" y2="40" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0dc9bd"/>
                    <stop offset="1" stopColor="#02cf4a"/>
                </linearGradient>
            </defs>
        </svg>
        <span className="text-2xl font-bold text-white tracking-wider">VEO</span>
    </div>
);


const Header: React.FC<HeaderProps> = ({ user, onLogout, onGoToLibrary, onAddPrompt, onManageUsers }) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-brand-dark/80 backdrop-blur-sm border-b border-white/10 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-1 flex justify-start items-center space-x-4">
            {user.role === 'admin' && (
                <>
                    <button 
                        onClick={onAddPrompt} 
                        className="flex items-center px-3 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-all duration-300 bg-brand-card hover:bg-white/10 text-brand-subtext"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                        </svg>
                        Adicionar Prompt
                    </button>
                    <button 
                        onClick={onManageUsers} 
                        className="flex items-center px-3 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-all duration-300 bg-brand-card hover:bg-white/10 text-brand-subtext"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                        </svg>
                        Gerenciar Usuários
                    </button>
                </>
            )}
          </div>
          
          <div className="flex-shrink-0">
             <VeoLogo onClick={onGoToLibrary} />
          </div>

          <div className="flex-1 flex items-center justify-end">
            <div className="flex items-center space-x-4">
                <div className="text-right">
                    <p className="text-sm font-medium text-white">{user.name}</p>
                    <p className="text-xs text-brand-subtext">{user.email}</p>
                </div>
                <img className="h-10 w-10 rounded-full" src={`httpshttps://ui-avatars.com/api/?name=${user.name.replace(/\s/g, '+')}&background=0dc9bd&color=fff`} alt="User profile" />
                 <button onClick={onLogout} className="text-brand-subtext hover:text-white transition-colors duration-200 text-sm flex items-center">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Sair
                </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;