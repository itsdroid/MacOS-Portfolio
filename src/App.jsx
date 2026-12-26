import { useCallback, useEffect, useState } from 'react';
import './LiquidGlass.css';
import './App.css';
import LiquidGlassFilter from './components/LiquidGlassFilter.jsx';
import Dock from './components/Dock.jsx';
import Nav from './components/Nav.jsx';
import { MusicProvider } from './contexts/MusicContext.jsx';
import GitHub from './components/Windows/GitHub.jsx';
import Note from './components/Windows/Note.jsx';
import Resume from './components/Windows/Resume.jsx';
import Spotify from './components/Windows/Spotify.jsx';
import CLI from './components/Windows/CLI.jsx';
import Clock from './components/Windows/Clock.jsx';
import YTMusic from './components/Windows/YTMusic/YTMusic.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';
import TimeWidget from './components/Widgets/TimeWidget.jsx';
import Calculator from './components/Windows/Calculator.jsx';
import BootScreen from './components/BootScreen.jsx';

const WALLPAPERS = [
  '/MacOs-Wallpapers/wall2.jpg',
  '/MacOs-Wallpapers/wall1.jpg',
  '/MacOs-Wallpapers/wall3.jpg',
  '/MacOs-Wallpapers/wall4.jpg',
];

const CLOSED_WINDOWS = {
  Github: false,
  Spotify: false,
  Resume: false,
  CLI: false,
  Note: false,
  Linkedin: false,
  Clock: false,
  YTMusic: false,
  Calculator: false,
};

function App() {
  const [windowState, setWindowState] = useState(CLOSED_WINDOWS);

  const [systemState, setSystemState] = useState({
    wifi: true,
    bluetooth: true,
    airdrop: false,
    focus: false,
    darkMode: false,
    stageManager: false,
    screenMirroring: false,
    brightness: 100,
    volume: 70,
    keyboardBrightness: 60,
    wallpaperIndex: 0,
    showDynamicIsland: true,
    isLocked: false,
  });

  const [toast, setToast] = useState(null);
  const [booting, setBooting] = useState(true);
  const finishBoot = useCallback(() => setBooting(false), []);

  const notify = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(id);
  }, [toast]);

  const updateSystem = useCallback((patch) => {
    setSystemState((prev) => ({ ...prev, ...patch }));
  }, []);

  const cycleWallpaper = useCallback(() => {
    setSystemState((prev) => ({
      ...prev,
      wallpaperIndex: (prev.wallpaperIndex + 1) % WALLPAPERS.length,
    }));
    notify('Wallpaper changed');
  }, [notify]);

  const closeAllWindows = useCallback(() => {
    setWindowState(CLOSED_WINDOWS);
    notify('All windows closed');
  }, [notify]);

  const brightnessDim = ((100 - systemState.brightness) / 100) * 0.62;

  return (
    <MusicProvider>
      <LiquidGlassFilter />
      <MusicPlayer />
      {booting && <BootScreen onFinish={finishBoot} />}

      <main
        className={`desktop-root${systemState.stageManager ? ' desktop-stage-shift' : ''}`}
        style={{ backgroundImage: `url("${WALLPAPERS[systemState.wallpaperIndex]}")` }}
      >
        <div
          className={`desktop-dark-overlay${systemState.darkMode ? ' desktop-dark-overlay--on' : ''}`}
        />

        <Nav
          windowState={windowState}
          setWindowState={setWindowState}
          systemState={systemState}
          updateSystem={updateSystem}
          cycleWallpaper={cycleWallpaper}
          closeAllWindows={closeAllWindows}
          notify={notify}
        />

        {toast && (
          <div className="desktop-toast liquidGlass-wrapper">
            <div className="liquidGlass-effect liquidGlass-effect--soft" />
            <div className="liquidGlass-tint liquidGlass-tint--dark" />
            <div className="liquidGlass-shine" />
            <span className="liquidGlass-content">{toast}</span>
          </div>
        )}

        {windowState.Github && <GitHub setWindowState={setWindowState} />}
        {windowState.Spotify && <Spotify setWindowState={setWindowState} />}
        {windowState.Resume && <Resume setWindowState={setWindowState} />}
        {windowState.CLI && <CLI setWindowState={setWindowState} />}
        {windowState.Note && <Note setWindowState={setWindowState} />}
        {windowState.Clock && <Clock setWindowState={setWindowState} />}
        {windowState.YTMusic && <YTMusic setWindowState={setWindowState} />}
        {windowState.Calculator && <Calculator setWindowState={setWindowState} />}

        <TimeWidget />

        <Dock
          windowState={windowState}
          setWindowState={setWindowState}
          notify={notify}
        />

        <div
          className="desktop-brightness-overlay"
          style={{ opacity: brightnessDim }}
        />

        {systemState.isLocked && (
          <div
            className="desktop-lock-screen"
            onClick={() => updateSystem({ isLocked: false })}
          >
            <div className="desktop-lock-avatar">S</div>
            <div className="desktop-lock-name">Shubh</div>
            <div className="desktop-lock-hint">Click anywhere to unlock</div>
          </div>
        )}
      </main>
    </MusicProvider>
  );
}

export default App;
