import '../Dock.css';

const DOCK_APPS = [
    {
        name: 'Finder',
        icon: 'https://uploads-ssl.webflow.com/5f7081c044fb7b3321ac260e/5f70853981255cc36b3a37af_finder.png',
        info: 'Finder is active',
    },
    {
        name: 'Terminal',
        key: 'CLI',
        icon: '/dock-icons/terminal.png',
    },
    {
        name: 'GitHub',
        key: 'Github',
        icon: '/dock-icons/github.svg',
        scale: 0.92,
    },
    {
        name: 'Notes',
        key: 'Note',
        icon: 'https://uploads-ssl.webflow.com/5f7081c044fb7b3321ac260e/5f70853c849ec3735b52cef9_notes.png',
    },
    {
        name: 'Resume',
        key: 'Resume',
        icon: '/dock-icons/pdf.png',
    },
    {
        name: 'Clock',
        key: 'Clock',
        icon: '/dock-icons/clock.webp',
    },
    {
        name: 'Spotify',
        key: 'Spotify',
        icon: '/dock-icons/spotify.webp',
        scale: 0.88,
    },
    {
        name: 'Calculator',
        key: 'Calculator',
        icon: '/dock-icons/calculator.png',
        scale: 0.94,
    },
    {
        name: 'Mail',
        icon: '/dock-icons/mail.webp',
        href: 'mailto:shubhampopalghat77@gmail.com',
    },
    {
        name: 'LinkedIn',
        icon: '/dock-icons/linkedin.svg',
        href: 'https://www.linkedin.com/in/shubham-popalghat/',
    },
    {
        name: 'YT Music',
        key: 'YTMusic',
        icon: '/dock-icons/youtube_music.webp',
    },
];

export default function Dock({ windowState, setWindowState, notify }) {
    const handleClick = (app) => {
        if (app.href) {
            window.open(app.href, '_blank', 'noopener,noreferrer');
            return;
        }
        if (app.key) {
            setWindowState((state) => ({ ...state, [app.key]: true }));
            return;
        }
        if (app.info) {
            notify?.(app.info);
        }
    };

    return (
        <div className="dock-root" role="navigation" aria-label="Dock">
            <div className="dock-shell liquidGlass-wrapper">
                <div className="liquidGlass-effect" />
                <div className="liquidGlass-tint" />
                <div className="liquidGlass-shine" />

                <ul className="liquidGlass-content dock-list">
                    {DOCK_APPS.map((app) => {
                        const isOpen = app.key ? Boolean(windowState?.[app.key]) : false;
                        return (
                            <li
                                key={app.name}
                                className="dock-item"
                                onClick={() => handleClick(app)}
                            >
                                <span className="dock-tooltip">{app.name}</span>
                                <img
                                    className="dock-icon"
                                    src={app.icon}
                                    alt={app.name}
                                    style={app.scale ? { transform: `scale(${app.scale})` } : undefined}
                                />
                                <span className={`dock-dot${isOpen ? ' dock-dot--active' : ''}`} />
                            </li>
                        );
                    })}

                    <li className="dock-divider" aria-hidden="true" />

                    <li
                        className="dock-item"
                        onClick={() => notify?.('Trash is empty')}
                    >
                        <span className="dock-tooltip">Trash</span>
                        <img
                            className="dock-icon"
                            src="https://www.icons101.com/icons/98/Yosemite_Flat_Icons_by_dtafalonso/128/Trash%20Empty.png"
                            alt="Trash"
                        />
                        <span className="dock-dot" />
                    </li>
                </ul>
            </div>
        </div>
    );
}
