import axios from 'axios';
import Cookies from 'js-cookie';
import { useAuthStore } from '../store/useAuthStore';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use((config) => {
    const token = Cookies.get('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                // Appel au refresh token (le cookie httpOnly est envoyé automatiquement via withCredentials)
                const response = await axios.get(`${api.defaults.baseURL}/auth/refresh-token`, {
                    withCredentials: true,
                });

                const { accessToken } = response.data;

                // On met à jour le token dans le cookie "client" et le store
                Cookies.set('token', accessToken, { expires: 7, sameSite: 'strict' });
                useAuthStore.getState().setAuth(useAuthStore.getState().user!, accessToken);

                originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                return api(originalRequest);
            } catch (refreshError) {
                useAuthStore.getState().clearAuth();
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;
