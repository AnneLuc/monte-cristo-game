import React, { useEffect, useRef, useState } from 'react';

interface Props {
  speaker?: string;
  text: string;
  narration?: boolean;
  clueCount: number;
  highlightClues?: boolean;
  autoPlay: boolean;
  onToggleAuto: () => void;
  onOpenClues: () => void;
  onOpenLog: () => void;
  onNext: () => void;
}

export const DialogueBox: React.FC<Props> = ({
  speaker,
  text,
  narration,
  clueCount,
  highlightClues,
  autoPlay,
  onToggleAuto,
  onOpenClues,
  onOpenLog,
  onNext
}) => {
  const [displayedLen, setDisplayedLen] = useState(0);
  const done = displayedLen >= text.length;
  const autoTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplayedLen(0);
  }, [text]);

  useEffect(() => {
    if (done) return;
    const timer = window.setTimeout(() => {
      setDisplayedLen((n) => Math.min(text.length, n + 2));
    }, 24);
    return () => window.clearTimeout(timer);
  }, [displayedLen, text, done]);

  useEffect(() => {
    if (autoTimerRef.current) window.clearTimeout(autoTimerRef.current);
    if (autoPlay && done) {
      autoTimerRef.current = window.setTimeout(() => {
        onNext();
      }, 1500);
    }
    return () => {
      if (autoTimerRef.current) window.clearTimeout(autoTimerRef.current);
    };
  }, [autoPlay, done, onNext]);

  const handleBoxClick = () => {
    if (!done) {
      setDisplayedLen(text.length);
      return;
    }
    onNext();
  };

  return (
    <div className="dialogue-zone">
      <div className="dialogue-box" onClick={handleBoxClick}>
        <div className="speaker-row">
          <span className={`speaker-name ${narration ? 'narration' : ''}`}>
            {narration ? '— 叙事旁白 —' : speaker ?? ''}
          </span>
          <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
            {done ? '轻触继续' : '点击快显'}
          </span>
        </div>

        <div className={`dialogue-text ${narration ? 'narration' : ''}`}>
          {text.slice(0, displayedLen)}
          {!done && <span style={{ color: 'var(--accent-gold)', marginLeft: 2 }}>▍</span>}
        </div>

        <div className="dialogue-footer" onClick={(e) => e.stopPropagation()}>
          <div className="toolbar-group">
            <button
              className={`tool-pill ${highlightClues ? 'highlight' : ''}`}
              onClick={onOpenClues}
            >
              📜 密档手札 ({clueCount})
            </button>
            <button className="tool-pill" onClick={onOpenLog}>
              回看
            </button>
            <button className={`tool-pill ${autoPlay ? 'active' : ''}`} onClick={onToggleAuto}>
              {autoPlay ? '自动中' : '自动'}
            </button>
          </div>
          <span className="continue-caret" onClick={handleBoxClick}>
            {done ? '▼' : '···'}
          </span>
        </div>
      </div>
    </div>
  );
};
