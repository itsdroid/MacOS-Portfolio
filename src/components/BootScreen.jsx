import { useEffect, useState } from "react";
import "./BootScreen.css";

export default function BootScreen({ onFinish }) {
    const [fading, setFading] = useState(false);

    useEffect(() => {
        const fadeTimer = setTimeout(() => setFading(true), 2200);
        const doneTimer = setTimeout(() => onFinish?.(), 2750);
        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(doneTimer);
        };
    }, [onFinish]);

    return (
        <div
            className={`boot-screen${fading ? " boot-screen--fade" : ""}`}
            role="status"
            aria-label="Starting macOS"
        >
            <img
                src="/navbar-icons/apple.svg"
                alt="Apple"
                className="boot-logo"
            />
            <div className="boot-bar">
                <div className="boot-bar-fill" />
            </div>
        </div>
    );
}
