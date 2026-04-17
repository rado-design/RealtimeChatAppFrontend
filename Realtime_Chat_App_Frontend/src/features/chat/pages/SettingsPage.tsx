import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TopBar from '../components/TopBar/TopBar';
import Button from '../../../components/Button/Button';
import '../styles/SettingsPage.scss';

const SettingsPage: React.FC = () => {
    const [dynamicAccent, setDynamicAccent] = useState(true);
    const [glassEffect, setGlassEffect] = useState(true);
    const [selectedTheme, setSelectedTheme] = useState<'dark' | 'light' | 'midnight'>('dark');

    const themes: { id: 'dark' | 'light' | 'midnight'; label: string; previewClass: string }[] = [
        { id: 'dark', label: 'Neon Dark', previewClass: 'dark-preview' },
        { id: 'light', label: 'Clean Light', previewClass: 'light-preview' },
        { id: 'midnight', label: 'Midnight', previewClass: 'midnight-preview' },
    ];

    return (
        <motion.div
            className="settings-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <TopBar showSearch={false} />

            <div className="settings-content">
                <header className="page-header">
                    <h1>Account Settings</h1>
                    <p>Manage your presence and security in the Luminous ecosystem.</p>
                </header>

                <div className="settings-grid">
                    {/* Left Column */}
                    <div className="profile-column">
                        <div className="profile-card">
                            <div className="avatar-wrapper">
                                <div className="avatar-glow" />
                                <img
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCwmnYGaaEv16_j_8vCcxzwveoMuRo6hEEso4KMpKVAjwDmXyD_6ULAbArxv7WL8BPLDZnPj7wskE5yhaZMa5HysTXi6JEfn_lnQYkODSiO1fBVplnAfDm3xtIYXbFX0uFhwXTgTG1PmsU7rFvM_v9V8vHEHLdVAB7bUM8JjzmlWxPXkEWBgaf_cIeUVtkR1RBar8A65jWBCKGJzpZ-AscXbZ2cPZdCmv5hw8vRWJm10GRARPh_rOaTiy4b8EuyXgCGYOeNOoBQGjm"
                                    alt="Alex Thorne"
                                />
                                <div className="avatar-overlay">
                                    <span className="material-symbols-outlined">photo_camera</span>
                                    <span>Change</span>
                                </div>
                            </div>
                            <div className="profile-name">
                                <h2>Alex Thorne</h2>
                                <p>Pro Member</p>
                                <div className="badges">
                                    <span className="badge-active">Active</span>
                                    <span className="badge-location">Berlin, DE</span>
                                </div>
                            </div>
                        </div>

                        <div className="storage-card">
                            <div className="storage-header">
                                <span>Account Storage</span>
                                <span>72%</span>
                            </div>
                            <div className="storage-bar">
                                <div className="storage-fill" />
                            </div>
                            <p>Upgrade to Luminous Ultra for unlimited cloud history and 4K media storage.</p>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="forms-column">
                        {/* Personal Info */}
                        <section className="settings-section">
                            <div className="section-title">
                                <span className="material-symbols-outlined" style={{ color: 'var(--primary, #ff80e4)' }}>person</span>
                                <h3>Personal Information</h3>
                            </div>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Display Name</label>
                                    <input type="text" defaultValue="Alex Thorne" />
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" defaultValue="alex.thorne@luminous.io" />
                                </div>
                                <div className="form-group full-width">
                                    <label>Bio</label>
                                    <textarea rows={3} defaultValue="Digital architect by day, neon dreamer by night. Crafting fluid experiences in the deep dark web." />
                                </div>
                            </div>
                        </section>

                        {/* Security */}
                        <section className="settings-section">
                            <div className="section-title">
                                <span className="material-symbols-outlined" style={{ color: 'var(--secondary, #00e3fd)' }}>security</span>
                                <h3>Security &amp; Privacy</h3>
                                <button className="section-action">Manage Auth</button>
                            </div>
                            <div className="security-list">
                                <div className="security-item">
                                    <div className="item-left">
                                        <div className="item-icon">
                                            <span className="material-symbols-outlined">password</span>
                                        </div>
                                        <div>
                                            <h4>Change Password</h4>
                                            <p>Last updated 3 months ago</p>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined" style={{ color: '#73757d' }}>chevron_right</span>
                                </div>
                                <div className="security-item">
                                    <div className="item-left">
                                        <div className="item-icon active">
                                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                                        </div>
                                        <div>
                                            <h4>Two-Factor Authentication</h4>
                                            <p className="status-active">Enabled • Authenticator App</p>
                                        </div>
                                    </div>
                                    <button className="disable-btn">Disable</button>
                                </div>
                            </div>
                        </section>

                        {/* Appearance */}
                        <section className="settings-section">
                            <div className="section-title">
                                <span className="material-symbols-outlined" style={{ color: '#ffcd67' }}>palette</span>
                                <h3>Appearance</h3>
                            </div>
                            <div className="theme-grid">
                                {themes.map((theme) => (
                                    <div
                                        key={theme.id}
                                        className={`theme-card ${selectedTheme === theme.id ? 'active' : ''}`}
                                        onClick={() => setSelectedTheme(theme.id)}
                                    >
                                        <div className={`theme-preview ${theme.previewClass}`}>
                                            {selectedTheme === theme.id && (
                                                <div className="check">
                                                    <span className="material-symbols-outlined" style={{ fontSize: '10px', fontVariationSettings: "'FILL' 1" }}>check</span>
                                                </div>
                                            )}
                                            <div className="bar bar-primary" />
                                            <div className="bar bar-muted" />
                                        </div>
                                        <span className="theme-label">{theme.label}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="appearance-divider">
                                <div className="toggle-row">
                                    <div className="toggle-info">
                                        <h4>Dynamic Accent Colors</h4>
                                        <p>UI colors shift based on your profile mood</p>
                                    </div>
                                    <div
                                        className={`toggle ${dynamicAccent ? 'on' : ''}`}
                                        onClick={() => setDynamicAccent(!dynamicAccent)}
                                        role="switch"
                                        aria-checked={dynamicAccent}
                                    >
                                        <div className="knob" style={{ left: dynamicAccent ? 'auto' : '4px' }} />
                                    </div>
                                </div>
                                <div className="toggle-row">
                                    <div className="toggle-info">
                                        <h4>Glassmorphism Effects</h4>
                                        <p>Enable translucent panels and blurs</p>
                                    </div>
                                    <div
                                        className={`toggle ${glassEffect ? 'on-secondary' : ''}`}
                                        onClick={() => setGlassEffect(!glassEffect)}
                                        role="switch"
                                        aria-checked={glassEffect}
                                    >
                                        <div className="knob" style={{ left: glassEffect ? 'auto' : '4px' }} />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Actions */}
                        <div className="form-actions">
                            <Button variant="secondary" type="button">Discard Changes</Button>
                            <Button variant="primary" type="button">Save Profile</Button>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default SettingsPage;
