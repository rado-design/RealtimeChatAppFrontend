import Button from '../../../components/Button/Button';
import './AuthFormSection.scss';

interface AuthFormSectionProps {
    title: string;
    subtitle: string;
    children: React.ReactNode;
    footerLink: React.ReactNode;
    showSocial?: boolean;
}

const AuthFormSection: React.FC<AuthFormSectionProps> = ({
    title,
    subtitle,
    children,
    footerLink,
    showSocial = true,
}) => {
    return (
        <div className="form-section">
            <header>
                <h2>{title}</h2>
                <p>{subtitle}</p>
            </header>

            {children}

            {showSocial && (
                <>
                    <div className="divider">
                        <span>ou utiliser le social</span>
                    </div>

                    <div className="social-auth">
                        <Button
                            type="button"
                            variant="social"
                            icon={
                                <svg viewBox="0 0 24 24">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.07-3.71 1.07-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                                    <path d="M5.84 14.09c-.22-.67-.35-1.39-.35-2.09s.13-1.42.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                                </svg>
                            }
                        >
                            Google
                        </Button>
                        <Button
                            type="button"
                            variant="social"
                            icon={
                                <svg fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.05 20.28c-.96 0-2.04-.6-3.23-.6-1.2 0-2.39.59-3.23.59-2.36 0-5.18-3.41-5.18-7.39 0-3.77 2.45-5.75 4.82-5.75 1.15 0 2.13.56 3.03.56.88 0 2.1-.6 3.45-.6 1.48 0 2.86.68 3.73 2.05-3.1 1.55-2.6 5.86.34 7.21-1.05 2.5-2.73 3.93-3.75 3.93zM12.03 7.25c-.02-2.13 1.74-3.95 3.8-4.05.19 2.21-2.05 4.34-3.8 4.05z"></path>
                                </svg>
                            }
                        >
                            Apple
                        </Button>
                    </div>
                </>
            )}

            <p className="footer-link">
                {footerLink}
            </p>
        </div>
    );
};

export default AuthFormSection;
