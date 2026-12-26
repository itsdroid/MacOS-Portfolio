import { useEffect, useRef, useState } from "react";
import { useMusic } from "../../contexts/MusicContext.jsx";
import "./DynamicIsland.css";

function fmt(s) {
    if (!s || isNaN(s) || s < 0) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${String(sec).padStart(2, "0")}`;
}

export default function DynamicIsland({ openApp }) {
    const [hovered, setHovered] = useState(false);
    const [pinned, setPinned] = useState(false);
    const [shuffle, setShuffle] = useState(false);
    const leaveTimer = useRef(null);
    const rootRef = useRef(null);

    const {
        playerRef,
        isPlaying,
        thumbnail,
        songTitle,
        author,
        duration,
        playTime,
        setPlayTime,
    } = useMusic();

    const open = hovered || pinned;
    const progress = duration > 0 ? Math.min(100, (playTime / duration) * 100) : 0;
    const remaining = Math.max(0, duration - playTime);

    useEffect(() => {
        const onDocClick = (e) => {
            if (!rootRef.current?.contains(e.target)) {
                setPinned(false);
            }
        };
        document.addEventListener("mousedown", onDocClick);
        return () => {
            document.removeEventListener("mousedown", onDocClick);
            clearTimeout(leaveTimer.current);
        };
    }, []);

    const handleEnter = () => {
        clearTimeout(leaveTimer.current);
        setHovered(true);
    };

    const handleLeave = () => {
        clearTimeout(leaveTimer.current);
        leaveTimer.current = setTimeout(() => setHovered(false), 180);
    };

    const togglePlay = () => {
        if (!playerRef.current) return;
        isPlaying ? playerRef.current.pauseVideo() : playerRef.current.playVideo();
    };

    const next = () => playerRef.current?.nextVideo?.();
    const prev = () => playerRef.current?.previousVideo?.();
    const seek = (e) => {
        const t = Number(e.target.value);
        setPlayTime(t);
        playerRef.current?.seekTo?.(t, true);
    };

    return (
        <div
            ref={rootRef}
            className={`di${open ? " di--open" : ""}${isPlaying ? " di--playing" : ""}`}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
        >
            {/* ── Compact pill row (clickable to pin open/close) ── */}
            <button
                type="button"
                className="di__pill"
                onClick={() => setPinned((p) => !p)}
                aria-expanded={open}
                aria-label="Dynamic Island"
            >
                <span className="di__mini-left">
                    {isPlaying && thumbnail ? (
                        <img className="di__mini-art" src={thumbnail} alt="" />
                    ) : (
                        <span className="di__cam" />
                    )}
                </span>

                <span className="di__mini-right">
                    {isPlaying ? (
                        <span className="di__bars" aria-hidden="true">
                            <i /><i /><i /><i />
                        </span>
                    ) : (
                        <span className="di__idle-dot" />
                    )}
                </span>
            </button>

            {/* ── Smooth expandable body via grid-template-rows ── */}
            <div className="di__collapse">
                <div className="di__collapse-inner">
                    <div className="di__inner">
                        <div className="di__top">
                            <button
                                type="button"
                                className="di__art-btn"
                                onClick={() => openApp?.("YTMusic")}
                                title="Open YouTube Music"
                            >
                                <img className="di__art" src={thumbnail} alt="Album Art" />
                            </button>
                            <div className="di__meta">
                                <p className="di__song">{songTitle || "Not Playing"}</p>
                                <p className="di__artist">{author || "Tap play to start"}</p>
                            </div>
                            <span className="di__remain">-{fmt(remaining)}</span>
                        </div>

                        <div className="di__prog">
                            <span className="di__t">{fmt(playTime)}</span>
                            <div className="di__track">
                                <div className="di__fill" style={{ width: `${progress}%` }} />
                                <input
                                    type="range"
                                    min="0"
                                    max={duration || 100}
                                    step="0.5"
                                    value={playTime || 0}
                                    onChange={seek}
                                    className="di__range"
                                    aria-label="Seek"
                                />
                            </div>
                            <span className="di__t">{fmt(duration)}</span>
                        </div>

                        <div className="di__ctrls">
                            <button
                                type="button"
                                className={`di__btn${shuffle ? " di__btn--active" : ""}`}
                                onClick={() => setShuffle((s) => !s)}
                                aria-label="Shuffle"
                                title="Shuffle"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="16 3 21 3 21 8" />
                                    <line x1="4" y1="20" x2="21" y2="3" />
                                    <polyline points="21 16 21 21 16 21" />
                                    <line x1="15" y1="15" x2="21" y2="21" />
                                </svg>
                            </button>

                            <button type="button" className="di__btn" onClick={prev} aria-label="Previous">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <polygon points="19 20 9 12 19 4 19 20" />
                                    <rect x="5" y="4" width="2.5" height="16" rx="1.2" />
                                </svg>
                            </button>

                            <button
                                type="button"
                                className="di__btn di__btn--play"
                                onClick={togglePlay}
                                aria-label={isPlaying ? "Pause" : "Play"}
                            >
                                {isPlaying ? (
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <rect x="5.5" y="4" width="4.5" height="16" rx="1.5" />
                                        <rect x="14" y="4" width="4.5" height="16" rx="1.5" />
                                    </svg>
                                ) : (
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <polygon points="7 4 20 12 7 20 7 4" />
                                    </svg>
                                )}
                            </button>

                            <button type="button" className="di__btn" onClick={next} aria-label="Next">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <polygon points="5 4 15 12 5 20 5 4" />
                                    <rect x="16.5" y="4" width="2.5" height="16" rx="1.2" />
                                </svg>
                            </button>

                            <button
                                type="button"
                                className="di__btn"
                                onClick={() => openApp?.("YTMusic")}
                                aria-label="Open YouTube Music"
                                title="Open YouTube Music"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2" />
                                    <polygon fill="currentColor" stroke="none" points="12 15 17 21 7 21 12 15" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
