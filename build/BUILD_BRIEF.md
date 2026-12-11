# BUILD_BRIEF — 《基督山：归来手札》技术架构与构建方案

> **依据文档**：`PRODUCT_BRIEF.md`、`design/GAME_DESIGN.md`、`design/ART_DIRECTION.md`
> **构建阶段**：阶段 4A — 完整可玩 8 幕竖屏灰盒原型（Graybox Prototype）

---

## 1. 技术选型与微信/抖音小游戏迁移策略
- **技术栈**：React 18 + TypeScript + Vite（单页轻量架构，纯 CSS Variables + 模块化组件 + HTML5 Canvas/SVG 氛围场景，零重型第三方依赖，打包体积极小）。
- **视口策略**：严格按 **9:16 移动端竖屏**设计（基准 `390×844` 逻辑视口，在手机上全屏自适应 Safe Area，在桌面浏览器中居中呈现精致手机戏剧框方便试玩验收）。
- **小游戏平台适配层 (`src/platform/adapter.ts`)**：
  - 统一抽象 `getStorage / setStorage / removeStorage`、`vibrateShort`、`getViewport` 与 `shareResult`；
  - 默认走浏览器 `localStorage` + Web Audio；检测到 `wx`（微信小游戏）或 `tt`（抖音小游戏）全局对象时自动桥接对应原生 API，实现零重构平滑迁移。

## 2. 目录架构 (`build/app/`)
```text
build/app/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── App.tsx                     # 顶层路由（主界面 / 剧情舞台 / 结局图鉴 / 章节回溯）
    ├── styles/
    │   └── theme.css               # 19 世纪法式暗金油画 Design Tokens、动画与 9:16 排版
    ├── platform/
    │   └── adapter.ts              # 浏览器 / 微信 / 抖音小游戏统一适配层
    ├── audio/
    │   └── soundEngine.ts          # 零外部资产 Web Audio 拟音与氛围和弦引擎
    ├── types/
    │   └── game.ts                 # 剧本节点、证物、身份、道具、结局与存档类型定义
    ├── data/
    │   ├── identities.ts           # 四重化身档案（徽记、主题色、定场独白）
    │   ├── characters.ts           # 核心角色立绘风格元数据与情绪差分定义
    │   ├── clues.ts                # 10 件核心证物与详细描述
    │   ├── endings.ts              # 5 大结局数据与解锁判定规则
    │   └── chapters/
    │       ├── ch0_marseille.ts    # 序幕 · 马赛风暴
    │       ├── ch1_chateau_if.ts   # 第 1 章 · 伊夫堡秘语
    │       ├── ch2_escape.ts       # 第 2 章 · 沉海与宝藏
    │       ├── ch3_morrel.ts       # 第 3 章 · 九月五日的救赎
    │       ├── ch4_auteuil.ts      # 第 4 章 · 欧特伊鸿门宴
    │       ├── ch5_peers.ts        # 第 5 章 · 贵族院的审判与旧梦之夜
    │       ├── ch6_court.ts        # 第 6 章 · 虚假电报与重罪法庭
    │       ├── ch7_finale.ts       # 终章 · 罗马地牢与十月五日
    │       └── index.ts            # 全 8 幕汇总注册表
    ├── engine/
    │   └── useGameEngine.ts        # 核心剧本状态机（打字机、分支、限时、证物、存档、回溯）
    └── components/
        ├── TitleScreen.tsx         # 标题主界面（开始/继续/选章/结局图鉴/公版致谢）
        ├── SceneBackdrop.tsx       # 11 套程序化 Canvas/SVG 动态氛围场景（光影粒子/海浪/雨雪/烛火）
        ├── CharacterPortrait.tsx   # 风格化古典法式剪影/徽章立绘（支持情绪差分与正式版美术槽位）
        ├── IdentityOverlay.tsx     # 四重化身全屏易容转场动效
        ├── PropModal.tsx           # 4 类可交互历史道具特写（蜡封拆信/火烤显影/报纸/电报/狱簿）
        ├── EvidenceDrawer.tsx      # 密档手札抽屉（查阅证物 / 对质出示模式）
        ├── ChoicePanel.tsx         # 普通抉择 + 限时倒计时抉择 + 选面具入场面板
        ├── DialogueBox.tsx         # 底部鎏金玻璃对话框 + 历史回看 + 自动播放
        ├── ChapterIntro.tsx        # 章节黑幕标题卡（法文日期 + 章回名）
        ├── EndingScreen.tsx        # 结局演出、告别信特写、一键回溯（Bad End）与图鉴解锁
        └── GalleryModal.tsx        # 结局图鉴 & 章节回溯弹层
```

## 3. 灰盒原型验收标准（对应导演拍板 #3）
1. **8 幕完整可通关**：从序幕「马赛风暴」到终章「十月五日」全程无死链、无报错、可顺利触发不同终局。
2. **全部核心机制实装**：
   - 10 件原著证物收集与至少 5 处「出示证物」对质推理；
   - 至少 6 处限时倒计时抉择（含超时自动分支）；
   - 4 重化身全屏易容转场 + 关键入口「选面具入场」博弈；
   - 4 类可交互历史道具特写（破印拆信+点选疑点、烛火烘烤显影、复古《公正报》头版、亲手篡改发送电报与朱批狱簿）；
   - 2 个可一键回溯的 Bad End + 3 个主线/隐藏终局 + 结局图鉴 + 自动存档。
3. **100% 原创中文文案 + 合规柔化**：全程无现代译本抄袭、无血腥/暴戾敏感表述。
4. **TypeScript 零错误编译通过** (`tsc --noEmit && vite build`)。
