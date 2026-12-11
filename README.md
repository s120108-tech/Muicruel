
# 🎵 Muicrue（Muzi × Cure）

> **無需樂器基礎，透過 AI 體感捕捉雙手律動，將每一次揮手化為治癒旋律與流動光影。**

Muicrue 是一個結合 **AI 體感偵測** × **互動音樂治療** × **兒童音樂教育** 的網頁應用平台。只需一個瀏覽器同一個鏡頭，就可以用雙手「演奏」音樂、繪畫光影，適合音樂治療、親子互動及初小音樂課堂使用。

---

## ✨ 核心功能

| 模式 | 頁面 | 說明 |
|---|---|---|
| 🙌 雙手療癒合奏舞台 | `dual.html` | 左右手自選 5 大樂器（鼓／鋼琴／笛／八音盒／豎琴），搭配閃光追蹤準星與 AI 五聲音階伴奏 |
| 🎨 光影畫筆經典版 | `stage.html` | 空中繪出流星般消散的發光軌跡，即時轉化為治癒旋律；支援雙手分軌協奏 |
| 🏫 音樂互動課堂 | `education.html` | 扣連香港初小音樂課程（P.1–P.3），認識五聲音階、2/4 拍子與力度強弱（f / p） |
| 🌗 全站主題切換 | `theme.css` + `theme.js` | 深／淺色模式，記憶用戶選擇，支援系統偏好 |

---

## 🚀 快速開始

### 方法一：直接開啟

下載整個專案，用瀏覽器開啟 `index.html` 即可。部分瀏覽器（如 Chrome）會限制 `file://` 下的鏡頭權限，建議用方法二。

### 方法二：本地伺服器（推薦）

```bash
python3 -m http.server 8000
```

瀏覽器前往 `http://localhost:8000`，點擊「📷 啟動」按鈕並允許鏡頭權限即可使用。

### 方法三：GitHub Pages

1. 將專案推送到 GitHub
2. 進入 **Settings → Pages**
3. Source 選擇 `main` 分支 / root 目錄
4. 透過 `https://<你的帳號>.github.io/<repo>/` 訪問

---

## 📁 檔案結構

```
Muicrue/
├── index.html        # 主頁 / 入口
├── dual.html         # 雙手樂器合奏舞台
├── stage.html        # 光影畫筆體感版
├── education.html    # 初小音樂教育課堂
├── theme.css         # 全站主題樣式
├── theme.js          # 主題切換邏輯
└── README.md
```

---

## 🎮 操作說明

1. **啟動**：點擊「📷 啟動」按鈕，授權鏡頭使用
2. **演奏**：喺鏡頭前揮動雙手，手部光點會隨之移動並觸發音色
3. **選擇樂器**（`dual.html`）：左右手可獨立選擇不同樂器
4. **觸控模式**：冇鏡頭或手機上，可開啟「✍️ 觸控」直接喺畫布上滑動演奏
5. **AI 伴奏**：一鍵開啟五聲音階自動伴奏，營造治癒氛圍

> 🎧 建議使用耳機或有喇叭嘅裝置，並關閉手機靜音模式以獲得最佳體驗。

---

## 💖 五大音樂治療特色

- 👁️ **視覺追蹤** — 閃光準星訓練視覺專注與手眼協調
- 👂 **聽覺辨識** — 5 大樂器音色刺激聽覺神經與音高感知
- 🙌 **雙手律動** — 左右手獨立控制，強化雙側協調
- 🌿 **情緒減壓** — AI 五聲音階伴奏幫助舒緩焦慮
- 👨‍👩‍👧 **親子共融** — 支援雙人同樂，增進互動與默契

---

## ⚠️ 已知限制

- 手部追蹤採用**幀差 + 膚色判斷**演算法，光線劇烈變化或背景雜亂時可能誤判
- 需要現代瀏覽器（Chrome / Edge / Safari 最新版）並支援 `getUserMedia`
- 首次啟動需用戶授權鏡頭權限

---

## 📄 授權

本專題為教育及研習用途。如欲商業使用，請先聯絡作者。

---
---

# 🎵 Muicrue (Muzi × Cure)

> **No instrument skills required — let AI motion capture turn every wave of your hands into healing melodies and flowing light.**

Muicrue is a web-based platform combining **AI motion sensing** × **interactive music therapy** × **music education for children**. With just a browser and a webcam, you can "play" music and paint with light using nothing but your hands.

---

## ✨ Key Features

| Mode | Page | Description |
|---|---|---|
| 🙌 Dual-Hand Healing Stage | `dual.html` | 5 instruments per hand (drum / piano / flute / music box / harp) with flashing reticles and AI pentatonic accompaniment |
| 🎨 Magic Light Brush | `stage.html` | Fading meteor-like light trails, instantly converted into healing melodies |
| 🏫 Music Interactive Classroom | `education.html` | Aligned with HK lower-primary curriculum (P.1–P.3): pentatonic scale, 2/4 time, dynamics (f / p) |
| 🌗 Global Theme Toggle | `theme.css` + `theme.js` | Dark / light mode with preference memory |

---

## 🚀 Quick Start

### Option 1: Open Directly

Download and open `index.html`. Some browsers restrict camera under `file://` — use Option 2.

### Option 2: Local Server (Recommended)

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`, click "📷 Start" and allow camera.

### Option 3: GitHub Pages

Push to GitHub → **Settings → Pages → Source: `main` / root**.

---

## 📁 Project Structure

```
Muicrue/
├── index.html        # Home / entry point
├── dual.html         # Dual-hand instrument stage
├── stage.html        # Light brush motion version
├── education.html    # Lower-primary music classroom
├── theme.css         # Global theme styles
├── theme.js          # Theme toggle logic
└── README.md
```

---

## 🎮 How to Use

1. **Launch** — Click "📷 Start" and allow camera access
2. **Play** — Wave your hands; markers move and trigger sounds
3. **Pick instruments** (`dual.html`) — Each hand selects independently
4. **Touch mode** — Enable "✍️ Touch" to draw with your finger
5. **AI accompaniment** — Toggle on for auto pentatonic background music

> 🎧 Headphones or speakers recommended. Turn off mobile silent mode.

---

## 💖 Five Music-Therapy Highlights

- 👁️ **Visual Tracking** — flashing reticles train focus and hand-eye coordination
- 👂 **Auditory Recognition** — 5 instrument timbres stimulate auditory perception
- 🙌 **Bilateral Movement** — independent left/right control
- 🌿 **Emotional Relief** — AI pentatonic accompaniment soothes anxiety
- 👨‍👩‍👧 **Family Co-Play** — supports two players side by side

---

## ⚠️ Known Limitations

- Hand tracking uses frame-difference + skin-color heuristics; may misdetect under sudden lighting changes or cluttered backgrounds
- Requires a modern browser (latest Chrome / Edge / Safari) with `getUserMedia`
- Camera permission required on first launch

---

## 📄 License

Educational and research purposes. For commercial use, please contact the author.

---
---

## 🙏 感謝技術製作者｜Acknowledgements

本專案得以完成，全賴以下開放技術與社群的無私貢獻。謹此致謝。

This project would not be possible without the following open technologies and communities.

| 技術 / 專案 | 貢獻者 / 維護者 | 用途 |
|---|---|---|
| HTML5 / CSS3 / JavaScript | [W3C](https://www.w3.org/) 及 [WHATWG](https://whatwg.org/) | 網頁標準基礎 |
| Canvas 2D API | W3C HTML Canvas Working Group | 光影軌跡與繪圖 |
| Web Audio API | W3C Audio Working Group | 即時音訊合成 |
| Media Capture (`getUserMedia`) | W3C WebRTC Working Group | 鏡頭體感輸入 |
| `requestAnimationFrame` | W3C / 瀏覽器廠商 | 流暢動畫渲染 |
| Pointer Events | W3C Pointer Events Working Group | 統一滑鼠 / 觸控 / 觸控筆輸入 |
| CSS Custom Properties | W3C CSS Working Group | 主題變數管理 |
| `prefers-color-scheme` | W3C CSS Working Group | 跟隨系統深淺色 |
| localStorage (Web Storage) | W3C Web Storage Working Group | 記憶用戶偏好 |

特別鳴謝 / Special thanks to：

- **[MDN Web Docs](https://developer.mozilla.org/)** — 最完整嘅 Web 技術參考文件
- **[Can I use](https://caniuse.com/)** — 瀏覽器相容性查詢
- **開源社群與每一位無償分享知識嘅開發者** — Open-source community and every developer who shares knowledge freely
- **五聲音階（Pentatonic Scale）** — 源自人類音樂傳統，讓零基礎演奏者也能即興出和諧旋律

> 💡 若未來升級至 [MediaPipe HandLandmarker](https://developers.google.com/mediapipe)，屆時亦會鳴謝 Google MediaPipe 團隊。

---
---

## 🛠️ 技術明細｜Tech Stack Details

### 1. 前端基礎｜Frontend Fundamentals

| 技術 / Technology | 用途（中文） | Purpose (English) |
|---|---|---|
| HTML5 `<video>` / `<canvas>` | 鏡頭畫面與繪圖層疊 | Camera feed overlaid with drawing layer |
| CSS3（Flexbox / Grid / `aspect-ratio` / `linear-gradient`） | 響應式版面與視覺主題 | Responsive layout and visual theming |
| JavaScript ES6+ | 全部互動邏輯 | All interaction logic |
| `requestAnimationFrame` | 60fps 動畫渲染循環 | 60fps animation render loop |
| `pointerdown` / `pointermove` / `pointerup` | 統一滑鼠、觸控、觸控筆輸入 | Unified pointer input |

### 2. 圖形與互動｜Graphics & Interaction

| 技術 / Technology | 用途（中文） | Purpose (English) |
|---|---|---|
| Canvas 2D Context API | 光影軌跡、手部光點、音高階梯繪製 | Light trails, hand markers, pitch ladder |
| `globalCompositeOperation = 'destination-out'` | 拖尾漸淡（流星消散效果） | Fade-out trail effect |
| `getBoundingClientRect()` | 座標換算（CSS → 畫布像素） | Coordinate mapping |
| `ctx.arc()` / `moveTo()` / `lineTo()` | 光點、準星、軌跡線 | Circles, reticles, trails |

### 3. 音訊合成｜Audio Synthesis

| 技術 / Technology | 用途（中文） | Purpose (English) |
|---|---|---|
| Web Audio API `AudioContext` | 瀏覽器即時合成音訊 | Real-time audio synthesis |
| `OscillatorNode`（sine / triangle / sawtooth） | 不同樂器音色 | Instrument timbres |
| `GainNode` + `linearRampToValueAtTime` / `exponentialRampToValueAtTime` | 音量包絡（attack / release） | Volume envelope |
| 五聲音階頻率表（C4–E5） | 保證即興演奏和諧悅耳 | Harmonically pleasant improvisation |
| `setInterval` AI 伴奏 | 定時生成治癒旋律 | Timed auto-generated melodies |

### 4. 鏡頭與體感偵測｜Camera & Motion Detection

| 技術 / Technology | 用途（中文） | Purpose (English) |
|---|---|---|
| `getUserMedia({ facingMode: "user" })` | 前置鏡頭串流 | Front camera stream |
| 離屏 Canvas（`160×120` / `64×48`） | 低解析度取樣降低 CPU 負擔 | Low-res sampling to reduce CPU load |
| `getImageData()` + `{ willReadFrequently: true }` | 讀取像素數據 | Read pixel data |
| **幀差偵測（Frame Difference）** | 前後幀差異判定移動物件 | Per-pixel diff vs previous frame |
| **膚色判斷（Skin-Color Heuristic）** | `r > g > b` 且紅色通道偏高 | `r > g > b` with dominant red |
| **加權中心（Centroid）** | 移動像素平均 → 手部中心 | Average motion pixels → centroid |
| **雙手機制（Bilateral Tracking）** | x 座標分左右 + 最近位置連續追蹤 | Split by x + nearest-position tracking |
| **丟幀容忍（Lost-Frame Tolerance）** | 連續 6–12 幀未偵測才判定手部離開 | Allow 6–12 missed frames |
| `transform: scaleX(-1)` | 鏡像翻轉，左右手方向正確 | Mirror flip |

### 5. 狀態管理與主題｜State Management & Theming

| 技術 / Technology | 用途（中文） | Purpose (English) |
|---|---|---|
| CSS 自訂屬性 `--bg-color` / `--stage-bg` / `--text-color` | 全站主題變數 | Global theme tokens |
| `[data-theme="dark"]` 選擇器 | 深色模式切換 | Dark mode switching |
| `localStorage` | 記憶用戶主題選擇 | Persist theme preference |
| `matchMedia('(prefers-color-scheme: dark)')` | 跟隨系統深淺色偏好 | Respect system color scheme |
| `classList.add / remove / toggle` | 動態按鈕高亮（`active-mode`） | Dynamic button highlight |

### 6. 響應式與裝置相容｜Responsive & Device Compatibility

| 技術 / Technology | 用途（中文） | Purpose (English) |
|---|---|---|
| `<meta name="viewport">` | 手機／平板正確縮放 | Mobile / tablet scaling |
| `aspect-ratio: 4/3` | 固定舞台比例，避免鏡頭變形 | Fixed stage ratio |
| `object-fit: cover` | 影片裁切填滿容器 | Crop video to fill container |
| `touch-action: none` | 防止觸控滑動時頁面滾動 | Prevent touch scroll interference |
| `playsinline` / `muted` / `autoplay` | iOS Safari 自動播放相容 | iOS autoplay compatibility |

### 7. 演算法與音樂理論｜Algorithms & Music Theory

| 技術 / Technology | 用途（中文） | Purpose (English) |
|---|---|---|
| **五聲音階（Pentatonic Scale）** | 任意組合都好聽，適合即興治療 | Any combination sounds pleasant — ideal for therapy |
| 音高映射 `Math.floor((1 - yRatio) * 8)` | 垂直位置 → 音高（上高下低） | Vertical position → pitch |
| 力度判斷 `speed > 18` | 手部移動速度 → `f` / `p` 力度 | Hand speed → dynamics |
| 冷卻時間 `Date.now() - lastTime < 350` | 防止同一動作重複觸發 | Throttle repeated triggers |
| 和弦陣列循環 `chords[cIdx++ % 4]` | 四組和弦自動輪替 | Four-chord progression rotation |
| 問答狀態機（Quiz State Machine） | 出題 → 對準 → 計分 → 下一題 | Question → match → score → next |

### 8. 部署與協作｜Deployment & Collaboration

| 技術 / Technology | 用途（中文） | Purpose (English) |
|---|---|---|
| **Git** + **GitHub** | 版本控制與備份 | Version control and backup |
| **GitHub Pages** | 免費靜態網站託管 | Free static site hosting |
| **GitHub Codespaces** | 雲端開發環境 | Cloud development environment |

---

<p align="center">🎵 <b>Muicrue</b> — Muzi（音樂）＋ Cure（治療）<br><sub>用雙手，療癒身心。Heal yourself with your hands.</sub></p>