import { z } from 'zod';

export const loginSchema = z.object({
    email: z.email('Adresse e-mail invalide'),
    password: z.string().min(6, 'Le mot de passe doit faire au moins 6 caractères'),
});

export type LoginFields = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
    name: z.string().min(2, 'Le nom est requis'),
    first_name: z.string().min(2, 'Le prénom est requis'),
    email: z.email('Adresse e-mail invalide'),
    password: z.string().min(6, 'Le mot de passe doit faire au moins 6 caractères'),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: 'Les mots de passe ne correspondent pas',
    path: ['confirmPassword'],
});

export type RegisterFields = z.infer<typeof registerSchema>;
