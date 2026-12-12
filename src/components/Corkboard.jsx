import { useState } from 'react';
import { Github, Briefcase, Camera, Lock, Sparkles, CheckCircle2, ExternalLink } from 'lucide-react';
import { BOARD_CLUES, HOBBIES, PROFILE, SKILLS } from '../data/portfolioData';

// Pin coordinates (percentage of corkboard) for SVG red investigation threads
const STRING_CONNECTIONS = [
  { id: 'about-dossier', from: [21, 27], to: [34, 42] },
  { id: 'github-evidence', from: [21, 27], to: [54, 29] },
  { id: 'forensic-skills', from: [21, 27], to: [72, 74] },
  { id: 'world-news', from: [21, 27], to: [54, 67] },
  { id: 'linkedin-stack', from: [21, 27], to: [84, 61] },
  { id: 'polaroid-scenery', from: [21, 27], to: [17, 79] },
  { id: 'polaroid-adventure', from: [21, 27], to: [34, 80] },
  { id: 'field-hobbies', from: [21, 27], to: [84, 29] },
];

export default function Corkboard({
  github,
  foundClues,
  portraitUnlocked,
  allCluesFound,
  showStrings,
  onInspectClue,
  onOpenSuspect,
  onRevealPortrait,
}) {
  const [hoveredId, setHoveredId] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const isFound = (id) => foundClues.includes(id);

  const renderBadge = (id) => {
    const seen = isFound(id);
    return (
      <span className={`clue-badge ${seen ? 'examined' : 'unseen'}`}>
        {seen ? 'Examined ✓' : 'Inspect Clue'}
      </span>
    );
  };

  return (
    <div style={{ position: 'relative', minHeight: '710px' }}>
      {/* Dynamic SVG Red Yarn Threads */}
      {showStrings && (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 8,
          }}
        >
          {STRING_CONNECTIONS.map((conn) => {
            const active = hoveredId === conn.id || hoveredId === 'suspect-main';
            const found = isFound(conn.id);
            return (
              <line
                key={conn.id}
                x1={conn.from[0]}
                y1={conn.from[1]}
                x2={conn.to[0]}
                y2={conn.to[1]}
                className="yarn-line"
                stroke={active ? '#ef4444' : found ? '#b91c1c' : '#7f1d1d'}
                strokeWidth={active ? '0.48' : found ? '0.28' : '0.18'}
                strokeDasharray={found || active ? undefined : '1.2 1.2'}
                opacity={hoveredId && !active ? 0.35 : active ? 0.95 : 0.72}
              />
            );
          })}
        </svg>
      )}

      {/* Top Banner Headers: "suspected" & "Clues" */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '22px',
          position: 'relative',
          zIndex: 10,
        }}
        className="board-top-banners"
      >
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="taped-banner" style={{ fontSize: '28px', padding: '5px 38px' }}>
            suspected
          </div>
        </div>

        {/* Minigame Banner Pill */}
        <div
          onClick={allCluesFound && !portraitUnlocked ? onRevealPortrait : onOpenSuspect}
          style={{
            cursor: 'pointer',
            background: portraitUnlocked
              ? 'rgba(20, 83, 45, 0.92)'
              : allCluesFound
              ? 'linear-gradient(135deg, #b45309, #78350f)'
              : 'rgba(29, 15, 8, 0.88)',
            color: '#fff4d4',
            border: '1.5px solid #c99d4d',
            borderRadius: '999px',
            padding: '7px 14px',
            fontSize: '12px',
            fontWeight: 600,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            boxShadow: '0 6px 14px rgba(0,0,0,0.45)',
            whiteSpace: 'nowrap',
          }}
        >
          {portraitUnlocked ? (
            <>
              <CheckCircle2 size={15} color="#86efac" /> CASE SOLVED — SUSPECT IDENTIFIED
            </>
          ) : allCluesFound ? (
            <>
              <Sparkles size={15} color="#fde047" /> ALL {BOARD_CLUES.length} CLUES FOUND! CLICK TO REVEAL
            </>
          ) : (
            <>
              <Lock size={14} color="#f2cf7e" /> Clue Hunt: {foundClues.length}/{BOARD_CLUES.length} Found
            </>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="taped-banner" style={{ transform: 'rotate(1.4deg)', fontSize: '28px', padding: '5px 42px' }}>
            Clues
          </div>
        </div>
      </div>

      {/* Main Two-Side Investigation Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
          gap: '18px',
          alignItems: 'start',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* LEFT COLUMN (Suspected Area - 5 cols on desktop) */}
        <div
          style={{
            gridColumn: 'span 5',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
          className="board-col-left"
        >
          {/* Main Suspect Form + Overlapping About Me Dossier */}
          <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr', gap: '14px' }}>
            {/* Main Suspect Identification Form */}
            <div
              className="dossier-sheet pinned-item"
              onMouseEnter={() => setHoveredId('suspect-main')}
              onMouseLeave={() => setHoveredId(null)}
              onClick={allCluesFound && !portraitUnlocked ? onRevealPortrait : onOpenSuspect}
              style={{ transform: 'rotate(-1.2deg)', paddingTop: '20px' }}
            >
              <span className="red-tape" style={{ top: '-9px', left: '22px', transform: 'rotate(-6deg)' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <div className="font-typewriter" style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.09em', color: '#7c2d12' }}>
                    SUBJECT IDENTIFICATION FORM
                  </div>
                  <h2 style={{ margin: '3px 0 8px', fontSize: '18px', lineHeight: 1.15, color: '#171411' }}>
                    {PROFILE.name}
                  </h2>
                  <div className="dossier-line">
                    <strong>ALIAS:</strong> @{PROFILE.alias}
                  </div>
                  <div className="dossier-line">
                    <strong>PROGRAM:</strong> Integrated MCA
                  </div>
                  <div className="dossier-line">
                    <strong>LINKEDIN:</strong> {PROFILE.linkedinHandle}
                  </div>
                  <div className="dossier-line">
                    <strong>STATUS:</strong> Learning &amp; Building
                  </div>
                </div>

                {/* Profile Portrait Box (Locked Mystery -> Sherlock Cat Reveal!) */}
                <div
                  style={{
                    width: '108px',
                    flexShrink: 0,
                    background: '#171412',
                    border: portraitUnlocked ? '3px solid #15803d' : '2px dashed #c99d4d',
                    padding: '4px',
                    boxShadow: '0 6px 14px rgba(0,0,0,0.35)',
                    textAlign: 'center',
                    position: 'relative',
                  }}
                >
                  {portraitUnlocked ? (
                    <>
                      <img
                        src={PROFILE.avatarUrl}
                        alt={PROFILE.name}
                        className="portrait-reveal-anim"
                        style={{ width: '100%', height: '108px', objectFit: 'cover', display: 'block' }}
                      />
                      <div
                        className="font-typewriter"
                        style={{
                          background: '#15803d',
                          color: '#fff',
                          fontSize: '9px',
                          fontWeight: 700,
                          padding: '2px 0',
                          marginTop: '3px',
                        }}
                      >
                        IDENTIFIED ✓
                      </div>
                    </>
                  ) : (
                    <div
                      style={{
                        height: '112px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '6px',
                        color: '#f2cf7e',
                        gap: '5px',
                      }}
                    >
                      {allCluesFound ? <Sparkles size={26} color="#fde047" /> : <Lock size={24} />}
                      <div className="font-typewriter" style={{ fontSize: '9.5px', fontWeight: 700, lineHeight: 1.25 }}>
                        {allCluesFound ? 'CLICK TO REVEAL!' : `CLASSIFIED (${foundClues.length}/${BOARD_CLUES.length})`}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Overlapping About Me Statement */}
            <div
              className="dossier-sheet pinned-item"
              onMouseEnter={() => setHoveredId('about-dossier')}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onInspectClue('about-dossier')}
              style={{
                transform: 'rotate(1.4deg)',
                marginLeft: '18px',
                marginTop: '-6px',
                paddingTop: '28px',
              }}
            >
              <span className="red-tape" style={{ top: '-8px', left: '16px', transform: 'rotate(4deg)' }} />
              {renderBadge('about-dossier')}

              <div className="font-typewriter" style={{ fontSize: '10.5px', fontWeight: 700, color: '#8e1717', marginBottom: '4px' }}>
                STATEMENT // ABOUT ME
              </div>
              <p style={{ margin: '0 0 8px', fontSize: '13px', lineHeight: 1.52, color: '#24201b' }}>
                {PROFILE.aboutShort}
              </p>
              <div className="font-hand" style={{ fontSize: '19px', color: '#42392e', fontWeight: 700 }}>
                “Always curious to explore &amp; learn new things!”
              </div>
            </div>
          </div>

          {/* Bottom-Left Polaroids Row (Scenery/Cars & Adventuring) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginTop: '4px' }}>
            <div
              className="polaroid pinned-item"
              onMouseEnter={() => setHoveredId('polaroid-scenery')}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onInspectClue('polaroid-scenery')}
              style={{ transform: 'rotate(-2.4deg)', paddingTop: '14px' }}
            >
              <span className="pushpin" style={{ top: '-7px', left: '50%', transform: 'translateX(-50%)' }} />
              {renderBadge('polaroid-scenery')}
              <div className="polaroid-img-wrap">
                <img src={HOBBIES[0].image} alt="Scenery photography" />
              </div>
              <div className="polaroid-caption">Scenery &amp; Cars</div>
            </div>

            <div
              className="polaroid pinned-item"
              onMouseEnter={() => setHoveredId('polaroid-adventure')}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onInspectClue('polaroid-adventure')}
              style={{ transform: 'rotate(2.2deg)', paddingTop: '14px' }}
            >
              <span className="red-tape" style={{ top: '6px', left: '-14px', transform: 'rotate(-16deg)', width: '44px' }} />
              {renderBadge('polaroid-adventure')}
              <div className="polaroid-img-wrap">
                <img src={HOBBIES[2].image} alt="Adventuring" />
              </div>
              <div className="polaroid-caption">Trail Adventures</div>
            </div>
          </div>
        </div>

        {/* RIGHT & CENTER AREA (Clues Area - 7 cols on desktop) */}
        <div
          style={{
            gridColumn: 'span 7',
            display: 'grid',
            gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
            gap: '16px',
            alignItems: 'start',
          }}
          className="board-col-right"
        >
          {/* GitHub Live Evidence Card (Top Center-Right) */}
          <div
            className="polaroid pinned-item"
            style={{ gridColumn: 'span 7', transform: 'rotate(-1deg)', padding: '28px 14px 14px' }}
            onMouseEnter={() => setHoveredId('github-evidence')}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => onInspectClue('github-evidence')}
          >
            <span className="red-tape" style={{ top: '-9px', left: '22px', transform: 'rotate(-4deg)' }} />
            {renderBadge('github-evidence')}

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Github size={18} />
              <div>
                <div className="font-hand" style={{ fontSize: '23px', fontWeight: 700, lineHeight: 1 }}>
                  GitHub Projects (@{PROFILE.githubUsername})
                </div>
                <div className="font-typewriter" style={{ fontSize: '10.5px', color: '#5c5448' }}>
                  {github.loading
                    ? 'Syncing live GitHub evidence...'
                    : github.repos.length > 0
                    ? `${github.repos.length} public repositories intercepted`
                    : 'Click to inspect live GitHub profile'}
                </div>
              </div>
            </div>

            <div
              style={{
                background: '#171717',
                color: '#f5f0e4',
                padding: '10px 12px',
                borderRadius: '3px',
                display: 'flex',
                flexDirection: 'column',
                gap: '7px',
                minHeight: '132px',
              }}
            >
              {github.loading ? (
                <div className="font-typewriter" style={{ fontSize: '12px', color: '#d4c8ae' }}>
                  &gt; Connecting to api.github.com/users/{PROFILE.githubUsername}...
                </div>
              ) : github.repos.length > 0 ? (
                github.repos.slice(0, 3).map((repo) => (
                  <div
                    key={repo.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                      borderBottom: '1px dashed rgba(255,255,255,0.14)',
                      paddingBottom: '5px',
                    }}
                  >
                    <div style={{ overflow: 'hidden' }}>
                      <div className="font-typewriter" style={{ fontSize: '12.5px', fontWeight: 700, color: '#fde047', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {repo.name}
                      </div>
                      <div style={{ fontSize: '11px', color: '#cbd5e1', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {repo.description || 'Code repository'}
                      </div>
                    </div>
                    <span style={{ fontSize: '10.5px', color: '#93c5fd', flexShrink: 0 }}>
                      {repo.language || 'Code'}
                    </span>
                  </div>
                ))
              ) : (
                <div className="font-typewriter" style={{ fontSize: '12px', color: '#e2d7be', lineHeight: 1.5 }}>
                  &gt; Target: github.com/{PROFILE.githubUsername}
                  <br />
                  &gt; Stack: Python, JS, React, Java, SQL
                  <br />
                  &gt; Click to inspect live GitHub link &amp; repo status
                </div>
              )}
            </div>

            <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11.5px', color: '#474036' }}>
              <span style={{ fontWeight: 600 }}>Click to view all repos</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#8e1717', fontWeight: 700 }}>
                Open Case <ExternalLink size={12} />
              </span>
            </div>
          </div>

          {/* Top-Right Hobbies Surveillance Sheet */}
          <div
            className="dossier-sheet pinned-item"
            style={{ gridColumn: 'span 5', transform: 'rotate(1.6deg)', paddingTop: '28px' }}
            onMouseEnter={() => setHoveredId('field-hobbies')}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => onInspectClue('field-hobbies')}
          >
            <span className="red-tape" style={{ top: '-8px', left: '16px', transform: 'rotate(-5deg)' }} />
            {renderBadge('field-hobbies')}
            <div className="font-typewriter" style={{ fontSize: '10px', fontWeight: 700, color: '#8e1717' }}>
              FIELD SURVEILLANCE REPORT
            </div>
            <h3 style={{ margin: '2px 0 8px', fontSize: '15.5px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Camera size={15} /> Hobbies &amp; Off-Duty
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '5px', marginBottom: '8px' }}>
              {HOBBIES.slice(0, 3).map((h) => (
                <img
                  key={h.id}
                  src={h.image}
                  alt={h.title}
                  style={{ width: '100%', height: '48px', objectFit: 'cover', borderRadius: '2px', border: '1px solid #c9bfa9' }}
                />
              ))}
            </div>
            <div className="font-typewriter" style={{ fontSize: '11px', lineHeight: 1.45, color: '#2b2620' }}>
              • Scenery &amp; Exotic Cars
              <br />
              • Adventuring &amp; Trails
              <br />
              • Movies &amp; Video Games
            </div>
          </div>

          {/* World News Newspaper Clipping (Center Bottom) */}
          <div
            className="newspaper-card pinned-item"
            style={{ gridColumn: 'span 5', transform: 'rotate(-1.5deg)', paddingTop: '28px' }}
            onMouseEnter={() => setHoveredId('world-news')}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => onInspectClue('world-news')}
          >
            <span className="red-tape" style={{ top: '-9px', left: '18px', transform: 'rotate(-6deg)', width: '48px' }} />
            {renderBadge('world-news')}
            <div style={{ textAlign: 'center', borderBottom: '2px solid #231f1b', paddingBottom: '4px', marginBottom: '6px' }}>
              <div className="font-serif-news" style={{ fontSize: '21px', fontWeight: 900 }}>
                World News
              </div>
            </div>
            <div className="font-serif-news" style={{ fontSize: '13px', fontWeight: 700, lineHeight: 1.25, marginBottom: '6px' }}>
              MCA Developer Spotted Crafting Interactive Web Worlds
            </div>
            <p style={{ margin: 0, fontSize: '11px', lineHeight: 1.45, color: '#383229' }}>
              Known to experiment relentlessly with modern web code, databases, and creative UI design while chasing adventures beyond the screen...
            </p>
          </div>

          {/* Stacked Yellow LinkedIn Witness Reports (Right Middle-Bottom) */}
          <div
            className="witness-stack pinned-item"
            style={{ gridColumn: 'span 7', transform: 'rotate(0.8deg)', marginTop: '6px' }}
            onMouseEnter={() => setHoveredId('linkedin-stack')}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => onInspectClue('linkedin-stack')}
          >
            <div className="witness-back-1" />
            <div className="witness-back-2" />
            <div className="witness-front" style={{ paddingTop: '28px' }}>
              <span className="red-tape" style={{ top: '-8px', left: '16px', transform: 'rotate(-3deg)' }} />
              {renderBadge('linkedin-stack')}
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '4px' }}>
                <Briefcase size={16} color="#0a66c2" />
                <span className="font-typewriter" style={{ fontSize: '11px', fontWeight: 700, color: '#78350f' }}>
                  LINKEDIN PUBLIC FILE (NO SIGN-IN)
                </span>
              </div>
              <div style={{ fontWeight: 800, fontSize: '15px', marginBottom: '4px' }}>{PROFILE.linkedinHandle}</div>
              <div className="font-hand" style={{ fontSize: '19px', lineHeight: 1.15, color: '#292217' }}>
                Integrated MCA student • Web Dev • Open to building &amp; learning. Click to read full LinkedIn dossier without logging in!
              </div>
            </div>
          </div>

          {/* Blue Forensic Lab Report: Skills (Bottom Right) */}
          <div
            className="forensic-blue pinned-item"
            style={{ gridColumn: 'span 12', transform: 'rotate(-0.7deg)', marginTop: '-2px', paddingTop: '28px' }}
            onMouseEnter={() => setHoveredId('forensic-skills')}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => onInspectClue('forensic-skills')}
          >
            <span className="red-tape" style={{ top: '-9px', left: '22px', transform: 'rotate(-4deg)', width: '50px' }} />
            {renderBadge('forensic-skills')}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
              <div className="font-typewriter" style={{ fontSize: '11.5px', fontWeight: 700 }}>
                FORENSIC LAB ANALYSIS // TECHNICAL SKILLS
              </div>
              {hoveredSkill && (
                <span className="font-typewriter" style={{ fontSize: '11.5px', fontWeight: 700, background: 'rgba(255,255,255,0.6)', padding: '2px 8px', borderRadius: '4px' }}>
                  {hoveredSkill.name}: {hoveredSkill.category}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {SKILLS.map((skill) => (
                <div
                  key={skill.id}
                  onMouseEnter={(e) => {
                    e.stopPropagation();
                    setHoveredSkill(skill);
                  }}
                  onMouseLeave={() => setHoveredSkill(null)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'rgba(255, 255, 255, 0.86)',
                    border: `1.5px solid ${skill.color}`,
                    borderRadius: '6px',
                    padding: '5px 10px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    color: '#0f172a',
                    boxShadow: hoveredSkill?.id === skill.id ? '0 4px 10px rgba(0,0,0,0.2)' : 'none',
                    transform: hoveredSkill?.id === skill.id ? 'translateY(-2px)' : 'none',
                    transition: 'transform 0.15s ease',
                  }}
                >
                  <span
                    style={{
                      background: skill.color,
                      color: '#fff',
                      padding: '1px 6px',
                      borderRadius: '4px',
                      fontSize: '11.5px',
                    }}
                  >
                    {skill.badge}
                  </span>
                  {skill.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Responsive fix for narrow viewports */}
      <style>{`
        @media (max-width: 780px) {
          .board-top-banners {
            grid-template-columns: 1fr !important;
            justify-items: center;
          }
          .board-col-left,
          .board-col-right {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </div>
  );
}
