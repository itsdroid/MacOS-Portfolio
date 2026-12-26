import { useEffect, useMemo, useRef, useState } from 'react';
import '../Nav.css';
import DateTime from './DateTime';
import DynamicIsland from './Nav-Components/DynamicIsland';
import ControlCenter from './Nav-Components/ControlCenter';

const APPS = [
    { id: 'CLI', label: 'Terminal', hint: 'Run commands' },
    { id: 'Github', label: 'GitHub', hint: 'Projects & repos' },
    { id: 'Note', label: 'Notes', hint: 'Portfolio notes' },
    { id: 'Resume', label: 'Resume', hint: 'PDF resume' },
    { id: 'Clock', label: 'Clock', hint: 'World clock' },
    { id: 'Spotify', label: 'Spotify', hint: 'Playlists' },
    { id: 'YTMusic', label: 'YouTube Music', hint: 'Music player' },
    { id: 'Calculator', label: 'Calculator', hint: 'Quick math' },
    { id: 'Mail', label: 'Mail', hint: 'Send email', href: 'mailto:shubhampopalghat77@gmail.com' },
    { id: 'Linkedin', label: 'LinkedIn', hint: 'Profile', href: 'https://www.linkedin.com/in/shubham-popalghat/' },
];

export default function Nav({
    setWindowState,
    systemState,
    updateSystem,
    cycleWallpaper,
    closeAllWindows,
    notify,
}) {
    const [activeMenu, setActiveMenu] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [showAbout, setShowAbout] = useState(false);
    const navRef = useRef(null);
    const searchInputRef = useRef(null);

    const openApp = (id) => {
        const app = APPS.find((a) => a.id === id);
        if (app?.href) {
            window.open(app.href, '_blank', 'noopener,noreferrer');
        } else {
            setWindowState((prev) => ({ ...prev, [id]: true }));
        }
        setActiveMenu(null);
        setSearchQuery('');
    };

    const toggleMenu = (name) => {
        setActiveMenu((prev) => (prev === name ? null : name));
    };

    useEffect(() => {
        const onDocClick = (e) => {
            if (!navRef.current?.contains(e.target)) {
                setActiveMenu(null);
            }
        };
        const onKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setActiveMenu((prev) => (prev === 'search' ? null : 'search'));
            } else if (e.key === 'Escape') {
                setActiveMenu(null);
                setShowAbout(false);
            }
        };
        document.addEventListener('mousedown', onDocClick);
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('mousedown', onDocClick);
            window.removeEventListener('keydown', onKeyDown);
        };
    }, []);

    useEffect(() => {
        if (activeMenu === 'search') {
            setTimeout(() => searchInputRef.current?.focus(), 40);
        }
    }, [activeMenu]);

    const filteredApps = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return APPS.slice(0, 6);
        return APPS.filter(
            (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
        );
    }, [searchQuery]);

    const today = new Date();
    const monthLabel = today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay();
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();

    const menuDropdowns = {
        apple: [
            { label: 'About This Mac', action: () => { setShowAbout(true); setActiveMenu(null); } },
            { divider: true },
            { label: 'Switch Wallpaper', action: () => { cycleWallpaper(); setActiveMenu(null); } },
            {
                label: systemState.darkMode ? 'Light Appearance' : 'Dark Appearance',
                action: () => { updateSystem({ darkMode: !systemState.darkMode }); setActiveMenu(null); },
            },
            { divider: true },
            { label: 'Lock Screen', action: () => { updateSystem({ isLocked: true }); setActiveMenu(null); } },
        ],
        shubh: [
            { label: 'About Shubh', action: () => openApp('Note') },
            { label: 'View Resume', action: () => openApp('Resume') },
            { label: 'GitHub Profile', action: () => openApp('Github') },
            { divider: true },
            { label: 'LinkedIn', action: () => openApp('Linkedin') },
            { label: 'Contact via Mail', action: () => openApp('Mail') },
        ],
        file: [
            { label: 'Open Notes', action: () => openApp('Note') },
            { label: 'Open Resume', action: () => openApp('Resume') },
            { label: 'Open GitHub', action: () => openApp('Github') },
            { label: 'Open Calculator', action: () => openApp('Calculator') },
            { divider: true },
            { label: 'Close All Windows', action: () => { closeAllWindows(); setActiveMenu(null); } },
        ],
        window: [
            {
                label: systemState.showDynamicIsland ? 'Hide Dynamic Island' : 'Show Dynamic Island',
                action: () => { updateSystem({ showDynamicIsland: !systemState.showDynamicIsland }); setActiveMenu(null); },
            },
            {
                label: systemState.stageManager ? 'Turn Off Stage Manager' : 'Turn On Stage Manager',
                action: () => { updateSystem({ stageManager: !systemState.stageManager }); setActiveMenu(null); },
            },
            { divider: true },
            { label: 'Clock', action: () => openApp('Clock') },
            { label: 'Spotify', action: () => openApp('Spotify') },
            { label: 'YouTube Music', action: () => openApp('YTMusic') },
        ],
        terminal: [
            { label: 'New Terminal Window', action: () => openApp('CLI') },
            { label: 'Send Email', action: () => openApp('Mail') },
            { label: 'Open LinkedIn', action: () => openApp('Linkedin') },
        ],
    };

    const renderMenu = (key, label, extraClass = '') => (
        <div className="nav-menu-anchor">
            <button
                type="button"
                className={`nav-item ${extraClass}${activeMenu === key ? ' is-open' : ''}`}
                onClick={() => toggleMenu(key)}
            >
                {label}
            </button>
            {activeMenu === key && (
                <div className="nav-dropdown liquidGlass-wrapper">
                    <div className="liquidGlass-effect liquidGlass-effect--soft" />
                    <div className="liquidGlass-tint liquidGlass-tint--dark" />
                    <div className="liquidGlass-shine" />
                    <div className="liquidGlass-content nav-dropdown-list">
                        {menuDropdowns[key].map((item, idx) =>
                            item.divider ? (
                                <div key={idx} className="nav-dropdown-divider" />
                            ) : (
                                <button
                                    key={item.label}
                                    type="button"
                                    className="nav-dropdown-item"
                                    onClick={item.action}
                                >
                                    {item.label}
                                </button>
                            )
                        )}
                    </div>
                </div>
            )}
        </div>
    );

    return (
        <div ref={navRef}>
            <nav className="macos-menubar">
                <div className="nav-container">
                    <div className="left">
                        {renderMenu(
                            'apple',
                            <img className="apple-icon" src="/navbar-icons/apple.svg" alt="Apple" />,
                            'apple-item'
                        )}
                        {renderMenu('shubh', 'Shubh', 'app-title')}
                        {renderMenu('file', 'File')}
                        {renderMenu('window', 'Window')}
                        {renderMenu('terminal', 'Terminal')}
                    </div>

                    <div className="right">
                        {/* Battery */}
                        <div className="nav-menu-anchor">
                            <button
                                type="button"
                                className={`nav-item nav-icon-item${activeMenu === 'battery' ? ' is-open' : ''}`}
                                onClick={() => toggleMenu('battery')}
                                aria-label="Battery"
                            >
                                <img className="nav-icon nav-icon--battery" src="/navbar-icons/battery.svg" alt="" />
                            </button>
                            {activeMenu === 'battery' && (
                                <div className="nav-popover liquidGlass-wrapper">
                                    <div className="liquidGlass-effect liquidGlass-effect--soft" />
                                    <div className="liquidGlass-tint liquidGlass-tint--dark" />
                                    <div className="liquidGlass-shine" />
                                    <div className="liquidGlass-content nav-popover-body">
                                        <div className="nav-popover-row">
                                            <strong>Battery</strong>
                                            <span>88%</span>
                                        </div>
                                        <small className="nav-popover-sub">Power Source: Power Adapter</small>
                                        <div className="nav-battery-bar">
                                            <div className="nav-battery-fill" style={{ width: '88%' }} />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Wi-Fi */}
                        <div className="nav-menu-anchor">
                            <button
                                type="button"
                                className={`nav-item nav-icon-item${activeMenu === 'wifi' ? ' is-open' : ''}`}
                                onClick={() => toggleMenu('wifi')}
                                aria-label="Wi-Fi"
                            >
                                <img
                                    className={`nav-icon${!systemState.wifi ? ' is-muted' : ''}`}
                                    src="/navbar-icons/wifi.svg"
                                    alt=""
                                />
                            </button>
                            {activeMenu === 'wifi' && (
                                <div className="nav-popover liquidGlass-wrapper">
                                    <div className="liquidGlass-effect liquidGlass-effect--soft" />
                                    <div className="liquidGlass-tint liquidGlass-tint--dark" />
                                    <div className="liquidGlass-shine" />
                                    <div className="liquidGlass-content nav-popover-body">
                                        <div className="nav-popover-row">
                                            <strong>Wi-Fi</strong>
                                            <button
                                                type="button"
                                                className={`nav-switch${systemState.wifi ? ' is-on' : ''}`}
                                                onClick={() => {
                                                    const next = !systemState.wifi;
                                                    updateSystem({ wifi: next });
                                                    notify(next ? 'Wi-Fi turned on' : 'Wi-Fi turned off');
                                                }}
                                                aria-label="Toggle Wi-Fi"
                                            >
                                                <span />
                                            </button>
                                        </div>
                                        <small className="nav-popover-sub">
                                            {systemState.wifi ? 'Connected to Shubh-5G' : 'Wi-Fi is turned off'}
                                        </small>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Search / Spotlight */}
                        <button
                            type="button"
                            className={`nav-item nav-icon-item${activeMenu === 'search' ? ' is-open' : ''}`}
                            onClick={() => toggleMenu('search')}
                            aria-label="Spotlight Search"
                        >
                            <img className="nav-icon nav-icon--sm" src="/navbar-icons/search.svg" alt="" />
                        </button>

                        {/* Control Center */}
                        <button
                            type="button"
                            className={`nav-item nav-icon-item${activeMenu === 'control' ? ' is-open' : ''}`}
                            onClick={() => toggleMenu('control')}
                            aria-label="Control Center"
                        >
                            <img className="nav-icon nav-icon--sm" src="/navbar-icons/control-center.svg" alt="" />
                        </button>

                        {/* Date / Time */}
                        <div className="nav-menu-anchor">
                            <button
                                type="button"
                                className={`nav-item nav-date${activeMenu === 'date' ? ' is-open' : ''}`}
                                onClick={() => toggleMenu('date')}
                            >
                                <DateTime />
                            </button>
                            {activeMenu === 'date' && (
                                <div className="nav-popover nav-popover--cal liquidGlass-wrapper">
                                    <div className="liquidGlass-effect liquidGlass-effect--soft" />
                                    <div className="liquidGlass-tint liquidGlass-tint--dark" />
                                    <div className="liquidGlass-shine" />
                                    <div className="liquidGlass-content nav-popover-body">
                                        <div className="nav-popover-row">
                                            <strong>{monthLabel}</strong>
                                            <button
                                                type="button"
                                                className="nav-link-btn"
                                                onClick={() => openApp('Clock')}
                                            >
                                                Open Clock
                                            </button>
                                        </div>
                                        <div className="nav-cal-grid">
                                            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                                                <span key={i} className="nav-cal-head">{d}</span>
                                            ))}
                                            {Array.from({ length: firstDay }).map((_, i) => (
                                                <span key={`e-${i}`} />
                                            ))}
                                            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => (
                                                <span
                                                    key={day}
                                                    className={`nav-cal-day${day === today.getDate() ? ' is-today' : ''}`}
                                                >
                                                    {day}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Dynamic Island (fixed centered notch, never shifts nav items) */}
            {systemState.showDynamicIsland && <DynamicIsland openApp={openApp} />}

            {/* Liquid Glass Control Center */}
            <ControlCenter
                open={activeMenu === 'control'}
                systemState={systemState}
                updateSystem={updateSystem}
                openApp={openApp}
                notify={notify}
            />

            {/* Spotlight Search */}
            {activeMenu === 'search' && (
                <div className="spotlight-panel liquidGlass-wrapper">
                    <div className="liquidGlass-effect liquidGlass-effect--soft" />
                    <div className="liquidGlass-tint liquidGlass-tint--dark" />
                    <div className="liquidGlass-shine" />
                    <div className="liquidGlass-content spotlight-inner">
                        <div className="spotlight-input-row">
                            <img src="/navbar-icons/search.svg" alt="" className="spotlight-icon" />
                            <input
                                ref={searchInputRef}
                                type="text"
                                placeholder="Spotlight Search — apps, portfolio…"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="spotlight-input"
                            />
                        </div>
                        <div className="spotlight-results">
                            {filteredApps.length > 0 ? (
                                filteredApps.map((app) => (
                                    <button
                                        key={app.id}
                                        type="button"
                                        className="spotlight-item"
                                        onClick={() => openApp(app.id)}
                                    >
                                        <strong>{app.label}</strong>
                                        <span>{app.hint}</span>
                                    </button>
                                ))
                            ) : (
                                <div className="spotlight-empty">No matching apps</div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* About This Mac Modal */}
            {showAbout && (
                <div className="about-backdrop" onClick={() => setShowAbout(false)}>
                    <div
                        className="about-card liquidGlass-wrapper"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="liquidGlass-effect liquidGlass-effect--soft" />
                        <div className="liquidGlass-tint liquidGlass-tint--dark" />
                        <div className="liquidGlass-shine" />
                        <div className="liquidGlass-content about-inner">
                            <img className="about-logo" src="/navbar-icons/apple.svg" alt="" />
                            <h3>Shubh&apos;s MacBook Pro</h3>
                            <p className="about-sub">macOS Tahoe • Liquid Glass Portfolio</p>
                            <div className="about-specs">
                                <div><span>Chip</span><span>Apple M4 Max</span></div>
                                <div><span>Memory</span><span>64 GB</span></div>
                                <div><span>Built with</span><span>React &amp; Vite</span></div>
                            </div>
                            <button
                                type="button"
                                className="about-close"
                                onClick={() => setShowAbout(false)}
                            >
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
