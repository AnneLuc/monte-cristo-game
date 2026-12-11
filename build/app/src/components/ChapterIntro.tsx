import React from 'react';
import { ChapterData } from '../types/game';

interface Props {
  chapter: ChapterData;
  onStart: () => void;
}

export const ChapterIntro: React.FC<Props> = ({ chapter, onStart }) => {
  return (
    <div
      className="overlay-full"
      onClick={onStart}
      style={{
        background: 'radial-gradient(circle at 50% 40%, rgba(38, 47, 68, 0.94) 0%, #070a12 72%)',
        textAlign: 'center',
        cursor: 'pointer'
      }}
    >
      <div
        style={{
          fontSize: 11,
          letterSpacing: '0.28em',
          color: 'var(--accent-gold)',
          fontFamily: 'Georgia, serif',
          marginBottom: 12
        }}
      >
        {chapter.roman} · {chapter.datePlace}
      </div>

      <div
        style={{
          width: 48,
          height: 1,
          background: 'var(--accent-gold)',
          margin: '0 auto 18px',
          opacity: 0.65
        }}
      />

      <h1
        style={{
          margin: '0 0 16px',
          fontFamily: 'var(--font-serif)',
          fontSize: 25,
          letterSpacing: '0.1em',
          color: 'var(--accent-gold-soft)'
        }}
      >
        {chapter.title}
      </h1>

      <p
        style={{
          maxWidth: 300,
          margin: '0 0 34px',
          fontSize: 13.5,
          lineHeight: 1.8,
          color: '#d4cebf'
        }}
      >
        {chapter.summary}
      </p>

      <button className="primary-btn" style={{ maxWidth: 220 }} onClick={onStart}>
        翻开此幕
      </button>
    </div>
  );
};
