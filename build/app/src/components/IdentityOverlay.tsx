import React from 'react';
import { IDENTITIES } from '../data/identities';
import { IdentityId } from '../types/game';

interface Props {
  identity: IdentityId;
  subtitle: string;
  quote: string;
  onContinue: () => void;
}

export const IdentityOverlay: React.FC<Props> = ({ identity, subtitle, quote, onContinue }) => {
  const meta = IDENTITIES[identity];

  return (
    <div
      className="overlay-full"
      onClick={onContinue}
      style={{
        background: `radial-gradient(circle at 50% 38%, ${meta.glowColor} 0%, rgba(7, 10, 18, 0.97) 68%)`,
        cursor: 'pointer',
        textAlign: 'center'
      }}
    >
      <div
        style={{
          fontSize: 11,
          letterSpacing: '0.24em',
          color: meta.accentColor,
          marginBottom: 18,
          fontFamily: 'Georgia, serif'
        }}
      >
        IDENTITY SHIFT · {meta.latinMotto}
      </div>

      <div
        style={{
          width: 110,
          height: 110,
          borderRadius: '50%',
          border: `2px solid ${meta.accentColor}`,
          boxShadow: `0 0 38px ${meta.glowColor}, inset 0 0 20px ${meta.glowColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 44,
          marginBottom: 20,
          background: 'rgba(11, 16, 27, 0.8)'
        }}
      >
        {meta.emblem}
      </div>

      <div
        style={{
          fontSize: 12,
          color: 'var(--text-muted)',
          letterSpacing: '0.12em',
          marginBottom: 6
        }}
      >
        {subtitle}
      </div>

      <h2
        style={{
          margin: '0 0 18px',
          fontFamily: 'var(--font-serif)',
          fontSize: 26,
          color: 'var(--accent-gold-soft)',
          letterSpacing: '0.1em'
        }}
      >
        {meta.name}
      </h2>

      <p
        style={{
          maxWidth: 300,
          margin: '0 0 32px',
          fontSize: 14,
          lineHeight: 1.8,
          color: '#e5dfd3',
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic'
        }}
      >
        {quote}
      </p>

      <button className="primary-btn" style={{ maxWidth: 230 }} onClick={onContinue}>
        以此身份入局
      </button>
    </div>
  );
};
