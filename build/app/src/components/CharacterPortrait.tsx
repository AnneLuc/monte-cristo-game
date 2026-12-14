import React, { useEffect, useState } from 'react';
import { INSTALLED_PORTRAITS } from '../data/assets';
import { CHARACTERS } from '../data/characters';
import { CharacterId, Mood } from '../types/game';

interface Props {
  character?: CharacterId;
  mood?: Mood;
  secondaryCharacter?: CharacterId;
  secondaryMood?: Mood;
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

function getRimColor(mood: Mood, fallbackAccent: string): string {
  if (mood === 'shock' || mood === 'tense') return '#d65d63';
  if (mood === 'warm') return '#7cc0d4';
  if (mood === 'triumph') return '#f0d9a8';
  return fallbackAccent;
}

const PortraitCard: React.FC<{
  character: CharacterId;
  mood: Mood;
  role: 'solo' | 'primary' | 'secondary';
}> = ({ character, mood, role }) => {
  const hasInstalledImg = INSTALLED_PORTRAITS.has(character);
  const [imgAvailable, setImgAvailable] = useState(hasInstalledImg);

  useEffect(() => {
    setImgAvailable(INSTALLED_PORTRAITS.has(character));
  }, [character]);

  const meta = CHARACTERS[character];
  if (!meta) return null;

  const moodTag = MOOD_LABELS[mood];
  const rimColor = getRimColor(mood, meta.accentColor);
  const portraitSrc = `./assets/portraits/${character}.jpg`;
  const isSecondary = role === 'secondary';

  return (
    <div
      className={`portrait-card portrait-role-${role}`}
      key={`${role}-${character}`}
    >
      <div
        className={`portrait-medallion ${isSecondary ? 'secondary-medallion' : ''}`}
        style={{
          background: `radial-gradient(circle at 50% 28%, ${rimColor}33 0%, ${meta.cloakColor} 65%, #090d16 100%)`,
          borderColor: isSecondary ? `${rimColor}66` : `${rimColor}cc`,
          boxShadow: isSecondary
            ? '0 14px 32px rgba(0, 0, 0, 0.6)'
            : `0 22px 48px rgba(0, 0, 0, 0.72), 0 0 34px ${rimColor}38, inset 0 0 0 2px rgba(240, 217, 168, 0.25)`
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
                filter: isSecondary
                  ? `${MOOD_FILTER[mood]} brightness(0.68) saturate(0.78)`
                  : MOOD_FILTER[mood],
                transition: 'filter 0.35s ease'
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'radial-gradient(circle at 50% 38%, rgba(0,0,0,0) 45%, rgba(8,11,18,0.68) 100%)',
                pointerEvents: 'none'
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 5,
                borderRadius: isSecondary ? '66px 66px 15px 15px' : '86px 86px 19px 19px',
                border: `1px solid ${rimColor}55`,
                pointerEvents: 'none'
              }}
            />
          </>
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: rimColor,
              fontFamily: 'Georgia, serif',
              fontSize: 22
            }}
          >
            {meta.monogram}
          </div>
        )}

        <div className="portrait-nameplate-inside" style={isSecondary ? { fontSize: 10, padding: '3px 6px' } : undefined}>
          {meta.name}
          {moodTag && !isSecondary ? ` · ${moodTag}` : ''}
        </div>
      </div>
    </div>
  );
};

export const CharacterPortrait: React.FC<Props> = ({
  character = 'none',
  mood = 'neutral',
  secondaryCharacter,
  secondaryMood = 'neutral',
  compact = false
}) => {
  if (!character || character === 'none') return null;

  const showDual =
    !compact &&
    Boolean(secondaryCharacter && secondaryCharacter !== 'none' && secondaryCharacter !== character);

  return (
    <div className={`portrait-layer ${compact ? 'compact' : ''} ${showDual ? 'dual' : ''}`}>
      {showDual && secondaryCharacter && (
        <PortraitCard character={secondaryCharacter} mood={secondaryMood} role="secondary" />
      )}
      <PortraitCard character={character} mood={mood} role={showDual ? 'primary' : 'solo'} />
    </div>
  );
};
