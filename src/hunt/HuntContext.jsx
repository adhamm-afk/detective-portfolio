import { createContext, useEffect, useState } from 'react';
import { CLEARED_CLUE, HIDDEN_CLUES, SECRET_CLUE } from '../data/clueHunt';

export const HuntContext = createContext(null);
const KEY = 'adham_hidden_clues_v1';
const IDLE_MS = 30000;
const EMPTY = { found: [], secret: false, cleared: false, finaleSeen: false };
const CLEAR_AT = 1; // share of cards that must be moved (1 = all of them)

export function useHuntState() {
  const [state, setState] = useState(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || '{}');
      return { found: Array.isArray(s.found) ? s.found : [], secret: !!s.secret, cleared: !!s.cleared, finaleSeen: !!s.finaleSeen };
    } catch { return EMPTY; }
  });
  const [reveal, setReveal] = useState(null);
  const [notebook, setNotebook] = useState(false);
  const [finale, setFinale] = useState(false);
  const [hintId, setHintId] = useState(null);
  const [toast, setToast] = useState(null);
  const [uv, setUv] = useState(false);
  const [game, setGame] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
  }, [state]);

  // Hint: after 30s with no new find, softly pulse the next unfound spot.
  useEffect(() => {
    setHintId(null);
    const t = setTimeout(() => {
      const next = HIDDEN_CLUES.find((c) => !state.found.includes(c.id));
      if (next) setHintId(next.id);
    }, IDLE_MS);
    return () => clearTimeout(t);
  }, [state.found]);

  const find = (id) => {
    if (id === SECRET_CLUE.id) {
      setReveal({ ...SECRET_CLUE, isNew: !state.secret });
      if (!state.secret) setState((s) => ({ ...s, secret: true }));
      return;
    }
    if (id === CLEARED_CLUE.id) {
      setReveal({ ...CLEARED_CLUE, isNew: !state.cleared });
      if (!state.cleared) setState((s) => ({ ...s, cleared: true }));
      return;
    }
    const clue = HIDDEN_CLUES.find((c) => c.id === id);
    if (!clue) return;
    setReveal({ ...clue, isNew: !state.found.includes(id) });
    if (!state.found.includes(id)) setState((s) => ({ ...s, found: [...s.found, id] }));
  };

  const closeReveal = () => {
    setReveal(null);
    if (state.found.length >= HIDDEN_CLUES.length && !state.finaleSeen) {
      setState((s) => ({ ...s, finaleSeen: true }));
      setFinale(true);
    }
  };

  // Decoys: clicking a plain pushpin gets a joke, not a clue.
  useEffect(() => {
    const lines = ['Nothing here. Just a pin.', 'A pin. Only a pin.', 'Suspicious... but no. Just a pin.'];
    let i = 0;
    let t;
    const onClick = (e) => {
      if (!e.target.closest || !e.target.closest('.pushpin')) return;
      e.stopPropagation();
      e.preventDefault();
      setToast(lines[i++ % lines.length]);
      clearTimeout(t);
      t = setTimeout(() => setToast(null), 2200);
    };
    document.addEventListener('click', onClick, true);
    return () => { document.removeEventListener('click', onClick, true); clearTimeout(t); };
  }, []);

  // Easter egg: Konami code opens the mini game
  useEffect(() => {
    const seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let pos = 0;
    const onKey = (e) => {
      if (/input|textarea/i.test(e.target.tagName)) return;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === seq[pos]) {
        pos += 1;
        if (pos === seq.length) { pos = 0; setGame(true); }
      } else { pos = k === seq[0] ? 1 : 0; }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Moving every card on the board reveals the message carved into the cork.
  useEffect(() => {
    if (progress >= CLEAR_AT && !state.cleared) find(CLEARED_CLUE.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress]);

  // Secret clue: type "elementary" anywhere
  useEffect(() => {
    let buf = '';
    const onKey = (e) => {
      if (/input|textarea/i.test(e.target.tagName) || e.key.length !== 1) return;
      buf = (buf + e.key.toLowerCase()).slice(-10);
      if (buf === 'elementary') { buf = ''; find(SECRET_CLUE.id); }
      if (buf.endsWith('play')) { buf = ''; setGame(true); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.secret]);

  const xp =
    HIDDEN_CLUES.filter((c) => state.found.includes(c.id)).reduce((n, c) => n + c.xp, 0) +
    (state.secret ? SECRET_CLUE.xp : 0) +
    (state.cleared ? CLEARED_CLUE.xp : 0);

  return {
    ...state, xp, reveal, notebook, finale, hintId, toast, uv, game, progress, setProgress,
    openGame: () => setGame(true), closeGame: () => setGame(false),
    toggleUv: () => setUv((u) => !u),
    tidy: () => {
      document.querySelectorAll('.pinned-item').forEach((el) => { el.style.translate = ''; });
      setProgress(0);
    },
    find, closeReveal,
    openNotebook: () => setNotebook(true), closeNotebook: () => setNotebook(false),
    closeFinale: () => setFinale(false), replayFinale: () => { setNotebook(false); setFinale(true); },
    reset: () => { setState(EMPTY); setReveal(null); setFinale(false); },
  };
}
