import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../../features/auth/pages/LoginPage';
import RegisterPage from '../../features/auth/pages/RegisterPage';
import DashboardLayout from '../../layouts/DashboardLayout/DashboardLayout';
import ChatPage from '../../features/chat/pages/ChatPage';
import ContactsPage from '../../features/chat/pages/ContactsPage';
import GalleryPage from '../../features/chat/pages/GalleryPage';
import SettingsPage from '../../features/chat/pages/SettingsPage';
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

                {/* Dashboard Protected Routes */}
                <Route
                    path="/"
                    element={user ? <DashboardLayout /> : <Navigate to="/login" />}
                >
                    <Route index element={<Navigate to="/chats" />} />
                    <Route path="chats" element={<ChatPage />} />
                    <Route path="contacts" element={<ContactsPage />} />
                    <Route path="gallery" element={<GalleryPage />} />
                    <Route path="settings" element={<SettingsPage />} />
                    <Route path="*" element={<Navigate to="/chats" />} />
                </Route>
            </Routes>
        </Router>
    );
};

export default AppRouter;
