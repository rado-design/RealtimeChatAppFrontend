import api from '../../../services/axios';
import type { AuthResponse, LoginRequest, RegisterRequest } from '../types/auth.types';

export const authApi = {
    login: async (data: LoginRequest): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>('/auth/login', data);
        return response.data;
    },

    register: async (data: RegisterRequest): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>('/auth/register', data);
        return response.data;
    },

    getProfile: async (): Promise<AuthResponse> => {
        const response = await api.get<AuthResponse>('/auth/profile');
        return response.data;
    }
};
