// Shared Canvas 2D primitives: rounded rect, arch portrait frame, cover image, Chinese wrap, particles, hit regions
(function (root) {
  function drawRoundRect(ctx, x, y, w, h, r) {
    var rad = Math.min(r || 0, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawArchPath(ctx, x, y, w, h, bottomR) {
    var archR = w / 2;
    var br = bottomR || 14;
    ctx.beginPath();
    ctx.moveTo(x, y + archR);
    ctx.arc(x + archR, y + archR, archR, Math.PI, 0, false);
    ctx.lineTo(x + w, y + h - br);
    ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
    ctx.lineTo(x + br, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - br);
    ctx.closePath();
  }

  function drawCoverImage(ctx, img, dx, dy, dw, dh, focusTop) {
    if (!img || !img.width || !img.height) return;
    var ir = img.width / img.height;
    var dr = dw / dh;
    var sx = 0;
    var sy = 0;
    var sw = img.width;
    var sh = img.height;
    if (ir > dr) {
      sw = img.height * dr;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / dr;
      sy = focusTop ? 0 : (img.height - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  var NO_LINE_START = '，。！？；：、”’）】》…—,.!?;:)';

  function wrapText(ctx, text, maxWidth) {
    var str = String(text || '');
    var paragraphs = str.split('\n');
    var lines = [];
    for (var p = 0; p < paragraphs.length; p++) {
      var para = paragraphs[p];
      var line = '';
      for (var i = 0; i < para.length; i++) {
        var ch = para.charAt(i);
        var test = line + ch;
        if (ctx.measureText(test).width > maxWidth && line.length > 0) {
          if (NO_LINE_START.indexOf(ch) !== -1) {
            lines.push(line + ch);
            line = '';
          } else {
            lines.push(line);
            line = ch;
          }
        } else {
          line = test;
        }
      }
      if (line || para.length === 0) lines.push(line);
    }
    return lines;
  }

  function drawButton(ctx, x, y, w, h, label, variant, hits, onTap, opts) {
    var o = opts || {};
    var r = o.radius != null ? o.radius : 12;
    drawRoundRect(ctx, x, y, w, h, r);
    if (variant === 'primary') {
      var g = ctx.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, '#c79c52');
      g.addColorStop(0.5, '#e8c882');
      g.addColorStop(1, '#b5843c');
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 243, 214, 0.72)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = '#1b1307';
    } else if (variant === 'danger') {
      ctx.fillStyle = 'rgba(138, 36, 44, 0.85)';
      ctx.fill();
      ctx.strokeStyle = '#e56f77';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = '#ffe5e7';
    } else if (variant === 'selected') {
      ctx.fillStyle = 'rgba(46, 36, 22, 0.94)';
      ctx.fill();
      ctx.strokeStyle = o.borderColor || '#e2be76';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = '#fff3da';
    } else {
      ctx.fillStyle = o.bg || 'rgba(16, 22, 36, 0.88)';
      ctx.fill();
      ctx.strokeStyle = o.borderColor || 'rgba(212, 175, 106, 0.42)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.fillStyle = o.textColor || '#ede4d2';
    }

    ctx.textAlign = o.align || 'center';
    ctx.textBaseline = 'middle';
    ctx.font = (o.bold !== false ? '700 ' : '500 ') + (o.fontSize || 13) + 'px "PingFang SC", "Songti SC", sans-serif';
    var tx = o.align === 'left' ? x + 12 : x + w / 2;
    ctx.fillText(label, tx, y + h / 2 + 0.5);

    if (hits && onTap && !o.disabled) {
      hits.push({
        x: x,
        y: y,
        w: w,
        h: h,
        onTap: onTap,
        onDown: o.onDown,
        onUp: o.onUp
      });
    }
  }

  function createParticles(width, height, count) {
    var arr = [];
    for (var i = 0; i < count; i++) {
      arr.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.8 + Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.15 - Math.random() * 0.35,
        alpha: 0.16 + Math.random() * 0.42
      });
    }
    return arr;
  }

  function updateAndDrawParticles(ctx, particles, width, height, sceneId) {
    var isRain = sceneId === 'sc_stormy_sea' || sceneId === 'sc_villefort_mansion';
    var isEmber = sceneId === 'sc_monte_cristo_cave' || sceneId === 'sc_mercedes_night' || sceneId === 'sc_roman_catacomb';
    ctx.save();
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      if (isRain) {
        p.x -= 0.7;
        p.y += 4.2;
        if (p.y > height) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        ctx.strokeStyle = 'rgba(186, 214, 240, ' + (p.alpha * 0.65) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - 2, p.y + 11);
        ctx.stroke();
      } else {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -6) {
          p.y = height + 6;
          p.x = Math.random() * width;
        }
        if (p.x < -6) p.x = width + 6;
        if (p.x > width + 6) p.x = -6;
        ctx.fillStyle = isEmber
          ? 'rgba(245, 185, 92, ' + p.alpha + ')'
          : 'rgba(242, 224, 184, ' + (p.alpha * 0.85) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  var api = {
    drawRoundRect: drawRoundRect,
    drawArchPath: drawArchPath,
    drawCoverImage: drawCoverImage,
    wrapText: wrapText,
    drawButton: drawButton,
    createParticles: createParticles,
    updateAndDrawParticles: updateAndDrawParticles
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.MC_UI = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this);
