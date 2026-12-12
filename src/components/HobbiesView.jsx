import { useState } from 'react';
import { ArrowLeft, Camera, Compass, Film, Gamepad2, Car, X, MapPin } from 'lucide-react';
import { HOBBIES } from '../data/portfolioData';

const HOBBY_ICONS = {
  scenery: Camera,
  'exotic-cars': Car,
  'exotic-cars-lineup': Car,
  'exotic-cars-rear': Car,
  adventuring: Compass,
  movies: Film,
  gaming: Gamepad2,
};

export default function HobbiesView({ onBack }) {
  const [selectedHobby, setSelectedHobby] = useState(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
        }}
      >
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
            padding: '8px 13px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '13px',
          }}
        >
          <ArrowLeft size={15} /> Back to Corkboard
        </button>

        <div className="taped-banner" style={{ fontSize: '28px', padding: '4px 36px' }}>
          Field Evidence &amp; Hobbies
        </div>

        <div
          className="font-typewriter"
          style={{
            background: 'rgba(247, 244, 235, 0.9)',
            padding: '6px 12px',
            borderRadius: '4px',
            fontSize: '12px',
            fontWeight: 700,
            border: '1px solid #c5b99d',
          }}
        >
          {HOBBIES.length} EXHIBITS LOGGED • CLICK ANY POLAROID
        </div>
      </div>

      {/* Polaroid Evidence Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))',
          gap: '24px',
          padding: '8px 6px',
        }}
      >
        {HOBBIES.map((hobby, index) => {
          const Icon = HOBBY_ICONS[hobby.id] || Camera;
          const tilt = index % 2 === 0 ? '-1.6deg' : '1.8deg';
          return (
            <article
              key={hobby.id}
              className="polaroid pinned-item"
              onClick={() => setSelectedHobby(hobby)}
              style={{
                transform: `rotate(${tilt})`,
                paddingTop: '18px',
              }}
            >
              <span className="pushpin" style={{ top: '-7px', left: '50%', transform: 'translateX(-50%)' }} />

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '8px',
                  fontSize: '11px',
                }}
              >
                <span className="font-typewriter" style={{ fontWeight: 700, color: '#8e1717' }}>
                  {hobby.tag}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#5c5346', fontWeight: 600 }}>
                  <Icon size={13} /> {hobby.title}
                </span>
              </div>

              <div className="polaroid-img-wrap">
                <img src={hobby.image} alt={hobby.title} loading="lazy" />
              </div>

              <div className="polaroid-caption">{hobby.caption}</div>
              <p
                style={{
                  margin: '6px 4px 2px',
                  fontSize: '12.5px',
                  lineHeight: 1.48,
                  color: '#474036',
                  textAlign: 'center',
                }}
              >
                {hobby.description}
              </p>
            </article>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {selectedHobby && (
        <div className="case-modal-backdrop" onClick={() => setSelectedHobby(null)}>
          <div
            className="case-modal-card case-scroll"
            style={{ maxWidth: '680px', padding: '22px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedHobby(null)}
              aria-label="Close exhibit"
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

            <div className="font-typewriter" style={{ fontSize: '12px', fontWeight: 700, color: '#8e1717', marginBottom: '6px' }}>
              {selectedHobby.tag} // PERSONAL SURVEILLANCE PHOTO
            </div>
            <h2 style={{ margin: '0 0 12px', fontSize: '24px' }}>{selectedHobby.title}</h2>

            <div style={{ borderRadius: '6px', overflow: 'hidden', border: '8px solid #fff', boxShadow: '0 8px 20px rgba(0,0,0,0.25)' }}>
              <img
                src={selectedHobby.image}
                alt={selectedHobby.title}
                style={{ width: '100%', maxHeight: '380px', objectFit: 'cover', display: 'block' }}
              />
            </div>

            <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <span className="font-hand" style={{ fontSize: '26px', fontWeight: 700 }}>
                “{selectedHobby.caption}”
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12.5px', color: '#5c5346', fontWeight: 600 }}>
                <MapPin size={14} /> {selectedHobby.location}
              </span>
            </div>
            <p style={{ margin: '10px 0 0', fontSize: '14.5px', lineHeight: 1.6, color: '#332e27' }}>
              {selectedHobby.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
