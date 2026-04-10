import { create } from 'zustand';
import Cookies from 'js-cookie';
import type { User } from '../features/auth/types/auth.types';
import { authApi } from '../features/auth/api/auth.api';

interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    setAuth: (user: User | null, token: string) => void;
    clearAuth: () => void;
    checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: Cookies.get('token') || null,
    isLoading: false,

    setAuth: (user, token) => {
        Cookies.set('token', token, { expires: 7, sameSite: 'strict' });
        set({ user, token });
    },

    clearAuth: () => {
        Cookies.remove('token');
        set({ user: null, token: null });
    },

    checkAuth: async () => {
        const token = Cookies.get('token');
        if (!token) return;

        set({ isLoading: true });
        try {
            const { user } = await authApi.getProfile();
            set({ user, isLoading: false });
        } catch (error) {
            Cookies.remove('token');
            set({ user: null, token: null, isLoading: false });
        }
    },
}));
