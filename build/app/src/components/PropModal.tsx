import React, { useState } from 'react';
import { SoundEngine } from '../audio/soundEngine';
import { PlatformAdapter } from '../platform/adapter';
import { PropConfig } from '../types/game';

interface Props {
  prop: PropConfig;
  onComplete: () => void;
}

export const PropModal: React.FC<Props> = ({ prop, onComplete }) => {
  const needsSeal = prop.kind === 'letter';
  const needsHeat = prop.kind === 'parchment';
  const needsSend = prop.kind === 'telegraph';
  const hasHotspot = Boolean(prop.hotspot);

  const [sealBroken, setSealBroken] = useState(!needsSeal);
  const [heated, setHeated] = useState(!needsHeat);
  const [sent, setSent] = useState(!needsSend);
  const [hotspotFound, setHotspotFound] = useState(!hasHotspot);

  const canFinish = sealBroken && heated && sent && hotspotFound;

  const handleBreakSeal = () => {
    SoundEngine.play('seal');
    PlatformAdapter.vibrate('medium');
    setSealBroken(true);
  };

  const handleHeat = () => {
    SoundEngine.play('clue');
    PlatformAdapter.vibrate('light');
    setHeated(true);
  };

  const handleSendTelegraph = () => {
    SoundEngine.play('telegraph');
    PlatformAdapter.vibrate('medium');
    setSent(true);
  };

  const handleHotspotClick = () => {
    if (hotspotFound) return;
    SoundEngine.play('clue');
    PlatformAdapter.vibrate('light');
    setHotspotFound(true);
  };

  return (
    <div className="overlay-full">
      <div className={`prop-card ${prop.kind}`}>
        <div className="prop-header">
          <div style={{ fontSize: 10, letterSpacing: '0.16em', color: '#7a6345', marginBottom: 4 }}>
            {prop.kind === 'letter' && 'PRIVATE LETTER · 密信特写'}
            {prop.kind === 'parchment' && 'ANCIENT PARCHMENT · 残卷显影'}
            {prop.kind === 'newspaper' && 'PARIS PRESS · 巴黎号外'}
            {prop.kind === 'telegraph' && 'OPTICAL TELEGRAPH · 信号塔急报'}
            {prop.kind === 'ledger' && 'PRISON REGISTER · 狱簿原档'}
          </div>
          <h3 className="prop-title">{prop.title}</h3>
          {(prop.subtitle || prop.dateLabel) && (
            <div className="prop-subtitle">
              {prop.dateLabel ? `${prop.dateLabel}` : ''}
              {prop.dateLabel && prop.subtitle ? ' · ' : ''}
              {prop.subtitle ?? ''}
            </div>
          )}
        </div>

        {/* Sealed letter state */}
        {!sealBroken ? (
          <div style={{ textAlign: 'center', padding: '14px 8px 6px' }}>
            <p className="prop-paragraph" style={{ textAlign: 'center', color: '#5c4b39' }}>
              信封被暗红火漆紧紧封口，请点击下方印章破印拆封。
            </p>
            <button className="wax-seal-btn" onClick={handleBreakSeal}>
              <span style={{ fontSize: 22, marginBottom: 2 }}>⚜</span>
              <span>破印拆封</span>
            </button>
          </div>
        ) : (
          <div>
            {prop.redStamp && <div className="red-stamp-box">【官方朱批】{prop.redStamp}</div>}

            {prop.body.map((para, idx) => {
              const isHotspotLine = prop.hotspot && para.includes(prop.hotspot.text);
              if (isHotspotLine && prop.hotspot) {
                return (
                  <p key={idx} className="prop-paragraph">
                    <span
                      className={`prop-hotspot ${hotspotFound ? 'found' : ''}`}
                      onClick={handleHotspotClick}
                    >
                      {para}
                    </span>
                  </p>
                );
              }
              return (
                <p key={idx} className="prop-paragraph">
                  {para}
                </p>
              );
            })}

            {prop.sideColumn && (
              <div
                style={{
                  marginTop: 10,
                  padding: '8px 10px',
                  borderTop: '1px solid rgba(35,27,21,0.25)',
                  borderBottom: '1px solid rgba(35,27,21,0.25)',
                  fontSize: 12,
                  color: '#4e3f30',
                  fontFamily: 'var(--font-serif)'
                }}
              >
                {prop.sideColumn}
              </div>
            )}

            {/* Parchment heat action */}
            {needsHeat && !heated && (
              <div style={{ textAlign: 'center', margin: '14px 0 8px' }}>
                <button
                  className="primary-btn"
                  style={{ background: 'linear-gradient(135deg, #d97a36 0%, #9b3f1a 100%)', color: '#fff7e8' }}
                  onClick={handleHeat}
                >
                  🕯 凑近烛火烘烤显影
                </button>
              </div>
            )}

            {needsHeat && heated && prop.hiddenText && (
              <div
                style={{
                  marginTop: 12,
                  padding: '10px 12px',
                  borderRadius: 8,
                  background: 'rgba(209, 121, 46, 0.16)',
                  border: '1px solid #b86826',
                  animation: 'fadeIn 0.6s ease'
                }}
              >
                {prop.hiddenText.map((line, i) => (
                  <p key={i} className="prop-paragraph" style={{ margin: 0, color: '#6b2c0a', fontWeight: 700 }}>
                    {line}
                  </p>
                ))}
              </div>
            )}

            {/* Telegraph transmit action */}
            {needsSend && !sent && (
              <div style={{ margin: '14px 0 6px' }}>
                <button
                  className="primary-btn"
                  style={{ background: 'linear-gradient(135deg, #b83b43 0%, #7d1e25 100%)', color: '#fff4eb' }}
                  onClick={handleSendTelegraph}
                >
                  ⚡ 篡改并发送加急电报
                </button>
              </div>
            )}

            {needsSend && sent && (
              <div
                style={{
                  marginTop: 10,
                  padding: '8px 10px',
                  borderRadius: 8,
                  background: 'rgba(138, 34, 41, 0.12)',
                  border: '1px solid #8a2229',
                  fontSize: 12,
                  color: '#6e1920',
                  fontWeight: 700
                }}
              >
                ✓ 信号塔臂杆已转动！假情报正沿着法兰西山脊传向巴黎证券交易所……
              </div>
            )}

            {/* Hotspot hint / found banner */}
            {prop.hotspot && (
              <div
                style={{
                  marginTop: 12,
                  padding: '8px 10px',
                  borderRadius: 8,
                  fontSize: 12,
                  background: hotspotFound ? 'rgba(140, 100, 32, 0.16)' : 'rgba(184, 59, 67, 0.12)',
                  color: hotspotFound ? '#593d0d' : '#8f2027',
                  border: `1px solid ${hotspotFound ? '#9f7832' : '#b83b43'}`
                }}
              >
                {hotspotFound ? prop.hotspot.revealNote : `🔍 ${prop.hotspot.hint}`}
              </div>
            )}
          </div>
        )}

        <div style={{ marginTop: 16 }}>
          <button
            className="primary-btn"
            disabled={!canFinish}
            style={{ opacity: canFinish ? 1 : 0.45 }}
            onClick={onComplete}
          >
            {canFinish ? prop.actionLabel ?? '收起并继续' : '请先完成上方线索查验'}
          </button>
        </div>
      </div>
    </div>
  );
};
