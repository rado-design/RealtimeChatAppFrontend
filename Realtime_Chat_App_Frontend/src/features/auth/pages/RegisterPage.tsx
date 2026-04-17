import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthStore } from '../../../store/useAuthStore';
import { authApi } from '../api/auth.api';
import { registerSchema, type RegisterFields } from '../types/auth.schema';
import { Link } from 'react-router-dom';
import Input from '../../../components/Input/Input';
import Button from '../../../components/Button/Button';
import AuthFormSection from '../components/AuthFormSection';
import AuthFooter from '../../../components/Footer/AuthFooter';
import '../styles/RegisterPage.scss';

const RegisterPage: React.FC = () => {
    const [authError, setAuthError] = useState<string | null>(null);
    const setAuth = useAuthStore((state: any) => state.setAuth);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterFields>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterFields) => {
        setAuthError(null);
        try {
            const response = await authApi.register(data);
            setAuth(response.user, response.accessToken);
        } catch (err: any) {
            setAuthError(err.response?.data?.message || 'Inscription échouée. Veuillez réessayer.');
        }
    };

    return (
        <motion.div
            className="register-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="bg-blobs">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
            </div>

            <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-12">
                <div className="main-container">
                    <div className="hero-section">
                        <img
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAi6tNO6is5xSd6NBQCiCLk7PqZ3E5jmLVYbBHrxuDpAKwCNFGLSAsSqtDQvy1THP4bg6mcGmWFCyPsJ_0-_4y-lCC8oQjy74Wl-oH7vDs1k6zzcYnasKx358kxom2NlQ4LAg9BmG5FPj-ecDYxXGjPE5EJ8tguJXRV2JRO-GAPtlKJWRPkSj_Tci3-sUDdDrvnPVwkPRNsxsT3iaWilVBRSK4DP9UMdKY6GFpXPTIeE9CoMMwvmDLpI0hmkPmPcqX57CL0YwUyTlaG"
                            alt="Abstraction"
                            className="hero-img"
                        />
                        <div className="hero-gradient"></div>
                        <div className="hero-content">
                            <h1>Luminous Chat</h1>
                            <p>Découvrez la connectivité à travers le prisme de la lumière pure. Votre conversation vibrante commence ici.</p>
                        </div>
                    </div>

                    <AuthFormSection
                        title="Créer votre compte"
                        subtitle="Rejoignez la communauté lumineuse aujourd'hui."
                        footerLink={
                            <>Déjà un compte ? <Link to="/login">Se connecter</Link></>
                        }
                    >
                        <form className="register-form" onSubmit={handleSubmit(onSubmit)}>
                            {authError && <div className="error-box">{authError}</div>}

                            <div className="grid-row">
                                <Input
                                    label="Nom"
                                    placeholder="Doe"
                                    {...register('name')}
                                    error={errors.name?.message}
                                />
                                <Input
                                    label="Prénom"
                                    placeholder="John"
                                    {...register('first_name')}
                                    error={errors.first_name?.message}
                                />
                            </div>

                            <Input
                                label="Adresse e-mail"
                                type="email"
                                placeholder="nom@exemple.com"
                                {...register('email')}
                                error={errors.email?.message}
                            />

                            <div className="grid-row">
                                <Input
                                    label="Mot de passe"
                                    type="password"
                                    placeholder="••••••••"
                                    {...register('password')}
                                    error={errors.password?.message}
                                />
                                <Input
                                    label="Confirmer"
                                    type="password"
                                    placeholder="••••••••"
                                    {...register('confirmPassword')}
                                    error={errors.confirmPassword?.message}
                                />
                            </div>

                            <Button type="submit" isLoading={isSubmitting}>
                                Créer un compte
                            </Button>
                        </form>
                    </AuthFormSection>
                </div>

                <AuthFooter />
            </main>
        </motion.div>
    );
};

export default RegisterPage;
