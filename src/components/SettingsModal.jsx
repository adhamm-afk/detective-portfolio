import { X, RotateCcw, Eye, Sparkles, Search } from 'lucide-react';

export default function SettingsModal({
  showStrings,
  onToggleStrings,
  magnifierOn,
  onToggleMagnifier,
  portraitUnlocked,
  onInstantReveal,
  onResetCase,
  onClose,
}) {
  return (
    <div className="case-modal-backdrop" onClick={onClose}>
      <div className="case-modal-card" style={{ maxWidth: '480px', padding: '24px' }} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close settings"
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: '1px solid #b8ab92',
            background: '#fff',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={16} />
        </button>

        <div className="font-typewriter" style={{ fontSize: '12px', color: '#8e1717', fontWeight: 700 }}>
          DETECTIVE TOOLKIT
        </div>
        <h2 style={{ margin: '4px 0 16px', fontSize: '22px' }}>Investigation Settings</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px',
              background: '#fff',
              border: '1px solid #d6cbb3',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: '14px' }}>Red Yarn Connections</div>
              <div style={{ fontSize: '12px', color: '#5d5549' }}>Highlight investigation strings between dossier &amp; clues</div>
            </div>
            <input type="checkbox" checked={showStrings} onChange={onToggleStrings} style={{ width: '18px', height: '18px' }} />
          </label>

          <label
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px',
              background: '#fff',
              border: '1px solid #d6cbb3',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Search size={17} color="#8e1717" />
              <div>
                <div style={{ fontWeight: 600, fontSize: '14px' }}>Detective Spotlight</div>
                <div style={{ fontSize: '12px', color: '#5d5549' }}>Track cursor across the corkboard with a warm flashlight glow</div>
              </div>
            </div>
            <input type="checkbox" checked={magnifierOn} onChange={onToggleMagnifier} style={{ width: '18px', height: '18px' }} />
          </label>

          <div
            style={{
              padding: '14px',
              background: '#f2ead7',
              border: '1px solid #cbbd9e',
              borderRadius: '6px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ fontWeight: 700, fontSize: '13.5px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={15} color="#a16207" /> Case Minigame Controls
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {!portraitUnlocked && (
                <button
                  type="button"
                  onClick={() => {
                    onInstantReveal();
                    onClose();
                  }}
                  style={{
                    flex: 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    background: '#166534',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '5px',
                    padding: '9px 12px',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '13px',
                  }}
                >
                  <Eye size={15} /> Reveal Suspect Photo Now
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  onResetCase();
                  onClose();
                }}
                style={{
                  flex: 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  background: '#7c2d12',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  padding: '9px 12px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '13px',
                }}
              >
                <RotateCcw size={15} /> Reset Clue Hunt
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
