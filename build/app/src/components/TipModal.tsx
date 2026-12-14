import React, { useState } from 'react';
import { SoundEngine } from '../audio/soundEngine';
import { HAS_TIP_QR } from '../data/assets';

interface Props {
  endingTitle: string;
  onClose: () => void;
}

const SHARE_URL = 'https://anneluc.github.io/monte-cristo-game/';

export const TipModal: React.FC<Props> = ({ endingTitle, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [cheered, setCheered] = useState(false);

  const handleCopyShare = () => {
    SoundEngine.play('seal');
    const text = `我刚在《基督山：归来手札》打出了【${endingTitle}】结局！四视角古典油画互动推理剧，免费在线试玩：${SHARE_URL}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  return (
    <div className="drawer-sheet" onClick={onClose}>
      <div className="drawer-content" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700, color: 'var(--accent-gold-soft)' }}>
              ☕ 马赛咖啡馆 · 随心赞赏
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
              纯自愿支持，不解锁也不限制任何剧情与结局内容
            </div>
          </div>
          <button className="hud-btn" onClick={onClose}>
            关闭
          </button>
        </div>

        <div className="drawer-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="prop-card" style={{ maxHeight: 'none', padding: '14px 16px' }}>
            <div
              style={{
                textAlign: 'center',
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: 15,
                color: '#5a3b1a',
                marginBottom: 8
              }}
            >
              致穿过 1815 马赛风暴的旅人
            </div>
            <p className="prop-paragraph" style={{ fontSize: 12.5, marginBottom: 8 }}>
              感谢你读完这本《基督山：归来手札》！本作由独立创作者基于大仲马公版名著原创改编，30 幅古典油画、4 大视角与 18 重结局均开放畅玩，绝无强制弹窗与氪金门槛。
            </p>
            <p className="prop-paragraph" style={{ fontSize: 12.5, marginBottom: 0 }}>
              如果这段穿越二十三载风雪的旅程曾触动过你，欢迎请作者喝一杯虚拟的马赛咖啡，或把链接分享给同样热爱名著与推理的朋友！
            </p>
          </div>

          {HAS_TIP_QR ? (
            <div
              style={{
                textAlign: 'center',
                padding: '12px',
                borderRadius: 12,
                background: 'rgba(20, 26, 40, 0.85)',
                border: '1px solid rgba(212, 175, 106, 0.35)'
              }}
            >
              <img
                src="./assets/tip_qr.jpg"
                alt="微信赞赏码"
                style={{
                  width: 176,
                  height: 176,
                  borderRadius: 10,
                  objectFit: 'contain',
                  background: '#fff',
                  padding: 6
                }}
              />
              <div style={{ fontSize: 11.5, color: '#e6d6b5', marginTop: 8 }}>
                长按或微信扫码 · 随心请作者喝杯马赛咖啡
              </div>
            </div>
          ) : (
            <div
              style={{
                textAlign: 'center',
                padding: '12px 14px',
                borderRadius: 12,
                background: 'rgba(20, 26, 40, 0.82)',
                border: '1px dashed rgba(212, 175, 106, 0.35)',
                fontSize: 12,
                lineHeight: 1.6,
                color: '#d8ceb9'
              }}
            >
              你的口碑与分享就是对独立创作者最好的马赛咖啡！
              <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 4 }}>
                （作者注：将赞赏码放入 <code style={{ color: '#e6c178' }}>assets/tip_qr.jpg</code> 并开启开关即可展示扫码赞赏）
              </div>
            </div>
          )}

          <button className="primary-btn" onClick={handleCopyShare}>
            {copied ? '✓ 已复制推荐语与链接，快发给朋友吧！' : '📨 复制试玩链接推荐给朋友（免费助力）'}
          </button>

          <button
            className="secondary-btn"
            onClick={() => {
              SoundEngine.play('present_ok');
              setCheered(true);
            }}
          >
            {cheered ? '☕ 已敬上一杯马赛浓咖啡，万分感激！' : '☕ 留下一句无声喝彩，期待海黛/瓦朗蒂娜新视角'}
          </button>
        </div>
      </div>
    </div>
  );
};
