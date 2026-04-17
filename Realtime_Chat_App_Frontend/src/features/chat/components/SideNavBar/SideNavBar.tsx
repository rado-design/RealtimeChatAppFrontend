import React from 'react';
import { NavLink } from 'react-router-dom';
import Button from '../../../../components/Button/Button';
import './SideNavBar.scss';

const SideNavBar: React.FC = () => {
    const navItems = [
        { icon: 'chat', label: 'Chats', path: '/chats' },
        { icon: 'contacts', label: 'Contacts', path: '/contacts' },
        { icon: 'photo_library', label: 'Gallery', path: '/gallery' },
        { icon: 'settings', label: 'Settings', path: '/settings' },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <h1>Luminous</h1>
                <div className="active-status">
                    <div className="status-dot"></div>
                    <span>Active Now</span>
                </div>
            </div>

            <div className="sidebar-action">
                <Button
                    variant="primary"
                    icon={<span className="material-symbols-outlined">add_circle</span>}
                >
                    New Message
                </Button>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <span className="material-symbols-outlined">{item.icon}</span>
                        <span className="nav-label">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="user-profile">
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0AmCIlMi1DaGwz8ETRGfJYp8atxd9eISrYdspfrxJCYVvl1mU1-aKEoMiqenXIXqZwiuHiaLD2skVvU1c8QLYAJG1IRGcW3P6lkJoLB88LUaAe-xz1hrXC7Efmf_rqocX0LwCv5fqY6MdQceVDUhunx-V7NYOxZXtG0T9w9DrKjwx93La67zIxI_Ptfai5qMHz_i_5JwdYF4RDqCUIOIXJQc0bE9CI6-ze8tgevBUoU1kEneCesfVxB99MuN1m8RN_7NRgm_zuE3C"
                        alt="Alex Rivera"
                    />
                    <div className="user-info">
                        <p>Alex Rivera</p>
                        <span>Premium Member</span>
                    </div>
                </div>
                <button className="logout-btn">
                    <span className="material-symbols-outlined">logout</span>
                    <span className="logout-label">Log Out</span>
                </button>
            </div>
        </aside>
    );
};

export default SideNavBar;
