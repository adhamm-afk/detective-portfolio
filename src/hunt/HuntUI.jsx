import { useState } from 'react';
import { BookOpen, Flashlight, RotateCcw, X } from 'lucide-react';
import { CLEARED_CLUE, HIDDEN_CLUES, SECRET_CLUE, getRank } from '../data/clueHunt';
import { PROFILE } from '../data/portfolioData';
import CatchGame, { readGame } from './CatchGame';

const EGG_HINTS = [
  'Some secrets are typed, not clicked.',
  'Think arcade. Think 1986. A famous sequence of buttons does the trick.',
  'Or keep it simple: type the four-letter word for what you do with games.',
];

export default function HuntUI({ hunt }) {
  const [hintLevel, setHintLevel] = useState(0);
  const total = HIDDEN_CLUES.length;
  const count = hunt.found.length;
  const rank = getRank(count);

  return (
    <>
      <div className="hunt-dock">
        <button type="button" className="hunt-fab" onClick={hunt.tidy} title="Put all cards back">
          <RotateCcw size={15} /> Tidy
        </button>
        <button type="button" className={`hunt-fab${hunt.uv ? ' on' : ''}`} onClick={hunt.toggleUv} title="UV light: shows hidden spots">
          <Flashlight size={15} /> UV
        </button>
        <button type="button" className="hunt-fab" onClick={hunt.openNotebook}>
          <BookOpen size={16} /> Notebook {count}/{total}
        </button>
      </div>
      {hunt.game && <CatchGame onClose={hunt.closeGame} />}
      {hunt.toast && <div className="hunt-toast font-typewriter">{hunt.toast}</div>}

      {hunt.reveal && (
        <div className="case-modal-backdrop hunt-layer" onClick={hunt.closeReveal}>
          <div className="case-modal-card hunt-reveal" onClick={(e) => e.stopPropagation()}>
            <div className="font-typewriter hunt-kicker">
              {hunt.reveal.isNew ? `+${hunt.reveal.xp} XP · NEW EVIDENCE` : 'ALREADY LOGGED'}
            </div>
            <h2>{hunt.reveal.title}</h2>
            <p className="font-typewriter">{hunt.reveal.text}</p>
            <button type="button" className="hunt-btn" onClick={hunt.closeReveal}>Log it ▸</button>
          </div>
        </div>
      )}

      {hunt.notebook && (
        <div className="case-modal-backdrop hunt-layer" onClick={hunt.closeNotebook}>
          <div className="case-modal-card hunt-notebook" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="hunt-x" onClick={hunt.closeNotebook} aria-label="Close"><X size={16} /></button>
            <div className="font-typewriter hunt-kicker">DETECTIVE&apos;S NOTEBOOK</div>
            <h2>{count}/{total} hidden clues · {hunt.xp} XP</h2>
            <div className="font-typewriter" style={{ marginBottom: 10 }}>Rank: <b>{rank}</b></div>
            <div className="font-typewriter hunt-tip">Tips: drag cards around, flip polaroids, peel corners, declassify black bars, try the UV light. What happens if you move every card?</div>
            {readGame().plays > 0 ? (
              <div className="font-typewriter hunt-tip">Catch the Culprit: best score {readGame().best}</div>
            ) : (
              <div className="font-typewriter hunt-tip">
                Rumor: something is hidden on this board...
                {EGG_HINTS.slice(0, hintLevel).map((h, i) => (
                  <div key={h} className="egg-hint">Hint {i + 1}: {h}</div>
                ))}
                {hintLevel < EGG_HINTS.length ? (
                  <button type="button" className="hunt-link" onClick={() => setHintLevel((l) => l + 1)}>
                    {hintLevel === 0 ? 'Want a hint?' : 'Another hint'}
                  </button>
                ) : (
                  <button type="button" className="hunt-btn" onClick={() => { hunt.closeNotebook(); hunt.openGame(); }}>
                    Just let me in
                  </button>
                )}
              </div>
            )}
            <ul>
              {HIDDEN_CLUES.map((c) => (
                <li key={c.id} className={hunt.found.includes(c.id) ? 'got' : ''}>
                  {hunt.found.includes(c.id)
                    ? <><b>{c.title}</b> <span>({c.where})</span><br />{c.note}</>
                    : <span>??? Unfound clue on the board</span>}
                </li>
              ))}
              {hunt.secret && <li className="got"><b>{SECRET_CLUE.title}</b><br />{SECRET_CLUE.note}</li>}
              {hunt.cleared && <li className="got"><b>{CLEARED_CLUE.title}</b><br />{CLEARED_CLUE.note}</li>}
            </ul>
            {count >= total && <button type="button" className="hunt-btn" onClick={hunt.replayFinale}>Replay verdict</button>}
          </div>
        </div>
      )}

      {hunt.finale && (
        <div className="case-modal-backdrop hunt-layer" onClick={hunt.closeFinale}>
          <div className="case-modal-card hunt-finale" onClick={(e) => e.stopPropagation()}>
            <div className="hunt-case-closed">CASE CLOSED</div>
            <h2>Rank earned: {rank}</h2>
            <p className="font-typewriter">All {total} hidden clues found. The suspect is available for questioning.</p>
            <p className="font-typewriter">Open to: Internships, Collaborations &amp; Software Engineering Roles.</p>
            <div className="hunt-links">
              <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
              <a href={PROFILE.linkedinDirectUrl} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
            <button type="button" className="hunt-btn" onClick={hunt.closeFinale}>Back to the board</button>
          </div>
        </div>
      )}
    </>
  );
}
