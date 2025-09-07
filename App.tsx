import React, { useState, useMemo, useCallback, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterTabs from './components/FilterTabs';
import PromptCard from './components/PromptCard';
import Login from './components/Login';
import Admin from './components/Admin';
import Register from './components/Register';
import ForgotPassword from './components/ForgotPassword';
import UserManagement from './components/UserManagement';
import { PROMPTS_DATA, FILTER_TAGS } from './constants';
import { Prompt, User } from './types';
import { getInitialPrompts, getInitialUsers, savePrompts, saveUsers } from './utils/localStorage';

type View = 'login' | 'register' | 'forgotPassword' | 'library' | 'admin' | 'userManagement';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<View>('login');
  
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [editingPrompt, setEditingPrompt] = useState<Prompt | null>(null);

  useEffect(() => {
    // Initialize data from localStorage
    setPrompts(getInitialPrompts());
    setUsers(getInitialUsers());
  }, []);

  const updateUsers = (newUsers: User[]) => {
    setUsers(newUsers);
    saveUsers(newUsers);
  };

  const updatePrompts = (newPrompts: Prompt[]) => {
    setPrompts(newPrompts);
    savePrompts(newPrompts);
  }

  // --- Auth Handlers ---
  const handleLogin = useCallback((email: string, password: string): { success: boolean, message: string } => {
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      if (foundUser.blocked) {
        return { success: false, message: 'Sua conta foi bloqueada.' };
      }
      setUser(foundUser);
      setView('library');
      return { success: true, message: 'Login bem-sucedido!' };
    }
    return { success: false, message: 'Email ou senha inválidos.' };
  }, [users]);

  const handleRegister = useCallback((newUser: Omit<User, 'id' | 'role' | 'blocked'>): { success: boolean, message: string } => {
    const existingUser = users.find(u => u.email === newUser.email);
    if (existingUser) {
        return { success: false, message: 'Este e-mail já está em uso.' };
    }
    
    const userToSave: User = {
      ...newUser,
      id: Date.now(),
      role: 'user',
      blocked: false
    };

    updateUsers([...users, userToSave]);
    setUser(userToSave);
    setView('library');
    return { success: true, message: 'Cadastro realizado com sucesso!' };
  }, [users]);

  const handleLogout = useCallback(() => {
    setUser(null);
    setView('login');
  }, []);

  // --- Prompt CRUD Handlers ---
  const handleAddPrompt = useCallback((newPrompt: Omit<Prompt, 'id'>) => {
    const newPrompts = [{ ...newPrompt, id: Date.now() }, ...prompts];
    updatePrompts(newPrompts);
    setView('library');
  }, [prompts]);

  const handleUpdatePrompt = useCallback((updatedPrompt: Prompt) => {
    const newPrompts = prompts.map(p => p.id === updatedPrompt.id ? updatedPrompt : p);
    updatePrompts(newPrompts);
    setView('library');
    setEditingPrompt(null);
  }, [prompts]);

  const handleDeletePrompt = useCallback((promptId: number) => {
    if (window.confirm('Tem certeza de que deseja excluir este prompt?')) {
      const newPrompts = prompts.filter(p => p.id !== promptId);
      updatePrompts(newPrompts);
    }
  }, [prompts]);
  
  // --- Admin User Management Handlers ---
  const handleToggleBlockUser = (userId: number) => {
    const newUsers = users.map(u => u.id === userId ? { ...u, blocked: !u.blocked } : u);
    updateUsers(newUsers);
  };

  const handleChangeUserRole = (userId: number, newRole: 'admin' | 'user') => {
    const newUsers = users.map(u => u.id === userId ? { ...u, role: newRole } : u);
    updateUsers(newUsers);
  };

  // --- UI State Handlers ---
  const handleRequestAddPrompt = useCallback(() => {
    setEditingPrompt(null);
    setView('admin');
  }, []);

  const handleRequestEditPrompt = useCallback((prompt: Prompt) => {
    setEditingPrompt(prompt);
    setView('admin');
  }, []);

  const handleCancelAdmin = useCallback(() => {
    setView('library');
    setEditingPrompt(null);
  }, []);

  // --- Filtering and Searching ---
  const filteredPrompts = useMemo(() => {
    return prompts.filter(prompt => {
      const matchesFilter = activeFilter === 'Todos' || prompt.category === activeFilter;
      const matchesSearch = prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            prompt.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [searchQuery, activeFilter, prompts]);

  // --- View Rendering Logic ---
  const renderContent = () => {
    if (!user) {
        switch (view) {
            case 'register': return <Register onRegister={handleRegister} onGoToLogin={() => setView('login')} />;
            case 'forgotPassword': return <ForgotPassword onGoToLogin={() => setView('login')} />;
            default: return <Login onLogin={handleLogin} onGoToRegister={() => setView('register')} onGoToForgotPassword={() => setView('forgotPassword')} />;
        }
    }

    return (
        <>
            <Header 
                user={user} 
                onLogout={handleLogout} 
                onGoToLibrary={() => setView('library')}
                onAddPrompt={handleRequestAddPrompt}
                onManageUsers={() => setView('userManagement')}
            />
            <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    {view === 'library' && (
                        <>
                            <div className="text-center mb-12">
                                <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-green">VEO Packs</h1>
                                <p className="mt-2 text-lg text-brand-subtext">Prompts virais prontos para criar vídeos incríveis no VEO3 ✨</p>
                            </div>
                            <SearchBar value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                            <FilterTabs tags={FILTER_TAGS} activeFilter={activeFilter} onFilterChange={setActiveFilter} />
                            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {filteredPrompts.map(prompt => (
                                    <PromptCard key={prompt.id} prompt={prompt} isAdmin={user.role === 'admin'} onEdit={handleRequestEditPrompt} onDelete={handleDeletePrompt} />
                                ))}
                            </div>
                        </>
                    )}
                    {view === 'admin' && user.role === 'admin' && (
                        <Admin onAddPrompt={handleAddPrompt} onUpdatePrompt={handleUpdatePrompt} onCancel={handleCancelAdmin} promptToEdit={editingPrompt} />
                    )}
                    {view === 'userManagement' && user.role === 'admin' && (
                        <UserManagement users={users} currentUser={user} onToggleBlock={handleToggleBlockUser} onChangeRole={handleChangeUserRole} />
                    )}
                </div>
            </main>
        </>
    );
  };
  
  return (
    <div className="min-h-screen bg-brand-dark text-brand-text font-sans">
        {renderContent()}
    </div>
  );
};

export default App;