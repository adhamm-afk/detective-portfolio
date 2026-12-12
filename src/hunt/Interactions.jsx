import { useContext, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { HuntContext } from './HuntContext';

const useClue = (id) => {
  const h = useContext(HuntContext);
  return { h, hint: h?.hintId === id, found: !!h?.found.includes(id) };
};

// Flip a polaroid over to read the handwriting on the back.
export function FlipBack({ id, text, style }) {
  const { h, hint, found } = useClue(id);
  const [flipped, setFlipped] = useState(false);
  if (!h) return null;
  const toggle = (e) => {
    e.stopPropagation();
    if (!flipped && !found) setTimeout(() => h.find(id), 700);
    setFlipped((f) => !f);
  };
  return (
    <>
      <div className={`polaroid-back${flipped ? ' on' : ''}`} onClick={toggle}>{text}</div>
      <button type="button" className={`hunt-spot${found ? ' found' : ''}${hint ? ' hint' : ''}`}
        style={style} aria-label="Flip the polaroid" onClick={toggle}>
        <RotateCw size={13} />
      </button>
    </>
  );
}

// Peel back the sticky note's corner.
export function Peel({ id, text }) {
  const { h, hint, found } = useClue(id);
  const [open, setOpen] = useState(false);
  if (!h) return null;
  const peel = (e) => {
    e.stopPropagation();
    if (open) return;
    setOpen(true);
    if (!found) setTimeout(() => h.find(id), 700);
  };
  return (
    <>
      <div className={`peel-note${open ? ' on' : ''}`}>{text}</div>
      <button type="button" aria-label="Peel the corner" onClick={peel}
        className={`peel-corner${open ? ' open' : ''}${hint ? ' hint' : ''}`} />
    </>
  );
}

// A blacked-out line. Click to declassify.
export function Redacted({ id, text }) {
  const { h, hint, found } = useClue(id);
  const [open, setOpen] = useState(false);
  if (!h) return null;
  const reveal = (e) => {
    e.stopPropagation();
    if (open) return;
    setOpen(true);
    if (!found) setTimeout(() => h.find(id), 800);
  };
  return (
    <button type="button" aria-label="Declassify" onClick={reveal}
      className={`redact-bar${open ? ' open' : ''}${hint ? ' hint' : ''}`}>
      {text}
    </button>
  );
}
