import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..', '..', '..');
const outDir = path.join(projectRoot, 'docs', 'copyright');
fs.mkdirSync(outDir, { recursive: true });

const SOURCE_FILES = [
  'build/wechat-minigame/game.js',
  'build/wechat-minigame/src/runtime.js',
  'build/wechat-minigame/src/audio.js',
  'build/wechat-minigame/src/ads.js',
  'build/wechat-minigame/src/engine.js',
  'build/wechat-minigame/src/uiPrimitives.js',
  'build/wechat-minigame/src/minigamesCanvas.js',
  'build/wechat-minigame/src/renderer.js',
  'build/app/src/engine/useGameEngine.ts',
  'build/app/src/data/routes.ts',
  'build/app/src/data/endings.ts',
  'build/app/src/data/clues.ts',
  'build/app/src/data/rashomonTimeline.ts',
  'build/app/src/data/chapters/mercedes_route.ts',
  'build/app/src/data/chapters/villefort_route.ts',
  'build/app/src/data/chapters/danglars_route.ts',
  'build/app/src/data/chapters/convergence_route.ts'
];

const cleanLines = [];
for (const rel of SOURCE_FILES) {
  const full = path.join(projectRoot, rel);
  if (!fs.existsSync(full)) continue;
  const raw = fs.readFileSync(full, 'utf8').split(/\r?\n/);
  cleanLines.push(`/* ===== Module: ${rel} ===== */`);
  for (const line of raw) {
    const trimmed = line.trimEnd();
    if (trimmed.trim().length === 0) continue;
    cleanLines.push(trimmed);
  }
}

const LINES_PER_PAGE = 50;
const totalPages = Math.ceil(cleanLines.length / LINES_PER_PAGE);
let selectedPages = [];
if (totalPages <= 60) {
  for (let p = 0; p < totalPages; p++) {
    selectedPages.push({ pageNo: p + 1, lines: cleanLines.slice(p * LINES_PER_PAGE, (p + 1) * LINES_PER_PAGE) });
  }
} else {
  // First 30 pages + last 30 pages per CPCC rules
  for (let p = 0; p < 30; p++) {
    selectedPages.push({ pageNo: p + 1, lines: cleanLines.slice(p * LINES_PER_PAGE, (p + 1) * LINES_PER_PAGE) });
  }
  for (let p = totalPages - 30; p < totalPages; p++) {
    selectedPages.push({
      pageNo: 31 + (p - (totalPages - 30)),
      lines: cleanLines.slice(p * LINES_PER_PAGE, (p + 1) * LINES_PER_PAGE)
    });
  }
}

const headerTitle = '基督山归来手札互动叙事小游戏软件 V1.0';
const formatted = selectedPages
  .map(
    (pg) =>
      `==================== ${headerTitle}    第 ${pg.pageNo} 页 / 共 ${selectedPages.length} 页 ====================\n` +
      pg.lines.join('\n')
  )
  .join('\n\n');

const codePath = path.join(outDir, '01_源程序鉴别材料_V1.0.txt');
fs.writeFileSync(codePath, formatted, 'utf8');

const manual = `# 《基督山归来手札互动叙事小游戏软件 V1.0》软件设计及使用说明书

## 1. 软件基本信息
- **软件全称**：基督山归来手札互动叙事小游戏软件
- **软件简称**：基督山归来手札
- **版本号**：V1.0
- **软件分类**：应用软件 / 互动叙事与文化益智类移动小游戏软件
- **开发语言与技术栈**：JavaScript (ES6+)、TypeScript、HTML5 Canvas 2D、Web Audio API
- **运行环境**：微信客户端（微信小游戏基础库 3.0+，支持 iOS 与 Android 竖屏触控设备）
- **总有效源程序行数**：${cleanLines.length} 行

## 2. 设计目的与创作说明
本软件以 19 世纪法国作家亚历山大·大仲马的公有领域世界文学名著《基督山伯爵》（1844 年）为文化背景，通过 100% 原创编写的中文互动脚本与多重视角叙事架构，将经典文学转化为适合现代移动终端体验的竖屏互动推理与文化教育小游戏。软件围绕“正义、感恩、希望与宽宥”的人文内核，帮助用户在互动体验中领略经典名著的人物群像与历史风貌。

## 3. 系统架构与核心模块
本软件采用纯 Canvas 2D 轻量化跨端架构，主要由以下六大模块构成：
1. **运行时适配模块（runtime.js）**：封装微信小游戏主屏 Canvas 创建、高分屏像素比适配、顶部胶囊安全区自动避让、触控手势与滚动分发、本地持久化存储（Storage）、触感反馈及官方分享/收藏卡片接口。
2. **多视角状态机引擎（engine.js）**：管理 4 条独立角色视角（唐泰斯、梅塞苔丝、维尔福、丹格拉尔）及跨视角隐藏终章《命运交汇》，共涵盖 21 幕 295 个剧情与交互节点、18 种命运结局判定、多轮自由盘问去重防刷与独立视角存档系统。
3. **纯 Canvas 2D 剧场渲染模块（renderer.js / uiPrimitives.js）**：负责全屏 9:16 场景渲染、60fps 动态氛围粒子层、单人与双人同框对峙立绘展示、中文避头尾自动换行打字机对话框、限时倒计时抉择卡片以及四大可滑动抽屉弹窗（密档手札、多视角章节回溯、结局图鉴、1815–1838 罗生门交叉时间轴）。
4. **互动玩法与解谜模块（minigamesCanvas.js）**：集成 6 种触控互动小游戏（听声掘墙潜行、红线侦探卷宗连线板、证词点词破谎、法国光学信号塔三臂密码、双幕洞窟寻宝与三环星盘锁、巴黎交易所三轮公债杠杆博弈）及 4 回合巴黎棋局策略沙盘。
5. **程序化古典室内乐音频模块（audio.js）**：基于微信原生 Web Audio API 实时合成 7 首风格各异的古典氛围乐章与多类拟音，无需依赖外部大型音频包，兼顾音质与轻量化包体（总包体仅 2.19 MB）。
6. **合规与轻商业化模块（ads.js）**：内置启动页《健康游戏忠告》、CADPA 12+ 适龄提示徽标与说明、首次进入《用户隐私保护指引》弹窗，以及微信官方流量主激励视频封装接口。

## 4. 使用流程说明（导入 Word 时建议在各节附上对应截图）
1. **启动与合规确认**：打开小游戏后展示 2.2 秒《健康游戏忠告》闪屏，首次进入弹出《用户隐私保护指引》，用户点击同意后进入主界面。
2. **命运书架选角界面**：展示 4 位核心角色视角卡片、12+ 适龄徽标、音乐开关、官方收藏引导与好友分享入口。玩家可自由点击切换视角并独立保存进度。
3. **剧情互动与证物指证**：轻触推进打字机对白，遇关键抉择在限时内选择不同应对；在证物指证环节打开「密档手札」挑选正确线索击穿谎言。
4. **多元解谜与罗生门时间轴**：在不同章节穿插连线推理、破谎、星盘锁与交易所行情博弈玩法；随时可在「1815–1838 罗生门交叉时间轴」中对照同一历史日不同角色的内心独白。
5. **多结局与命运交汇**：通关任意 2 条及以上角色视角即可点亮命运印章，开启跨视角终极终章《地中海众生回响》。

## 5. 隐私与安全声明
本软件为纯单机离线互动软件，不采集、不上传用户手机号、通讯录、地理位置等任何敏感个人信息，仅利用本地存储保存游戏进度与收集成就。
`;

const manualPath = path.join(outDir, '02_软件设计使用说明书_V1.0.md');
fs.writeFileSync(manualPath, manual, 'utf8');

console.log(`[export:copyright] Done! Total clean lines: ${cleanLines.length}, exported ${selectedPages.length} pages.`);
console.log(' -', codePath);
console.log(' -', manualPath);
