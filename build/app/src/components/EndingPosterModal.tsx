import React, { useEffect, useState } from 'react';
import { SoundEngine } from '../audio/soundEngine';
import { ENDINGS } from '../data/endings';
import { PLAYABLE_ROUTE_ORDER, ROUTES } from '../data/routes';
import { EndingId, GameState } from '../types/game';

interface Props {
  endingId: EndingId;
  state: GameState;
  onClose: () => void;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawArchPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  bottomR: number
) {
  const archR = w / 2;
  ctx.beginPath();
  ctx.moveTo(x, y + archR);
  ctx.arc(x + archR, y + archR, archR, Math.PI, 0, false);
  ctx.lineTo(x + w, y + h - bottomR);
  ctx.quadraticCurveTo(x + w, y + h, x + w - bottomR, y + h);
  ctx.lineTo(x + bottomR, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - bottomR);
  ctx.closePath();
}

function wrapChineseText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const lines: string[] = [];
  let line = '';
  for (const ch of text) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line.length > 0) {
      lines.push(line);
      line = ch;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  focusTop = false
) {
  const ir = img.width / img.height;
  const dr = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;
  if (ir > dr) {
    sw = img.height * dr;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / dr;
    sy = focusTop ? 0 : (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

export const EndingPosterModal: React.FC<Props> = ({ endingId, state, onClose }) => {
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [rendering, setRendering] = useState(true);
  const [savedTip, setSavedTip] = useState(false);

  const ending = ENDINGS[endingId];
  const route = ROUTES[ending.routeId];

  useEffect(() => {
    let cancelled = false;

    async function renderPoster() {
      setRendering(true);
      const W = 780;
      const H = 1386;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const [sceneImg, portraitImg] = await Promise.all([
        loadImage(`./assets/scenes/${ending.scene}.jpg`),
        loadImage(`./assets/portraits/${route.portrait}.jpg`)
      ]);

      // 1. Background oil scene
      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, '#0a101d');
      bgGrad.addColorStop(0.5, '#141b2c');
      bgGrad.addColorStop(1, '#080c14');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      if (sceneImg) {
        drawCoverImage(ctx, sceneImg, 0, 0, W, H, false);
      }

      // Rich dark-gold chiaroscuro vignette overlay
      const vig = ctx.createLinearGradient(0, 0, 0, H);
      vig.addColorStop(0, 'rgba(8, 12, 22, 0.72)');
      vig.addColorStop(0.28, 'rgba(8, 12, 22, 0.42)');
      vig.addColorStop(0.62, 'rgba(9, 13, 24, 0.82)');
      vig.addColorStop(1, 'rgba(7, 10, 18, 0.96)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      // 2. Double gilded baroque frame
      ctx.strokeStyle = 'rgba(212, 175, 106, 0.75)';
      ctx.lineWidth = 2.5;
      drawRoundedRect(ctx, 26, 26, W - 52, H - 52, 22);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(240, 217, 168, 0.32)';
      ctx.lineWidth = 1;
      drawRoundedRect(ctx, 38, 38, W - 76, H - 76, 16);
      ctx.stroke();

      // Corner ornaments
      ctx.fillStyle = '#d4af6a';
      [
        [52, 52],
        [W - 52, 52],
        [52, H - 52],
        [W - 52, H - 52]
      ].forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Header typography
      ctx.textAlign = 'center';
      ctx.fillStyle = '#e7cf9d';
      ctx.font = '600 18px Georgia, serif';
      ctx.fillText('LE COMTE DE MONTE-CRISTO  ·  命运手札典藏', W / 2, 92);

      ctx.fillStyle = '#fff5e2';
      ctx.font = '700 32px "Songti SC", "Noto Serif SC", Georgia, serif';
      ctx.fillText('《基督山：归来手札》', W / 2, 140);

      // Ending code badge pill
      const badgeText = ending.code;
      ctx.font = '600 20px "PingFang SC", sans-serif';
      const badgeW = Math.min(540, ctx.measureText(badgeText).width + 54);
      ctx.fillStyle = ending.isBadEnd ? 'rgba(138, 36, 44, 0.72)' : 'rgba(20, 28, 44, 0.85)';
      ctx.strokeStyle = ending.isBadEnd ? '#e67880' : route.accentColor;
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, (W - badgeW) / 2, 166, badgeW, 42, 21);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ending.isBadEnd ? '#ffd0d4' : '#f7e1b2';
      ctx.fillText(badgeText, W / 2, 194);

      // 4. Centered arched oil portrait of route protagonist
      const pW = 244;
      const pH = 296;
      const pX = (W - pW) / 2;
      const pY = 228;

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.78)';
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 12;
      drawArchPath(ctx, pX, pY, pW, pH, 26);
      ctx.fillStyle = '#0e1422';
      ctx.fill();
      ctx.restore();

      if (portraitImg) {
        ctx.save();
        drawArchPath(ctx, pX, pY, pW, pH, 26);
        ctx.clip();
        drawCoverImage(ctx, portraitImg, pX, pY, pW, pH, true);
        // Subtle vignette inside arch
        const pGrad = ctx.createLinearGradient(0, pY + pH - 54, 0, pY + pH);
        pGrad.addColorStop(0, 'rgba(8, 12, 22, 0)');
        pGrad.addColorStop(1, 'rgba(8, 12, 22, 0.65)');
        ctx.fillStyle = pGrad;
        ctx.fillRect(pX, pY + pH - 54, pW, 54);
        ctx.restore();
      }

      // Portrait frame borders
      drawArchPath(ctx, pX, pY, pW, pH, 26);
      ctx.strokeStyle = route.accentColor;
      ctx.lineWidth = 3.5;
      ctx.stroke();

      drawArchPath(ctx, pX + 8, pY + 8, pW - 16, pH - 16, 20);
      ctx.strokeStyle = 'rgba(248, 228, 185, 0.42)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Clean exterior perspective ribbon pill below the arch (zero border overlap)
      const ribbonText = `${route.shortName}视角 · ${route.title}`;
      ctx.font = '700 20px "Songti SC", "Noto Serif SC", serif';
      const ribbonW = Math.min(440, ctx.measureText(ribbonText).width + 44);
      const ribbonY = pY + pH + 12;
      ctx.fillStyle = 'rgba(13, 19, 34, 0.9)';
      ctx.strokeStyle = `${route.accentColor}aa`;
      ctx.lineWidth = 1.5;
      drawRoundedRect(ctx, (W - ribbonW) / 2, ribbonY, ribbonW, 36, 18);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff1d3';
      ctx.fillText(ribbonText, W / 2, ribbonY + 25);

      // 5. Ending Title & Subtitle
      ctx.fillStyle = '#fff5e0';
      ctx.font = '700 54px "Songti SC", "Noto Serif SC", Georgia, serif';
      ctx.fillText(ending.title, W / 2, 634);

      ctx.fillStyle = '#e5dccb';
      ctx.font = '400 22px "PingFang SC", "Noto Sans SC", sans-serif';
      const subLines = wrapChineseText(ctx, ending.subtitle, W - 130);
      subLines.slice(0, 2).forEach((ln, i) => {
        ctx.fillText(ln, W / 2, 676 + i * 31);
      });

      // 6. Parchment Quote Card
      const cardX = 68;
      const cardY = 730;
      const cardW = W - 136;
      const cardH = 236;
      const parchGrad = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardH);
      parchGrad.addColorStop(0, '#f5ebd6');
      parchGrad.addColorStop(1, '#e6d6b5');
      ctx.fillStyle = parchGrad;
      drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 16);
      ctx.fill();

      ctx.strokeStyle = '#a88346';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, cardX + 8, cardY + 8, cardW - 16, cardH - 16, 12);
      ctx.stroke();

      ctx.fillStyle = '#7c5723';
      ctx.font = '600 18px Georgia, serif';
      ctx.fillText('—  DESTINY EPIGRAPH · 结局铭文  —', W / 2, cardY + 42);

      ctx.fillStyle = '#2d2013';
      ctx.font = '700 26px "Songti SC", "Noto Serif SC", serif';
      const quoteLines = wrapChineseText(ctx, `“${ending.quote}”`, cardW - 84);
      const qStartY = cardY + 98 + (quoteLines.length <= 2 ? 14 : 0);
      quoteLines.slice(0, 3).forEach((ln, i) => {
        ctx.fillText(ln, W / 2, qStartY + i * 38);
      });

      if (ending.signature) {
        ctx.textAlign = 'right';
        ctx.fillStyle = '#5c3f1d';
        ctx.font = '600 19px "Songti SC", "Noto Serif SC", serif';
        ctx.fillText(`—— ${ending.signature}`, cardX + cardW - 36, cardY + cardH - 26);
        ctx.textAlign = 'center';
      }

      // 7. Stats Strip (4 columns)
      const statY = 998;
      const statH = 104;
      ctx.fillStyle = 'rgba(13, 19, 32, 0.88)';
      ctx.strokeStyle = 'rgba(212, 175, 106, 0.45)';
      ctx.lineWidth = 1.5;
      drawRoundedRect(ctx, 68, statY, W - 136, statH, 14);
      ctx.fill();
      ctx.stroke();

      const routeClueTotal = route.clueIds.length;
      const routeOwnedClues = route.clueIds.filter((id) => state.clues.includes(id)).length;
      const statCols = [
        { label: `${route.statLabels.primary}值`, val: String(state.iron), color: '#ee9499' },
        { label: `${route.statLabels.secondary}值`, val: String(state.mercy), color: '#8ad4e8' },
        { label: '真相度', val: String(state.truth), color: '#f4d99e' },
        {
          label: routeClueTotal > 0 ? '本篇密档' : '视角印章',
          val: routeClueTotal > 0 ? `${routeOwnedClues}/${routeClueTotal}` : `${state.completedRoutes.length}/4`,
          color: '#f4d99e'
        }
      ];
      const colW = (W - 136) / 4;
      statCols.forEach((col, i) => {
        const cx = 68 + colW * i + colW / 2;
        ctx.fillStyle = '#a2adc2';
        ctx.font = '500 18px "PingFang SC", sans-serif';
        ctx.fillText(col.label, cx, statY + 38);
        ctx.fillStyle = col.color;
        ctx.font = '700 32px Georgia, serif';
        ctx.fillText(col.val, cx, statY + 82);
      });

      // 8. Four Perspective Wax Seals Row
      const sealY = 1152;
      ctx.fillStyle = '#d4af6a';
      ctx.font = '600 18px "PingFang SC", sans-serif';
      ctx.fillText(`四重视角命运火漆印章（已点亮 ${state.completedRoutes.length} / 4）`, W / 2, sealY);

      const sealSpacing = 148;
      const startSealX = W / 2 - sealSpacing * 1.5;
      PLAYABLE_ROUTE_ORDER.forEach((rid, idx) => {
        const r = ROUTES[rid];
        const unlocked = state.completedRoutes.includes(rid);
        const cx = startSealX + idx * sealSpacing;
        const cy = sealY + 58;

        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.fillStyle = unlocked ? 'rgba(146, 39, 48, 0.92)' : 'rgba(22, 28, 42, 0.72)';
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = unlocked ? '#f0d394' : 'rgba(155, 165, 185, 0.35)';
        ctx.stroke();

        ctx.fillStyle = unlocked ? '#fff3d6' : '#737f96';
        ctx.font = '700 18px "Songti SC", "Noto Serif SC", serif';
        ctx.fillText(unlocked ? '印' : '未', cx, cy + 7);

        ctx.fillStyle = unlocked ? '#f2dfb8' : '#8590a6';
        ctx.font = '500 17px "PingFang SC", sans-serif';
        ctx.fillText(r.shortName, cx, cy + 58);
      });

      // 9. Footer Share URL
      ctx.fillStyle = 'rgba(212, 175, 106, 0.45)';
      ctx.fillRect(140, 1296, W - 280, 1);

      ctx.fillStyle = '#cbbca0';
      ctx.font = '500 18px Georgia, "PingFang SC", serif';
      ctx.fillText('在线畅玩多视角互动推理剧 · anneluc.github.io/monte-cristo-game', W / 2, 1334);

      if (!cancelled) {
        setDataUrl(canvas.toDataURL('image/png'));
        setRendering(false);
      }
    }

    renderPoster();
    return () => {
      cancelled = true;
    };
  }, [ending, route, state]);

  const handleDownload = () => {
    if (!dataUrl) return;
    SoundEngine.play('seal');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `基督山归来手札_${ending.title}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setSavedTip(true);
    window.setTimeout(() => setSavedTip(false), 2600);
  };

  return (
    <div className="drawer-sheet" onClick={onClose}>
      <div
        className="drawer-content"
        style={{ maxHeight: '92vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700, color: 'var(--accent-gold-soft)' }}>
              🖼 命运手札 · 典藏纪念海报
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
              9:16 高清油画纪念卡 · 手机端可直接长按海报保存分享
            </div>
          </div>
          <button className="hud-btn" onClick={onClose}>
            关闭
          </button>
        </div>

        <div
          className="drawer-body"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            paddingTop: 12
          }}
        >
          {rendering || !dataUrl ? (
            <div style={{ padding: '60px 16px', color: 'var(--accent-gold-soft)', fontSize: 13 }}>
              正在绘制高清古典油画纪念海报…
            </div>
          ) : (
            <>
              <img
                src={dataUrl}
                alt={`《基督山：归来手札》${ending.title}纪念海报`}
                style={{
                  width: '100%',
                  maxWidth: 296,
                  borderRadius: 12,
                  border: '1.5px solid rgba(212, 175, 106, 0.65)',
                  boxShadow: '0 16px 40px rgba(0, 0, 0, 0.72)'
                }}
              />
              <button className="primary-btn" style={{ width: '100%', maxWidth: 296 }} onClick={handleDownload}>
                {savedTip ? '✓ 海报已触发下载！' : '⬇ 一键保存高清海报（PNG）'}
              </button>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.5 }}>
                微信或手机浏览器内若未自动下载，直接<strong>长按上方海报图</strong>即可保存到相册发给朋友！
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
