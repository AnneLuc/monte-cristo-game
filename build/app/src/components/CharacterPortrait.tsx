import React, { useEffect, useState } from 'react';
import { INSTALLED_PORTRAITS } from '../data/assets';
import { CHARACTERS } from '../data/characters';
import { CharacterId, Mood } from '../types/game';

interface Props {
  character?: CharacterId;
  mood?: Mood;
  compact?: boolean;
}

const MOOD_LABELS: Record<Mood, string> = {
  neutral: '',
  warm: '温情',
  tense: '紧绷',
  shock: '震惊',
  cold: '冷峻',
  sorrow: '哀恸',
  triumph: '锋芒'
};

const MOOD_FILTER: Record<Mood, string> = {
  neutral: 'contrast(1.03) saturate(1.02)',
  warm: 'contrast(1.02) saturate(1.1) sepia(0.08)',
  tense: 'contrast(1.12) saturate(0.92)',
  shock: 'contrast(1.16) brightness(1.06) saturate(0.86)',
  cold: 'contrast(1.08) saturate(0.82) hue-rotate(-8deg)',
  sorrow: 'contrast(1.02) brightness(0.92) saturate(0.76)',
  triumph: 'contrast(1.08) brightness(1.05) saturate(1.12)'
};

export const CharacterPortrait: React.FC<Props> = ({
  character = 'none',
  mood = 'neutral',
  compact = false
}) => {
  const hasInstalledImg = INSTALLED_PORTRAITS.has(character);
  const [imgAvailable, setImgAvailable] = useState(hasInstalledImg);

  useEffect(() => {
    setImgAvailable(INSTALLED_PORTRAITS.has(character));
  }, [character]);

  if (!character || character === 'none') return null;
  const meta = CHARACTERS[character];
  if (!meta) return null;

  const moodTag = MOOD_LABELS[mood];
  const rimColor =
    mood === 'shock' || mood === 'tense'
      ? '#d65d63'
      : mood === 'warm'
      ? '#7cc0d4'
      : mood === 'triumph'
      ? '#f0d9a8'
      : meta.accentColor;

  const portraitSrc = `./assets/portraits/${character}.jpg`;

  return (
    <div className={`portrait-layer ${compact ? 'compact' : ''}`} key={`${character}-${mood}`}>
      <div className="portrait-card">
        <div
          className="portrait-medallion"
          style={{
            background: `radial-gradient(circle at 50% 28%, ${rimColor}33 0%, ${meta.cloakColor} 65%, #090d16 100%)`,
            borderColor: `${rimColor}cc`,
            boxShadow: `0 22px 48px rgba(0, 0, 0, 0.7), 0 0 34px ${rimColor}38, inset 0 0 0 2px rgba(240, 217, 168, 0.25)`
          }}
        >
          {imgAvailable ? (
            <>
              <img
                src={portraitSrc}
                alt={meta.name}
                onError={() => setImgAvailable(false)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  filter: MOOD_FILTER[mood],
                  transition: 'filter 0.35s ease'
                }}
              />
              {/* Oil-painting chiaroscuro vignette overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle at 50% 38%, rgba(0,0,0,0) 45%, rgba(8,11,18,0.68) 100%)',
                  pointerEvents: 'none'
                }}
              />
              {/* Subtle antique gold inner filigree border */}
              <div
                style={{
                  position: 'absolute',
                  inset: 5,
                  borderRadius: '86px 86px 19px 19px',
                  border: `1px solid ${rimColor}55`,
                  pointerEvents: 'none'
                }}
              />
            </>
          ) : (
            /* Classical French copperplate engraving fallback until portrait JPG is added */
            <svg viewBox="0 0 180 230" style={{ width: '100%', height: '100%' }}>
              <defs>
                <linearGradient id="cloakGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={meta.accentColor} stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#090d16" stopOpacity="0.96" />
                </linearGradient>
              </defs>
              <circle cx="90" cy="78" r="56" fill="none" stroke={rimColor} strokeWidth="0.9" strokeDasharray="3 4" opacity="0.6" />
              <circle cx="90" cy="78" r="46" fill="none" stroke={rimColor} strokeWidth="0.5" opacity="0.35" />

              <ellipse cx="90" cy="74" rx="24" ry="29" fill="#1b2232" stroke={rimColor} strokeWidth="1.5" />

              {meta.silhouetteType === 'noble' && (
                <>
                  <path d="M64 66 Q90 36 116 66 Q104 52 90 52 Q76 52 64 66 Z" fill="#0d111a" />
                  <path d="M32 230 C35 155, 58 124, 90 124 C122 124, 145 155, 148 230 Z" fill="url(#cloakGrad)" stroke={rimColor} strokeWidth="1.5" />
                  <polygon points="90,126 76,162 90,154 104,162" fill="#f3e8d2" opacity="0.9" />
                  <path d="M58 134 L90 166 L122 134" fill="none" stroke={rimColor} strokeWidth="2" />
                </>
              )}

              {meta.silhouetteType === 'sailor' && (
                <>
                  <path d="M66 64 Q90 38 114 64" fill="#0e1420" />
                  <path d="M36 230 C42 156, 62 126, 90 126 C118 126, 138 156, 144 230 Z" fill="url(#cloakGrad)" stroke={rimColor} strokeWidth="1.5" />
                  <path d="M68 128 L90 156 L112 128" fill="none" stroke="#e9dec8" strokeWidth="3" />
                </>
              )}

              {meta.silhouetteType === 'priest' && (
                <>
                  <path d="M40 230 C44 150, 62 120, 90 120 C118 120, 136 150, 140 230 Z" fill="#181422" stroke={rimColor} strokeWidth="1.5" />
                  <rect x="82" y="122" width="16" height="8" rx="2" fill="#f4efe6" />
                  <line x1="90" y1="146" x2="90" y2="176" stroke={rimColor} strokeWidth="2.2" />
                  <line x1="80" y1="156" x2="100" y2="156" stroke={rimColor} strokeWidth="2.2" />
                </>
              )}

              {meta.silhouetteType === 'lady' && (
                <>
                  <path d="M62 78 C58 46, 74 36, 90 38 C106 36, 122 46, 118 78 C118 98, 126 112, 122 122 L58 122 C54 112, 62 98, 62 78 Z" fill="#17131e" opacity="0.88" />
                  <path d="M40 230 C46 158, 66 130, 90 130 C114 130, 134 158, 140 230 Z" fill="url(#cloakGrad)" stroke={rimColor} strokeWidth="1.5" />
                  <path d="M66 144 Q90 162 114 144" fill="none" stroke="#f0d9a8" strokeWidth="1.6" />
                </>
              )}

              {(meta.silhouetteType === 'magistrate' || meta.silhouetteType === 'general' || meta.silhouetteType === 'banker') && (
                <>
                  <path d="M30 230 C36 152, 58 122, 90 122 C122 122, 144 152, 150 230 Z" fill="url(#cloakGrad)" stroke={rimColor} strokeWidth="1.5" />
                  {meta.silhouetteType === 'general' && (
                    <>
                      <rect x="44" y="132" width="22" height="9" rx="4" fill="#d4af6a" />
                      <rect x="114" y="132" width="22" height="9" rx="4" fill="#d4af6a" />
                      <circle cx="108" cy="166" r="6" fill="#d4af6a" opacity="0.85" />
                    </>
                  )}
                  {meta.silhouetteType === 'magistrate' && (
                    <path d="M78 124 L82 164 L98 164 L102 124 Z" fill="#ebe5da" opacity="0.85" />
                  )}
                  {meta.silhouetteType === 'banker' && (
                    <path d="M66 128 L90 176 L114 128" fill="none" stroke="#d4af6a" strokeWidth="2.4" />
                  )}
                </>
              )}

              {(meta.silhouetteType === 'elder' || meta.silhouetteType === 'rogue') && (
                <>
                  <path d="M36 230 C42 154, 62 124, 90 124 C118 124, 138 154, 144 230 Z" fill="url(#cloakGrad)" stroke={rimColor} strokeWidth="1.5" />
                  {meta.silhouetteType === 'elder' && (
                    <path d="M72 92 Q90 116 108 92" fill="none" stroke="#d9d1c2" strokeWidth="4" opacity="0.7" />
                  )}
                </>
              )}

              <text
                x="90"
                y="208"
                textAnchor="middle"
                fill={rimColor}
                fontSize="16"
                fontFamily="Georgia, serif"
                letterSpacing="2"
                opacity="0.92"
              >
                {meta.monogram}
              </text>
            </svg>
          )}
          <div className="portrait-nameplate-inside">
            {meta.name}
            {moodTag ? ` · ${moodTag}` : ''}
          </div>
        </div>
      </div>
    </div>
  );
};
