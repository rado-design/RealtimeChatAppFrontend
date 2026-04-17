import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/ChatPage.scss';

const ChatPage: React.FC = () => {
    const [panelOpen, setPanelOpen] = useState(false);

    return (
        <motion.div
            className="chat-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            {/* Main Chat Area */}
            <div className="main-chat-area">
                <header className="chat-header">
                    <div className="partner-info" onClick={() => setPanelOpen(true)} title="Voir le profil">
                        <div className="avatar-wrapper">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmW0fBHgQuCQTIlVWO72whMAnts0Yc8R-lMOwdMwRZ6R6A2Xh2riBoIQAcAcibZ1bhG4SIthIjprPgKtppZvXpo8AB44jnvpP-zywOl2Iy0XnptvS28rvKHvuLvYg9M3oeIgdBZ7vwoiy0WtUxcsjfL3q-l8-_R7S1MNnzsF8ATlh99W86ev-Uc3CUk0SjCM62BvTg18AlXRz4GK10uRBwY8GLMzHS5-bnHa3PlHPsIv4D7qq1PauHTGSEjjNZKrqZw4Q4FC6pZzIF" alt="Luna Sterling" />
                            <div className="status-indicator"></div>
                        </div>
                        <div className="text-info">
                            <h2>Luna Sterling</h2>
                            <p className="typing-status">Typing...</p>
                        </div>
                    </div>
                    <div className="header-actions">
                        <button title="Rechercher"><span className="material-symbols-outlined">search</span></button>
                        <button title="Notifications"><span className="material-symbols-outlined">notifications</span></button>
                        <button title="Plus d'options"><span className="material-symbols-outlined">more_vert</span></button>
                    </div>
                </header>

                <section className="messages-container">
                    <div className="date-divider"><span>Yesterday</span></div>

                    <div className="message-wrapper incoming">
                        <div className="bubble">
                            <p>Hey Alex! Did you see the new fluid design concepts for the Luminous project? I'm obsessed with the neon gradients.</p>
                        </div>
                        <span className="time">11:24 PM</span>
                    </div>

                    <div className="message-wrapper outgoing">
                        <div className="bubble">
                            <p>Just checked them out! That glow effect is incredible. We should definitely use that for the chat bubbles.</p>
                        </div>
                        <span className="time">11:25 PM</span>
                    </div>

                    <div className="message-wrapper incoming">
                        <div className="media-content">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_Ky8ufuOiYBhNAHdZJw9SYx4bJElE03M0rovPWjJ762RKmmDpsFvzqFUbT-0EOtOGew7w7PDCH_PPVgJHQlihKEdz1TWM_nuAtPGFDDnhPJCYmvRkY-a8Zx_DbAaLPTG1GlJeTjHTxZHDBscOagMhvtTic5TVG5irplSn2XWyDNf2gOEQKWkvBoGNdDRmZeNAmN6z2PPnlNjWhsBXjKJWf26A7Cwo235pTRuHDmThx8tGE5qrJBGjbuwEnKTlQoNCmFdc-2Ci9O0n" alt="Fluid concept" />
                        </div>
                        <div className="bubble">
                            <p>Check out this reference for the background blobs.</p>
                        </div>
                        <span className="time">11:28 PM</span>
                    </div>

                    <div className="message-wrapper outgoing">
                        <div className="bubble">
                            <p>Perfect. Let's build the prototype today.</p>
                        </div>
                        <span className="time">11:30 PM</span>
                    </div>
                </section>

                <footer className="input-area">
                    <div className="input-wrapper">
                        <button className="action-btn"><span className="material-symbols-outlined">add</span></button>
                        <div className="file-actions">
                            <button className="action-btn secondary-hover"><span className="material-symbols-outlined">image</span></button>
                            <button className="action-btn tertiary-hover"><span className="material-symbols-outlined">attach_file</span></button>
                        </div>
                        <input type="text" placeholder="Type a message..." />
                        <button className="action-btn"><span className="material-symbols-outlined">mood</span></button>
                        <button className="send-btn">
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
                        </button>
                    </div>
                </footer>
            </div>

            {/* Right Side Settings Panel - togglable */}
            <AnimatePresence>
                {panelOpen && (
                    <motion.aside
                        className="settings-panel open"
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 320, opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                        <div className="panel-close">
                            <button onClick={() => setPanelOpen(false)} title="Fermer">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>

                        <div className="panel-header">
                            <div className="avatar-ring">
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSQxYUQb6J1YBnDQs-eJZS6ACF2rJXvNcpB3sgbaoAJoxkXgSkdULOAh1bFtwfm-xkpDc7d9TfPcYUK6o7TLCjdSoVjfVN3dOEQLrG1uI1JGVaS-2ljwVJjImmTQMpueevDwwJfR_QPCdOPn9_pH4Cc60h5Dsw3e3WU__0iLExKs_rOHzv6mWFQuPVJKbUEM9aoC__LuYY5vsWk-EdiVq-ZYS37WV_sQcRYi7nyqIZSaDZzMQLZkscgg0PNoYlqpR48WAPYYcdnO63" alt="Luna" />
                            </div>
                            <h3>Luna Sterling</h3>
                            <p>Digital Creative Director</p>
                            <div className="quick-actions">
                                <button>
                                    <span className="material-symbols-outlined text-secondary">call</span>
                                    <span>Audio</span>
                                </button>
                                <button>
                                    <span className="material-symbols-outlined text-primary">videocam</span>
                                    <span>Video</span>
                                </button>
                            </div>
                        </div>

                        <div className="panel-sections">
                            <div>
                                <h4>Settings</h4>
                                <button className="section-item">
                                    <div className="content">
                                        <span className="material-symbols-outlined text-tertiary">wallpaper</span>
                                        <span>Chat Wallpaper</span>
                                    </div>
                                    <span className="material-symbols-outlined">chevron_right</span>
                                </button>
                                <button className="section-item">
                                    <div className="content">
                                        <span className="material-symbols-outlined text-error">notifications_off</span>
                                        <span>Mute Notifications</span>
                                    </div>
                                </button>
                            </div>

                            <div>
                                <h4>Media & Shared</h4>
                                <div className="media-grid">
                                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3YTznuxjuTSTrDJRC2mGQuFLUwwOuLo_XqZJ18_psGce4QQJZFbmyXHr9OfNvB_oxCZU9G1XNjM1wfpC-tS2FAoJFj9P8dpQQeVYIe6yFQWHKsJBGGHfbU9SZrHwd_zBkzzO3Qdq07W8KKCm71zr69Nc-xuyNXHo88evHyWFU2uYlgIKNQoudAZhWezKXi9NTaHR93tU0Akrxh5TqoMykk0vdjdUrv6CPVkjNPfa1o-0Ts7yeq_MK94XDgjDTte04W2Ldy0fEx3e2" alt="Media 1" />
                                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIZLeVuwAXcePwbG_8URDk5Dbv0sDxMzvyga7n8O59mlIpnkVsFtQKkf4W18LcboVH2AeFghPXKhrI_MjKjo5CFD6fDUltmEI8wjqtUQQWJUjGvEyZx34czW_knBdFOzg-t0wvZtRpKohQFUaiMZG-9jSu1RZkupbP0OrondrPnivGtmhjBVh_rRyFD-_QK4pzkhcJUMuT4-nbbssKZMFGDg1dIqX1qzXoxrHkUOlrNZbKhpGH8ajU5TxyfJ1PNvvjZGw7xYwI8Ydb" alt="Media 2" />
                                    <div className="more-media">+124</div>
                                </div>
                            </div>

                            <div>
                                <h4>Group Members (3)</h4>
                                <div className="member-list">
                                    <div className="member-item">
                                        <div className="member-info">
                                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkdFH3XrEpAcGevy-H2n-_krK2eMtDKxI-eehYZ9CAdq-1kWqEKFSJAL9pF1a4WniOSznfFSSXx9sEFQH5wHZHUz2Z0MSptg-oZ0xOks7ThgN7QK-eyj4wRmZgmqdz2B7iAwI9mRojd3xJEv6Q6sjQ5VL6Z7MjpuWnqgrUHXRYSuD-8dM80nBEOpt4sijRt6w7UN2ZbKs96jZsSNSorhZbOWzSJF7W1QjP2d2ryTYBKRgVyIZTy8mIrxQb2B2qNGeGoO7Jag0RccsE" alt="David" />
                                            <span>David Chen</span>
                                        </div>
                                        <span className="badge">Admin</span>
                                    </div>
                                    <div className="member-item">
                                        <div className="member-info">
                                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAC-wS2l6wvTDHriwhljZ7pBddhIsvH0vK0HPn7rHvSFhdDOepxKFNgdecBLgWAB5T0rQATbQp4J0t0Gj4XQmmhczFeuRDhB-3g47tqosI9JKhfVFjjQcYBJDdtCPFxmJhxmVc8IybM5Gxab-VI8ZUI_vAqNjMl6rEdlkvOe1XjrACQPUP0tiOSuOypeJEGay5UCwZr-nEEwsWaJieslOoKtdqll_b_MdTSt_J46RzVj2MG91k0JKVvCeu1hTDgvR_nEcNskJRnHyD" alt="Sarah" />
                                            <span>Sarah Jenkins</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default ChatPage;
