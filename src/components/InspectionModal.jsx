import {
  X,
  ExternalLink,
  Star,
  GitFork,
  Github,
  Briefcase,
  Camera,
  CheckCircle2,
  Circle,
  Lock,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import { BOARD_CLUES, HOBBIES, PROFILE, SKILLS } from '../data/portfolioData';

export default function InspectionModal({
  modalId,
  onClose,
  github,
  foundClues,
  portraitUnlocked,
  allCluesFound,
  onRevealPortrait,
  onNavigateView,
  onInspectClue,
}) {
  if (!modalId) return null;

  const renderContent = () => {
    switch (modalId) {
      case 'about-dossier':
        return (
          <>
            <div className="font-typewriter" style={{ fontSize: '12px', color: '#8e1717', fontWeight: 700 }}>
              SUBJECT DOSSIER // CASE #001
            </div>
            <h2 style={{ margin: '4px 0 12px', fontSize: '25px' }}>{PROFILE.name}</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              <span style={{ background: '#e8dec0', padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 700 }}>
                Integrated MCA Student
              </span>
              <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 700 }}>
                GitHub: @{PROFILE.githubUsername}
              </span>
              <span style={{ background: '#dcfce7', color: '#166534', padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 700 }}>
                Always Exploring &amp; Learning
              </span>
            </div>

            {PROFILE.aboutExtended.map((p, idx) => (
              <p key={idx} style={{ fontSize: '14.5px', lineHeight: 1.65, color: '#2b2620', margin: '0 0 12px' }}>
                {p}
              </p>
            ))}

            <div style={{ marginTop: '14px', padding: '12px', background: '#efe8d5', borderRadius: '6px', border: '1px solid #cbbd9e' }}>
              <div className="font-typewriter" style={{ fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>
                DETECTIVE NOTES:
              </div>
              <div style={{ fontSize: '13px', color: '#3b342b' }}>
                Subject thrives on dissecting how things work, experimenting with modern web stacks, and building useful digital products from scratch.
              </div>
            </div>
          </>
        );

      case 'github-evidence':
        return (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <div className="font-typewriter" style={{ fontSize: '12px', color: '#8e1717', fontWeight: 700 }}>
                  LIVE DIGITAL EVIDENCE // GITHUB API
                </div>
                <h2 style={{ margin: '4px 0 6px', fontSize: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Github size={22} /> @{PROFILE.githubUsername}
                </h2>
              </div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#1b1916',
                  color: '#fff',
                  textDecoration: 'none',
                  padding: '8px 13px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                Visit GitHub Profile <ExternalLink size={13} />
              </a>
            </div>

            {github.profile && (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '14px',
                  padding: '12px',
                  background: '#efe8d5',
                  borderRadius: '6px',
                  border: '1px solid #cbbe9f',
                  margin: '12px 0 16px',
                  fontSize: '13px',
                }}
              >
                <span>
                  <strong>Public Repos:</strong> {github.profile.public_repos ?? github.repos.length}
                </span>
                <span>
                  <strong>Followers:</strong> {github.profile.followers ?? 0}
                </span>
                <span>
                  <strong>Following:</strong> {github.profile.following ?? 0}
                </span>
                {github.profile.bio && (
                  <span style={{ width: '100%', color: '#474036' }}>
                    <strong>GitHub Bio:</strong> {github.profile.bio}
                  </span>
                )}
              </div>
            )}

            {github.loading && (
              <div style={{ padding: '24px', textAlign: 'center', color: '#5c5448', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <RefreshCw size={16} /> Pulling live repositories from github.com/{PROFILE.githubUsername}...
              </div>
            )}

            {!github.loading && github.error && (
              <div style={{ padding: '14px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '6px', color: '#991b1b', fontSize: '13px' }}>
                Could not load live GitHub API right now ({github.error}). You can inspect his repositories directly at{' '}
                <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" style={{ color: '#991b1b', fontWeight: 700 }}>
                  github.com/{PROFILE.githubUsername}
                </a>
                .
              </div>
            )}

            {!github.loading && !github.error && github.repos.length === 0 && (
              <div style={{ padding: '16px', background: '#fff', border: '1px solid #d5cab2', borderRadius: '6px', fontSize: '13.5px' }}>
                No public repositories returned yet for <strong>@{PROFILE.githubUsername}</strong>. New experiments may be in progress or private! Check{' '}
                <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" style={{ fontWeight: 700, color: '#0a66c2' }}>
                  github.com/{PROFILE.githubUsername}
                </a>{' '}
                for the latest commits.
              </div>
            )}

            {!github.loading && github.repos.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
                {github.repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '8px',
                      padding: '13px',
                      background: '#fff',
                      border: '1px solid #cfc4ab',
                      borderRadius: '6px',
                      textDecoration: 'none',
                      color: '#1e1b18',
                      boxShadow: '0 3px 8px rgba(0,0,0,0.06)',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                        <strong style={{ fontSize: '14.5px', color: '#0f4c81' }}>{repo.name}</strong>
                        <ExternalLink size={13} color="#6b7280" />
                      </div>
                      <p style={{ margin: '6px 0 0', fontSize: '12.5px', color: '#4b453d', lineHeight: 1.45 }}>
                        {repo.description || 'Experimental project & codebase from @adhamm-afk.'}
                      </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '11.5px', color: '#5c5448', paddingTop: '6px', borderTop: '1px dashed #e2d9c5' }}>
                      {repo.language && (
                        <span style={{ fontWeight: 700, color: '#8e1717' }}>{repo.language}</span>
                      )}
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                        <Star size={12} /> {repo.stargazers_count}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                        <GitFork size={12} /> {repo.forks_count}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </>
        );

      case 'forensic-skills':
        return (
          <>
            <div className="font-typewriter" style={{ fontSize: '12px', color: '#0369a1', fontWeight: 700 }}>
              FORENSIC LAB REPORT // TECHNICAL ARSENAL
            </div>
            <h2 style={{ margin: '4px 0 14px', fontSize: '24px' }}>Verified Skills &amp; Stack</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
              {SKILLS.map((skill) => (
                <div
                  key={skill.id}
                  style={{
                    background: '#fff',
                    border: '1px solid #cbd5e1',
                    borderLeft: `5px solid ${skill.color}`,
                    borderRadius: '6px',
                    padding: '11px 12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        style={{
                          background: skill.color,
                          color: '#fff',
                          fontWeight: 800,
                          fontSize: '12px',
                          padding: '2px 7px',
                          borderRadius: '4px',
                        }}
                      >
                        {skill.badge}
                      </span>
                      <strong style={{ fontSize: '15px' }}>{skill.name}</strong>
                    </div>
                    <span style={{ fontSize: '10.5px', color: '#64748b', fontWeight: 600 }}>{skill.category}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#334155', lineHeight: 1.42 }}>{skill.note}</p>
                </div>
              ))}
            </div>
          </>
        );

      case 'world-news':
        return (
          <div style={{ background: '#ebe3d1', padding: '18px', borderRadius: '4px', border: '1px solid #b6aa92' }}>
            <div style={{ textAlign: 'center', borderBottom: '3px double #1e1b18', paddingBottom: '8px', marginBottom: '12px' }}>
              <div className="font-serif-news" style={{ fontSize: '30px', fontWeight: 900, letterSpacing: '0.03em' }}>
                World News
              </div>
              <div className="font-typewriter" style={{ fontSize: '11px', color: '#4b453d' }}>
                SPECIAL TECH EDITION • CASE #001 • DIGITAL CHRONICLE
              </div>
            </div>
            <h3 className="font-serif-news" style={{ margin: '0 0 10px', fontSize: '20px', lineHeight: 1.25 }}>
              INTEGRATED MCA STUDENT BUILDS INTERACTIVE DETECTIVE BOARD TO SHARE CODE &amp; CURIOSITY
            </h3>
            <p style={{ fontSize: '14px', lineHeight: 1.62, margin: '0 0 10px' }}>
              Sources confirm that <strong>{PROFILE.name}</strong> (known online as <strong>@{PROFILE.githubUsername}</strong>) has turned his personal portfolio into an open investigation. Rather than listing skills on a static page, visitors follow clues across his programming experiments, LinkedIn dossier, and field photography.
            </p>
            <p style={{ fontSize: '14px', lineHeight: 1.62, margin: 0 }}>
              Colleagues describe Adham as relentlessly curious—always exploring new frameworks, solving real problems with Python, JavaScript, React, Java, and SQL, and venturing outdoors whenever the screen goes dark.
            </p>
          </div>
        );

      case 'linkedin-stack':
        return (
          <>
            <div className="font-typewriter" style={{ fontSize: '12px', color: '#92400e', fontWeight: 700 }}>
              WITNESS STATEMENT // LINKEDIN PUBLIC RECORD
            </div>
            <h2 style={{ margin: '4px 0 10px', fontSize: '24px' }}>View LinkedIn Without Signing In</h2>
            <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#3b352c' }}>
              LinkedIn normally blocks logged-out visitors with a sign-in wall. This dossier includes a complete, readable public snapshot of{' '}
              <strong>{PROFILE.linkedinHandle}</strong> right inside the portfolio—covering education (Integrated MCA), skills, bio, and highlights.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '14px' }}>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateView('linkedin');
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  background: '#0a66c2',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '10px 16px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '13.5px',
                }}
              >
                <Briefcase size={16} /> Open Full LinkedIn Dossier
              </button>
              <a
                href={PROFILE.linkedinSearchUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#fff',
                  color: '#0a66c2',
                  border: '1px solid #0a66c2',
                  borderRadius: '6px',
                  padding: '10px 14px',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '13.5px',
                }}
              >
                Find on LinkedIn.com <ExternalLink size={14} />
              </a>
            </div>
          </>
        );

      case 'polaroid-scenery':
      case 'polaroid-adventure': {
        const subset =
          modalId === 'polaroid-scenery'
            ? HOBBIES.filter((h) => h.id === 'scenery' || h.id.startsWith('exotic-cars'))
            : [HOBBIES[2]];
        return (
          <>
            <div className="font-typewriter" style={{ fontSize: '12px', color: '#8e1717', fontWeight: 700 }}>
              FIELD POLAROID EVIDENCE
            </div>
            <h2 style={{ margin: '4px 0 14px', fontSize: '23px' }}>
              {modalId === 'polaroid-scenery' ? 'Scenery & Exotic Cars' : 'Adventuring & Exploration'}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
              {subset.map((h) => (
                <div key={h.id} className="polaroid">
                  <div className="polaroid-img-wrap">
                    <img src={h.image} alt={h.title} />
                  </div>
                  <div className="polaroid-caption">{h.caption}</div>
                  <p style={{ margin: '6px 0 0', fontSize: '12.5px', color: '#453e34', textAlign: 'center' }}>{h.description}</p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateView('hobbies');
              }}
              style={{
                marginTop: '16px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                background: '#2a180d',
                color: '#f2cf7e',
                border: '1px solid #c99d4d',
                borderRadius: '6px',
                padding: '9px 15px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '13px',
              }}
            >
              <Camera size={15} /> Open All {HOBBIES.length} Hobbies &amp; Field Photos
            </button>
          </>
        );
      }

      case 'field-hobbies':
        return (
          <>
            <div className="font-typewriter" style={{ fontSize: '12px', color: '#8e1717', fontWeight: 700 }}>
              SURVEILLANCE LOG // PERSONAL INTERESTS
            </div>
            <h2 style={{ margin: '4px 0 12px', fontSize: '24px' }}>Life Outside the Terminal</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px', marginBottom: '16px' }}>
              {HOBBIES.map((h) => (
                <div key={h.id} style={{ background: '#fff', border: '1px solid #d5cab2', borderRadius: '6px', overflow: 'hidden' }}>
                  <img src={h.image} alt={h.title} style={{ width: '100%', height: '100px', objectFit: 'cover', display: 'block' }} />
                  <div style={{ padding: '8px' }}>
                    <div style={{ fontWeight: 700, fontSize: '13px' }}>{h.title}</div>
                    <div style={{ fontSize: '11.5px', color: '#5c5448' }}>{h.caption}</div>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateView('hobbies');
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                background: '#2a180d',
                color: '#f2cf7e',
                border: '1px solid #c99d4d',
                borderRadius: '6px',
                padding: '10px 16px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '13.5px',
              }}
            >
              <Camera size={16} /> Explore Full Hobbies Gallery
            </button>
          </>
        );

      case 'suspect-identity':
      case 'progress-modal':
        return (
          <>
            <div className="font-typewriter" style={{ fontSize: '12px', color: '#8e1717', fontWeight: 700 }}>
              CASE PROGRESS // SUSPECT IDENTIFICATION MINIGAME
            </div>
            <h2 style={{ margin: '4px 0 10px', fontSize: '24px' }}>
              {portraitUnlocked ? 'Case Solved — Suspect Identified!' : 'Uncover All 8 Clues to Reveal the Suspect'}
            </h2>

            {portraitUnlocked ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', alignItems: 'center', background: '#fff', padding: '16px', borderRadius: '8px', border: '2px solid #15803d', marginBottom: '16px' }}>
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  className="portrait-reveal-anim"
                  style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '6px', border: '3px solid #2a180d' }}
                />
                <div style={{ flex: 1, minWidth: '220px' }}>
                  <div className="font-typewriter" style={{ color: '#15803d', fontWeight: 700, fontSize: '13px', marginBottom: '4px' }}>
                    [✓] IDENTITY CONFIRMED
                  </div>
                  <h3 style={{ margin: '0 0 6px', fontSize: '20px' }}>{PROFILE.name}</h3>
                  <p style={{ margin: '0 0 10px', fontSize: '13.5px', color: '#453e34', lineHeight: 1.5 }}>
                    Master Detective Cat spotted! You examined the full investigation board and unlocked Adham’s classified profile portrait.
                  </p>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', background: '#efe8d5', padding: '14px', borderRadius: '8px', border: '1px solid #cbbd9e', marginBottom: '14px' }}>
                <div
                  style={{
                    width: '96px',
                    height: '96px',
                    borderRadius: '6px',
                    background: '#1a1714',
                    color: '#f2cf7e',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Lock size={30} />
                </div>
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '4px' }}>
                    {foundClues.length} of {BOARD_CLUES.length} Clues Examined
                  </div>
                  <p style={{ margin: 0, fontSize: '13px', color: '#474036', lineHeight: 1.45 }}>
                    {allCluesFound
                      ? 'Every clue has been verified! Break the seal below to develop the hidden suspect photograph.'
                      : 'Click the pinned documents, Polaroids, newspaper clipping, and forensic reports on the corkboard to examine every clue.'}
                  </p>
                  {allCluesFound && (
                    <button
                      type="button"
                      onClick={onRevealPortrait}
                      style={{
                        marginTop: '10px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: '#15803d',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '5px',
                        padding: '8px 14px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      <Sparkles size={15} /> Break Seal &amp; Reveal Suspect Photo!
                    </button>
                  )}
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '8px' }}>
              {BOARD_CLUES.map((clue) => {
                const done = foundClues.includes(clue.id);
                return (
                  <button
                    key={clue.id}
                    type="button"
                    onClick={() => onInspectClue(clue.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '9px',
                      textAlign: 'left',
                      padding: '10px',
                      background: done ? '#f0fdf4' : '#fff',
                      border: `1px solid ${done ? '#86efac' : '#d6cbb3'}`,
                      borderRadius: '6px',
                      cursor: 'pointer',
                    }}
                  >
                    {done ? (
                      <CheckCircle2 size={17} color="#15803d" style={{ marginTop: '2px', flexShrink: 0 }} />
                    ) : (
                      <Circle size={17} color="#b45309" style={{ marginTop: '2px', flexShrink: 0 }} />
                    )}
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '13px', color: '#1e1b18' }}>{clue.title}</div>
                      <div style={{ fontSize: '11.5px', color: '#5c5448' }}>{clue.hint}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="case-modal-backdrop" onClick={onClose}>
      <div className="case-modal-card case-scroll" style={{ padding: '24px' }} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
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

        {renderContent()}
      </div>
    </div>
  );
}
