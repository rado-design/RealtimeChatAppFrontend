import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { useAuthStore } from '../../../store/useAuthStore';
import { authApi } from '../api/auth.api';
import '../styles/RegisterPage.scss';

const RegisterPage: React.FC = () => {
    const [name, setName] = useState('');
    const [first_name, setFirst_name] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const setAuth = useAuthStore((state: any) => state.setAuth);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setError('Les mots de passe ne correspondent pas.');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await authApi.register({ first_name, name, email, password });
            setAuth(response.user, response.accessToken);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Inscription échouée. Veuillez réessayer.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            className="register-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            {/* Background Blobs */}
            <div className="bg-blobs">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
            </div>

            <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-12">
                <div className="main-container">
                    {/* Left Side: Hero Section */}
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

                    {/* Right Side: Form Section */}
                    <div className="form-section">
                        <header>
                            <h2>Créer votre compte</h2>
                            <p>Rejoignez la communauté lumineuse aujourd'hui.</p>
                        </header>

                        <form className="register-form" onSubmit={handleSubmit}>
                            {error && <div className="error-box">{error}</div>}

                            <div className="input-group">
                                <label>Nom</label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="input-group">
                                <label>Prenom</label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    value={first_name}
                                    onChange={(e) => setFirst_name(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label>Adresse e-mail</label>
                                <input
                                    type="email"
                                    placeholder="nom@exemple.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="grid-row">
                                <div className="input-group">
                                    <label>Mot de passe</label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <label>Confirmer</label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <button type="submit" className="submit-button" disabled={loading}>
                                {loading ? <Loader2 className="animate-spin" size={24} /> : "Créer un compte"}
                            </button>
                        </form>

                        <div className="divider">
                            <span>ou s'inscrire avec</span>
                        </div>

                        <div className="social-auth">
                            <button className="social-button">
                                <svg viewBox="0 0 24 24">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.07-3.71 1.07-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                                    <path d="M5.84 14.09c-.22-.67-.35-1.39-.35-2.09s.13-1.42.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                                </svg>
                                <span>Google</span>
                            </button>
                            <button className="social-button">
                                <svg fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.05 20.28c-.96 0-2.04-.6-3.23-.6-1.2 0-2.39.59-3.23.59-2.36 0-5.18-3.41-5.18-7.39 0-3.77 2.45-5.75 4.82-5.75 1.15 0 2.13.56 3.03.56.88 0 2.1-.6 3.45-.6 1.48 0 2.86.68 3.73 2.05-3.1 1.55-2.6 5.86.34 7.21-1.05 2.5-2.73 3.93-3.75 3.93zM12.03 7.25c-.02-2.13 1.74-3.95 3.8-4.05.19 2.21-2.05 4.34-3.8 4.05z"></path>
                                </svg>
                                <span>Apple</span>
                            </button>
                        </div>

                        <p className="footer-link">
                            Déjà un compte ? <a href="/login">Se connecter</a>
                        </p>
                    </div>
                </div>

                {/* Page Footer */}
                <footer className="page-footer">
                    <nav className="footer-nav">
                        <a href="#">Conditions d'utilisation</a>
                        <a href="#">Politique de confidentialité</a>
                        <a href="#">Support</a>
                    </nav>
                    <p className="copyright">© 2024 Luminous Connectivity. The Neon Fluidity.</p>
                </footer>
            </main>
        </motion.div>
    );
};

export default RegisterPage;
