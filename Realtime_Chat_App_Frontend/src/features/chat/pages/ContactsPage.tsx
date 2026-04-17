import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TopBar from '../components/TopBar/TopBar';
import '../styles/ContactsPage.scss';

type FilterTab = 'all' | 'active' | 'groups';

interface Contact {
    id: number;
    name: string;
    status: string;
    lastSeen: string;
    isOnline: boolean;
    role: string;
    roleVariant: 'secondary' | 'primary' | 'tertiary' | 'outline';
    hoverVariant: 'secondary' | 'primary' | 'tertiary';
    hasPulse?: boolean;
    isGroup?: boolean;
    avatarSrc?: string;
    groupAvatars?: string[];
}

const contacts: Contact[] = [
    {
        id: 1, name: 'Jordan Sterling', status: 'Designing the future of AI...', lastSeen: 'Last seen 2m ago',
        isOnline: true, role: 'Creative Director', roleVariant: 'secondary', hoverVariant: 'secondary',
        avatarSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlCRhYsKE-WM9yYsxb2hgOudV3dnSjaLhNQCwLiwmut0iDT4FHT8KasTxrk7af0W_Zc2DRfQcr2pcAPKhiDYPnc8PvlKeHZhTknMDPxiOEWV3o8EvVjy51LJDyy0CQK6-j-EIXIOilh_go1XqSB0FEs-wccMvW7Jmmn66Jt0g9nmgMrGTurx3soeGmhmqTMyBZNwGk4_QXRgo2PxyzvLchIAdbRSGJEiXG-FTmaaTSJNGC8RTw8Ty7HSUDtBnYxjqXQ8PIRPbPgZ6Z',
    },
    {
        id: 2, name: 'Avery Miller', status: "Let's sync up on the sprint", lastSeen: 'Busy • In meeting',
        isOnline: false, role: 'Core Team', roleVariant: 'primary', hoverVariant: 'primary', hasPulse: true,
        avatarSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCiSTTTmqJEUPjRvCp7yy9wA-9rRcKqYh6_0jcdsL_sJRJSo5-oy_kVTUX0SK8kqMLgNUxd6_kT9Iqvz9KdEJwfVZVUMH6hARpMZYs4T_KTmO5nxxXXxSNA1npGvRzRvp87gdLo--rV2NNUX2womHS1wnH44hZW7edJu3zWVfyud5M_KS5eTtRkQiBDVqChKgn3aV-PW6RFV7OfdBYo1DEaKZWgpXXrUt5E_ZcOL3ykd-dnfRJo3SSAzqKbtKfLhw5F6zgX8b7vN0Xr',
    },
    {
        id: 3, name: 'Vibe Collective', status: '14 Members • 5 Online', lastSeen: 'Active now',
        isOnline: true, role: 'Group', roleVariant: 'tertiary', hoverVariant: 'tertiary', isGroup: true,
        groupAvatars: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCCzi6ziGsnrC9T2ZUO7Grwb4EYTUWvbvg32gAeAXfgE3mbMAV-DxTw77VBoS2PyksxHruDfurju1A4-hBjbVLYbhXmlQdsHTBpYj-rKpXcRtz5sFBK_l7oDLFezFSd0nDgOJengy1e3agoWpLLUhq0oYzMtrjFlnGrhfaA59_3u3gDPHhHLDVHvq_EnI1ZJTwfjecKvoB7fQX1UXQFm6MnbsGPe6TwewAZFyqvibJxjB_UVQ3uLsqGBNavqAaxMO-UMG7NsrcWLz24',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuD3pfWgDbj_-1feMG4-IDhARNncdt7rXedn9FluEc4MTIYYhJTMTKqnCXdWGstGTPYOQT1jqoSkob9L96q7VGDwrpmlyf6yV-dvwz93L8jaX5R-yHeT9qQSehk-iie5PKaXXKm4NYgA3umS8PrJrItfOMGGQItUVv9-uJbnOUQHS4V3LvXQLszZH3zoMvZgAcXGfVWyLjVkGm33Gb3w_a2KYZ6ASjp6GNhisBi7eD80AQnDzhlw7wnA4XIeMZqzhQkpqdIMyx7haJkh',
        ],
    },
    {
        id: 4, name: 'Luna Chen', status: 'Working on the new collection...', lastSeen: 'Online',
        isOnline: true, role: 'Fashion Stylist', roleVariant: 'secondary', hoverVariant: 'secondary',
        avatarSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAf22PNNleDGp_Z3S5-nQhYb0fQShMeRUe5Kl26sfK1CbsLdZXVLJTndjtgZV8VJtqCZ6bbLjJm7YOEmtcjcRUZwwBqlHfXuVjoud5c9vgjoVZZxm1o7ZhN2Q0Cu8uhmmN5XQxQSh7XfkBrj9ZNN6F7tqA0zH2WJP7lDux4dd8a5wbTfPPVIQzXH6JIduaplpteE-tAAesuRKLuwDF_d6XlbwwFuBAZ3jg2oIRPT5nPQvNACbvwJYOgikdo4nrLmQ3cEETxafSKmZBn',
    },
    {
        id: 5, name: 'Brooks King', status: 'Focus mode: Coding 🚀', lastSeen: 'Last seen 1h ago',
        isOnline: false, role: 'Lead Dev', roleVariant: 'outline', hoverVariant: 'primary',
        avatarSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHTiugTIu-TH7MPYX7nQ8Uyorl0dZMqk5AIM-0sDes6X1ae5bwmNRANfo9A64sPkN8ahQF0wd06GeUtfu0YQDHaO31txsMpW766Db7XF-QsiPkLsCvOOE8H0WQBr70J_wldoA4XfcVaj8vRt4v3osyc8GXA5OYR4XXRQfe4_bo0_ZmwCVrVUgs2Spvcry9bMsKFaVwwmEEd9glg-QSQVlRG3Mtib4ApG0hAPPRp0A7l67xz445ebPt2fg3J-T6g3kVqJFuOIRm3oTf',
    },
    {
        id: 6, name: 'Sasha Frost', status: 'Available for consultation', lastSeen: 'Online',
        isOnline: true, role: 'Strategist', roleVariant: 'secondary', hoverVariant: 'secondary',
        avatarSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAv_1uk16fUgGqhZ9P-xMMIyNno1QfsC12JH-y4o9w7g7FsJW0q_ZqayeAj16BetrBv-9wph-_RYUbL-AjkIujeRNthcTUGLT9orCR3Bym2wmAuZGhPpWetzWGs4Go1X6qsN_51Z6xofT9PtMiH1ApKoPLib-UuTceACIybfRdqOMwuGl2f_oHKtip7ws2k9ZC_H6orphm-gJYq_0aGw_h1zIyaG7pcOjxZHwrMPy3rZtHOojAsb74SstvXzfzuULL-0sUwax-e9p8',
    },
];

const ContactsPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<FilterTab>('all');

    const getActionIcon = (contact: Contact) => contact.isGroup ? 'groups' : 'chat';
    const getSecondaryIcon = (contact: Contact) => contact.isGroup ? 'videocam' : 'call';

    return (
        <motion.div
            className="contacts-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <TopBar searchPlaceholder="Search contacts..." />

            <div className="contacts-content">
                <div className="contacts-top">
                    <div className="page-title">
                        <h2>Contacts</h2>
                        <p>You have 124 professional connections</p>
                    </div>
                    <div className="filter-tabs">
                        {(['all', 'active', 'groups'] as FilterTab[]).map((tab) => (
                            <button
                                key={tab}
                                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="contacts-grid">
                    {contacts.map((contact) => (
                        <motion.div
                            key={contact.id}
                            className="contact-card"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: contact.id * 0.05 }}
                        >
                            {(contact.id === 1 || contact.id === 5) && <div className="card-glow glow-primary" />}
                            {contact.id === 3 && <div className="card-glow glow-tertiary" />}

                            <div className="card-top">
                                {contact.isGroup && contact.groupAvatars ? (
                                    <div className="avatar-stack">
                                        {contact.groupAvatars.map((src, i) => (
                                            <div key={i} className="stack-item">
                                                <img src={src} alt={`Member ${i + 1}`} />
                                            </div>
                                        ))}
                                        <div className="stack-item stack-more">+12</div>
                                    </div>
                                ) : (
                                    <div className="avatar-wrapper">
                                        <img src={contact.avatarSrc} alt={contact.name} />
                                        <div className={`status-dot ${contact.isOnline ? 'online' : 'offline'}`} />
                                    </div>
                                )}

                                <div className="contact-info">
                                    <h3>{contact.name}</h3>
                                    <p className="last-message">{contact.status}</p>
                                    <div className="badge-row">
                                        <span className={`badge badge-${contact.roleVariant}`}>{contact.role}</span>
                                        {contact.hasPulse && <span className="pulse-dot" />}
                                    </div>
                                </div>
                            </div>

                            <div className="card-footer">
                                <span className="last-seen">{contact.lastSeen}</span>
                                <div className="card-actions">
                                    <button className={`action-btn hover-${contact.hoverVariant}`}>
                                        <span className="material-symbols-outlined">{getActionIcon(contact)}</span>
                                    </button>
                                    <button className={`action-btn hover-${contact.hoverVariant}`}>
                                        <span className="material-symbols-outlined">{getSecondaryIcon(contact)}</span>
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <button className="mobile-fab">
                <span className="material-symbols-outlined">person_add</span>
            </button>
        </motion.div>
    );
};

export default ContactsPage;
