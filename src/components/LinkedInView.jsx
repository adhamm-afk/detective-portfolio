import { ArrowLeft, ExternalLink, GraduationCap, MapPin, ShieldCheck, CheckCircle2, Github, Briefcase, LockOpen } from 'lucide-react';
import { LINKEDIN_DOSSIER, PROFILE, SKILLS } from '../data/portfolioData';

export default function LinkedInView({ portraitUnlocked, onUnlockHint, onBack }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          background: 'rgba(250, 246, 235, 0.94)',
          border: '2px solid #b88828',
          borderRadius: '6px',
          padding: '12px 16px',
          boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={onBack}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#2a180d',
              color: '#f2cf7e',
              border: '1px solid #c99d4d',
              borderRadius: '5px',
              padding: '7px 12px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '13px',
            }}
          >
            <ArrowLeft size={15} /> Back to Corkboard
          </button>
          <span
            className="font-typewriter"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#e0f2fe',
              color: '#0369a1',
              border: '1px solid #7dd3fc',
              padding: '4px 10px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: 700,
            }}
          >
            <LockOpen size={13} /> PUBLIC DOSSIER — NO LINKEDIN SIGN-IN REQUIRED
          </span>
        </div>

        <a
          href={PROFILE.linkedinSearchUrl}
          target="_blank"
          rel="noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: '#0a66c2',
            color: '#fff',
            textDecoration: 'none',
            padding: '8px 14px',
            borderRadius: '6px',
            fontWeight: 600,
            fontSize: '13px',
            boxShadow: '0 3px 8px rgba(10, 102, 194, 0.35)',
          }}
        >
          <Briefcase size={15} /> Open on LinkedIn ({PROFILE.linkedinHandle}) <ExternalLink size={13} />
        </a>
      </div>

      {/* LinkedIn-Style Dossier Card */}
      <div
        style={{
          background: '#faf7ef',
          borderRadius: '8px',
          overflow: 'hidden',
          border: '1px solid #cfc4ab',
          boxShadow: '0 14px 30px rgba(0,0,0,0.42)',
        }}
      >
        {/* Banner */}
        <div
          style={{
            height: '128px',
            background: 'linear-gradient(125deg, #0b3a44 0%, #155966 48%, #2a180d 100%)',
            position: 'relative',
            padding: '16px 22px',
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'flex-start',
          }}
        >
          <span
            className="font-typewriter"
            style={{
              background: 'rgba(142, 23, 23, 0.9)',
              color: '#fff',
              padding: '4px 10px',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              borderRadius: '3px',
            }}
          >
            VERIFIED PUBLIC SNAPSHOT
          </span>
        </div>

        <div style={{ padding: '0 24px 24px', position: 'relative' }}>
          {/* Avatar + Header */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px', marginTop: '-56px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '18px', flexWrap: 'wrap' }}>
              <div
                onClick={!portraitUnlocked ? onUnlockHint : undefined}
                style={{
                  width: '118px',
                  height: '118px',
                  borderRadius: '50%',
                  border: '5px solid #faf7ef',
                  background: '#171412',
                  overflow: 'hidden',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
                  position: 'relative',
                  cursor: portraitUnlocked ? 'default' : 'pointer',
                  display: 'grid',
                  placeItems: 'center',
                }}
                title={portraitUnlocked ? PROFILE.name : 'Find all corkboard clues to reveal portrait!'}
              >
                {portraitUnlocked ? (
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{ textAlign: 'center', color: '#f2cf7e', padding: '10px' }}>
                    <div className="font-typewriter" style={{ fontSize: '28px', fontWeight: 700 }}>?</div>
                    <div style={{ fontSize: '9px', lineHeight: 1.2 }}>SOLVE CLUES TO REVEAL</div>
                  </div>
                )}
              </div>

              <div style={{ paddingTop: '60px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <h2 style={{ margin: 0, fontSize: '26px', color: '#1b1916' }}>{PROFILE.name}</h2>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '12px',
                      fontWeight: 600,
                      color: '#0a66c2',
                      background: '#e8f3ff',
                      padding: '2px 8px',
                      borderRadius: '999px',
                    }}
                  >
                    <ShieldCheck size={14} /> {PROFILE.linkedinHandle}
                  </span>
                </div>
                <p style={{ margin: '4px 0 6px', fontSize: '15px', fontWeight: 500, color: '#3b362f' }}>
                  {LINKEDIN_DOSSIER.headline}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '13px', color: '#5e574c' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={14} /> {PROFILE.location}
                  </span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#0a66c2', fontWeight: 600, textDecoration: 'none' }}
                  >
                    <Github size={14} /> github.com/{PROFILE.githubUsername}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Open To Box */}
          <div
            style={{
              marginTop: '18px',
              background: '#edf5fb',
              border: '1px solid #b6d7f2',
              borderRadius: '6px',
              padding: '10px 14px',
              fontSize: '13px',
              color: '#0c3b66',
            }}
          >
            <strong>Open to:</strong> {LINKEDIN_DOSSIER.openTo}
          </div>

          {/* Two Column Details */}
          <div
            style={{
              marginTop: '18px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '16px',
            }}
          >
            {/* About */}
            <section
              style={{
                background: '#fffdf8',
                border: '1px solid #ded5c0',
                borderRadius: '6px',
                padding: '16px',
              }}
            >
              <h3 style={{ margin: '0 0 10px', fontSize: '16px', color: '#1d1a16' }}>About</h3>
              {PROFILE.aboutExtended.map((para, i) => (
                <p key={i} style={{ margin: '0 0 10px', fontSize: '14px', lineHeight: 1.58, color: '#38332b' }}>
                  {para}
                </p>
              ))}
            </section>

            {/* Education & Highlights */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <section
                style={{
                  background: '#fffdf8',
                  border: '1px solid #ded5c0',
                  borderRadius: '6px',
                  padding: '16px',
                }}
              >
                <h3 style={{ margin: '0 0 10px', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '7px' }}>
                  <GraduationCap size={18} color="#0a66c2" /> Education
                </h3>
                {LINKEDIN_DOSSIER.education.map((edu, idx) => (
                  <div key={idx}>
                    <div style={{ fontWeight: 700, fontSize: '14px', color: '#1b1916' }}>{edu.school}</div>
                    <div style={{ fontSize: '13px', color: '#5c5448', marginBottom: '6px' }}>
                      {edu.degree} • {edu.period}
                    </div>
                    <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.5, color: '#3e3931' }}>{edu.focus}</p>
                  </div>
                ))}
              </section>

              <section
                style={{
                  background: '#fffdf8',
                  border: '1px solid #ded5c0',
                  borderRadius: '6px',
                  padding: '16px',
                }}
              >
                <h3 style={{ margin: '0 0 10px', fontSize: '16px' }}>Key Strengths & Focus</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {LINKEDIN_DOSSIER.highlights.map((h, i) => (
                    <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                      <CheckCircle2 size={16} color="#15803d" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '13px' }}>{h.title}</div>
                        <div style={{ fontSize: '12.5px', color: '#4c453c', lineHeight: 1.45 }}>{h.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* Skills Chips */}
          <section
            style={{
              marginTop: '16px',
              background: '#fffdf8',
              border: '1px solid #ded5c0',
              borderRadius: '6px',
              padding: '16px',
            }}
          >
            <h3 style={{ margin: '0 0 12px', fontSize: '16px' }}>Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {SKILLS.map((skill) => (
                <div
                  key={skill.id}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    background: '#f4efe2',
                    border: `1.5px solid ${skill.color}`,
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#1e1b18',
                  }}
                >
                  <span
                    style={{
                      background: skill.color,
                      color: '#fff',
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '1px 6px',
                      borderRadius: '4px',
                    }}
                  >
                    {skill.badge}
                  </span>
                  {skill.name}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
