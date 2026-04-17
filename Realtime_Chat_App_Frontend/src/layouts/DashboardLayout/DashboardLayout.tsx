import React from 'react';
import { Outlet } from 'react-router-dom';
import SideNavBar from '../../features/chat/components/SideNavBar/SideNavBar';
import './DashboardLayout.scss';

const DashboardLayout: React.FC = () => {
    return (
        <div className="dashboard-layout">
            <div className="bg-blobs">
                <div className="blob blob-primary"></div>
                <div className="blob blob-secondary"></div>
            </div>

            <SideNavBar />

            <main className="dashboard-content">
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;
