import { useContext } from 'react';
import { Coffee, Search, GitBranch, Fingerprint, Pin, Car, Key, EyeOff } from 'lucide-react';
import { HuntContext } from './HuntContext';
import { HIDDEN_CLUES } from '../data/clueHunt';

const ICONS = { coffee: Coffee, search: Search, git: GitBranch, print: Fingerprint, pin: Pin, car: Car, key: Key, redact: EyeOff };

// A small hidden hotspot placed inside a board card.
export default function Spot({ id, style }) {
  const hunt = useContext(HuntContext);
  const clue = HIDDEN_CLUES.find((c) => c.id === id);
  if (!hunt || !clue) return null;
  const Icon = ICONS[clue.icon];
  const found = hunt.found.includes(id);
  return (
    <button
      type="button"
      className={`hunt-spot${found ? ' found' : ''}${hunt.hintId === id ? ' hint' : ''}`}
      style={style}
      aria-label={found ? `Found: ${clue.title}` : 'Hidden detail'}
      onClick={(e) => { e.stopPropagation(); hunt.find(id); }}
    >
      <Icon size={13} />
    </button>
  );
}
