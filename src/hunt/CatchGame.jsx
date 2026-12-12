import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

const KEY = 'adham_catch_game_v1';
const SECONDS = 30;

export const readGame = () => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '{}');
    return { best: +s.best || 0, plays: +s.plays || 0 };
  } catch { return { best: 0, plays: 0 }; }
};
const rankFor = (n) => (n >= 160 ? 'Chief Inspector' : n >= 80 ? 'Detective' : 'Rookie');

// Easter egg: whack-a-mole style "Catch the Culprit". Score and best are saved.
export default function CatchGame({ onClose }) {
  const [phase, setPhase] = useState('ready'); // ready | play | over
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(SECONDS);
  const [combo, setCombo] = useState(0);
  const [tile, setTile] = useState(null);
  const [stats, setStats] = useState(readGame);
  const [isBest, setIsBest] = useState(false);
  const scoreRef = useRef(0);
  const comboRef = useRef(0);
  const lastI = useRef(0);

  const start = () => {
    scoreRef.current = 0; comboRef.current = 0;
    setScore(0); setCombo(0); setTime(SECONDS); setTile(null); setIsBest(false);
    setPhase('play');
  };

  useEffect(() => {
    if (phase !== 'play') return undefined;
    let alive = true;
    let t1; let t2;
    const t0 = Date.now();
    const finish = () => {
      const prev = readGame();
      const final = scoreRef.current;
      const next = { best: Math.max(prev.best, final), plays: prev.plays + 1 };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
      setStats(next); setIsBest(final > prev.best && final > 0); setTile(null); setPhase('over');
    };
    const tick = setInterval(() => {
      const left = SECONDS - Math.floor((Date.now() - t0) / 1000);
      setTime(Math.max(left, 0));
      if (left <= 0 && alive) { alive = false; clearTimeout(t1); clearTimeout(t2); clearInterval(tick); finish(); }
    }, 250);
    const spawn = () => {
      if (!alive) return;
      const life = Math.max(450, 950 - ((Date.now() - t0) / 1000) * 20);
      const i = (lastI.current + 1 + Math.floor(Math.random() * 8)) % 9;
      lastI.current = i;
      setTile({ i, kind: Math.random() < 0.72 ? 'culprit' : 'innocent', id: Date.now() });
      t1 = setTimeout(() => {
        setTile(null);
        t2 = setTimeout(spawn, 140);
      }, life);
    };
    spawn();
    return () => { alive = false; clearInterval(tick); clearTimeout(t1); clearTimeout(t2); };
  }, [phase]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const hit = (i) => {
    if (phase !== 'play') return;
    if (!tile || tile.i !== i) { comboRef.current = 0; setCombo(0); return; }
    if (tile.kind === 'culprit') {
      comboRef.current += 1;
      scoreRef.current += 10 + Math.min(comboRef.current - 1, 5) * 2;
    } else {
      comboRef.current = 0;
      scoreRef.current = Math.max(0, scoreRef.current - 5);
    }
    setScore(scoreRef.current); setCombo(comboRef.current); setTile(null);
  };

  return (
    <div className="case-modal-backdrop hunt-layer" onClick={onClose}>
      <div className="case-modal-card game-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="hunt-x" onClick={onClose} aria-label="Close"><X size={16} /></button>
        <div className="font-typewriter hunt-kicker">EASTER EGG UNLOCKED</div>
        <h2>Catch the Culprit</h2>

        <div className="game-stats font-typewriter">
          <span>Score <b>{score}</b></span>
          <span>Time <b>{time}s</b></span>
          <span>Combo <b>x{combo}</b></span>
          <span>Best <b>{stats.best}</b></span>
        </div>

        {phase === 'ready' && (
          <div className="game-msg font-typewriter">
            Click the culprit 🦹 the moment he pops up (+10, combos add bonus points).
            Leave the innocent cat 🐈 alone (-5). You have {SECONDS} seconds.
            <br /><button type="button" className="hunt-btn" onClick={start}>Start the chase</button>
          </div>
        )}

        {phase === 'play' && (
          <div className="game-grid">
            {Array.from({ length: 9 }, (_, i) => (
              <button type="button" key={i} className="game-tile" onPointerDown={() => hit(i)} aria-label="Tile">
                {tile && tile.i === i && (
                  <span key={tile.id} className="game-pop">{tile.kind === 'culprit' ? '🦹' : '🐈'}</span>
                )}
              </button>
            ))}
          </div>
        )}

        {phase === 'over' && (
          <div className="game-msg font-typewriter">
            <div className="game-final">{score}</div>
            Rank: <b>{rankFor(score)}</b>
            {isBest && <div className="game-best">NEW HIGH SCORE!</div>}
            <div>Best: {stats.best} · Games played: {stats.plays}</div>
            <button type="button" className="hunt-btn" onClick={start}>Play again</button>
          </div>
        )}
      </div>
    </div>
  );
}
