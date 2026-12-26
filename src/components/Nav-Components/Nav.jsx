import { useState } from "react";
import { useMusic } from "../../contexts/MusicContext.jsx";
import "./Nav.css";

export default function ControlCenter({
    open,
    systemState,
    updateSystem,
    openApp,
    notify,
}) {
    const {
        playerRef,
        isPlaying,
        thumbnail,
        songTitle,
        author,
    } = useMusic();

    const [editing, setEditing] = useState(false);
    const [visible, setVisible] = useState({
        airdrop: true,
        focus: true,
        keyboard: true,
    });

    if (!open) return null;

    const togglePlay = () => {
        if (!playerRef.current) return;
        isPlaying ? playerRef.current.pauseVideo() : playerRef.current.playVideo();
    };

    const handleVolume = (value) => {
        const vol = Number(value);
        updateSystem({ volume: vol });
        try {
            playerRef.current?.setVolume?.(vol);
        } catch {
            // Player might not be ready yet
        }
    };

    const toggleVisible = (key) => {
        setVisible((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const hasTitle = isPlaying || Boolean(songTitle);

    return (
        <div
            className={`cc-panel${editing ? " cc-panel--editing" : ""}`}
            onClick={(e) => e.stopPropagation()}
        >
            {/* ── Top 2-column grid ── */}
            <div className="cc-top-grid">
                {/* Left column: Connectivity capsules */}
                <div className="cc-col-left">
                    <button
                        type="button"
                        className={`cc-pill liquidGlass-wrapper${systemState.wifi ? " is-active" : ""}`}
                        onClick={() => {
                            const next = !systemState.wifi;
                            updateSystem({ wifi: next });
                            notify(next ? "Wi-Fi turned on" : "Wi-Fi turned off");
                        }}
                    >
                        <div className="liquidGlass-effect liquidGlass-effect--soft" />
                        <div className="liquidGlass-tint liquidGlass-tint--dark" />
                        <div className="liquidGlass-shine" />
                        <div className="liquidGlass-content cc-pill-inner">
                            <span className={`cc-badge${systemState.wifi ? " cc-badge--on" : ""}`}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                                    {systemState.wifi ? (
                                        <>
                                            <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                                            <path d="M1.42 9a16 16 0 0 1 21.16 0" />
                                            <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                                            <circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" />
                                        </>
                                    ) : (
                                        <>
                                            <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
                                            <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
                                            <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                                            <circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" />
                                            <line x1="2" y1="2" x2="22" y2="22" />
                                        </>
                                    )}
                                </svg>
                            </span>
                            <span className="cc-pill-text">
                                <strong>Wi-Fi</strong>
                                <small>{systemState.wifi ? "Shubh-5G" : "Off"}</small>
                            </span>
                        </div>
                    </button>

                    <button
                        type="button"
                        className={`cc-pill liquidGlass-wrapper${systemState.bluetooth ? " is-active" : ""}`}
                        onClick={() => {
                            const next = !systemState.bluetooth;
                            updateSystem({ bluetooth: next });
                            notify(next ? "Bluetooth turned on" : "Bluetooth turned off");
                        }}
                    >
                        <div className="liquidGlass-effect liquidGlass-effect--soft" />
                        <div className="liquidGlass-tint liquidGlass-tint--dark" />
                        <div className="liquidGlass-shine" />
                        <div className="liquidGlass-content cc-pill-inner">
                            <span className={`cc-badge${systemState.bluetooth ? " cc-badge--on" : ""}`}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5" />
                                </svg>
                            </span>
                            <span className="cc-pill-text">
                                <strong>Bluetooth</strong>
                                <small>{systemState.bluetooth ? "On" : "Off"}</small>
                            </span>
                        </div>
                    </button>

                    {(visible.airdrop || editing) && (
                        <button
                            type="button"
                            className={`cc-pill liquidGlass-wrapper${systemState.airdrop ? " is-active" : ""}${!visible.airdrop ? " is-dimmed" : ""}`}
                            onClick={() => {
                                if (editing) {
                                    toggleVisible("airdrop");
                                    return;
                                }
                                const next = !systemState.airdrop;
                                updateSystem({ airdrop: next });
                                notify(next ? "AirDrop: Contacts Only" : "AirDrop off");
                            }}
                        >
                            <div className="liquidGlass-effect liquidGlass-effect--soft" />
                            <div className="liquidGlass-tint liquidGlass-tint--dark" />
                            <div className="liquidGlass-shine" />
                            {editing && (
                                <span className="cc-edit-dot">{visible.airdrop ? "−" : "+"}</span>
                            )}
                            <div className="liquidGlass-content cc-pill-inner">
                                <span className={`cc-badge${systemState.airdrop ? " cc-badge--on" : ""}`}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M5.64 18.36a9 9 0 1 1 12.72 0" />
                                        <path d="M8.46 15.54a5 5 0 1 1 7.08 0" />
                                        <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
                                    </svg>
                                </span>
                                <span className="cc-pill-text">
                                    <strong>AirDrop</strong>
                                    <small>{systemState.airdrop ? "Contacts" : "Off"}</small>
                                </span>
                            </div>
                        </button>
                    )}
                </div>

                {/* Right column: Now Playing card + 2 round toggles */}
                <div className="cc-col-right">
                    <div className="cc-media liquidGlass-wrapper">
                        <div className="liquidGlass-effect liquidGlass-effect--soft" />
                        <div className="liquidGlass-tint liquidGlass-tint--dark" />
                        <div className="liquidGlass-shine" />
                        <div className="liquidGlass-content cc-media-inner">
                            <button
                                type="button"
                                className="cc-media-top"
                                onClick={() => openApp("YTMusic")}
                                title="Open YouTube Music"
                            >
                                <div className="cc-art-wrap">
                                    {hasTitle && thumbnail ? (
                                        <img src={thumbnail} alt="" className="cc-art" />
                                    ) : (
                                        <div className="cc-art-placeholder" />
                                    )}
                                </div>
                                <div className="cc-media-meta">
                                    <span className="cc-media-title">
                                        {isPlaying ? songTitle : "Not Playing"}
                                    </span>
                                    {isPlaying && author && (
                                        <span className="cc-media-artist">{author}</span>
                                    )}
                                </div>
                            </button>

                            <div className="cc-media-controls">
                                <button
                                    type="button"
                                    className="cc-media-btn"
                                    aria-label="Previous track"
                                    onClick={() => playerRef.current?.previousVideo?.()}
                                >
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M11 12l9-6v12l-9-6zm-9 0l9-6v12l-9-6z" />
                                    </svg>
                                </button>
                                <button
                                    type="button"
                                    className="cc-media-btn cc-media-btn--play"
                                    aria-label={isPlaying ? "Pause" : "Play"}
                                    onClick={togglePlay}
                                >
                                    {isPlaying ? (
                                        <svg viewBox="0 0 24 24" fill="currentColor">
                                            <rect x="6" y="4" width="4.2" height="16" rx="1.2" />
                                            <rect x="13.8" y="4" width="4.2" height="16" rx="1.2" />
                                        </svg>
                                    ) : (
                                        <svg viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M7 4.5v15l12-7.5L7 4.5z" />
                                        </svg>
                                    )}
                                </button>
                                <button
                                    type="button"
                                    className="cc-media-btn"
                                    aria-label="Next track"
                                    onClick={() => playerRef.current?.nextVideo?.()}
                                >
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M13 12L4 6v12l9-6zm9 0l-9-6v12l9-6z" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="cc-mini-row">
                        <button
                            type="button"
                            className={`cc-circle liquidGlass-wrapper${systemState.stageManager ? " is-active" : ""}`}
                            title="Stage Manager"
                            onClick={() => {
                                const next = !systemState.stageManager;
                                updateSystem({ stageManager: next });
                                notify(next ? "Stage Manager on" : "Stage Manager off");
                            }}
                        >
                            <div className="liquidGlass-effect liquidGlass-effect--soft" />
                            <div className="liquidGlass-tint liquidGlass-tint--dark" />
                            <div className="liquidGlass-shine" />
                            <span className="liquidGlass-content cc-icon-center">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="9" y="5" width="12" height="14" rx="2.5" />
                                    <line x1="4" y1="7" x2="5.5" y2="7" />
                                    <line x1="4" y1="12" x2="5.5" y2="12" />
                                    <line x1="4" y1="17" x2="5.5" y2="17" />
                                </svg>
                            </span>
                        </button>

                        <button
                            type="button"
                            className={`cc-circle liquidGlass-wrapper${systemState.screenMirroring ? " is-active" : ""}`}
                            title="Screen Mirroring"
                            onClick={() => {
                                const next = !systemState.screenMirroring;
                                updateSystem({ screenMirroring: next });
                                notify(next ? "Looking for displays…" : "Screen Mirroring off");
                            }}
                        >
                            <div className="liquidGlass-effect liquidGlass-effect--soft" />
                            <div className="liquidGlass-tint liquidGlass-tint--dark" />
                            <div className="liquidGlass-shine" />
                            <span className="liquidGlass-content cc-icon-center">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="5" width="12" height="9" rx="1.8" />
                                    <rect x="9" y="10" width="12" height="9" rx="1.8" />
                                </svg>
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* ── Action row: Calculator, Appearance, Focus ── */}
            <div className="cc-action-row">
                <button
                    type="button"
                    className="cc-circle liquidGlass-wrapper"
                    title="Calculator"
                    onClick={() => openApp("Calculator")}
                >
                    <div className="liquidGlass-effect liquidGlass-effect--soft" />
                    <div className="liquidGlass-tint liquidGlass-tint--dark" />
                    <div className="liquidGlass-shine" />
                    <span className="liquidGlass-content cc-icon-center">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="5" y="2.5" width="14" height="19" rx="2.8" />
                            <rect x="8" y="5.5" width="8" height="3.5" rx="0.8" fill="currentColor" stroke="none" />
                            <circle cx="9" cy="12.5" r="0.8" fill="currentColor" stroke="none" />
                            <circle cx="12" cy="12.5" r="0.8" fill="currentColor" stroke="none" />
                            <circle cx="15" cy="12.5" r="0.8" fill="currentColor" stroke="none" />
                            <circle cx="9" cy="16" r="0.8" fill="currentColor" stroke="none" />
                            <circle cx="12" cy="16" r="0.8" fill="currentColor" stroke="none" />
                            <circle cx="15" cy="16" r="0.8" fill="currentColor" stroke="none" />
                        </svg>
                    </span>
                </button>

                <button
                    type="button"
                    className={`cc-circle liquidGlass-wrapper${systemState.darkMode ? " is-active" : ""}`}
                    title="Appearance"
                    onClick={() => {
                        const next = !systemState.darkMode;
                        updateSystem({ darkMode: next });
                        notify(next ? "Dark tint enabled" : "Light appearance enabled");
                    }}
                >
                    <div className="liquidGlass-effect liquidGlass-effect--soft" />
                    <div className="liquidGlass-tint liquidGlass-tint--dark" />
                    <div className="liquidGlass-shine" />
                    <span className="liquidGlass-content cc-icon-center">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                            <circle cx="12" cy="12" r="8" />
                            <path d="M12 4a8 8 0 0 0 0 16V4z" fill="currentColor" stroke="none" />
                        </svg>
                    </span>
                </button>

                {(visible.focus || editing) && (
                    <button
                        type="button"
                        className={`cc-focus-pill liquidGlass-wrapper${systemState.focus ? " is-active" : ""}${!visible.focus ? " is-dimmed" : ""}`}
                        onClick={() => {
                            if (editing) {
                                toggleVisible("focus");
                                return;
                            }
                            const next = !systemState.focus;
                            updateSystem({ focus: next });
                            notify(next ? "Do Not Disturb on" : "Focus off");
                        }}
                    >
                        <div className="liquidGlass-effect liquidGlass-effect--soft" />
                        <div className="liquidGlass-tint liquidGlass-tint--dark" />
                        <div className="liquidGlass-shine" />
                        {editing && (
                            <span className="cc-edit-dot">{visible.focus ? "−" : "+"}</span>
                        )}
                        <div className="liquidGlass-content cc-focus-inner">
                            <span className={`cc-badge cc-badge--sm${systemState.focus ? " cc-badge--focus" : ""}`}>
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.35 15.35A8.5 8.5 0 0 1 8.65 3.65a.5.5 0 0 0-.62-.62 9.8 9.8 0 1 0 12.94 12.94.5.5 0 0 0-.62-.62z" />
                                </svg>
                            </span>
                            <strong>{systemState.focus ? "Do Not Disturb" : "Focus"}</strong>
                        </div>
                    </button>
                )}
            </div>

            {/* ── Display Slider ── */}
            <div className="cc-slider-card liquidGlass-wrapper">
                <div className="liquidGlass-effect liquidGlass-effect--soft" />
                <div className="liquidGlass-tint liquidGlass-tint--dark" />
                <div className="liquidGlass-shine" />
                <div className="liquidGlass-content cc-slider-inner">
                    <div className="cc-slider-header">
                        <span>Display</span>
                        <span className="cc-slider-val">{systemState.brightness}%</span>
                    </div>
                    <div className="cc-slider-row">
                        <svg className="cc-slider-icon cc-slider-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <circle cx="12" cy="12" r="4" />
                            <line x1="12" y1="3" x2="12" y2="5" />
                            <line x1="12" y1="19" x2="12" y2="21" />
                            <line x1="3" y1="12" x2="5" y2="12" />
                            <line x1="19" y1="12" x2="21" y2="12" />
                            <line x1="5.6" y1="5.6" x2="7" y2="7" />
                            <line x1="17" y1="17" x2="18.4" y2="18.4" />
                            <line x1="18.4" y1="5.6" x2="17" y2="7" />
                            <line x1="7" y1="17" x2="5.6" y2="18.4" />
                        </svg>
                        <div className="cc-range-wrap">
                            <div
                                className="cc-range-fill"
                                style={{ width: `${((systemState.brightness - 35) / 65) * 100}%` }}
                            />
                            <input
                                type="range"
                                min="35"
                                max="100"
                                value={systemState.brightness}
                                onChange={(e) => updateSystem({ brightness: Number(e.target.value) })}
                                aria-label="Display brightness"
                                className="cc-range"
                            />
                        </div>
                        <svg className="cc-slider-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
                            <circle cx="12" cy="12" r="4.5" fill="currentColor" stroke="none" />
                            <line x1="12" y1="2" x2="12" y2="4.5" />
                            <line x1="12" y1="19.5" x2="12" y2="22" />
                            <line x1="2" y1="12" x2="4.5" y2="12" />
                            <line x1="19.5" y1="12" x2="22" y2="12" />
                            <line x1="4.9" y1="4.9" x2="6.7" y2="6.7" />
                            <line x1="17.3" y1="17.3" x2="19.1" y2="19.1" />
                            <line x1="19.1" y1="4.9" x2="17.3" y2="6.7" />
                            <line x1="6.7" y1="17.3" x2="4.9" y2="19.1" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* ── Sound Slider ── */}
            <div className="cc-slider-card liquidGlass-wrapper">
                <div className="liquidGlass-effect liquidGlass-effect--soft" />
                <div className="liquidGlass-tint liquidGlass-tint--dark" />
                <div className="liquidGlass-shine" />
                <div className="liquidGlass-content cc-slider-inner">
                    <div className="cc-slider-header">
                        <span>Sound</span>
                        <span className="cc-slider-val">{systemState.volume}%</span>
                    </div>
                    <div className="cc-slider-row">
                        <button
                            type="button"
                            className="cc-slider-icon-btn"
                            onClick={() => handleVolume(systemState.volume > 0 ? 0 : 70)}
                            aria-label="Mute or unmute"
                        >
                            <svg className="cc-slider-icon cc-slider-icon--sm" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M11 5L6 9H3v6h3l5 4V5z" />
                            </svg>
                        </button>
                        <div className="cc-range-wrap">
                            <div
                                className="cc-range-fill"
                                style={{ width: `${systemState.volume}%` }}
                            />
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={systemState.volume}
                                onChange={(e) => handleVolume(e.target.value)}
                                aria-label="Sound volume"
                                className="cc-range"
                            />
                        </div>
                        <svg className="cc-slider-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" stroke="none" />
                            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                            <path d="M18.8 5.8a9 9 0 0 1 0 12.4" />
                        </svg>
                        <button
                            type="button"
                            className="cc-output-btn"
                            title="Audio Output"
                            onClick={() => notify("Output: MacBook Speakers")}
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
                                <path d="M8.5 15.5a5 5 0 0 1 0-7" />
                                <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                                <path d="M5.7 18.3a9 9 0 0 1 0-12.6" />
                                <path d="M18.3 5.7a9 9 0 0 1 0 12.6" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* ── Keyboard Brightness Slider ── */}
            {(visible.keyboard || editing) && (
                <div className={`cc-slider-card liquidGlass-wrapper${!visible.keyboard ? " is-dimmed" : ""}`}>
                    <div className="liquidGlass-effect liquidGlass-effect--soft" />
                    <div className="liquidGlass-tint liquidGlass-tint--dark" />
                    <div className="liquidGlass-shine" />
                    {editing && (
                        <button
                            type="button"
                            className="cc-edit-dot"
                            onClick={() => toggleVisible("keyboard")}
                            aria-label="Toggle Keyboard Brightness"
                        >
                            {visible.keyboard ? "−" : "+"}
                        </button>
                    )}
                    <div className="liquidGlass-content cc-slider-inner">
                        <div className="cc-slider-header">
                            <span>Keyboard Brightness</span>
                            <span className="cc-slider-val">{systemState.keyboardBrightness}%</span>
                        </div>
                        <div className="cc-slider-row">
                            <svg className="cc-slider-icon cc-slider-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M6 16h12" />
                                <line x1="12" y1="9" x2="12" y2="11" />
                                <line x1="7.5" y1="11.5" x2="8.8" y2="12.8" />
                                <line x1="16.5" y1="11.5" x2="15.2" y2="12.8" />
                            </svg>
                            <div className="cc-range-wrap">
                                <div
                                    className="cc-range-fill"
                                    style={{ width: `${systemState.keyboardBrightness}%` }}
                                />
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={systemState.keyboardBrightness}
                                    onChange={(e) => updateSystem({ keyboardBrightness: Number(e.target.value) })}
                                    aria-label="Keyboard brightness"
                                    className="cc-range"
                                />
                            </div>
                            <svg className="cc-slider-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M5 16h14" />
                                <line x1="12" y1="6.5" x2="12" y2="10.5" />
                                <line x1="6.5" y1="9.5" x2="8.8" y2="11.8" />
                                <line x1="17.5" y1="9.5" x2="15.2" y2="11.8" />
                                <line x1="4" y1="13" x2="6.2" y2="13.8" />
                                <line x1="20" y1="13" x2="17.8" y2="13.8" />
                            </svg>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Edit Controls footer pill ── */}
            <div className="cc-footer">
                <button
                    type="button"
                    className={`cc-edit-btn liquidGlass-wrapper${editing ? " is-active" : ""}`}
                    onClick={() => setEditing((prev) => !prev)}
                >
                    <div className="liquidGlass-effect liquidGlass-effect--soft" />
                    <div className="liquidGlass-tint liquidGlass-tint--dark" />
                    <div className="liquidGlass-shine" />
                    <span className="liquidGlass-content">
                        {editing ? "Done" : "Edit Controls"}
                    </span>
                </button>
            </div>
        </div>
    );
}
