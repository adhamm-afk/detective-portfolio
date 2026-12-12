import { useEffect, useRef, useState } from 'react';

// Cinematic opening: black screen -> folder rises -> cover opens -> board drops in.
export default function CaseIntro({ onOpen, onDone }) {
  const [stage, setStage] = useState('black'); // black | show | open | done
  const timers = useRef([]);
  const finished = useRef(false);

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    timers.current.forEach(clearTimeout);
    setStage('done');
    onOpen(); // tells App to start the card drop-in
    later(onDone, 1100); // then unmount the overlay
  };

  const openFolder = () => {
    if (finished.current || stage === 'open') return;
    setStage('open');
    later(finish, 1300);
  };

  useEffect(() => {
    later(() => setStage('show'), 700);
    later(() => setStage((s) => (s === 'show' ? 'open' : s)), 4200);
    later(finish, 5500);
    const onKey = (e) => e.key === 'Escape' && finish();
    window.addEventListener('keydown', onKey);
    return () => {
      timers.current.forEach(clearTimeout);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`case-intro ${stage}`} aria-label="Case file intro">
      <button type="button" className="intro-skip" onClick={finish}>
        SKIP ▸
      </button>

      <div className="intro-folder" onClick={openFolder} role="button" tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openFolder()}>
        <span className="intro-tab">TOP SECRET</span>
        <div className="intro-back" />
        <div className="intro-paper" />
        <div className="intro-cover">
          <div className="intro-label">
            CASE FILE #001
            <br />
            ADHAM MARKOSE ABRAHAM
          </div>
          <div className="intro-stamp">CLASSIFIED</div>
        </div>
      </div>

      <div className="intro-hint">CLICK TO OPEN THE FILE</div>
    </div>
  );
}
