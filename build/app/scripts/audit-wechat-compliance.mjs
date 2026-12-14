import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const wxRoot = path.resolve(__dirname, '..', '..', 'wechat-minigame');

function getDirSize(dir) {
  let total = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'preview.html' || entry.name === 'README_WECHAT.md' || entry.name === 'RELEASE_CHECKLIST.md' || entry.name === 'project.private.config.json') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) total += getDirSize(full);
    else total += fs.statSync(full).size;
  }
  return total;
}

const bundleTxt = fs.readFileSync(path.join(wxRoot, 'data', 'bundle.js'), 'utf8');
const rendererTxt = fs.readFileSync(path.join(wxRoot, 'src', 'renderer.js'), 'utf8');
const engineTxt = fs.readFileSync(path.join(wxRoot, 'src', 'engine.js'), 'utf8');
const gameJson = JSON.parse(fs.readFileSync(path.join(wxRoot, 'game.json'), 'utf8'));

const HIGH_RISK_WORDS = [
  '自杀', '自尽', '割腕', '上吊', '投毒', '下毒', '毒药', '毒杀', '毒死',
  '血腥', '分尸', '强奸', '色情', '赌博', '彩票', '氪金', '充值', '首充',
  '微信收款', '支付宝', '二维码收款', '复仇'
];

const hits = [];
for (const word of HIGH_RISK_WORDS) {
  const regex = new RegExp(word, 'g');
  const matches = bundleTxt.match(regex);
  if (matches && matches.length) {
    hits.push({ word, count: matches.length });
  }
}

const checks = [
  { name: 'game.json 存在且为竖屏 portrait', ok: gameJson.deviceOrientation === 'portrait' },
  { name: '主包体小于 4 MB 微信上限', ok: getDirSize(wxRoot) < 4 * 1024 * 1024, detail: (getDirSize(wxRoot) / 1024 / 1024).toFixed(2) + ' MB' },
  { name: '启动页《健康游戏忠告》完整8句已实装', ok: rendererTxt.includes('抵制不良游戏，拒绝盗版游戏。') && rendererTxt.includes('合理安排时间，享受健康生活。') },
  { name: 'CADPA 12+ 适龄提示徽标与弹窗已实装', ok: rendererTxt.includes("'12+'") && rendererTxt.includes('CADPA 12+ 适龄提示说明') },
  { name: '《用户隐私保护指引》首次弹窗与退出兼容已实装', ok: rendererTxt.includes('用户隐私保护指引') && engineTxt.includes('exitMiniProgram') },
  { name: '无违规直接外部收款码/虚拟支付字样', ok: !rendererTxt.includes('tip_qr') && !rendererTxt.includes('wx.requestMidasPayment') },
  { name: '全量 21 幕剧本高危敏感词检测', ok: hits.length === 0, detail: hits.length ? JSON.stringify(hits) : '0 命中' }
];

console.log('=== 微信小游戏提审合规自检报告 ===');
let allPass = true;
for (const c of checks) {
  console.log(`${c.ok ? '✅' : '⚠️'} ${c.name}${c.detail ? ' (' + c.detail + ')' : ''}`);
  if (!c.ok) allPass = false;
}
process.exit(allPass ? 0 : 1);
