import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SoundEngine } from '../audio/soundEngine';
import { PlatformAdapter } from '../platform/adapter';
import { MinigameConfig, StatDelta } from '../types/game';

interface Props {
  config: MinigameConfig;
  onComplete: (result: { perfect: boolean; achievementId?: string; statDelta?: StatDelta; setFlag?: string }) => void;
}

export const MinigameOverlay: React.FC<Props> = ({ config, onComplete }) => {
  if (config.kind === 'dig_stealth') {
    return <DigStealthGame config={config} onComplete={onComplete} />;
  }
  if (config.kind === 'clue_board') {
    return <ClueBoardGame config={config} onComplete={onComplete} />;
  }
  if (config.kind === 'spot_contradiction') {
    return <SpotContradictionGame config={config} onComplete={onComplete} />;
  }
  if (config.kind === 'telegraph_puzzle') {
    return <TelegraphPuzzleGame config={config} onComplete={onComplete} />;
  }
  if (config.kind === 'market_trade') {
    return <MarketTradeGame config={config} onComplete={onComplete} />;
  }
  return <TreasureHuntGame config={config} onComplete={onComplete} />;
};

/* =========================================================
 * 小游戏 1：伊夫堡“听声掘墙”（长按挖掘 + 狱卒巡逻松手屏息）
 * ========================================================= */
const DigStealthGame: React.FC<{
  config: Extract<MinigameConfig, { kind: 'dig_stealth' }>;
  onComplete: (r: { perfect: boolean; achievementId?: string }) => void;
}> = ({ config, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [digging, setDigging] = useState(false);
  const [guardPhase, setGuardPhase] = useState<'safe' | 'warning' | 'inspect'>('safe');
  const [caughtCount, setCaughtCount] = useState(0);
  const [banner, setBanner] = useState('夜深人静，长按下方石砖开始掘墙…');
  const [finished, setFinished] = useState(false);

  const diggingRef = useRef(false);
  const phaseRef = useRef<'safe' | 'warning' | 'inspect'>('safe');
  const finishedRef = useRef(false);

  useEffect(() => {
    diggingRef.current = digging;
  }, [digging]);

  useEffect(() => {
    phaseRef.current = guardPhase;
  }, [guardPhase]);

  // Guard patrol cycle
  useEffect(() => {
    let active = true;
    let timer = 0;

    const scheduleSafe = () => {
      if (!active || finishedRef.current) return;
      setGuardPhase('safe');
      setBanner('走廊寂静无声，可以放心掘墙！');
      timer = window.setTimeout(() => {
        if (!active || finishedRef.current) return;
        setGuardPhase('warning');
        setBanner('⚠ 铁门外传来靴声——快松手装睡！');
        SoundEngine.play('tick');
        PlatformAdapter.vibrate('light');
        timer = window.setTimeout(() => {
          if (!active || finishedRef.current) return;
          setGuardPhase('inspect');
          setBanner('🔦 狱卒提灯贴窗巡视中！千万别动！');
          timer = window.setTimeout(scheduleSafe, 2100);
        }, 1350);
      }, 2400 + Math.random() * 1400);
    };

    scheduleSafe();
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  // Digging tick
  useEffect(() => {
    const id = window.setInterval(() => {
      if (finishedRef.current) return;
      if (!diggingRef.current) return;

      if (phaseRef.current === 'inspect') {
        // Caught!
        diggingRef.current = false;
        setDigging(false);
        setCaughtCount((c) => c + 1);
        SoundEngine.play('present_fail');
        PlatformAdapter.vibrate('heavy');
        setBanner('❗ 铁片擦石声惊动了狱卒！被迫停手掩埋碎石 (-15%)');
        setProgress((p) => Math.max(0, p - 15));
        return;
      }

      setProgress((prev) => {
        const next = Math.min(100, prev + 3.4);
        if (Math.floor(next) % 10 === 0) SoundEngine.play('tap');
        if (next >= 100 && !finishedRef.current) {
          finishedRef.current = true;
          setFinished(true);
          setDigging(false);
          SoundEngine.play('present_ok');
          PlatformAdapter.vibrate('medium');
          setBanner('✓ 石块骤然松动！一道暖光从 27 号囚室透了过来！');
        }
        return next;
      });
    }, 90);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="overlay-full">
      <div
        className="clue-item"
        style={{
          width: '100%',
          maxWidth: 350,
          padding: '18px 16px',
          background: 'rgba(14, 20, 32, 0.96)',
          borderColor: guardPhase === 'inspect' ? '#e05a61' : 'var(--accent-gold)',
          boxShadow: guardPhase === 'inspect' ? '0 0 32px rgba(224,90,97,0.45)' : '0 16px 40px rgba(0,0,0,0.7)',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 10, letterSpacing: '0.2em', color: 'var(--accent-gold)' }}>
            INTERACTIVE STEALTH · 潜行小交互
          </div>
          <h3 style={{ margin: '4px 0', fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--accent-gold-soft)' }}>
            {config.title}
          </h3>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{config.subtitle}</div>
        </div>

        {/* Guard status lamp */}
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 10,
            marginBottom: 14,
            textAlign: 'center',
            fontSize: 13,
            fontWeight: 600,
            background:
              guardPhase === 'inspect'
                ? 'rgba(184, 59, 67, 0.3)'
                : guardPhase === 'warning'
                ? 'rgba(224, 168, 92, 0.25)'
                : 'rgba(86, 154, 176, 0.18)',
            border: `1px solid ${
              guardPhase === 'inspect' ? '#e6636a' : guardPhase === 'warning' ? '#e6b25c' : '#5da3bd'
            }`,
            color: '#fff4e6'
          }}
        >
          {banner}
        </div>

        {/* Stone wall progress bar */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5, color: 'var(--accent-gold-soft)' }}>
            <span>石壁凿通进度</span>
            <strong>{Math.round(progress)}%</strong>
          </div>
          <div className="timer-track" style={{ height: 10 }}>
            <div
              className="timer-fill"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #5da3bd 0%, #d4af6a 100%)'
              }}
            />
          </div>
        </div>

        {!finished ? (
          <button
            className="primary-btn"
            style={{
              padding: '18px 16px',
              fontSize: 15,
              background: digging
                ? 'linear-gradient(135deg, #f0d9a8 0%, #c99443 100%)'
                : 'linear-gradient(135deg, #27344f 0%, #172033 100%)',
              color: digging ? '#141724' : '#f4efe6',
              borderColor: digging ? '#fff2d2' : 'var(--accent-gold)',
              touchAction: 'none'
            }}
            onPointerDown={(e) => {
              e.preventDefault();
              setDigging(true);
            }}
            onPointerUp={() => setDigging(false)}
            onPointerLeave={() => setDigging(false)}
            onPointerCancel={() => setDigging(false)}
          >
            {digging ? '⛏ 正在撬动石缝…（听见脚步立刻松手！）' : '✊ 按住此处持续掘墙（松手屏息装睡）'}
          </button>
        ) : (
          <button
            className="primary-btn"
            onClick={() => onComplete({ perfect: caughtCount === 0, achievementId: config.achievementId })}
          >
            移开松动石块，进入 27 号囚室 →
          </button>
        )}

        <div style={{ marginTop: 10, fontSize: 11, color: 'var(--text-muted)', textAlign: 'center' }}>
          {config.instruction} {caughtCount > 0 ? `（惊动狱卒 ${caughtCount} 次）` : '（目前零惊动）'}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
 * 小游戏 2：真实猩红连线侦探案卷板（油画圆头像 + SVG红线 + 等高羊皮纸证条）
 * ========================================================= */
const SUSPECT_PORTRAIT_MAP: Record<string, string> = {
  p_danglars: './assets/portraits/danglars.jpg',
  p_fernand: './assets/portraits/fernand.jpg',
  p_villefort: './assets/portraits/villefort.jpg',
  p_cade: './assets/portraits/caderousse.jpg'
};

const ROW_HEIGHT = 64;
const ROW_GAP = 10;

const ClueBoardGame: React.FC<{
  config: Extract<MinigameConfig, { kind: 'clue_board' }>;
  onComplete: (r: { perfect: boolean; achievementId?: string }) => void;
}> = ({ config, onComplete }) => {
  const rightItems = useMemo(() => {
    const arr = config.pairs.map((p) => ({ id: p.rightId, label: p.rightLabel }));
    return [arr[2], arr[0], arr[3], arr[1]].filter(Boolean);
  }, [config.pairs]);

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [hintMsg, setHintMsg] = useState('点击左侧【人物油画卡片】，再点击右侧【对应罪证纸条】拉起侦探红线。');

  const allDone = matched.length === config.pairs.length;
  const totalHeight = config.pairs.length * ROW_HEIGHT + (config.pairs.length - 1) * ROW_GAP;

  const handleRightClick = (rightId: string) => {
    if (!selectedLeft) {
      setHintMsg('请先点选左侧的一位涉案人物头像。');
      return;
    }
    const pair = config.pairs.find((p) => p.leftId === selectedLeft);
    if (pair && pair.rightId === rightId) {
      SoundEngine.play('present_ok');
      PlatformAdapter.vibrate('light');
      setMatched((prev) => [...prev, pair.leftId]);
      setSelectedLeft(null);
      setHintMsg(`✓ 红线钉牢！${pair.leftLabel} — ${pair.rightLabel}`);
    } else {
      SoundEngine.play('present_fail');
      PlatformAdapter.vibrate('medium');
      setMistakes((m) => m + 1);
      setHintMsg('✗ 线索尚未吻合，再对照序幕与两轮指证的真相试试！');
    }
  };

  return (
    <div className="overlay-full" style={{ padding: '14px 12px' }}>
      <div
        style={{
          width: '100%',
          maxWidth: 372,
          padding: '16px 13px 15px',
          borderRadius: 16,
          background:
            'radial-gradient(circle at 50% 0%, #2a2118 0%, #17120e 58%, #0e0c0b 100%)',
          border: '2px solid #8a6c40',
          boxShadow: '0 22px 54px rgba(0,0,0,0.82), inset 0 0 0 1px rgba(240,217,168,0.18)'
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 10 }}>
          <div style={{ fontSize: 10, letterSpacing: '0.22em', color: '#c9a66b', fontFamily: 'Georgia, serif' }}>
            CASE DOSSIER · 侦探红线卷宗板
          </div>
          <h3 style={{ margin: '4px 0 3px', fontFamily: 'var(--font-serif)', fontSize: 19, color: '#f7e6c4' }}>
            {config.title}
          </h3>
          <div style={{ fontSize: 11.5, color: '#b5a690' }}>{config.subtitle}</div>
        </div>

        {/* Status ribbon */}
        <div
          style={{
            fontSize: 11.5,
            lineHeight: 1.45,
            padding: '7px 10px',
            borderRadius: 8,
            background: 'rgba(212, 175, 106, 0.12)',
            border: '1px solid rgba(212, 175, 106, 0.3)',
            color: '#f2dfb8',
            marginBottom: 12,
            textAlign: 'center'
          }}
        >
          {hintMsg}
        </div>

        {/* Aligned 3-column board: Suspects | Real SVG Crimson Strings | Parchment Clues */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '124px 36px 1fr',
            alignItems: 'stretch',
            marginBottom: 14
          }}
        >
          {/* Left column: Portraits */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: ROW_GAP }}>
            {config.pairs.map((p) => {
              const isMatched = matched.includes(p.leftId);
              const isSelected = selectedLeft === p.leftId;
              const imgSrc = p.avatarId
                ? `./assets/portraits/${p.avatarId}.jpg`
                : SUSPECT_PORTRAIT_MAP[p.leftId];
              const shortName = p.leftLabel.split('·').pop()?.trim() ?? p.leftLabel;
              const roleTitle = p.leftMeta ?? (p.leftLabel.includes('·') ? p.leftLabel.split('·')[0].trim() : '');
              return (
                <button
                  key={p.leftId}
                  type="button"
                  disabled={isMatched}
                  onClick={() => {
                    SoundEngine.play('tap');
                    setSelectedLeft(p.leftId);
                  }}
                  style={{
                    height: ROW_HEIGHT,
                    borderRadius: 10,
                    padding: '6px 7px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                    textAlign: 'left',
                    cursor: isMatched ? 'default' : 'pointer',
                    background: isMatched
                      ? 'linear-gradient(135deg, rgba(112, 32, 38, 0.42) 0%, rgba(36, 20, 22, 0.9) 100%)'
                      : isSelected
                      ? 'linear-gradient(135deg, rgba(212, 175, 106, 0.3) 0%, rgba(44, 34, 22, 0.95) 100%)'
                      : 'linear-gradient(135deg, rgba(35, 30, 26, 0.96) 0%, rgba(22, 19, 17, 0.96) 100%)',
                    border: `1.5px solid ${
                      isMatched ? '#c94c54' : isSelected ? '#ffe7b3' : 'rgba(186, 150, 96, 0.42)'
                    }`,
                    boxShadow: isSelected ? '0 0 14px rgba(240,217,168,0.35)' : '0 4px 10px rgba(0,0,0,0.4)'
                  }}
                >
                  {imgSrc && (
                    <img
                      src={imgSrc}
                      alt={shortName}
                      style={{
                        width: 36,
                        height: 44,
                        borderRadius: '18px 18px 6px 6px',
                        objectFit: 'cover',
                        objectPosition: 'center top',
                        border: `1px solid ${isMatched ? '#e0636b' : '#c7a468'}`,
                        flexShrink: 0
                      }}
                    />
                  )}
                  <div style={{ minWidth: 0 }}>
                    {roleTitle && (
                      <div style={{ fontSize: 9.5, color: '#b59c78', lineHeight: 1.2 }}>{roleTitle}</div>
                    )}
                    <div
                      style={{
                        fontSize: 12.5,
                        fontWeight: 700,
                        fontFamily: 'var(--font-serif)',
                        color: isMatched ? '#ffccd0' : '#f5ebd6',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {shortName}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Middle SVG Red Detective String Channel */}
          <svg
            width="36"
            height={totalHeight}
            viewBox={`0 0 36 ${totalHeight}`}
            style={{ overflow: 'visible', display: 'block' }}
          >
            {/* Unmatched brass pin dots */}
            {config.pairs.map((p, idx) => {
              const y = idx * (ROW_HEIGHT + ROW_GAP) + ROW_HEIGHT / 2;
              const isMatched = matched.includes(p.leftId);
              const isSelected = selectedLeft === p.leftId;
              return (
                <circle
                  key={`lp-${idx}`}
                  cx={3}
                  cy={y}
                  r={isSelected ? 4.5 : 3.2}
                  fill={isMatched ? '#d9414a' : isSelected ? '#ffe7b3' : '#8a7250'}
                />
              );
            })}
            {rightItems.map((r, idx) => {
              const y = idx * (ROW_HEIGHT + ROW_GAP) + ROW_HEIGHT / 2;
              const owner = config.pairs.find((p) => p.rightId === r.id);
              const isMatched = Boolean(owner && matched.includes(owner.leftId));
              return (
                <circle
                  key={`rp-${idx}`}
                  cx={33}
                  cy={y}
                  r={3.2}
                  fill={isMatched ? '#d9414a' : '#8a7250'}
                />
              );
            })}

            {/* Drawn crimson Bezier strings for matched pairs */}
            {matched.map((leftId) => {
              const leftIdx = config.pairs.findIndex((p) => p.leftId === leftId);
              const pair = config.pairs[leftIdx];
              const rightIdx = rightItems.findIndex((r) => r.id === pair.rightId);
              if (leftIdx < 0 || rightIdx < 0) return null;
              const y1 = leftIdx * (ROW_HEIGHT + ROW_GAP) + ROW_HEIGHT / 2;
              const y2 = rightIdx * (ROW_HEIGHT + ROW_GAP) + ROW_HEIGHT / 2;
              return (
                <g key={`str-${leftId}`}>
                  <path
                    d={`M 3 ${y1} C 18 ${y1}, 18 ${y2}, 33 ${y2}`}
                    fill="none"
                    stroke="rgba(217, 65, 74, 0.35)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M 3 ${y1} C 18 ${y1}, 18 ${y2}, 33 ${y2}`}
                    fill="none"
                    stroke="#e24d56"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </g>
              );
            })}
          </svg>

          {/* Right column: Aged parchment clue slips */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: ROW_GAP }}>
            {rightItems.map((r) => {
              const owner = config.pairs.find((p) => p.rightId === r.id);
              const isMatched = Boolean(owner && matched.includes(owner.leftId));
              return (
                <button
                  key={r.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleRightClick(r.id)}
                  style={{
                    height: ROW_HEIGHT,
                    borderRadius: 9,
                    padding: '6px 9px',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    cursor: isMatched ? 'default' : 'pointer',
                    background: isMatched
                      ? 'linear-gradient(135deg, #f3e5c8 0%, #e1cb9e 100%)'
                      : 'linear-gradient(135deg, #e8dbc0 0%, #d4c09b 100%)',
                    color: '#241a12',
                    border: `1.5px solid ${isMatched ? '#c94c54' : '#9c7f52'}`,
                    boxShadow: isMatched
                      ? '0 0 12px rgba(217, 65, 74, 0.3)'
                      : '0 4px 10px rgba(0,0,0,0.35)',
                    fontFamily: 'var(--font-serif)',
                    fontSize: 12,
                    lineHeight: 1.42,
                    fontWeight: isMatched ? 700 : 500
                  }}
                >
                  <span>
                    {isMatched && <span style={{ color: '#b52a32', marginRight: 4 }}>📌</span>}
                    {r.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          className="primary-btn"
          disabled={!allDone}
          style={{ opacity: allDone ? 1 : 0.45 }}
          onClick={() => onComplete({ perfect: mistakes === 0, achievementId: config.achievementId })}
        >
          {allDone ? '红线全数钉牢！将真相刻入密档 →' : `已连线罪证 ${matched.length} / ${config.pairs.length}`}
        </button>
      </div>
    </div>
  );
};

/* =========================================================
 * 小游戏 3：证词点词找破绽（直接点击对手台词里的致命漏洞）
 * ========================================================= */
const SpotContradictionGame: React.FC<{
  config: Extract<MinigameConfig, { kind: 'spot_contradiction' }>;
  onComplete: (r: { perfect: boolean; achievementId?: string }) => void;
}> = ({ config, onComplete }) => {
  const [found, setFound] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState(config.hint);

  const handleSegmentTap = (seg: { id: string; text: string; isLie?: boolean; wrongReason?: string }) => {
    if (found) return;
    if (seg.isLie) {
      SoundEngine.play('present_ok');
      PlatformAdapter.vibrate('heavy');
      setFound(true);
      setFeedback(`⚡ 击破破绽！${config.successLine}`);
    } else {
      SoundEngine.play('present_fail');
      PlatformAdapter.vibrate('light');
      setMistakes((m) => m + 1);
      setFeedback(seg.wrongReason ?? '这句表面上看不出破绽，请再仔细点选他露馅的关键字句！');
    }
  };

  return (
    <div className="overlay-full">
      <div
        className="clue-item"
        style={{
          width: '100%',
          maxWidth: 360,
          padding: '18px 15px',
          background: 'rgba(15, 20, 34, 0.97)',
          borderColor: found ? '#f0d9a8' : '#d65d63'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 10, letterSpacing: '0.2em', color: '#ff9ca2' }}>
            SPOT THE FLAW · 证词点词破谎
          </div>
          <h3 style={{ margin: '4px 0', fontFamily: 'var(--font-serif)', fontSize: 19, color: 'var(--accent-gold-soft)' }}>
            {config.title}
          </h3>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            直接点击下方【{config.speaker}】证词中自相矛盾的语句！
          </div>
        </div>

        {/* Interactive testimony box */}
        <div
          style={{
            background: 'linear-gradient(180deg, #f3e8d2 0%, #e5d4b3 100%)',
            color: '#221a14',
            borderRadius: 12,
            padding: '14px 13px',
            border: '2px solid #9c7e51',
            lineHeight: 2.0,
            fontSize: 14.5,
            fontFamily: 'var(--font-serif)',
            marginBottom: 12
          }}
        >
          <div style={{ fontSize: 11, color: '#6b5338', marginBottom: 6, fontWeight: 700 }}>
            【{config.speaker} 当众证言】
          </div>
          <div>
            “
            {config.segments.map((seg) => (
              <button
                key={seg.id}
                type="button"
                onClick={() => handleSegmentTap(seg)}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  padding: '6px 9px',
                  margin: '5px 0',
                  borderRadius: 7,
                  fontFamily: 'var(--font-serif)',
                  fontSize: 14,
                  lineHeight: 1.6,
                  color: '#221a14',
                  cursor: found ? 'default' : 'pointer',
                  background:
                    found && seg.isLie
                      ? 'rgba(184, 59, 67, 0.25)'
                      : 'rgba(140, 100, 32, 0.12)',
                  border:
                    found && seg.isLie
                      ? '1.5px solid #a82029'
                      : '1px dashed rgba(110, 75, 30, 0.45)',
                  fontWeight: found && seg.isLie ? 700 : 400
                }}
              >
                {seg.text}
              </button>
            ))}
            ”
          </div>
        </div>

        <div
          style={{
            fontSize: 12.5,
            lineHeight: 1.55,
            padding: '9px 11px',
            borderRadius: 10,
            marginBottom: 14,
            background: found ? 'rgba(212, 175, 106, 0.2)' : 'rgba(184, 59, 67, 0.16)',
            border: `1px solid ${found ? 'var(--accent-gold)' : 'rgba(214,93,99,0.5)'}`,
            color: found ? '#fff2d1' : '#ffd5d8'
          }}
        >
          {feedback}
        </div>

        <button
          className="primary-btn"
          disabled={!found}
          style={{ opacity: found ? 1 : 0.45 }}
          onClick={() => onComplete({ perfect: mistakes === 0, achievementId: config.achievementId })}
        >
          {found ? '趁势追击，当众拆穿 →' : '请点击证词中的破绽词句'}
        </button>
      </div>
    </div>
  );
};

/* =========================================================
 * 小游戏 4：亲手调校法国查普光学信号塔三臂密码
 * ========================================================= */
const ARM_LABELS = ['平举 (0°)', '上斜 (45°)', '竖直 (90°)', '下斜 (135°)'];
const ARM_ANGLES = [0, -45, -90, 45];

const TelegraphPuzzleGame: React.FC<{
  config: Extract<MinigameConfig, { kind: 'telegraph_puzzle' }>;
  onComplete: (r: { perfect: boolean; achievementId?: string }) => void;
}> = ({ config, onComplete }) => {
  const [arms, setArms] = useState<[number, number, number]>([0, 0, 0]);
  const [sent, setSent] = useState(false);

  const matched =
    arms[0] === config.targetCode[0] &&
    arms[1] === config.targetCode[1] &&
    arms[2] === config.targetCode[2];

  const cycleArm = (idx: 0 | 1 | 2) => {
    if (sent) return;
    SoundEngine.play('telegraph');
    PlatformAdapter.vibrate('light');
    setArms((prev) => {
      const next: [number, number, number] = [...prev] as [number, number, number];
      next[idx] = (next[idx] + 1) % 4;
      return next;
    });
  };

  return (
    <div className="overlay-full">
      <div
        className="clue-item"
        style={{
          width: '100%',
          maxWidth: 360,
          padding: '16px 14px',
          background: 'rgba(15, 21, 35, 0.97)',
          borderColor: matched ? '#7cc4d9' : 'var(--accent-gold)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 10 }}>
          <div style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--accent-gold)' }}>
            CHAPPE TELEGRAPH · 光学信号塔调校
          </div>
          <h3 style={{ margin: '4px 0', fontFamily: 'var(--font-serif)', fontSize: 18, color: 'var(--accent-gold-soft)' }}>
            {config.title}
          </h3>
          <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{config.subtitle}</div>
        </div>

        {/* SVG Optical Telegraph Tower */}
        <div
          style={{
            background: 'radial-gradient(circle at 50% 35%, #23334c 0%, #0d1320 85%)',
            borderRadius: 12,
            border: '1px solid rgba(212,175,106,0.32)',
            padding: '10px 8px',
            marginBottom: 12
          }}
        >
          <svg viewBox="0 0 280 150" style={{ width: '100%', height: 130, display: 'block' }}>
            {/* Tower mast */}
            <rect x="135" y="60" width="10" height="82" fill="#7a6042" />
            <polygon points="116,142 164,142 152,126 128,126" fill="#4e3d2a" />
            {/* Center regulator beam */}
            <g transform={`translate(140, 66) rotate(${ARM_ANGLES[arms[1]]})`}>
              <rect x="-58" y="-5" width="116" height="10" rx="3" fill={arms[1] === config.targetCode[1] ? '#7cc4d9' : '#d4af6a'} />
              <circle cx="0" cy="0" r="6" fill="#182032" stroke="#f0d9a8" strokeWidth="2" />
            </g>
            {/* Left indicator arm */}
            <g transform={`translate(82, 66) rotate(${ARM_ANGLES[arms[0]]})`}>
              <rect x="-4" y="-36" width="8" height="40" rx="3" fill={arms[0] === config.targetCode[0] ? '#7cc4d9' : '#e08956'} />
              <circle cx="0" cy="0" r="5" fill="#fff2d2" />
            </g>
            {/* Right indicator arm */}
            <g transform={`translate(198, 66) rotate(${ARM_ANGLES[arms[2]]})`}>
              <rect x="-4" y="-36" width="8" height="40" rx="3" fill={arms[2] === config.targetCode[2] ? '#7cc4d9' : '#e08956'} />
              <circle cx="0" cy="0" r="5" fill="#fff2d2" />
            </g>
          </svg>
        </div>

        {/* 3 Arm Controls with Target Hints */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
          {([0, 1, 2] as const).map((i) => {
            const ok = arms[i] === config.targetCode[i];
            const names = ['左臂', '中梁', '右臂'];
            return (
              <button
                key={i}
                className="choice-btn"
                style={{
                  textAlign: 'center',
                  padding: '9px 6px',
                  borderColor: ok ? '#7cc4d9' : 'rgba(212,175,106,0.45)',
                  background: ok ? 'rgba(86, 154, 176, 0.22)' : undefined
                }}
                onClick={() => cycleArm(i)}
              >
                <div style={{ fontSize: 12, fontWeight: 700, color: ok ? '#9ee5fa' : '#f4efe6' }}>
                  {ok ? '✓ ' : ''}
                  {names[i]}
                </div>
                <div style={{ fontSize: 10.5, color: 'var(--accent-gold-soft)', marginTop: 3 }}>
                  当前：{ARM_LABELS[arms[i]]}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>
                  目标：{config.codeHints[i]}
                </div>
              </button>
            );
          })}
        </div>

        {!sent ? (
          <button
            className="primary-btn"
            disabled={!matched}
            style={{
              opacity: matched ? 1 : 0.45,
              background: matched ? 'linear-gradient(135deg, #c2424a 0%, #862028 100%)' : undefined,
              color: matched ? '#fff4eb' : undefined
            }}
            onClick={() => {
              SoundEngine.play('present_ok');
              PlatformAdapter.vibrate('heavy');
              setSent(true);
            }}
          >
            {matched ? '⚡ 电码校对无误！拉动扳机发送假电报' : '请点击上方三组臂杆调至目标角度'}
          </button>
        ) : (
          <button
            className="primary-btn"
            onClick={() => onComplete({ perfect: true, achievementId: config.achievementId })}
          >
            ✓ 急报已传向巴黎交易所！坐看风云起 →
          </button>
        )}
      </div>
    </div>
  );
};

/* =========================================================
 * 小游戏 5：基督山岛沉浸寻宝（①手指拖动火把探照暗洞石刻 ②旋转三层同心黄铜星盘锁）
 * ========================================================= */
interface CarvingMark {
  id: string;
  symbol: string;
  label: string;
  xPct: number;
  yPct: number;
}

const CAVERN_MARKS: CarvingMark[] = [
  { id: 'm1', symbol: '⚔', label: '斯帕达双剑石刻', xPct: 24, yPct: 30 },
  { id: 'm2', symbol: 'XIV', label: '1498 罗马刻痕', xPct: 76, yPct: 44 },
  { id: 'm3', symbol: '◎', label: '洞底暗门铁环', xPct: 48, yPct: 78 }
];

const TreasureHuntGame: React.FC<{
  config: Extract<MinigameConfig, { kind: 'treasure_hunt' }>;
  onComplete: (r: { perfect: boolean; achievementId?: string }) => void;
}> = ({ config, onComplete }) => {
  const [phase, setPhase] = useState<'torch' | 'astrolabe' | 'open'>('torch');
  const [torchPos, setTorchPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [foundMarks, setFoundMarks] = useState<string[]>([]);
  const [torchHint, setTorchHint] = useState('在黑暗岩洞中滑动手指移动火把，照亮并点选隐藏的 3 处斯帕达石刻！');
  // 3 concentric brass rings: each value is step 0..3 (angle = step * 90deg); target is all 0 (12 o'clock)
  const [ringSteps, setRingSteps] = useState<[number, number, number]>([1, 2, 3]);
  const [turns, setTurns] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);

  const updateTorchFromPointer = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(5, Math.min(95, ((clientY - rect.top) / rect.height) * 100));
    setTorchPos({ x: xPct, y: yPct });
  };

  const handleMarkClick = (mark: CarvingMark) => {
    if (foundMarks.includes(mark.id)) return;
    SoundEngine.play('clue');
    PlatformAdapter.vibrate('medium');
    const next = [...foundMarks, mark.id];
    setFoundMarks(next);
    if (next.length === CAVERN_MARKS.length) {
      setTorchHint('⚡ 三处红衣主教密刻全部找到！你拉动铁环掀开石板，露出古老黄铜星盘锁！');
      SoundEngine.play('present_ok');
      window.setTimeout(() => setPhase('astrolabe'), 850);
    } else {
      setTorchHint(`✓ 发现【${mark.label}】！继续移动火把寻找剩余 ${CAVERN_MARKS.length - next.length} 处石刻。`);
    }
  };

  const rotateRing = (idx: 0 | 1 | 2) => {
    if (phase !== 'astrolabe') return;
    SoundEngine.play('seal');
    PlatformAdapter.vibrate('light');
    setTurns((t) => t + 1);
    setRingSteps((prev) => {
      const next = [...prev] as [number, number, number];
      // Outer ring rotates by itself; middle ring also subtly nudges inner ring? Keep direct & crisp so it feels joyful!
      next[idx] = (next[idx] + 1) % 4;
      return next;
    });
  };

  const aligned = ringSteps[0] === 0 && ringSteps[1] === 0 && ringSteps[2] === 0;

  return (
    <div className="overlay-full" style={{ padding: '14px 12px' }}>
      <div
        style={{
          width: '100%',
          maxWidth: 368,
          padding: '16px 14px',
          borderRadius: 16,
          background: 'radial-gradient(circle at 50% 0%, #271c12 0%, #130f0d 65%, #0a0909 100%)',
          border: `1.5px solid ${phase === 'open' ? '#ffe399' : '#b88f4c'}`,
          boxShadow: '0 22px 54px rgba(0,0,0,0.82)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 10 }}>
          <div style={{ fontSize: 10, letterSpacing: '0.2em', color: '#d4af6a', fontFamily: 'Georgia, serif' }}>
            MONTE CRISTO GROTTO · {phase === 'torch' ? '第一幕 · 火把探洞' : phase === 'astrolabe' ? '第二幕 · 星盘古锁' : '秘宝开启'}
          </div>
          <h3 style={{ margin: '4px 0 3px', fontFamily: 'var(--font-serif)', fontSize: 19, color: '#f8e6c2' }}>
            {phase === 'torch'
              ? '基督山暗洞 · 火把寻刻'
              : phase === 'astrolabe'
              ? '斯帕达三环黄铜星盘锁'
              : '百年秘宝 · 尘封重启'}
          </h3>
          <div style={{ fontSize: 11.5, color: '#b5a48c' }}>
            {phase === 'torch'
              ? `已发现石刻 ${foundMarks.length} / ${CAVERN_MARKS.length}`
              : phase === 'astrolabe'
              ? '点击旋转外/中/内三层铜环，将三道鎏金缺口全部对齐 12 点钟红宝石！'
              : '三道黄铜机关咔哒归位，红衣主教宝藏重见天日！'}
          </div>
        </div>

        {/* PHASE 1: Interactive Torchlight Cavern Search */}
        {phase === 'torch' && (
          <>
            <div
              ref={stageRef}
              onPointerDown={(e) => updateTorchFromPointer(e.clientX, e.clientY)}
              onPointerMove={(e) => {
                if (e.buttons > 0 || e.pointerType === 'touch') {
                  updateTorchFromPointer(e.clientX, e.clientY);
                }
              }}
              style={{
                position: 'relative',
                width: '100%',
                height: 270,
                borderRadius: 12,
                overflow: 'hidden',
                border: '1.5px solid rgba(212, 175, 106, 0.45)',
                marginBottom: 11,
                touchAction: 'none',
                cursor: 'crosshair',
                background: '#080605'
              }}
            >
              {/* Real Monte Cristo cave oil painting underneath */}
              <img
                src="./assets/scenes/sc_monte_cristo_cave.jpg"
                alt="基督山暗洞"
                draggable={false}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  pointerEvents: 'none'
                }}
              />

              {/* Pitch-dark shadow mask with warm torchlight hole following finger */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  background: `radial-gradient(circle 86px at ${torchPos.x}% ${torchPos.y}%, rgba(255, 196, 102, 0.14) 0%, rgba(16, 10, 6, 0.42) 52%, rgba(5, 4, 4, 0.96) 100%)`
                }}
              />

              {/* Torch flame cursor glow */}
              <div
                style={{
                  position: 'absolute',
                  left: `${torchPos.x}%`,
                  top: `${torchPos.y}%`,
                  transform: 'translate(-50%, -50%)',
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, #fff3c4 0%, #f09436 55%, rgba(240,148,54,0) 100%)',
                  pointerEvents: 'none'
                }}
              />

              {/* Hidden glowing carvings revealed when torch approaches */}
              {CAVERN_MARKS.map((m) => {
                const dist = Math.hypot(m.xPct - torchPos.x, m.yPct - torchPos.y);
                const lit = dist < 26 || foundMarks.includes(m.id);
                const done = foundMarks.includes(m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (lit) handleMarkClick(m);
                    }}
                    style={{
                      position: 'absolute',
                      left: `${m.xPct}%`,
                      top: `${m.yPct}%`,
                      transform: 'translate(-50%, -50%)',
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      border: `1.5px solid ${done ? '#7cc4d9' : '#ffd882'}`,
                      background: done
                        ? 'rgba(86, 154, 176, 0.35)'
                        : 'radial-gradient(circle, rgba(255,214,120,0.42) 0%, rgba(40,22,8,0.85) 100%)',
                      color: '#fff5dc',
                      opacity: lit ? 1 : 0.04,
                      pointerEvents: lit ? 'auto' : 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: lit ? '0 0 22px rgba(255, 206, 110, 0.7)' : 'none',
                      transition: 'opacity 0.25s ease, transform 0.2s ease'
                    }}
                  >
                    <span style={{ fontSize: 17, fontWeight: 700, fontFamily: 'Georgia, serif' }}>
                      {done ? '✓' : m.symbol}
                    </span>
                    <span style={{ fontSize: 8.5, marginTop: 1 }}>{done ? '已记录' : '点按'}</span>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                fontSize: 12,
                lineHeight: 1.5,
                padding: '8px 10px',
                borderRadius: 8,
                background: 'rgba(212,175,106,0.12)',
                border: '1px solid rgba(212,175,106,0.3)',
                color: '#f3dfb6',
                textAlign: 'center'
              }}
            >
              🔥 {torchHint}
            </div>
          </>
        )}

        {/* PHASE 2: Concentric Rotating Brass Astrolabe Lock (Exact 12-o'clock Keyway Arcs) */}
        {phase === 'astrolabe' && (
          <>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '4px 0 10px' }}>
              <svg viewBox="0 0 240 240" style={{ width: 226, height: 226, display: 'block' }}>
                <defs>
                  <radialGradient id="brassBg" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#352616" />
                    <stop offset="100%" stopColor="#120e0b" />
                  </radialGradient>
                </defs>
                {/* Outer ornate lock housing */}
                <circle cx="120" cy="120" r="113" fill="url(#brassBg)" stroke="#8c6c3b" strokeWidth="2" />
                <circle cx="120" cy="120" r="108" fill="none" stroke="rgba(240,217,168,0.22)" strokeWidth="1" strokeDasharray="3 5" />

                {/* Vertical golden guide groove at 12 o'clock (illuminates when all 3 slots align) */}
                <rect
                  x="110"
                  y="14"
                  width="20"
                  height="92"
                  rx="4"
                  fill={aligned ? 'rgba(255, 224, 138, 0.22)' : 'rgba(0, 0, 0, 0.35)'}
                  stroke={aligned ? '#ffe399' : 'rgba(212, 175, 106, 0.2)'}
                  strokeWidth="1"
                />

                {/* 3 Concentric Engraved Brass Rings with exact 12-o'clock keyway slots */}
                {[
                  { idx: 0 as const, r: 91, width: 17, halfDeg: 10, baseStroke: '#b88c48', okStroke: '#f2cf7e' },
                  { idx: 1 as const, r: 66, width: 16, halfDeg: 14, baseStroke: '#9f7639', okStroke: '#ecc46c' },
                  { idx: 2 as const, r: 42, width: 15, halfDeg: 22, baseStroke: '#87622d', okStroke: '#e6b85a' }
                ].map(({ idx, r, width, halfDeg, baseStroke, okStroke }) => {
                  const rad = (halfDeg * Math.PI) / 180;
                  const x1 = 120 + r * Math.sin(rad);
                  const y1 = 120 - r * Math.cos(rad);
                  const x2 = 120 - r * Math.sin(rad);
                  const y2 = 120 - r * Math.cos(rad);
                  const ok = ringSteps[idx] === 0;
                  const d = `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 1 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
                  return (
                    <g
                      key={idx}
                      onClick={() => rotateRing(idx)}
                      style={{
                        cursor: 'pointer',
                        transformOrigin: '120px 120px',
                        transform: `rotate(${ringSteps[idx] * 90}deg)`,
                        transition: 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)'
                      }}
                    >
                      {/* Main brass body */}
                      <path
                        d={d}
                        fill="none"
                        stroke={ok ? okStroke : baseStroke}
                        strokeWidth={width}
                        strokeLinecap="butt"
                      />
                      {/* Subtle engraved center groove on ring */}
                      <path
                        d={d}
                        fill="none"
                        stroke={ok ? 'rgba(255, 248, 220, 0.55)' : 'rgba(25, 16, 8, 0.45)'}
                        strokeWidth="1.5"
                      />
                      {/* Brass rivet caps flanking the 12 o'clock slot */}
                      <circle cx={x1} cy={y1} r="2.6" fill={ok ? '#fff4d1' : '#e0c080'} />
                      <circle cx={x2} cy={y2} r="2.6" fill={ok ? '#fff4d1' : '#e0c080'} />
                    </g>
                  );
                })}

                {/* 12 o'clock Crimson Ruby Bolt Marker */}
                <polygon
                  points="120,21 112,7 128,7"
                  fill={aligned ? '#ffe399' : '#d6454f'}
                  stroke="#fff0cc"
                  strokeWidth="1"
                />

                {/* Center Spada Crest */}
                <circle
                  cx="120"
                  cy="120"
                  r="23"
                  fill="#17110b"
                  stroke={aligned ? '#ffe399' : '#c99f57'}
                  strokeWidth="2"
                />
                <text
                  x="120"
                  y="126"
                  textAnchor="middle"
                  fill={aligned ? '#ffe9a8' : '#e0be7c'}
                  fontSize="16"
                  fontFamily="Georgia, serif"
                >
                  ⚔
                </text>
              </svg>
            </div>

            {/* Crisp ring rotation controls */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
              {(['转动外环', '转动中环', '转动内环'] as const).map((label, i) => {
                const idx = i as 0 | 1 | 2;
                const ok = ringSteps[idx] === 0;
                return (
                  <button
                    key={label}
                    type="button"
                    className="choice-btn"
                    style={{
                      textAlign: 'center',
                      padding: '8px 4px',
                      borderLeftWidth: 1,
                      borderColor: ok ? '#f2cf7e' : 'rgba(212,175,106,0.42)',
                      background: ok ? 'rgba(212, 175, 106, 0.24)' : undefined
                    }}
                    onClick={() => rotateRing(idx)}
                  >
                    <div style={{ fontSize: 12, fontWeight: 700, color: ok ? '#ffeab3' : '#f5ebd6' }}>
                      {ok ? '✓ 已对齐' : `↻ ${label}`}
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              className="primary-btn"
              disabled={!aligned}
              style={{ opacity: aligned ? 1 : 0.45 }}
              onClick={() => {
                SoundEngine.play('present_ok');
                PlatformAdapter.vibrate('heavy');
                setPhase('open');
              }}
            >
              {aligned ? '🗝 钥匙通道贯通！开启斯帕达宝藏铁箱' : '旋转外/中/内三环，将缺口贯通对齐 12 点钟红点'}
            </button>
          </>
        )}

        {/* PHASE 3: Treasure Revealed */}
        {phase === 'open' && (
          <div style={{ textAlign: 'center', padding: '8px 4px' }}>
            <div style={{ fontSize: 42, marginBottom: 8 }}>👑</div>
            <p style={{ fontSize: 13.5, lineHeight: 1.75, color: '#f3e5c7', margin: '0 0 16px' }}>
              沉重的包铁箱盖轰然掀开，三层暗格中堆满文艺复兴时期的罗马金币、红蓝宝石与璀璨钻石——折合 <strong>500 万法郎</strong>的巨额财富尽归你手！
            </p>
            <button
              className="primary-btn"
              onClick={() => onComplete({ perfect: turns <= 9, achievementId: config.achievementId })}
            >
              收入 500 万法郎，踏上归来之路 →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================
 * 小游戏 6（丹格拉尔专属）：巴黎交易所 · 三轮公债杠杆博弈
 * ========================================================= */
const MarketTradeGame: React.FC<{
  config: Extract<MinigameConfig, { kind: 'market_trade' }>;
  onComplete: (r: { perfect: boolean; achievementId?: string; statDelta?: StatDelta; setFlag?: string }) => void;
}> = ({ config, onComplete }) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [capital, setCapital] = useState(config.initialCapital);
  const [history, setHistory] = useState<number[]>([config.initialCapital]);
  const [boldCount, setBoldCount] = useState(0);
  const [cautiousCount, setCautiousCount] = useState(0);
  const [roundResult, setRoundResult] = useState<{
    choiceLabel: string;
    delta: number;
    narrative: string;
  } | null>(null);
  const [finished, setFinished] = useState(false);

  const round = config.rounds[roundIdx];
  const totalPnl = capital - config.initialCapital;

  const handleAction = (mode: 'cautious' | 'safe' | 'bold') => {
    if (!round || roundResult) return;
    const delta =
      mode === 'cautious'
        ? round.cautiousDelta
        : mode === 'safe'
        ? round.safeDelta
        : round.boldDelta;
    const choiceLabel =
      mode === 'cautious' ? '谨慎观望' : mode === 'safe' ? '稳健建仓' : '高倍杠杆押注';

    if (mode === 'bold') setBoldCount((c) => c + 1);
    if (mode === 'cautious') setCautiousCount((c) => c + 1);

    const nextCap = Math.max(500000, capital + delta);
    setCapital(nextCap);
    setHistory((prev) => [...prev, nextCap]);
    SoundEngine.play(delta >= 0 ? 'present_ok' : 'present_fail');
    PlatformAdapter.vibrate(delta >= 0 ? 'light' : 'medium');
    setRoundResult({
      choiceLabel,
      delta,
      narrative: round.outcomeText[mode]
    });
  };

  const handleNext = () => {
    SoundEngine.play('tap');
    setRoundResult(null);
    if (roundIdx + 1 < config.rounds.length) {
      setRoundIdx((i) => i + 1);
    } else {
      setFinished(true);
    }
  };

  const minChart = Math.min(...history, 3800000);
  const maxChart = Math.max(...history, 7200000);
  const chartPoints = history
    .map((val, idx) => {
      const x = 18 + (idx / Math.max(1, config.rounds.length)) * 264;
      const ratio = (val - minChart) / Math.max(1, maxChart - minChart);
      const y = 62 - ratio * 48;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="overlay-full" style={{ padding: '14px 12px' }}>
      <div
        style={{
          width: '100%',
          maxWidth: 368,
          padding: '16px 14px 15px',
          borderRadius: 16,
          background:
            'radial-gradient(circle at 50% 0%, #241c13 0%, #12151f 62%, #0a0e17 100%)',
          border: '2px solid #b58d4c',
          boxShadow: '0 22px 54px rgba(0,0,0,0.85), inset 0 0 0 1px rgba(240,217,168,0.18)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 10 }}>
          <div style={{ fontSize: 10, letterSpacing: '0.22em', color: '#d4af6a', fontFamily: 'Georgia, serif' }}>
            BOURSE DE PARIS · 1838 巴黎交易所
          </div>
          <h3 style={{ margin: '4px 0 3px', fontFamily: 'var(--font-serif)', fontSize: 18.5, color: '#fff3da' }}>
            {config.title}
          </h3>
          <div style={{ fontSize: 11.5, color: '#b7ab97' }}>{config.subtitle}</div>
        </div>

        {/* Live Capital & Mini Equity Curve */}
        <div
          style={{
            background: 'rgba(10, 14, 24, 0.78)',
            border: '1px solid rgba(212, 175, 106, 0.32)',
            borderRadius: 12,
            padding: '10px 12px 6px',
            marginBottom: 12
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
            <div>
              <span style={{ fontSize: 10.5, color: '#9ea7bc' }}>丹格拉尔银行可用资本</span>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 700, color: '#f7dfa8' }}>
                {Math.round(capital / 10000)} 万法郎
              </div>
            </div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                padding: '3px 9px',
                borderRadius: 999,
                background: totalPnl >= 0 ? 'rgba(90, 173, 128, 0.18)' : 'rgba(209, 78, 86, 0.22)',
                border: `1px solid ${totalPnl >= 0 ? 'rgba(116, 204, 154, 0.5)' : 'rgba(229, 107, 114, 0.55)'}`,
                color: totalPnl >= 0 ? '#8be0b0' : '#ff9ca2'
              }}
            >
              {totalPnl >= 0 ? `+${Math.round(totalPnl / 10000)}万` : `${Math.round(totalPnl / 10000)}万`}
            </div>
          </div>

          <svg viewBox="0 0 300 72" width="100%" height="58" style={{ display: 'block' }}>
            <line x1="12" y1="38" x2="288" y2="38" stroke="rgba(212,175,106,0.18)" strokeDasharray="3 4" />
            <polyline
              fill="none"
              stroke={totalPnl >= 0 ? '#e3bd74' : '#e06c75'}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={chartPoints}
            />
            {history.map((val, idx) => {
              const x = 18 + (idx / Math.max(1, config.rounds.length)) * 264;
              const ratio = (val - minChart) / Math.max(1, maxChart - minChart);
              const y = 62 - ratio * 48;
              return (
                <circle
                  key={idx}
                  cx={x}
                  cy={y}
                  r="4"
                  fill={idx === history.length - 1 ? '#fff1cc' : '#c99b4f'}
                  stroke="#121622"
                  strokeWidth="1.5"
                />
              );
            })}
          </svg>
        </div>

        {!finished && round && (
          <>
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 11,
                background: 'linear-gradient(135deg, rgba(242, 230, 206, 0.96) 0%, rgba(224, 206, 174, 0.95) 100%)',
                border: '1px solid #9d7a44',
                color: '#2b2015',
                marginBottom: 12
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#7a592b', marginBottom: 4 }}>
                <span>{round.rumorSource}</span>
                <span>标的：{round.assetName} ({roundIdx + 1}/{config.rounds.length})</span>
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 14.5, marginBottom: 3 }}>
                {round.headline}
              </div>
              <div style={{ fontSize: 12, color: '#4d3a24', lineHeight: 1.5 }}>{round.subhead}</div>
            </div>

            {!roundResult ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => handleAction('cautious')}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 10,
                    textAlign: 'left',
                    cursor: 'pointer',
                    background: 'rgba(24, 34, 48, 0.92)',
                    border: '1px solid rgba(124, 196, 217, 0.45)',
                    color: '#e8f1f5'
                  }}
                >
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#8cd3e6' }}>Ⅰ · 谨慎观望（轻仓防雷）</div>
                  <div style={{ fontSize: 11, color: '#b4c2cf', marginTop: 2 }}>
                    保留充足现金流，谨防有人在暗处做局
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('safe')}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 10,
                    textAlign: 'left',
                    cursor: 'pointer',
                    background: 'rgba(34, 29, 21, 0.92)',
                    border: '1px solid rgba(212, 175, 106, 0.5)',
                    color: '#f5ebd8'
                  }}
                >
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#f0d295' }}>Ⅱ · 稳健建仓（顺势跟单）</div>
                  <div style={{ fontSize: 11, color: '#cabba0', marginTop: 2 }}>
                    动用三成资本顺应市场风向套利
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('bold')}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 10,
                    textAlign: 'left',
                    cursor: 'pointer',
                    background: 'rgba(48, 22, 26, 0.92)',
                    border: '1px solid rgba(224, 102, 109, 0.55)',
                    color: '#fce8e9'
                  }}
                >
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#ff9fa5' }}>Ⅲ · 高倍杠杆豪赌（全力博弈）</div>
                  <div style={{ fontSize: 11, color: '#dfb3b6', marginTop: 2 }}>
                    以男爵银行信誉加倍借贷押注，盈亏翻番
                  </div>
                </button>
              </div>
            ) : (
              <div
                style={{
                  padding: '12px',
                  borderRadius: 11,
                  background: 'rgba(18, 24, 38, 0.92)',
                  border: `1px solid ${roundResult.delta >= 0 ? '#74cc9a' : '#e06c75'}`,
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: 12, color: '#d4af6a', marginBottom: 4 }}>
                  本轮决策：{roundResult.choiceLabel} · 结算{' '}
                  <strong style={{ color: roundResult.delta >= 0 ? '#8be0b0' : '#ff9ca2' }}>
                    {roundResult.delta >= 0
                      ? `+${Math.round(roundResult.delta / 10000)}万法郎`
                      : `${Math.round(roundResult.delta / 10000)}万法郎`}
                  </strong>
                </div>
                <p style={{ margin: '0 0 12px', fontSize: 12.5, lineHeight: 1.6, color: '#eae2d3' }}>
                  {roundResult.narrative}
                </p>
                <button className="primary-btn" onClick={handleNext}>
                  {roundIdx + 1 < config.rounds.length ? '进入下一轮开盘 →' : '查看本季交易所总账 →'}
                </button>
              </div>
            )}
          </>
        )}

        {finished && (
          <div style={{ textAlign: 'center', padding: '6px 2px' }}>
            <div style={{ fontSize: 13.5, lineHeight: 1.7, color: '#f3e5c7', marginBottom: 14 }}>
              三轮震荡收盘！丹格拉尔银行当前可用资本为{' '}
              <strong style={{ color: '#f7dfa8' }}>{Math.round(capital / 10000)} 万法郎</strong>
              （净盈亏{' '}
              <strong style={{ color: totalPnl >= 0 ? '#8be0b0' : '#ff9ca2' }}>
                {totalPnl >= 0 ? `+${Math.round(totalPnl / 10000)}万` : `${Math.round(totalPnl / 10000)}万`}
              </strong>
              ）。
              {cautiousCount >= 2
                ? ' 你凭借商海警觉成功避开了最致命的做空暗箭！'
                : boldCount >= 2
                ? ' 频繁的高倍杠杆让你的现金流悬于一线，阴影里的对手已露出冷笑……'
                : ' 市场暗潮汹涌，你的银行资金链正迎来前所未有的考验。'}
            </div>
            <button
              className="primary-btn"
              onClick={() =>
                onComplete({
                  perfect: cautiousCount >= 2 || totalPnl >= -400000,
                  achievementId: config.achievementId,
                  statDelta: {
                    francs: totalPnl,
                    iron: boldCount * 8,
                    mercy: cautiousCount * 8 + (totalPnl >= -500000 ? 6 : 0),
                    truth: 1
                  },
                  setFlag: cautiousCount >= 2 ? 'dan_alert_trader' : undefined
                })
              }
            >
              合上交易所账本，返回银行大厅 →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
