# ⚡ T5X Dark — VS Code & Cursor Extension

> **Cyberpunk neon theme · Illustrated file icons · Fluid 3D micro-animations**
> Futuristic · Immersive · Eye-friendly · GPU-accelerated

---

## 🎨 Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Background | Deep Space | `#0f1117` |
| Cyan Accent | Electric Cyan | `#00e5ff` |
| Purple Accent | Neon Purple | `#aa00ff` |
| Magenta Accent | Hot Magenta | `#ff00aa` |
| Amber Accent | Neon Amber | `#ffb300` |
| Green Accent | Plasma Green | `#00ff9d` |
| Foreground | Soft White | `#c8d3f5` |

---

## ✨ Features

### 🌑 Dark Theme
- Deep `#0f1117` background — zero eye fatigue
- Dual cyan/magenta split palette (faithful to T5X logo)
- Semantic syntax highlighting for 15+ languages
- Full semantic token support
- Optimized for: JS/TS, React, Python, Rust, Go, CSS, HTML, JSON, YAML, Markdown

### 📁 File Icon Pack (54 icons)
- Illustrated neon SVG icons for every file type
- Language icons: JS, TS, JSX, TSX, HTML, CSS, SCSS, JSON, MD, Python, Rust, Go, Java, C/C++, C#, PHP, Ruby, Shell, YAML, TOML, XML
- Special icons: Git, Docker, ENV, Lock, Package, Test, Config, SVG, Image, Video, Audio, PDF, ZIP
- Smart folder icons: `src/`, `node_modules/`, `dist/`, `.git/`, `test/`, `assets/`, `components/`

### 🎬 3D Micro-animations (20 effects)
| Effect | Description |
|--------|-------------|
| **Cursor Glow** | Smooth neon halo that follows your mouse (cyan→purple→magenta) |
| **Ambient Particles** | 18 floating neon particles in the background |
| **Scan Line** | Periodic horizontal neon sweep across the editor |
| **Typing Sparkle** | Micro-sparks burst from cursor on each keystroke |
| **Tab 3D Lift** | Active tabs rise with perspective + glow |
| **Sidebar Depth** | File items slide with 3D translateZ on hover |
| **Activity Bar Tilt** | Icons rotate on Y-axis with glow pulse |
| **Widget Drop-in** | Suggest/hover widgets animate in with spring physics |
| **Toast Slide** | Notifications enter with 3D rotation from right |
| **Panel Fade-up** | Terminal/panel opens with perspective entrance |
| **Ripple Click** | Neon ripple on every button click |
| **Card Tilt** | 3D tilt on hover for floating panels |
| **Staggered List** | File tree items cascade in with delay |
| **Tab Indicator** | Sliding neon underline follows active tab |
| **Status Bar Scan** | Animated gradient sweeps the status bar |
| **Breadcrumb Cascade** | Path segments animate in sequentially |
| **Focus Pulse** | Inputs glow cyan on focus |
| **Indent Guide Pulse** | Active indent guide breathes |
| **Breakpoint Pulse** | Debug breakpoints glow red rhythmically |
| **Progress Neon** | Loading bar uses cyan→purple→magenta gradient |

---

## 🚀 Installation

### Method 1 — One-Click Terminal Install (Recommended)
Install directly from the GitHub repository across any platform with a single command.

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/YOUR_GITHUB_USERNAME/t5x-dark-extension/main/install.ps1 | iex
```

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/YOUR_GITHUB_USERNAME/t5x-dark-extension/main/install.sh | bash
```
*(Append ` vscode` to the `bash` command if installing for VS Code instead of Cursor)*

### Method 2 — From VSIX
```bash
# Install via CLI (VS Code)
code --install-extension t5x-dark-1.0.0.vsix

# Or for Cursor
cursor --install-extension t5x-dark-1.0.0.vsix
```

### Method 3 — Dev Mode
```bash
# Clone the repository
git clone https://github.com/YOUR_GITHUB_USERNAME/t5x-dark-extension.git
cd t5x-extension

# Open in your editor
code .  # or cursor .
# Press F5 to launch Extension Development Host
```

---

## ⚙️ Configuration

Open Settings (`Ctrl+,`) and search for **T5X**:

```jsonc
{
  // Enable/disable all animations
  "t5xDark.animations": true,

  // Neon cursor glow
  "t5xDark.cursorGlow": true,

  // Ambient floating particles
  "t5xDark.particles": true,

  // Periodic scan line sweep
  "t5xDark.scanLine": true,

  // Sparkles on typing
  "t5xDark.typingSparkle": true,

  // Animation intensity: "subtle" | "normal" | "vivid"
  "t5xDark.intensity": "normal"
}
```

---

## 🎮 Commands

Open Command Palette (`Ctrl+Shift+P`) and type **T5X**:

| Command | Description |
|---------|-------------|
| `T5X: Apply Full Theme (Theme + Icons)` | Apply color theme + icon pack at once |
| `T5X: Toggle Animations` | Enable/disable all animations |
| `T5X: Toggle Particles` | Enable/disable ambient particles |
| `T5X: Set Animation Intensity` | Choose subtle / normal / vivid |

---

## 🎨 Recommended Settings

For the best T5X experience, add to your `settings.json`:

```jsonc
{
  "workbench.colorTheme": "T5X Dark",
  "workbench.iconTheme": "t5x-icons",
  "editor.fontFamily": "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
  "editor.fontLigatures": true,
  "editor.fontSize": 14,
  "editor.lineHeight": 1.7,
  "editor.cursorBlinking": "phase",
  "editor.cursorSmoothCaretAnimation": "on",
  "editor.smoothScrolling": true,
  "editor.bracketPairColorization.enabled": true,
  "editor.guides.bracketPairs": "active",
  "editor.renderLineHighlight": "all",
  "editor.minimap.enabled": true,
  "editor.minimap.renderCharacters": false,
  "workbench.list.smoothScrolling": true,
  "terminal.integrated.cursorBlinking": true,
  "terminal.integrated.cursorStyle": "line"
}
```

---

## 🔧 Performance

All animations are:
- **GPU-accelerated** via `transform` and `opacity` only
- **Respects** `prefers-reduced-motion` system setting
- **Individually toggleable** via settings
- **Zero layout thrashing** — no width/height animations
- **Throttled** — typing sparkles limited to 80ms intervals

---

## 📁 Extension Structure

```
t5x-extension/
├── extension.js              # Main activation logic
├── package.json              # Extension manifest
├── README.md                 # This file
├── themes/
│   └── t5x-dark-color-theme.json   # Full color theme
├── icons/
│   ├── t5x-icon-theme.json         # Icon theme manifest
│   └── svg/                        # 54 neon SVG icons
│       ├── file.svg
│       ├── folder.svg
│       ├── javascript.svg
│       └── ... (51 more)
├── animations/
│   ├── t5x-animations.css          # 20 CSS animation effects
│   └── t5x-animations.js           # Interactive JS animations
└── images/
    └── logo.svg                    # T5X cyberpunk logo
```

---

## 🃏 About T5X

The T5X logo features a **charged spade symbol** crackling with electric plasma energy, split between **electric cyan** (left) and **hot magenta** (right) — a dual-tone cyberpunk identity that defines every color decision in this theme.

---

## 📄 License

MIT © T5X Team

---

*Built with ⚡ neon and obsession for the perfect dark workspace.*