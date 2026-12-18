// Canvas 2D interactive overlays: PropModal, IdentityOverlay, all 6 Minigames & ParisBoard
(function (root) {
  function createOverlayRenderer(UI, DATA, runtime, audio, ads) {
    function renderIdentitySwitch(ctx, W, H, node, hits, engine) {
      var idMeta = DATA.IDENTITIES[node.identity] || DATA.IDENTITIES.dantes;
      ctx.fillStyle = 'rgba(7, 10, 18, 0.9)';
      ctx.fillRect(0, 0, W, H);

      var cardX = 24;
      var cardW = W - 48;
      var cardY = H * 0.22;
      var cardH = 340;
      UI.drawRoundRect(ctx, cardX, cardY, cardW, cardH, 18);
      ctx.fillStyle = 'rgba(15, 20, 34, 0.96)';
      ctx.fill();
      ctx.strokeStyle = idMeta.accentColor;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = idMeta.accentColor;
      ctx.font = '600 11px Georgia, serif';
      ctx.fillText(idMeta.latinMotto || 'IDENTITY SHIFT', W / 2, cardY + 34);

      ctx.fillStyle = '#fff3dc';
      ctx.font = '700 24px "Songti SC", "PingFang SC", serif';
      ctx.fillText(idMeta.emblem + ' ' + idMeta.name, W / 2, cardY + 74);

      ctx.fillStyle = '#cbbda6';
      ctx.font = '500 12px "PingFang SC", sans-serif';
      ctx.fillText(node.subtitle || idMeta.title, W / 2, cardY + 104);

      ctx.fillStyle = '#ece3d2';
      ctx.font = '500 14px "Songti SC", "PingFang SC", serif';
      var qLines = UI.wrapText(ctx, '“' + node.quote + '”', cardW - 44);
      for (var i = 0; i < Math.min(qLines.length, 4); i++) {
        ctx.fillText(qLines[i], W / 2, cardY + 154 + i * 24);
      }

      UI.drawButton(ctx, cardX + 26, cardY + cardH - 64, cardW - 52, 44, '披挂此身份，继续前行 →', 'primary', hits, function () {
        engine.advanceDialogue();
      });
    }

    function renderPropModal(ctx, W, H, node, hits, engine) {
      var prop = node.prop;
      var opened = engine.isPropOpened();

      ctx.fillStyle = 'rgba(7, 10, 18, 0.84)';
      ctx.fillRect(0, 0, W, H);

      var cardX = 18;
      var cardW = W - 36;
      var cardY = Math.max(runtime.safeTop + 18, 72);
      var cardH = H - cardY - runtime.safeBottom - 26;

      var g = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardH);
      g.addColorStop(0, '#f4ead3');
      g.addColorStop(1, '#e3d2ae');
      UI.drawRoundRect(ctx, cardX, cardY, cardW, cardH, 16);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = '#9c7840';
      ctx.lineWidth = 2;
      ctx.stroke();

      UI.drawRoundRect(ctx, cardX + 7, cardY + 7, cardW - 14, cardH - 14, 12);
      ctx.strokeStyle = 'rgba(130, 94, 42, 0.45)';
      ctx.lineWidth = 1;
      ctx.stroke();

      var y = cardY + 26;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = '#7c5522';
      ctx.font = '600 10.5px Georgia, serif';
      ctx.fillText((prop.dateLabel || '1815–1838 密档原件') + ' · ' + prop.kind.toUpperCase(), W / 2, y);
      y += 20;

      ctx.fillStyle = '#2a1d11';
      ctx.font = '700 18px "Songti SC", "PingFang SC", serif';
      var tLines = UI.wrapText(ctx, prop.title, cardW - 44);
      for (var t = 0; t < tLines.length; t++) {
        ctx.fillText(tLines[t], W / 2, y);
        y += 24;
      }

      if (prop.subtitle) {
        ctx.fillStyle = '#6c4d28';
        ctx.font = '500 11.5px "PingFang SC", sans-serif';
        ctx.fillText(prop.subtitle, W / 2, y);
        y += 20;
      }

      // Divider
      ctx.fillStyle = 'rgba(130, 94, 42, 0.35)';
      ctx.fillRect(cardX + 24, y + 2, cardW - 48, 1);
      y += 14;

      if (!opened && prop.sealLabel) {
        // Sealed wax state
        var cx = W / 2;
        var cy = cardY + cardH * 0.48;
        ctx.beginPath();
        ctx.arc(cx, cy, 48, 0, Math.PI * 2);
        ctx.fillStyle = '#992c34';
        ctx.fill();
        ctx.strokeStyle = '#d4af6a';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = '#fff2d8';
        ctx.font = '700 13px "Songti SC", serif';
        ctx.textBaseline = 'middle';
        ctx.fillText(prop.sealLabel, cx, cy);

        ctx.fillStyle = '#5e4323';
        ctx.font = '500 12.5px "PingFang SC", sans-serif';
        ctx.fillText('点击上方火漆印章拆阅密件', cx, cy + 72);

        hits.push({
          x: cx - 64,
          y: cy - 64,
          w: 128,
          h: 128,
          onTap: function () {
            audio.playSfx('seal');
            runtime.vibrate('medium');
            engine.setPropOpened(true);
          }
        });
      } else {
        // Full text body
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#2d2013';
        ctx.font = '500 13px "Songti SC", "PingFang SC", serif';
        var paragraphs = prop.body || [];
        if (prop.hiddenText && prop.hiddenText.length) {
          paragraphs = paragraphs.concat(['【暗火显影】'].concat(prop.hiddenText));
        }
        var maxY = cardY + cardH - 76;
        for (var p = 0; p < paragraphs.length; p++) {
          var pLines = UI.wrapText(ctx, paragraphs[p], cardW - 44);
          for (var l = 0; l < pLines.length; l++) {
            if (y > maxY) break;
            ctx.fillText(pLines[l], cardX + 22, y);
            y += 20;
          }
          y += 8;
        }

        if (prop.redStamp) {
          ctx.save();
          ctx.translate(cardX + cardW - 74, cardY + cardH - 102);
          ctx.rotate(-0.18);
          UI.drawRoundRect(ctx, -50, -14, 100, 28, 4);
          ctx.strokeStyle = 'rgba(176, 40, 48, 0.85)';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = 'rgba(176, 40, 48, 0.9)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = '700 11px "PingFang SC", sans-serif';
          ctx.fillText(prop.redStamp, 0, 0);
          ctx.restore();
        }

        UI.drawButton(
          ctx,
          cardX + 22,
          cardY + cardH - 58,
          cardW - 44,
          42,
          '收起密档，继续推进 →',
          'primary',
          hits,
          function () {
            engine.completeProp();
          }
        );
      }
    }

    function renderMinigame(ctx, W, H, node, hits, engine) {
      var mg = engine.getMgState();
      if (!mg) return;

      ctx.fillStyle = 'rgba(7, 10, 18, 0.88)';
      ctx.fillRect(0, 0, W, H);

      var cardX = 14;
      var cardW = W - 28;
      var cardY = Math.max(runtime.safeTop + 14, 62);
      var cardH = H - cardY - runtime.safeBottom - 16;

      UI.drawRoundRect(ctx, cardX, cardY, cardW, cardH, 16);
      ctx.fillStyle = 'rgba(16, 21, 34, 0.97)';
      ctx.fill();
      ctx.strokeStyle = '#c9a35f';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // 1. Dig Stealth
      if (mg.kind === 'dig_stealth') {
        var cfg = node.config;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#d4af6a';
        ctx.font = '600 10px Georgia, serif';
        ctx.fillText('INTERACTIVE STEALTH · 潜行掘墙', W / 2, cardY + 18);
        ctx.fillStyle = '#fff3da';
        ctx.font = '700 19px "Songti SC", serif';
        ctx.fillText(cfg.title, W / 2, cardY + 38);

        var lampColor =
          mg.guardPhase === 'inspect' ? '#e55c63' : mg.guardPhase === 'warning' ? '#e5b259' : '#5da3bd';
        UI.drawRoundRect(ctx, cardX + 16, cardY + 86, cardW - 32, 50, 10);
        ctx.fillStyle = 'rgba(10, 15, 25, 0.85)';
        ctx.fill();
        ctx.strokeStyle = lampColor;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.fillStyle = '#f5ebd8';
        ctx.font = '600 12.5px "PingFang SC", sans-serif';
        ctx.textBaseline = 'middle';
        ctx.fillText(mg.msg, W / 2, cardY + 111);

        // Progress bar
        var barX = cardX + 20;
        var barW = cardW - 40;
        var barY = cardY + 170;
        UI.drawRoundRect(ctx, barX, barY, barW, 18, 9);
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fill();
        UI.drawRoundRect(ctx, barX, barY, Math.max(12, (barW * mg.progress) / 100), 18, 9);
        ctx.fillStyle = '#e2be76';
        ctx.fill();

        ctx.fillStyle = '#f0d9a8';
        ctx.font = '700 14px Georgia, serif';
        ctx.fillText('石壁掘通进度：' + Math.round(mg.progress) + '%', W / 2, barY + 38);

        if (mg.progress < 100) {
          UI.drawButton(
            ctx,
            cardX + 20,
            cardY + 260,
            cardW - 40,
            78,
            mg.digging ? '⛏ 正在掘墙…（听见脚步立刻松手！）' : '✊ 按住此处持续掘墙（松手屏息装睡）',
            mg.digging ? 'primary' : 'secondary',
            hits,
            function () {},
            {
              onDown: function () { mg.digging = true; },
              onUp: function () { mg.digging = false; }
            }
          );
        } else {
          UI.drawButton(ctx, cardX + 20, cardY + 268, cardW - 40, 48, '移开松动石块，进入 27 号囚室 →', 'primary', hits, function () {
            engine.completeMinigame({ perfect: mg.caught === 0, achievementId: cfg.achievementId });
          });
        }
        return;
      }

      // 2. Clue Board (Oil Portraits + Real Crimson Strings)
      if (mg.kind === 'clue_board') {
        var cCfg = node.config;
        var pairs = cCfg.pairs;
        var rightItems = mg.rightItems;
        var portraitMap = {
          p_danglars: 'danglars',
          p_fernand: 'fernand',
          p_villefort: 'villefort',
          p_cade: 'caderousse'
        };

        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#d4af6a';
        ctx.font = '600 10px Georgia, serif';
        ctx.fillText('CASE DOSSIER · 侦探红线卷宗板', W / 2, cardY + 14);
        ctx.fillStyle = '#fff3da';
        ctx.font = '700 17px "Songti SC", serif';
        ctx.fillText(cCfg.title, W / 2, cardY + 32);

        UI.drawRoundRect(ctx, cardX + 12, cardY + 60, cardW - 24, 34, 8);
        ctx.fillStyle = 'rgba(212, 175, 106, 0.14)';
        ctx.fill();
        ctx.fillStyle = '#f2dfb8';
        ctx.font = '500 11px "PingFang SC", sans-serif';
        ctx.textBaseline = 'middle';
        ctx.fillText(mg.msg.slice(0, 28), W / 2, cardY + 77);

        var startY = cardY + 108;
        var rowH = 66;
        var rowGap = 10;
        var leftW = 114;
        var midGap = 32;
        var rightX = cardX + 12 + leftW + midGap;
        var rightW = cardW - 24 - leftW - midGap;

        // Draw matched crimson Bézier strings first
        for (var m = 0; m < mg.matched.length; m++) {
          var lid = mg.matched[m];
          var lIdx = -1;
          var rIdx = -1;
          for (var a = 0; a < pairs.length; a++) {
            if (pairs[a].leftId === lid) {
              lIdx = a;
              for (var b = 0; b < rightItems.length; b++) {
                if (rightItems[b].rightId === pairs[a].rightId) rIdx = b;
              }
            }
          }
          if (lIdx >= 0 && rIdx >= 0) {
            var x1 = cardX + 12 + leftW;
            var y1 = startY + lIdx * (rowH + rowGap) + rowH / 2;
            var x2 = rightX;
            var y2 = startY + rIdx * (rowH + rowGap) + rowH / 2;
            ctx.strokeStyle = '#d6454e';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.bezierCurveTo(x1 + midGap * 0.55, y1, x2 - midGap * 0.55, y2, x2, y2);
            ctx.stroke();
          }
        }

        // Left column (Portraits)
        for (var i = 0; i < pairs.length; i++) {
          (function (p, idx) {
            var ry = startY + idx * (rowH + rowGap);
            var matched = mg.matched.indexOf(p.leftId) !== -1;
            var selected = mg.selectedLeft === p.leftId;
            UI.drawRoundRect(ctx, cardX + 12, ry, leftW, rowH, 10);
            ctx.fillStyle = matched
              ? 'rgba(112, 32, 38, 0.5)'
              : selected
              ? 'rgba(212, 175, 106, 0.28)'
              : 'rgba(28, 25, 22, 0.95)';
            ctx.fill();
            ctx.strokeStyle = matched ? '#d64e56' : selected ? '#ffe6ad' : 'rgba(186, 150, 96, 0.48)';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            var charKey = p.avatarId || portraitMap[p.leftId];
            var pImg = charKey ? runtime.getImage('assets/portraits/' + charKey + '.jpg') : null;
            if (pImg) {
              ctx.save();
              UI.drawArchPath(ctx, cardX + 18, ry + 11, 34, 44, 6);
              ctx.clip();
              UI.drawCoverImage(ctx, pImg, cardX + 18, ry + 11, 34, 44, true);
              ctx.restore();
            }
            var parts = p.leftLabel.split('·');
            var shortName = parts[parts.length - 1].trim();
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#fff2d8';
            ctx.font = '700 11.5px "PingFang SC", sans-serif';
            ctx.fillText(shortName.slice(0, 6), cardX + 58, ry + 26);
            ctx.fillStyle = matched ? '#f2a4a9' : '#c6b698';
            ctx.font = '500 9.5px "PingFang SC", sans-serif';
            ctx.fillText(matched ? '✓ 已连线' : '点击选择', cardX + 58, ry + 45);

            if (!matched) {
              hits.push({
                x: cardX + 12,
                y: ry,
                w: leftW,
                h: rowH,
                onTap: function () {
                  audio.playSfx('tap');
                  mg.selectedLeft = p.leftId;
                }
              });
            }
          })(pairs[i], i);
        }

        // Right column (Clue slips)
        for (var j = 0; j < rightItems.length; j++) {
          (function (rp, idx) {
            var ry = startY + idx * (rowH + rowGap);
            var matched = mg.matched.indexOf(rp.leftId) !== -1;
            UI.drawRoundRect(ctx, rightX, ry, rightW, rowH, 10);
            ctx.fillStyle = matched ? '#efe2c3' : '#e5d4b1';
            ctx.fill();
            ctx.strokeStyle = matched ? '#c94c54' : '#9c7840';
            ctx.lineWidth = matched ? 1.8 : 1.2;
            ctx.stroke();

            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillStyle = '#2d2013';
            ctx.font = '600 10.5px "PingFang SC", sans-serif';
            var rLines = UI.wrapText(ctx, rp.rightLabel, rightW - 16);
            for (var ln = 0; ln < Math.min(rLines.length, 3); ln++) {
              ctx.fillText(rLines[ln], rightX + 8, ry + 10 + ln * 16);
            }

            if (!matched) {
              hits.push({
                x: rightX,
                y: ry,
                w: rightW,
                h: rowH,
                onTap: function () {
                  if (!mg.selectedLeft) {
                    mg.msg = '请先点击左侧一位人物头像！';
                    return;
                  }
                  if (mg.selectedLeft === rp.leftId) {
                    audio.playSfx('present_ok');
                    runtime.vibrate('light');
                    mg.matched.push(rp.leftId);
                    mg.selectedLeft = null;
                    mg.msg = '✓ 红线钉牢！拼合正确！';
                  } else {
                    audio.playSfx('present_fail');
                    runtime.vibrate('medium');
                    mg.mistakes += 1;
                    mg.msg = '✗ 线索尚未吻合，再核对人物与事实！';
                  }
                }
              });
            }
          })(rightItems[j], j);
        }

        if (mg.matched.length === pairs.length) {
          UI.drawButton(ctx, cardX + 20, cardY + cardH - 56, cardW - 40, 44, '真相全貌已连线！继续推进 →', 'primary', hits, function () {
            engine.completeMinigame({ perfect: mg.mistakes === 0, achievementId: cCfg.achievementId });
          });
        } else if (ads) {
          var liveHintC = ads.isLiveAd && ads.isLiveAd('faria_hint');
          UI.drawButton(ctx, cardX + 20, cardY + cardH - 50, cardW - 40, 36, liveHintC ? '🕯 法利亚神父锦囊（激励提示）' : '🕯 请教法利亚神父线索', 'secondary', hits, function () {
            ads.showRewardedAd('faria_hint', '法利亚神父锦囊', function () {
              engine.openFariaHint();
            });
          }, { fontSize: 11.5 });
        }
        return;
      }

      // 3. Spot Contradiction
      if (mg.kind === 'spot_contradiction') {
        var sCfg = node.config;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#d4af6a';
        ctx.font = '600 10px Georgia, serif';
        ctx.fillText('SPOT CONTRADICTION · 一言破谎', W / 2, cardY + 14);
        ctx.fillStyle = '#fff3da';
        ctx.font = '700 18px "Songti SC", serif';
        ctx.fillText(sCfg.title, W / 2, cardY + 34);

        UI.drawRoundRect(ctx, cardX + 14, cardY + 64, cardW - 28, 48, 10);
        ctx.fillStyle = 'rgba(212, 175, 106, 0.13)';
        ctx.fill();
        ctx.fillStyle = '#f2dfb8';
        ctx.font = '500 11.5px "PingFang SC", sans-serif';
        var fbLines = UI.wrapText(ctx, mg.feedback, cardW - 48);
        for (var f = 0; f < Math.min(fbLines.length, 2); f++) {
          ctx.fillText(fbLines[f], W / 2, cardY + 72 + f * 17);
        }

        var sy = cardY + 126;
        for (var si = 0; si < sCfg.segments.length; si++) {
          (function (seg) {
            ctx.font = '500 12.5px "Songti SC", "PingFang SC", serif';
            var lines = UI.wrapText(ctx, seg.text, cardW - 56);
            var boxH = Math.max(54, lines.length * 19 + 20);
            UI.drawRoundRect(ctx, cardX + 16, sy, cardW - 32, boxH, 10);
            ctx.fillStyle = mg.solved && seg.isLie ? 'rgba(62, 138, 96, 0.35)' : 'rgba(22, 30, 48, 0.92)';
            ctx.fill();
            ctx.strokeStyle = mg.solved && seg.isLie ? '#7de0a8' : 'rgba(212, 175, 106, 0.36)';
            ctx.lineWidth = 1.4;
            ctx.stroke();

            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillStyle = '#f4ece0';
            for (var k = 0; k < lines.length; k++) {
              ctx.fillText(lines[k], cardX + 28, sy + 10 + k * 19);
            }

            if (!mg.solved) {
              hits.push({
                x: cardX + 16,
                y: sy,
                w: cardW - 32,
                h: boxH,
                onTap: function () {
                  if (seg.isLie) {
                    audio.playSfx('present_ok');
                    runtime.vibrate('medium');
                    mg.solved = true;
                    mg.feedback = '✓ 击中要害！' + sCfg.successLine;
                  } else {
                    audio.playSfx('present_fail');
                    runtime.vibrate('light');
                    mg.mistakes += 1;
                    mg.feedback = '✗ ' + (seg.wrongReason || '这句话尚无致命破绽，再细看其他句子！');
                  }
                }
              });
            }
            sy += boxH + 10;
          })(sCfg.segments[si]);
        }

        if (mg.solved) {
          UI.drawButton(ctx, cardX + 20, cardY + cardH - 56, cardW - 40, 44, '拆穿谎言，乘胜追击 →', 'primary', hits, function () {
            engine.completeMinigame({ perfect: mg.mistakes === 0, achievementId: sCfg.achievementId });
          });
        } else if (ads) {
          var liveHintS = ads.isLiveAd && ads.isLiveAd('faria_hint');
          UI.drawButton(ctx, cardX + 20, cardY + cardH - 50, cardW - 40, 36, liveHintS ? '🕯 法利亚神父锦囊（看激励获取破绽提示）' : '🕯 请教法利亚神父（获取破绽提示）', 'secondary', hits, function () {
            ads.showRewardedAd('faria_hint', '法利亚神父锦囊', function () {
              engine.openFariaHint();
            });
          }, { fontSize: 11.5 });
        }
        return;
      }

      // 4. Telegraph Puzzle
      if (mg.kind === 'telegraph_puzzle') {
        var tCfg = node.config;
        var labels = ['水平 0°', '上扬 45°', '竖直 90°', '斜降 135°'];
        var allMatch =
          mg.arms[0] === tCfg.targetCode[0] &&
          mg.arms[1] === tCfg.targetCode[1] &&
          mg.arms[2] === tCfg.targetCode[2];

        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#d4af6a';
        ctx.font = '600 10px Georgia, serif';
        ctx.fillText('CHAPPE TELEGRAPH · 光学信号塔', W / 2, cardY + 14);
        ctx.fillStyle = '#fff3da';
        ctx.font = '700 18px "Songti SC", serif';
        ctx.fillText(tCfg.title, W / 2, cardY + 34);

        // Draw semaphore tower preview
        var cx = W / 2;
        var baseY = cardY + 210;
        ctx.strokeStyle = '#c8a566';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx, baseY);
        ctx.lineTo(cx, baseY - 105);
        ctx.stroke();

        var angles = [0, -Math.PI / 4, -Math.PI / 2, Math.PI / 4];
        for (var k = 0; k < 3; k++) {
          var ay = baseY - 92 + k * 28;
          var ang = angles[mg.arms[k] % 4];
          ctx.save();
          ctx.translate(cx, ay);
          ctx.rotate(ang);
          ctx.strokeStyle = mg.arms[k] === tCfg.targetCode[k] ? '#8ce0b0' : '#f0d394';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(-46, 0);
          ctx.lineTo(46, 0);
          ctx.stroke();
          ctx.restore();
        }

        // 3 Arm Control Buttons
        for (var idx = 0; idx < 3; idx++) {
          (function (armIdx) {
            var by = cardY + 240 + armIdx * 64;
            var ok = mg.arms[armIdx] === tCfg.targetCode[armIdx];
            UI.drawButton(
              ctx,
              cardX + 20,
              by,
              cardW - 40,
              52,
              '臂杆 ' + (armIdx + 1) + '：' + labels[mg.arms[armIdx]] + (ok ? '  ✓ 已对准' : '（点此旋转 · 目标：' + tCfg.codeHints[armIdx] + '）'),
              ok ? 'selected' : 'secondary',
              hits,
              function () {
                audio.playSfx('tap');
                mg.arms[armIdx] = (mg.arms[armIdx] + 1) % 4;
              },
              { fontSize: 11.5 }
            );
          })(idx);
        }

        if (allMatch) {
          UI.drawButton(ctx, cardX + 20, cardY + cardH - 56, cardW - 40, 44, '📡 发送改写急报至巴黎！→', 'primary', hits, function () {
            audio.playSfx('present_ok');
            engine.completeMinigame({ perfect: true, achievementId: tCfg.achievementId });
          });
        } else if (ads) {
          var liveHintT = ads.isLiveAd && ads.isLiveAd('faria_hint');
          UI.drawButton(ctx, cardX + 20, cardY + cardH - 50, cardW - 40, 36, liveHintT ? '🕯 法利亚神父锦囊（获取信号臂角度）' : '🕯 请教法利亚神父（获取信号臂角度）', 'secondary', hits, function () {
            ads.showRewardedAd('faria_hint', '法利亚神父锦囊', function () {
              engine.openFariaHint();
            });
          }, { fontSize: 11.5 });
        }
        return;
      }

      // 5. Treasure Hunt (2-Act: Cave Search + 3-Ring Brass Astrolabe Lock)
      if (mg.kind === 'treasure_hunt') {
        var thCfg = node.config;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#d4af6a';
        ctx.font = '600 10px Georgia, serif';
        ctx.fillText('MONTE CRISTO GROTTO · 双幕寻宝', W / 2, cardY + 14);
        ctx.fillStyle = '#fff3da';
        ctx.font = '700 18px "Songti SC", serif';
        ctx.fillText(mg.phase === 'torch' ? '第一幕 · 暗洞寻刻' : mg.phase === 'lock' ? '第二幕 · 三环黄铜星盘锁' : '斯帕达宝藏开启！', W / 2, cardY + 34);

        if (mg.phase === 'torch') {
          var boxX = cardX + 18;
          var boxY = cardY + 72;
          var boxW = cardW - 36;
          var boxH = 320;
          var caveImg = runtime.getImage('assets/scenes/sc_monte_cristo_cave.jpg');
          ctx.save();
          UI.drawRoundRect(ctx, boxX, boxY, boxW, boxH, 12);
          ctx.clip();
          if (caveImg) UI.drawCoverImage(ctx, caveImg, boxX, boxY, boxW, boxH, false);
          ctx.fillStyle = 'rgba(6, 8, 12, 0.72)';
          ctx.fillRect(boxX, boxY, boxW, boxH);

          var marks = [
            { id: 'm1', x: boxX + boxW * 0.24, y: boxY + boxH * 0.34, label: '⚜ 斯帕达徽' },
            { id: 'm2', x: boxX + boxW * 0.74, y: boxY + boxH * 0.48, label: '✕ 凿痕记' },
            { id: 'm3', x: boxX + boxW * 0.48, y: boxY + boxH * 0.76, label: '🗝 石匣缝' }
          ];
          for (var mk = 0; mk < marks.length; mk++) {
            (function (mObj) {
              var found = mg.foundMarks.indexOf(mObj.id) !== -1;
              ctx.beginPath();
              ctx.arc(mObj.x, mObj.y, 26, 0, Math.PI * 2);
              ctx.fillStyle = found ? 'rgba(232, 192, 108, 0.36)' : 'rgba(232, 192, 108, 0.16)';
              ctx.fill();
              ctx.strokeStyle = found ? '#ffe9b5' : 'rgba(232, 192, 108, 0.65)';
              ctx.lineWidth = 1.6;
              ctx.stroke();
              ctx.fillStyle = '#fff1cc';
              ctx.font = '700 10.5px "PingFang SC", sans-serif';
              ctx.textBaseline = 'middle';
              ctx.fillText(found ? '✓ ' + mObj.label : '✦ 点此探查', mObj.x, mObj.y);

              if (!found) {
                hits.push({
                  x: mObj.x - 32,
                  y: mObj.y - 32,
                  w: 64,
                  h: 64,
                  onTap: function () {
                    audio.playSfx('clue');
                    runtime.vibrate('light');
                    mg.foundMarks.push(mObj.id);
                  }
                });
              }
            })(marks[mk]);
          }
          ctx.restore();

          ctx.fillStyle = '#e5d8c0';
          ctx.font = '500 12px "PingFang SC", sans-serif';
          ctx.textBaseline = 'top';
          ctx.fillText('已探明隐藏暗记：' + mg.foundMarks.length + ' / 3', W / 2, boxY + boxH + 14);

          if (mg.foundMarks.length >= 3) {
            UI.drawButton(ctx, cardX + 20, cardY + cardH - 56, cardW - 40, 44, '撬开石壁暗格，解开三环星盘锁 →', 'primary', hits, function () {
              audio.playSfx('seal');
              mg.phase = 'lock';
            });
          }
        } else if (mg.phase === 'lock') {
          var lcx = W / 2;
          var lcy = cardY + 210;
          var radii = [92, 66, 40];
          var aligned = mg.rings[0] === 0 && mg.rings[1] === 0 && mg.rings[2] === 0;

          // Red 12-o'clock ruby pin
          ctx.beginPath();
          ctx.arc(lcx, lcy - 108, 6, 0, Math.PI * 2);
          ctx.fillStyle = aligned ? '#86e0b0' : '#e05862';
          ctx.fill();

          for (var r = 0; r < 3; r++) {
            var rad = radii[r];
            var gapAngle = -Math.PI / 2 + (mg.rings[r] * Math.PI) / 3;
            var halfGap = 0.24;
            ctx.beginPath();
            ctx.arc(lcx, lcy, rad, gapAngle + halfGap, gapAngle + Math.PI * 2 - halfGap);
            ctx.strokeStyle = mg.rings[r] === 0 ? '#f4d58d' : '#a8844c';
            ctx.lineWidth = 14;
            ctx.lineCap = 'butt';
            ctx.stroke();
          }

          var rLabels = ['旋转外环', '旋转中环', '旋转内环'];
          var btnW = (cardW - 48) / 3;
          for (var bi = 0; bi < 3; bi++) {
            (function (ringIdx) {
              var ok = mg.rings[ringIdx] === 0;
              UI.drawButton(
                ctx,
                cardX + 16 + ringIdx * (btnW + 8),
                cardY + 340,
                btnW,
                44,
                ok ? '✓ 已对齐' : '↻ ' + rLabels[ringIdx],
                ok ? 'selected' : 'secondary',
                hits,
                function () {
                  audio.playSfx('tap');
                  mg.rings[ringIdx] = (mg.rings[ringIdx] + 1) % 6;
                  mg.turns += 1;
                },
                { fontSize: 11 }
              );
            })(bi);
          }

          if (aligned) {
            UI.drawButton(ctx, cardX + 20, cardY + cardH - 56, cardW - 40, 44, '🗝 三环贯通！开启斯帕达宝藏 →', 'primary', hits, function () {
              audio.playSfx('present_ok');
              mg.phase = 'open';
            });
          }
        } else {
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#f4d99e';
          ctx.font = '700 34px Georgia, serif';
          ctx.fillText('👑 500 万法郎', W / 2, cardY + 190);
          ctx.fillStyle = '#e8dfd0';
          ctx.font = '500 13px "PingFang SC", sans-serif';
          ctx.fillText('罗马金币、红蓝宝石与钻石尽归你手！', W / 2, cardY + 236);
          UI.drawButton(ctx, cardX + 20, cardY + cardH - 56, cardW - 40, 44, '收入宝藏，踏上归来之路 →', 'primary', hits, function () {
            engine.completeMinigame({ perfect: mg.turns <= 9, achievementId: thCfg.achievementId });
          });
        }
        return;
      }

      // 6. Danglars Paris Bourse Market Trade
      if (mg.kind === 'market_trade') {
        var mCfg = node.config;
        var round = mCfg.rounds[mg.roundIdx];
        var totalPnl = mg.capital - mCfg.initialCapital;

        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#d4af6a';
        ctx.font = '600 10px Georgia, serif';
        ctx.fillText('BOURSE DE PARIS · 1838 巴黎交易所', W / 2, cardY + 14);
        ctx.fillStyle = '#fff3da';
        ctx.font = '700 18px "Songti SC", serif';
        ctx.fillText(mCfg.title, W / 2, cardY + 34);

        // Capital box + Equity polyline
        var capX = cardX + 14;
        var capY = cardY + 64;
        var capW = cardW - 28;
        var capH = 112;
        UI.drawRoundRect(ctx, capX, capY, capW, capH, 12);
        ctx.fillStyle = 'rgba(10, 14, 24, 0.85)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(212, 175, 106, 0.35)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.fillStyle = '#9ea7bc';
        ctx.font = '500 10.5px "PingFang SC", sans-serif';
        ctx.fillText('丹格拉尔银行可用资本', capX + 12, capY + 10);
        ctx.fillStyle = '#f7dfa8';
        ctx.font = '700 20px Georgia, serif';
        ctx.fillText(Math.round(mg.capital / 10000) + ' 万法郎', capX + 12, capY + 26);

        ctx.textAlign = 'right';
        ctx.fillStyle = totalPnl >= 0 ? '#8be0b0' : '#ff9ca2';
        ctx.font = '700 13px Georgia, serif';
        ctx.fillText((totalPnl >= 0 ? '+' : '') + Math.round(totalPnl / 10000) + '万', capX + capW - 12, capY + 28);

        // Chart line
        var minV = 3800000;
        var maxV = 7200000;
        ctx.strokeStyle = totalPnl >= 0 ? '#e3bd74' : '#e06c75';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (var hi = 0; hi < mg.history.length; hi++) {
          var hx = capX + 18 + (hi / mCfg.rounds.length) * (capW - 36);
          var ratio = Math.max(0, Math.min(1, (mg.history[hi] - minV) / (maxV - minV)));
          var hy = capY + capH - 12 - ratio * 44;
          if (hi === 0) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.stroke();

        if (!mg.finished && round) {
          var infoY = capY + capH + 12;
          UI.drawRoundRect(ctx, capX, infoY, capW, 92, 11);
          ctx.fillStyle = '#efe2c5';
          ctx.fill();
          ctx.textAlign = 'left';
          ctx.fillStyle = '#7a592b';
          ctx.font = '600 10px "PingFang SC", sans-serif';
          ctx.fillText(round.rumorSource + ' · ' + round.assetName + ' (' + (mg.roundIdx + 1) + '/3)', capX + 12, infoY + 10);
          ctx.fillStyle = '#2b2015';
          ctx.font = '700 14px "Songti SC", serif';
          ctx.fillText(round.headline, capX + 12, infoY + 30);
          ctx.fillStyle = '#4d3a24';
          ctx.font = '500 11.5px "PingFang SC", sans-serif';
          var subL = UI.wrapText(ctx, round.subhead, capW - 24);
          for (var sl = 0; sl < Math.min(subL.length, 2); sl++) {
            ctx.fillText(subL[sl], capX + 12, infoY + 52 + sl * 16);
          }

          var actY = infoY + 106;
          if (!mg.roundResult) {
            var actions = [
              { mode: 'cautious', label: 'Ⅰ · 谨慎观望（轻仓防雷）', delta: round.cautiousDelta },
              { mode: 'safe', label: 'Ⅱ · 稳健建仓（顺势跟单）', delta: round.safeDelta },
              { mode: 'bold', label: 'Ⅲ · 高倍杠杆豪赌（全力博弈）', delta: round.boldDelta }
            ];
            for (var ai = 0; ai < actions.length; ai++) {
              (function (act, idx) {
                UI.drawButton(ctx, capX, actY + idx * 54, capW, 44, act.label, idx === 2 ? 'danger' : 'secondary', hits, function () {
                  if (act.mode === 'bold') mg.boldCount += 1;
                  if (act.mode === 'cautious') mg.cautiousCount += 1;
                  mg.capital = Math.max(500000, mg.capital + act.delta);
                  mg.history.push(mg.capital);
                  audio.playSfx(act.delta >= 0 ? 'present_ok' : 'present_fail');
                  mg.roundResult = {
                    delta: act.delta,
                    narrative: round.outcomeText[act.mode]
                  };
                });
              })(actions[ai], ai);
            }
          } else {
            UI.drawRoundRect(ctx, capX, actY, capW, 118, 12);
            ctx.fillStyle = 'rgba(18, 24, 38, 0.94)';
            ctx.fill();
            ctx.strokeStyle = mg.roundResult.delta >= 0 ? '#74cc9a' : '#e06c75';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.textAlign = 'center';
            ctx.fillStyle = mg.roundResult.delta >= 0 ? '#8be0b0' : '#ff9ca2';
            ctx.font = '700 13.5px "PingFang SC", sans-serif';
            ctx.fillText(
              '本轮结算：' + (mg.roundResult.delta >= 0 ? '+' : '') + Math.round(mg.roundResult.delta / 10000) + ' 万法郎',
              W / 2,
              actY + 14
            );
            ctx.fillStyle = '#eae2d3';
            ctx.font = '500 12px "PingFang SC", sans-serif';
            var nLines = UI.wrapText(ctx, mg.roundResult.narrative, capW - 28);
            for (var nl = 0; nl < Math.min(nLines.length, 3); nl++) {
              ctx.fillText(nLines[nl], W / 2, actY + 42 + nl * 18);
            }

            UI.drawButton(ctx, capX, actY + 130, capW, 44, mg.roundIdx + 1 < mCfg.rounds.length ? '进入下一轮开盘 →' : '查看本季总账 →', 'primary', hits, function () {
              audio.playSfx('tap');
              mg.roundResult = null;
              if (mg.roundIdx + 1 < mCfg.rounds.length) mg.roundIdx += 1;
              else mg.finished = true;
            });
          }
        } else {
          ctx.textAlign = 'center';
          ctx.fillStyle = '#f3e5c7';
          ctx.font = '500 13px "PingFang SC", sans-serif';
          ctx.fillText('三轮震荡收盘！最终可用资本：' + Math.round(mg.capital / 10000) + ' 万法郎', W / 2, capY + capH + 46);
          UI.drawButton(ctx, capX, cardY + cardH - 56, capW, 44, '合上交易所账本，返回大厅 →', 'primary', hits, function () {
            engine.completeMinigame({
              perfect: mg.cautiousCount >= 2 || totalPnl >= -400000,
              achievementId: mCfg.achievementId,
              statDelta: {
                francs: totalPnl,
                iron: mg.boldCount * 8,
                mercy: mg.cautiousCount * 8 + (totalPnl >= -500000 ? 6 : 0),
                truth: 1
              }
            });
          });
        }
        return;
      }

      // 7. Paris Board (4-turn strategy card board)
      if (mg.kind === 'paris_board') {
        var cards = [
          { id: 'pb1', title: '雅尼纳密档造势', cost: 400000, target: 'morcerf', dmg: 45, tag: '重创莫尔塞夫' },
          { id: 'pb2', title: '收买信号塔电报员', cost: 500000, target: 'danglars', dmg: 50, tag: '做空丹格拉尔' },
          { id: 'pb3', title: '搜寻欧特伊旧管家', cost: 300000, target: 'villefort', dmg: 45, tag: '直击维尔福' },
          { id: 'pb4', title: '暗中守护瓦朗蒂娜', cost: 200000, target: 'villefort', dmg: 25, tag: '仁心 +12' }
        ];

        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#d4af6a';
        ctx.font = '600 10px Georgia, serif';
        ctx.fillText('PARIS STRATEGY BOARD · 第 ' + mg.turn + '/' + mg.maxTurns + ' 回合', W / 2, cardY + 14);
        ctx.fillStyle = '#fff3da';
        ctx.font = '700 18px "Songti SC", serif';
        ctx.fillText(node.title || '巴黎三方棋局沙盘', W / 2, cardY + 34);

        ctx.fillStyle = '#f2d99d';
        ctx.font = '600 12px "PingFang SC", sans-serif';
        ctx.fillText('剩余筹码：' + Math.round(mg.francs / 10000) + ' 万法郎', W / 2, cardY + 60);

        // 3 Target defense bars
        var houses = [
          { key: 'morcerf', name: '莫尔塞夫防线' },
          { key: 'danglars', name: '丹格拉尔信用' },
          { key: 'villefort', name: '维尔福声誉' }
        ];
        var hy = cardY + 88;
        for (var hi = 0; hi < houses.length; hi++) {
          var hk = houses[hi].key;
          var val = mg.targets[hk];
          ctx.textAlign = 'left';
          ctx.fillStyle = '#dcd3c2';
          ctx.font = '500 11px "PingFang SC", sans-serif';
          ctx.fillText(houses[hi].name + ' ' + val + '%', cardX + 18, hy);
          UI.drawRoundRect(ctx, cardX + 18, hy + 16, cardW - 36, 9, 4);
          ctx.fillStyle = 'rgba(255,255,255,0.12)';
          ctx.fill();
          UI.drawRoundRect(ctx, cardX + 18, hy + 16, ((cardW - 36) * val) / 100, 9, 4);
          ctx.fillStyle = val <= 55 ? '#7de0a8' : '#d8666e';
          ctx.fill();
          hy += 34;
        }

        // Strategy Cards
        var cy = hy + 12;
        if (mg.turn <= mg.maxTurns) {
          for (var ci = 0; ci < cards.length; ci++) {
            (function (c, idx) {
              var used = Boolean(mg.used[c.id]);
              UI.drawButton(
                ctx,
                cardX + 16,
                cy + idx * 54,
                cardW - 32,
                44,
                (used ? '✓ 已部署 · ' : '♟ ') + c.title + '（' + Math.round(c.cost / 10000) + '万 · ' + c.tag + '）',
                used ? 'selected' : 'secondary',
                hits,
                function () {
                  if (used) return;
                  audio.playSfx('seal');
                  mg.used[c.id] = true;
                  mg.francs = Math.max(0, mg.francs - c.cost);
                  mg.targets[c.target] = Math.max(0, mg.targets[c.target] - c.dmg);
                  mg.turn += 1;
                },
                { disabled: used, fontSize: 11.5 }
              );
            })(cards[ci], ci);
          }
        }

        if (mg.turn > mg.maxTurns) {
          UI.drawButton(ctx, cardX + 20, cardY + cardH - 56, cardW - 40, 44, '巴黎布局完毕！进入贵族院对决 →', 'primary', hits, function () {
            engine.completeMinigame({ statDelta: { truth: 2, mercy: mg.used.pb4 ? 12 : 0 } });
          });
        }
      }
    }

    return {
      renderIdentitySwitch: renderIdentitySwitch,
      renderPropModal: renderPropModal,
      renderMinigame: renderMinigame
    };
  }

  var api = { createOverlayRenderer: createOverlayRenderer };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.MC_OVERLAYS = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this);
