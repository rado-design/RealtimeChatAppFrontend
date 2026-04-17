import React from 'react';
import './TopBar.scss';

interface TopBarProps {
    searchPlaceholder?: string;
    showSearch?: boolean;
}

const TopBar: React.FC<TopBarProps> = ({
    searchPlaceholder = 'Search...',
    showSearch = true,
}) => {
    return (
        <header className="top-bar">
            <div className="top-bar__left">
                {showSearch && (
                    <div className="top-bar__search">
                        <span className="material-symbols-outlined">search</span>
                        <input type="text" placeholder={searchPlaceholder} />
                    </div>
                )}
            </div>
            <div className="top-bar__right">
                <button className="icon-btn" title="Notifications">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
                <button className="icon-btn" title="More options">
                    <span className="material-symbols-outlined">more_vert</span>
                </button>
                <img
                    className="top-bar__avatar"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0AmCIlMi1DaGwz8ETRGfJYp8atxd9eISrYdspfrxJCYVvl1mU1-aKEoMiqenXIXqZwiuHiaLD2skVvU1c8QLYAJG1IRGcW3P6lkJoLB88LUaAe-xz1hrXC7Efmf_rqocX0LwCv5fqY6MdQceVDUhunx-V7NYOxZXtG0T9w9DrKjwx93La67zIxI_Ptfai5qMHz_i_5JwdYF4RDqCUIOIXJQc0bE9CI6-ze8tgevBUoU1kEneCesfVxB99MuN1m8RN_7NRgm_zuE3C"
                    alt="User profile"
                />
            </div>
        </header>
    );
};

export default TopBar;
