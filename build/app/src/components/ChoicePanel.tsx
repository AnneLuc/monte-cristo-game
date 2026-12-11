import React, { useEffect, useRef, useState } from 'react';
import { IDENTITIES } from '../data/identities';
import { SoundEngine } from '../audio/soundEngine';
import { ChoiceOption } from '../types/game';

interface Props {
  prompt: string;
  timedSeconds?: number;
  defaultOptionIndex?: number;
  isMaskChoice?: boolean;
  isMultiInquiry?: boolean;
  flags: Record<string, boolean>;
  options: ChoiceOption[];
  onSelect: (opt: ChoiceOption) => void;
}

export const ChoicePanel: React.FC<Props> = ({
  prompt,
  timedSeconds,
  defaultOptionIndex = 0,
  isMaskChoice,
  isMultiInquiry,
  flags,
  options,
  onSelect
}) => {
  const [remainingMs, setRemainingMs] = useState<number>((timedSeconds ?? 0) * 1000);
  const firedRef = useRef(false);
  const lastSecRef = useRef<number>(timedSeconds ?? 0);

  useEffect(() => {
    firedRef.current = false;
    setRemainingMs((timedSeconds ?? 0) * 1000);
    lastSecRef.current = timedSeconds ?? 0;
  }, [prompt, timedSeconds]);

  useEffect(() => {
    if (!timedSeconds || timedSeconds <= 0) return;
    const start = Date.now();
    const total = timedSeconds * 1000;

    const id = window.setInterval(() => {
      const left = Math.max(0, total - (Date.now() - start));
      setRemainingMs(left);
      const sec = Math.ceil(left / 1000);
      if (sec < lastSecRef.current && sec > 0 && sec <= 6) {
        SoundEngine.play('tick');
      }
      lastSecRef.current = sec;

      if (left <= 0 && !firedRef.current) {
        firedRef.current = true;
        window.clearInterval(id);
        const fallback = options[defaultOptionIndex] ?? options[0];
        if (fallback) onSelect(fallback);
      }
    }, 100);

    return () => window.clearInterval(id);
  }, [timedSeconds, defaultOptionIndex, options, onSelect]);

  const pct = timedSeconds ? Math.max(0, (remainingMs / (timedSeconds * 1000)) * 100) : 0;
  const secDisplay = Math.ceil(remainingMs / 1000);
  const urgent = Boolean(timedSeconds && remainingMs <= 6000);

  return (
    <>
      {urgent && <div className="fx-vignette-danger" />}
      <div className="choice-panel">
        {timedSeconds && timedSeconds > 0 && (
          <div className="timer-bar-wrap" style={{ padding: 0 }}>
            <div className={`timer-label-row ${urgent ? 'urgent' : ''}`}>
              <span>⏳ 限时抉择（从容阅题，请于倒计时结束前落子）</span>
              <span>剩余 {secDisplay} 秒</span>
            </div>
            <div className="timer-track">
              <div className={`timer-fill ${urgent ? 'urgent' : ''}`} style={{ width: `${pct}%` }} />
            </div>
          </div>
        )}

        <div className="choice-prompt-card">
          {isMaskChoice && (
            <span
              style={{
                display: 'inline-block',
                fontSize: 10,
                padding: '1px 7px',
                borderRadius: 999,
                border: '1px solid rgba(212,175,106,0.5)',
                marginRight: 6,
                color: 'var(--accent-gold)'
              }}
            >
              易容面具抉择
            </span>
          )}
          {isMultiInquiry && (
            <span
              style={{
                display: 'inline-block',
                fontSize: 10,
                padding: '1px 7px',
                borderRadius: 999,
                border: '1px solid rgba(118, 181, 197, 0.55)',
                background: 'rgba(86, 154, 176, 0.14)',
                marginRight: 6,
                color: '#9ad6e8'
              }}
            >
              🔍 自由盘问 · 可逐项多问
            </span>
          )}
          {prompt}
        </div>

        {options.map((opt, idx) => {
          const maskMeta = opt.maskIdentity ? IDENTITIES[opt.maskIdentity] : null;
          const visited = Boolean(opt.visitedFlag && flags[opt.visitedFlag]);
          const locked = Boolean(
            opt.requireAnyFlag &&
              opt.requireAnyFlag.length > 0 &&
              !opt.requireAnyFlag.some((f) => flags[f])
          );
          if (locked) return null;
          const romans = ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ'];

          return (
            <button
              key={opt.id}
              className="choice-btn"
              style={
                opt.isExitOption
                  ? {
                      borderColor: 'var(--accent-gold-soft)',
                      borderLeftColor: '#fff0cc',
                      background:
                        'linear-gradient(135deg, rgba(212, 175, 106, 0.26) 0%, rgba(32, 24, 15, 0.96) 100%)'
                    }
                  : visited
                  ? { opacity: 0.62, borderColor: 'rgba(212, 175, 106, 0.2)', borderLeftColor: '#569ab0' }
                  : undefined
              }
              onClick={() => {
                if (firedRef.current) return;
                firedRef.current = true;
                onSelect(opt);
              }}
            >
              <div className="choice-row-layout">
                <div className="choice-roman-badge">
                  <span>{opt.isExitOption ? '→' : romans[idx] ?? idx + 1}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="choice-btn-title">
                    {maskMeta && <span style={{ marginRight: 5 }}>{maskMeta.emblem}</span>}
                    {opt.label}
                  </div>
                  {(opt.sublabel || visited) && (
                    <div className="choice-btn-meta">
                      <span className="choice-stance-tag">{opt.sublabel ?? ''}</span>
                      {visited && (
                        <span
                          style={{
                            flexShrink: 0,
                            fontSize: 10,
                            padding: '1px 6px',
                            borderRadius: 999,
                            background: 'rgba(86, 154, 176, 0.2)',
                            border: '1px solid rgba(118, 181, 197, 0.45)',
                            color: '#9ad6e8'
                          }}
                        >
                          ✓ 已问过
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
};
