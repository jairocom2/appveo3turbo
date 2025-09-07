import { Prompt, User } from '../types';
import { PROMPTS_DATA } from '../constants';

const PROMPTS_KEY = 'veo_prompts';
const USERS_KEY = 'veo_users';

const createInitialUsers = (): User[] => {
  return [
    {
      id: 1,
      name: 'Admin',
      email: 'admin@veo.com',
      password: 'password',
      role: 'admin',
      blocked: false,
    },
    {
      id: 2,
      name: 'User',
      email: 'user@veo.com',
      password: 'password',
      role: 'user',
      blocked: false,
    }
  ];
};

// --- Prompts ---
export const getInitialPrompts = (): Prompt[] => {
  try {
    const storedPrompts = localStorage.getItem(PROMPTS_KEY);
    if (storedPrompts) {
      return JSON.parse(storedPrompts);
    }
    localStorage.setItem(PROMPTS_KEY, JSON.stringify(PROMPTS_DATA));
    return PROMPTS_DATA;
  } catch (error) {
    console.error("Failed to load prompts from localStorage", error);
    return PROMPTS_DATA;
  }
};

export const savePrompts = (prompts: Prompt[]): void => {
  try {
    localStorage.setItem(PROMPTS_KEY, JSON.stringify(prompts));
  } catch (error) {
    console.error("Failed to save prompts to localStorage", error);
  }
};


// --- Users ---
export const getInitialUsers = (): User[] => {
    try {
      const storedUsers = localStorage.getItem(USERS_KEY);
      if (storedUsers) {
        return JSON.parse(storedUsers);
      }
      const initialUsers = createInitialUsers();
      localStorage.setItem(USERS_KEY, JSON.stringify(initialUsers));
      return initialUsers;
    } catch (error) {
      console.error("Failed to load users from localStorage", error);
      return createInitialUsers();
    }
  };
  
  export const saveUsers = (users: User[]): void => {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch (error) {
      console.error("Failed to save users to localStorage", error);
    }
  };
