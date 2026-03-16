import { create } from 'zustand';
import { authApi } from '../api/auth.api';

interface Admin {
  id: string;
  name: string;
  email: string;
  role: 'superadmin' | 'salonadmin';
  salonId: string | null;
}

interface AuthState {
  token: string | null;
  admin: Admin | null;
  isLoading: boolean;
  login: (login: string, password: string) => Promise<void>;
  logout: () => void;
  loadFromStorage: () => void;
}

function getInitialAuth() {
  const token = localStorage.getItem('token');
  const adminStr = localStorage.getItem('admin');
  if (token && adminStr) {
    try {
      return { token, admin: JSON.parse(adminStr) as Admin };
    } catch {
      return { token: null, admin: null };
    }
  }
  return { token: null, admin: null };
}

const initial = getInitialAuth();

export const useAuthStore = create<AuthState>((set) => ({
  token: initial.token,
  admin: initial.admin,
  isLoading: false,

  login: async (login, password) => {
    set({ isLoading: true });
    try {
      const res = await authApi.login(login, password);
      const { token, admin } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('admin', JSON.stringify(admin));
      set({ token, admin, isLoading: false });
    } catch {
      set({ isLoading: false });
      throw new Error('Login yoki parol noto\'g\'ri');
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    set({ token: null, admin: null });
  },

  loadFromStorage: () => {
    const token = localStorage.getItem('token');
    const adminStr = localStorage.getItem('admin');
    if (token && adminStr) {
      set({ token, admin: JSON.parse(adminStr) });
    }
  },
}));
