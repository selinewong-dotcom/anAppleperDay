# an apple a day keeps doc away

one MCAT practice question each UTC day. to practice biomed knowledge and keep doc away :)

<img width="1512" height="855" alt="Screenshot 2026-11-20 at 23 54 57" src="https://github.com/user-attachments/assets/dfd69a59-46c2-4515-a000-dfef75553313" />

Built with **React 18 + TypeScript + Vite + Tailwind CSS**.

---

## 🔬 Features & Architecture

### 1. Visual Aesthetic & Retro Laboratory Atmosphere
- **Full-Bleed Dark Navy Room:** `#071029` / `#0a1638` tones with tall side windows glowing with muted yellow-green bioluminescent/moonlit ambient light.
- **Crisp Pixel Art Scaling:** Procedural low-res pixel canvas rendered with `image-rendering: pixelated; image-rendering: crisp-edges;`.
- **Atmospheric Details:**
  - Tiled floor perspective lines converging toward a vanishing horizon.
  - Vintage rotary telephone resting on the right floor (click to trigger ring animation).
  - White pixel-art researcher creature peeking through the open doorway on the far left.
  - Laboratory workbench along the bottom equipped with glowing test tubes.
  - Optional CRT scanline raster overlay toggle in the header.
- **Typography:** Retro pixel display font `Silkscreen` / `VT323` paired with `JetBrains Mono` for data and scientific values.

### Daily question bank

The daily rotation uses 300 distinct AI-generated practice questions from OpenMCAT, with 100 each in biology/biochemistry, chemistry/physics and psychology/sociology. The app serves the original bank files from `public/openmcat` and includes their AGPL-3.0 license. [Pinned question source](https://github.com/Zushah/OpenMCAT/tree/9891dc0c3e4ce60d9f0842480f7855bd3f3e7fc2/src/data/bank)

The date selects one shared item, rotating sections and visiting all 300 before repeating. The page advances at midnight UTC. Answers are saved on this device by UTC date.

Seasonal accents follow the same UTC calendar. December and January bring falling snow, frosted edges, holiday lights and Santa hats, April adds bunny ears, June through August add sun hats, and October adds witch hats.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation & Run
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build
```bash
npm run build
npm run preview
```
