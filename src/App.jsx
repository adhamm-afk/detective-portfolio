import { useEffect, useMemo, useRef, useState } from 'react';
import { BOARD_CLUES } from './data/portfolioData';
import { useGitHub } from './hooks/useGitHub';
import { LeftHudRail, RightNavRail } from './components/HudRails';
import Corkboard from './components/Corkboard';
import LinkedInView from './components/LinkedInView';
import HobbiesView from './components/HobbiesView';
import InspectionModal from './components/InspectionModal';
import SettingsModal from './components/SettingsModal';
import CaseIntro from './components/CaseIntro';
import HuntUI from './hunt/HuntUI';
import { useDraggable } from './hunt/useDraggable';
import { HuntContext, useHuntState } from './hunt/HuntContext';

const STORAGE_KEY = 'adham_detective_case_v1';

export default function App() {
  const github = useGitHub();
  const hunt = useHuntState();
  const corkRef = useRef(null);
  useDraggable(corkRef, (id) => hunt.find(id), hunt.setProgress);
  const [activeView, setActiveView] = useState('board');
  const [modalId, setModalId] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [magnifierOn, setMagnifierOn] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  // Intro phases: 'playing' (black + folder) -> 'live' (cards drop in) -> 'done'
  const [intro, setIntro] = useState(() => {
    try {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce || sessionStorage.getItem('adham_intro_seen') === '1') return 'done';
    } catch {
      return 'done';
    }
    return 'playing';
  });
  const [introMounted, setIntroMounted] = useState(intro === 'playing');

  // Give every board element a stagger index for the drop-in animation
  useEffect(() => {
    if (intro === 'done') return;
    document
      .querySelectorAll('.pinned-item, .taped-banner, .hud-badge, .nav-tab-btn')
      .forEach((el, i) => el.style.setProperty('--i', i));
  }, [intro]);

  const handleIntroOpen = () => {
    try { sessionStorage.setItem('adham_intro_seen', '1'); } catch { /* ignore */ }
    setIntro('live');
    setTimeout(() => setIntro('done'), 3200);
  };

  const [foundClues, setFoundClues] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return Array.isArray(saved.foundClues) ? saved.foundClues : [];
    } catch {
      return [];
    }
  });

  const [portraitUnlocked, setPortraitUnlocked] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return Boolean(saved.portraitUnlocked);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ foundClues, portraitUnlocked }));
    } catch {
      // Ignore storage quota issues
    }
  }, [foundClues, portraitUnlocked]);

  const allCluesFound = foundClues.length >= BOARD_CLUES.length;

  const xp = useMemo(() => {
    const clueXp = BOARD_CLUES.reduce(
      (sum, clue) => (foundClues.includes(clue.id) ? sum + clue.xp : sum),
      0
    );
    return clueXp + (portraitUnlocked ? 100 : 0) + hunt.xp;
  }, [foundClues, portraitUnlocked, hunt.xp]);

  const handleInspectClue = (clueId) => {
    setFoundClues((prev) => (prev.includes(clueId) ? prev : [...prev, clueId]));
    setModalId(clueId);
  };

  const handleRevealPortrait = () => {
    setFoundClues(BOARD_CLUES.map((c) => c.id));
    setPortraitUnlocked(true);
    setModalId('suspect-identity');
  };

  const handleResetCase = () => {
    setFoundClues([]);
    setPortraitUnlocked(false);
    setModalId(null);
    hunt.reset();
  };

  const handlePointerMove = (e) => {
    if (!magnifierOn) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y });
  };

  return (
    <HuntContext.Provider value={hunt}>
    <main className={`detective-stage${intro === 'playing' ? ' intro-active' : intro === 'live' ? ' board-live' : ''}${hunt.uv ? ' uv-on' : ''}`}>
      {introMounted && (
        <CaseIntro onOpen={handleIntroOpen} onDone={() => setIntroMounted(false)} />
      )}
      <div className="stage-shell">
        <LeftHudRail
          foundClues={foundClues}
          xp={xp}
          portraitUnlocked={portraitUnlocked}
          onShowProgress={() => setModalId('progress-modal')}
        />

        <section className="board-outer-frame" onMouseMove={handlePointerMove}>
          <span className="corner-bracket tl" />
          <span className="corner-bracket tr" />
          <span className="corner-bracket bl" />
          <span className="corner-bracket br" />

          <div className="cork-surface" ref={corkRef} style={{ cursor: magnifierOn ? 'crosshair' : 'default' }}>
            {/* Message carved into the cork, revealed as the cards are moved away */}
            <div className="board-secret" style={{ opacity: hunt.progress ** 2 }} aria-hidden="true">
              <div>NOTHING HIDES FROM A DETECTIVE.</div>
              <small>Under every case file: a developer who is curious, persistent and always building.</small>
            </div>

            {/* Optional Detective Flashlight / Spotlight Overlay */}
            {magnifierOn && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  zIndex: 35,
                  background: `radial-gradient(circle 220px at ${pointer.x}% ${pointer.y}%, rgba(255, 240, 200, 0.14) 0%, rgba(10, 6, 3, 0.56) 100%)`,
                }}
              />
            )}

            {activeView === 'board' && (
              <Corkboard
                github={github}
                foundClues={foundClues}
                portraitUnlocked={portraitUnlocked}
                allCluesFound={allCluesFound}
                onInspectClue={handleInspectClue}
                onOpenSuspect={() => setModalId('suspect-identity')}
                onRevealPortrait={handleRevealPortrait}
              />
            )}

            {activeView === 'linkedin' && (
              <LinkedInView
                portraitUnlocked={portraitUnlocked}
                onUnlockHint={() => setModalId('progress-modal')}
                onBack={() => setActiveView('board')}
              />
            )}

            {activeView === 'hobbies' && <HobbiesView onBack={() => setActiveView('board')} />}
          </div>
        </section>

        <RightNavRail
          activeView={activeView}
          onChangeView={setActiveView}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      </div>

      <InspectionModal
        modalId={modalId}
        onClose={() => setModalId(null)}
        github={github}
        foundClues={foundClues}
        portraitUnlocked={portraitUnlocked}
        allCluesFound={allCluesFound}
        onRevealPortrait={handleRevealPortrait}
        onNavigateView={setActiveView}
        onInspectClue={handleInspectClue}
      />

      {settingsOpen && (
        <SettingsModal
          magnifierOn={magnifierOn}
          onToggleMagnifier={() => setMagnifierOn((m) => !m)}
          portraitUnlocked={portraitUnlocked}
          onInstantReveal={handleRevealPortrait}
          onResetCase={handleResetCase}
          onClose={() => setSettingsOpen(false)}
        />
      )}
      <HuntUI hunt={hunt} />
    </main>
    </HuntContext.Provider>
  );
}
