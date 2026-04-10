import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../../features/auth/pages/LoginPage';
import RegisterPage from '../../features/auth/pages/RegisterPage';
import { useAuthStore } from '../../store/useAuthStore';

const AppRouter: React.FC = () => {
    const user = useAuthStore((state: any) => state.user);

    return (
        <Router>
            <Routes>
                <Route
                    path="/login"
                    element={!user ? <LoginPage /> : <Navigate to="/" />}
                />
                <Route
                    path="/register"
                    element={!user ? <RegisterPage /> : <Navigate to="/" />}
                />
                <Route
                    path="/"
                    element={user ? <div>Home (Dashboard)</div> : <Navigate to="/login" />}
                />
            </Routes>
        </Router>
    );
};

export default AppRouter;
