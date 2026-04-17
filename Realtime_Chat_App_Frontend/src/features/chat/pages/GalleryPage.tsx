import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TopBar from '../components/TopBar/TopBar';
import '../styles/GalleryPage.scss';

type Tab = 'photos' | 'links' | 'files';

const mediaItems = [
    { id: 1, src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWngfdx4T42yVlB9AiwShImr7g9BdvctmPPliViLTfT84nCMtW9DRq9esTgKPNuHJFYzUsbIeZRySHQuGlWkC8WPgCWEmpxUB4feeflr_SXxjFPddXhO5YoOO3fBXndGu51deYpqXZKQ9THfxYiaG1Mgl94ezq7j_HnOWC0iddmmEsguZ7Z-eHk7RrcDxrzFokH5bd0yZ8GTYb8d6YfUdREZPtCzwWwZ6Jnc6jnu61P9vCnXMRMQPm-ooPV-I0GrzBAuWFZ5plnmB0', alt: 'Abstract neon art', name: 'IMG_4829.JPG', selected: true },
    { id: 2, src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqP1msx3WHM6v5Mpb6wOQKNcXPu8b9KS2lqXOs2trrWSsivk8s-_mUmEtxhce_TZalf3lLeU8dylDVIKYTIl8yRv_y-885iqpkZsO4iuETAslLH2GOABCtSMl_pFJGYLmrKgdIkKWmFILXI8mE12u6hhgHlOQ0rRV02EPGB0aGekFpSmoHUuXUa_O4Dm83Nl6ZO9dpR7lO3RNSnZH34O3-X6DE_DtP1DH_K202bdjkPl6ttZX41lA4RcArW6-CaMDdoVXxmR6YOliR', alt: 'Retro computer', name: 'DEC_2023_SETUP.PNG', selected: false },
    { id: 3, src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANLwa_TlgqOBbJ9Ko-wrzjjRp_cv5_S7Pch-vS2nso8Qfi7T_5UxuyJqOR44-jzyMhe30ObL1979oAz06piUwuIqo-cjDAvYNry-U73VYvesVKmNoN_tC2U7RttDm0LHjO63KaWr7izrVoiIfbznbFafwGfMmUiRy1WCK69mtPFbdCwpAMzLtYLohQGknLxKEeUALe3VjTcIxvLzTRNrxGPZ8seDZE3agpgVL2pP5x49dUwb_0sUuWAS2G0Ly-Mt-5coEymCwW5QfH', alt: 'Circuit board', name: 'CHIP_FINAL.JPG', selected: false },
    { id: 4, src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQUaSrXKYhVG3z7_8lsZyeeVL48fRjiU1ATpW-yEe-Kba8cw9hlUUwxfDyI4GnhHEIEi1LjSxuWdJzd5fs8nauLZtjCSiJnvkf7MuZQtIVxRxjLo_YNtfSOvK2mt1AfehMrdAKJlc9GhbZJ8i_rEYZtxsipGd57IHkJEDCTsgWtz6ThGmV6EKErzK4AVBaCoI1EAkY8GxDXB3bzTIJR5Fv4NvJ72UlpJVpSa9Td-Dvv7NF3w2_Ckrcy_3i7qe1n8p6jP9PQmuZi9Ca', alt: 'Coding workspace', name: 'DEV_WORK.HEIC', selected: false, isVideo: true, duration: '0:24' },
    { id: 5, src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9vjEn-UVeIHxwY6TpAi2phF8gREVakqQZHGKzg2yolybVLolVqtW74HenF3JFQndpuEXn0-GJlKUCOz6ncs6--s5ep8vLuLFXwfPh1VJXLfqx8dVQ3E45KzW4fmqmZOlNVPb8ELHKuR0sEjMYIMNWiWa0IUkqwgjtT-UrybWXzDMjhYns8q3gBBe7cjn1fCAnasNpQj3LPRYG13waE2eYUCO_nr6tvU7QD1GttmXULcOno-rXNW7ouireUgBi6Hcisu40-Yzz8N5y', alt: 'Laptop on desk', name: 'REF_PHOTO.JPG', selected: false },
    { id: 6, src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCabHqmyUmUQnwd6jTi0B8HKOwwi4_2Af-eNDVglVMdC4A2nW1_XGCMQN5iq6lHAAmvgr1Eqem7xzdw_xe2sQbqwvEybfumeVeddCgD4jF8FgQBz0CUJ9stPUk38SlfFJLV19TUPWI-ZdPEbXtuImlfpLWWtKEw6CvPk4wuHHuHGEbB8lbKjHTYlwLeT1-6DeOPJc6r0C4s6ylaL1L0E00wPMRjlR_CDExfnatblbCOgWF7iEBcQgozpJEzBXSFb2k4b_OhicffG0wm', alt: 'MacBook keyboard', name: 'KEYS_DARK.PNG', selected: false },
    { id: 7, src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnYgF7lT0it9yVA6d-VWs653pLHmEYgLl8ngVObmjTTxVx89yLBYca32pHWG9lz4Z3AJnaq9FxwQ-JlLVJtoc2grPm1difEykc0ImkPj_o-49P-6yT8bXBk4ct00p8uR6HUDHfzQcfqu-8luAC4RIulFfNhKDW3lYiG3Ch_8_UJNdtLt_wZNyz0h14pSZhR4h2QBqfARIEriqPhJlqsSCRDD7m709jiX72M4_Vdn_rOvXMaO3QhyXBZ0QpA1IxwcrtpuLKjYR9Z1da', alt: 'Blue keyboard', name: 'RGB_VIBES.JPG', selected: false },
    { id: 8, src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCslLUFgD_hVH2pmbzSypiefnAfCVFJrHJLH4RYb99fL5uSxf7VSMY9BRN3WmNAchM6LqDBGFAwqJPF3JxzgxB8jIo3PlRxH07yxWaWCn7jPmkrr23VSUIoFowscN9ll8CD2kr9T19MwzWuj8pSxlHHGjacq0qHcMXWu-XlGophsfytAkILf--NYYe6dV_ruCbDaFp0QKykWQtMaHbSbBDRWrUu301gAEleoNTtzXm_NX7_7Ro5ttbZaHMAEOG1NIqU9T-Ye_xLdWkP', alt: 'City at night', name: 'NIGHT_CITY.JPG', selected: false },
    { id: 9, src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAz7gmm4EBye5EgSgcMkTg_at2Qn8U0ZUXY-ymyI_M6SXeHsB4WkmCBES5hjLzg4UP63O79tN1ioU-yIgQGNOC5kTu-73o-WwLHypcKpVcGM1pGJ_DHj4yh76i1vJgSnF2Cs-3xrFrJgM9MSWER4gcpnysth5s1qF80mRu4zSQCOjtB79e6rrnSwjmiKs_UHK0z9vy90kqGSfM0RRH_sPjXPUrfjtQETecqtqjM4D-Yf8vtXLm8ViTZBJ7YIoqZvLiC0R2AqmeY40V0', alt: 'Cybersecurity', name: 'SEC_INFRA.PNG', selected: false },
];

const GalleryPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('photos');

    const tabs = [
        { id: 'photos' as Tab, icon: 'grid_view', label: 'Photos & Videos' },
        { id: 'links' as Tab, icon: 'link', label: 'Links' },
        { id: 'files' as Tab, icon: 'description', label: 'Files' },
    ];

    return (
        <motion.div
            className="gallery-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <TopBar searchPlaceholder="Search items..." />

            <div className="gallery-content">
                {/* Tabs */}
                <div className="tabs">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{tab.icon}</span>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Photos & Videos */}
                {activeTab === 'photos' && (
                    <motion.div className="media-grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        {mediaItems.map(item => (
                            <div key={item.id} className={`media-item ${item.selected ? 'selected' : ''}`}>
                                <img src={item.src} alt={item.alt} />
                                <div className="item-overlay"><span>{item.name}</span></div>
                                {item.selected && (
                                    <div className="check-badge">
                                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                                    </div>
                                )}
                                {item.isVideo && (
                                    <div className="video-badge">
                                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                                        <span>{item.duration}</span>
                                    </div>
                                )}
                            </div>
                        ))}
                        <div className="media-item load-more">
                            <span className="material-symbols-outlined">more_horiz</span>
                            <span>Load More</span>
                        </div>
                    </motion.div>
                )}

                {/* Shared Links */}
                {activeTab === 'links' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div className="section-header">
                            <h2>Recent Shared Links</h2>
                            <button className="view-all-btn">
                                View All Links
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </button>
                        </div>
                        <div className="links-grid">
                            {[
                                { title: 'Designing with Fluidity - UI/UX Trends', desc: 'Explore the latest shifts in digital interface design focusing on organic shapes and neon lighting...', date: 'Nov 12, 2023', domain: 'medium.com', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDg24lX-MVVyGMeOCyya8PTOe9IcOOt6ixL7VDeQHNCxd0HBDZajW1SjfwF6Ltm_IQxMc5V3NmlP2RkYPPpuijLoxCid7x3wYGURKgAuKKnDNOgEBS3-LvTsK40IxtqqXSR_WgcRIPyVHW-lHgou0AGngJjKeMKmoE-8-Tpdc_IP1ltmu9fSTYsoUvGfPwT2fT4UADwOCrE0ascYEiFC1tH_9tox98s0CLTMnhkccPQmIoCi9yT5Uvx1nDNOgTeR57VmvTKRKaKWgRz' },
                                { title: 'Team Workflow Documentation', desc: 'Finalized documentation for the Q4 product launch and marketing strategy assets...', date: 'Oct 28, 2023', domain: 'notion.so', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeuMfjMf8nEWh5YYzrvKYpX4oaWLIF0P54Hj9izwa3dZW2zeS7_JSd6YtS2hchS-GrM-IuteoXE5OsZNQPwfn2rzZ-KMfxN4IotIkW_yEMWRFZOzsFnlhdNy9x5DT0u0SfcKCQljFrP5Mo2SP7cg5_50AdOvemPmfEDV5EHP8G0tBDtDDcfDES1YfYfLvxnNRS-VCDah3WLca05Emzl2IMWbIDYBYFjED9DAeDuhcq87Jn5L78NH1YboIUch3PYUjSLVlwhVy21ID2' },
                                { title: 'Luminous-Core Repository', desc: 'Direct link to the main component library and design tokens repository...', date: 'Oct 15, 2023', domain: 'github.com', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAp41-JZQlAoQu12HNUA1oD56v2TKeV8xT-Bh3iQbIkmf4AffUZotiqHPvVC0MFrwkFG8z7SkdVgNHhuRR9zKTCI-gzxtKMWLpHyAhHlaGzXfqJ9pKqxL_rvr-gdSwpfimxYb7rLKwY8e6hfS7kArFJiEb0ETw61Tk9_RryFwjbT_DRJRCs6ALFLupGCZ45ueiviO5Y2o15BmNqWfGFsQi7IAAhCycU427NBxgiIjPzRlYfIJ1YnsMJXBfcHHxsrVEf5myDVzEkPtBa' },
                            ].map((link, i) => (
                                <div key={i} className="link-card">
                                    <div className="link-preview">
                                        <img src={link.src} alt={link.title} />
                                    </div>
                                    <h3>{link.title}</h3>
                                    <p>{link.desc}</p>
                                    <div className="link-footer">
                                        <span className="date">Shared {link.date}</span>
                                        <span className="domain">{link.domain}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Shared Files */}
                {activeTab === 'files' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div className="section-header"><h2>Recent Shared Files</h2></div>
                        <div className="files-list">
                            {[
                                { icon: 'picture_as_pdf', iconClass: 'icon-primary', name: 'Brand_Guidelines_v2.pdf', meta: '12.4 MB • Added Nov 20, 2023', highlighted: false },
                                { icon: 'table_chart', iconClass: 'icon-secondary', name: 'Project_Roadmap_2024.xlsx', meta: '2.1 MB • Added Nov 18, 2023', highlighted: false },
                                { icon: 'insert_drive_file', iconClass: 'icon-tertiary', name: 'Legal_Agreement_Draft.docx', meta: '450 KB • Added Nov 15, 2023', highlighted: true },
                            ].map((file, i) => (
                                <div key={i} className={`file-item ${file.highlighted ? 'highlighted' : ''}`}>
                                    <div className="file-info">
                                        <div className={`file-icon ${file.iconClass}`}>
                                            <span className="material-symbols-outlined">{file.icon}</span>
                                        </div>
                                        <div className="file-meta">
                                            <h4>{file.name}</h4>
                                            <p>{file.meta}</p>
                                        </div>
                                    </div>
                                    <div className="file-actions">
                                        <button><span className="material-symbols-outlined">download</span></button>
                                        <button><span className="material-symbols-outlined">more_vert</span></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>

            {/* FAB */}
            <button className="fab">
                <span className="material-symbols-outlined">upload</span>
            </button>
        </motion.div>
    );
};

export default GalleryPage;
