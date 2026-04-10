export interface User {
    id: string;
    first_name: string;
    email: string;
    avatar?: string;
    status: 'online' | 'offline' | 'away';
    createdAt: string;
}

export interface AuthResponse {
    user: User;
    accessToken?: string;
}

export interface RegisterRequest {
    first_name: string;
    name: string;
    email: string;
    password: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}
