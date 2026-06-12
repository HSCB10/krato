import { create } from 'zustand';

interface AuthState {
  token: string | null;
  user: { name: string; email: string; role: string } | null;
  login: (token: string, name: string, email: string, role: string) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
}

export const useAuth = create<AuthState>((set, get) => ({
  token: localStorage.getItem('token'),
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null,

  login: (token, name, email, role) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify({ name, email, role }));
    set({ token, user: { name, email, role } });
  },

  logout: () => {
    localStorage.clear();
    set({ token: null, user: null });
  },

  isAuthenticated: () => !!get().token,
}));
