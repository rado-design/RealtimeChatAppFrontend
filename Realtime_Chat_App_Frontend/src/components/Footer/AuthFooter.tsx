import React from 'react';
import './AuthFooter.scss';

const AuthFooter: React.FC = () => {
    return (
        <footer className="page-footer">
            <nav className="footer-nav">
                <a href="#">Conditions d'utilisation</a>
                <a href="#">Politique de confidentialité</a>
                <a href="#">Support</a>
            </nav>
            <p className="copyright">© 2024 Luminous Connectivity. The Neon Fluidity.</p>
        </footer>
    );
};

export default AuthFooter;
