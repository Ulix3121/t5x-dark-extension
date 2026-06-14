#!/usr/bin/env python3
"""Generate all T5X icon SVGs with cyberpunk neon aesthetic."""

import os

ICONS_DIR = "icons/svg"
os.makedirs(ICONS_DIR, exist_ok=True)

# ── Palette ──────────────────────────────────────────────────────────────────
CYAN    = "#00e5ff"
MAGENTA = "#ff00aa"
PURPLE  = "#aa00ff"
AMBER   = "#ffb300"
GREEN   = "#00ff9d"
BLUE    = "#00cfff"
RED     = "#ff4466"
DIM     = "#3a3f5c"
BG      = "#0f1117"
BG2     = "#13162a"

def svg_wrap(content, w=16, h=16):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">
  <defs>
    <filter id="g" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="0.6" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  {content}
</svg>'''

def write(name, content, w=16, h=16):
    path = os.path.join(ICONS_DIR, name)
    with open(path, "w") as f:
        f.write(svg_wrap(content, w, h))
    print(f"  ✓ {name}")

# ── Generic file ─────────────────────────────────────────────────────────────
write("file.svg", f'''
  <rect x="2" y="1" width="9" height="13" rx="1.5" fill="{BG2}" stroke="{DIM}" stroke-width="0.8"/>
  <path d="M9 1 L13 5 L9 5 Z" fill="{DIM}" opacity="0.7"/>
  <line x1="4" y1="7" x2="10" y2="7" stroke="{DIM}" stroke-width="0.7"/>
  <line x1="4" y1="9" x2="10" y2="9" stroke="{DIM}" stroke-width="0.7"/>
  <line x1="4" y1="11" x2="8" y2="11" stroke="{DIM}" stroke-width="0.7"/>
''')

# ── Folder closed ─────────────────────────────────────────────────────────────
write("folder.svg", f'''
  <path d="M1 4 Q1 3 2 3 L6 3 L7.5 4.5 L14 4.5 Q15 4.5 15 5.5 L15 12 Q15 13 14 13 L2 13 Q1 13 1 12 Z"
        fill="{BG2}" stroke="{CYAN}" stroke-width="0.7" filter="url(#g)"/>
  <line x1="1" y1="6" x2="15" y2="6" stroke="{CYAN}" stroke-width="0.5" opacity="0.5"/>
''')

write("folder-open.svg", f'''
  <path d="M1 5 Q1 4 2 4 L6 4 L7.5 5.5 L14 5.5 Q15 5.5 15 6.5 L15 7 L1 7 Z"
        fill="{BG2}" stroke="{CYAN}" stroke-width="0.7"/>
  <path d="M1 7 L15 7 L13 13 L1 13 Z"
        fill="{BG2}" stroke="{CYAN}" stroke-width="0.7" filter="url(#g)"/>
  <line x1="3" y1="9.5" x2="11" y2="9.5" stroke="{CYAN}" stroke-width="0.4" opacity="0.4"/>
  <line x1="3" y1="11" x2="9" y2="11" stroke="{CYAN}" stroke-width="0.4" opacity="0.4"/>
''')

# ── JavaScript ────────────────────────────────────────────────────────────────
write("javascript.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{AMBER}" opacity="0.15" stroke="{AMBER}" stroke-width="0.7"/>
  <text x="8" y="11.5" font-family="monospace" font-size="8" font-weight="bold"
        text-anchor="middle" fill="{AMBER}" filter="url(#g)">JS</text>
''')

# ── TypeScript ────────────────────────────────────────────────────────────────
write("typescript.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{BLUE}" opacity="0.15" stroke="{BLUE}" stroke-width="0.7"/>
  <text x="8" y="11.5" font-family="monospace" font-size="8" font-weight="bold"
        text-anchor="middle" fill="{BLUE}" filter="url(#g)">TS</text>
''')

# ── React ─────────────────────────────────────────────────────────────────────
write("react.svg", f'''
  <ellipse cx="8" cy="8" rx="7" ry="3" fill="none" stroke="{CYAN}" stroke-width="0.8" filter="url(#g)"/>
  <ellipse cx="8" cy="8" rx="7" ry="3" fill="none" stroke="{CYAN}" stroke-width="0.8"
           transform="rotate(60 8 8)" filter="url(#g)"/>
  <ellipse cx="8" cy="8" rx="7" ry="3" fill="none" stroke="{CYAN}" stroke-width="0.8"
           transform="rotate(120 8 8)" filter="url(#g)"/>
  <circle cx="8" cy="8" r="1.5" fill="{CYAN}" filter="url(#g)"/>
''')

write("react-ts.svg", f'''
  <ellipse cx="8" cy="8" rx="7" ry="3" fill="none" stroke="{BLUE}" stroke-width="0.8" filter="url(#g)"/>
  <ellipse cx="8" cy="8" rx="7" ry="3" fill="none" stroke="{BLUE}" stroke-width="0.8"
           transform="rotate(60 8 8)" filter="url(#g)"/>
  <ellipse cx="8" cy="8" rx="7" ry="3" fill="none" stroke="{BLUE}" stroke-width="0.8"
           transform="rotate(120 8 8)" filter="url(#g)"/>
  <circle cx="8" cy="8" r="1.5" fill="{BLUE}" filter="url(#g)"/>
''')

# ── HTML ──────────────────────────────────────────────────────────────────────
write("html.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{RED}" opacity="0.12" stroke="{RED}" stroke-width="0.7"/>
  <text x="8" y="11" font-family="monospace" font-size="6.5" font-weight="bold"
        text-anchor="middle" fill="{RED}" filter="url(#g)">HTML</text>
''')

# ── CSS ───────────────────────────────────────────────────────────────────────
write("css.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{BLUE}" opacity="0.12" stroke="{BLUE}" stroke-width="0.7"/>
  <text x="8" y="11.5" font-family="monospace" font-size="7" font-weight="bold"
        text-anchor="middle" fill="{BLUE}" filter="url(#g)">CSS</text>
''')

# ── SCSS ──────────────────────────────────────────────────────────────────────
write("scss.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{MAGENTA}" opacity="0.12" stroke="{MAGENTA}" stroke-width="0.7"/>
  <text x="8" y="11" font-family="monospace" font-size="6" font-weight="bold"
        text-anchor="middle" fill="{MAGENTA}" filter="url(#g)">SCSS</text>
''')

# ── JSON ──────────────────────────────────────────────────────────────────────
write("json.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{AMBER}" opacity="0.10" stroke="{AMBER}" stroke-width="0.7"/>
  <text x="8" y="11" font-family="monospace" font-size="6" font-weight="bold"
        text-anchor="middle" fill="{AMBER}" filter="url(#g)">JSON</text>
''')

# ── Markdown ──────────────────────────────────────────────────────────────────
write("markdown.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{PURPLE}" opacity="0.12" stroke="{PURPLE}" stroke-width="0.7"/>
  <text x="8" y="11.5" font-family="monospace" font-size="7.5" font-weight="bold"
        text-anchor="middle" fill="{PURPLE}" filter="url(#g)">MD</text>
''')

# ── Python ────────────────────────────────────────────────────────────────────
write("python.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{BLUE}" opacity="0.10" stroke="{BLUE}" stroke-width="0.7"/>
  <path d="M5 8 Q5 4 8 4 Q11 4 11 7 L11 8 L8 8 Q6 8 6 10 L6 12 Q6 13 8 13 Q10 13 10 11 L10 10 L8 10"
        fill="none" stroke="{BLUE}" stroke-width="0.9" filter="url(#g)"/>
  <circle cx="6.5" cy="6.5" r="0.7" fill="{AMBER}"/>
  <circle cx="9.5" cy="9.5" r="0.7" fill="{AMBER}"/>
''')

# ── Rust ──────────────────────────────────────────────────────────────────────
write("rust.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{RED}" opacity="0.10" stroke="{RED}" stroke-width="0.7"/>
  <circle cx="8" cy="8" r="4" fill="none" stroke="{RED}" stroke-width="0.9" filter="url(#g)"/>
  <line x1="8" y1="4" x2="8" y2="2" stroke="{RED}" stroke-width="0.8"/>
  <line x1="11.5" y1="6" x2="13" y2="5" stroke="{RED}" stroke-width="0.8"/>
  <line x1="11.5" y1="10" x2="13" y2="11" stroke="{RED}" stroke-width="0.8"/>
  <line x1="8" y1="12" x2="8" y2="14" stroke="{RED}" stroke-width="0.8"/>
  <line x1="4.5" y1="10" x2="3" y2="11" stroke="{RED}" stroke-width="0.8"/>
  <line x1="4.5" y1="6" x2="3" y2="5" stroke="{RED}" stroke-width="0.8"/>
  <circle cx="8" cy="8" r="2" fill="{RED}" opacity="0.3"/>
''')

# ── Go ────────────────────────────────────────────────────────────────────────
write("go.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{CYAN}" opacity="0.10" stroke="{CYAN}" stroke-width="0.7"/>
  <text x="8" y="11.5" font-family="monospace" font-size="8" font-weight="bold"
        text-anchor="middle" fill="{CYAN}" filter="url(#g)">Go</text>
''')

# ── Java ──────────────────────────────────────────────────────────────────────
write("java.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{RED}" opacity="0.10" stroke="{RED}" stroke-width="0.7"/>
  <text x="8" y="11" font-family="monospace" font-size="6" font-weight="bold"
        text-anchor="middle" fill="{RED}" filter="url(#g)">JAVA</text>
''')

# ── C++ ───────────────────────────────────────────────────────────────────────
write("cpp.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{PURPLE}" opacity="0.10" stroke="{PURPLE}" stroke-width="0.7"/>
  <text x="8" y="11.5" font-family="monospace" font-size="7" font-weight="bold"
        text-anchor="middle" fill="{PURPLE}" filter="url(#g)">C++</text>
''')

# ── C ─────────────────────────────────────────────────────────────────────────
write("c.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{BLUE}" opacity="0.10" stroke="{BLUE}" stroke-width="0.7"/>
  <text x="8" y="11.5" font-family="monospace" font-size="9" font-weight="bold"
        text-anchor="middle" fill="{BLUE}" filter="url(#g)">C</text>
''')

# ── C# ────────────────────────────────────────────────────────────────────────
write("csharp.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{PURPLE}" opacity="0.10" stroke="{PURPLE}" stroke-width="0.7"/>
  <text x="8" y="11.5" font-family="monospace" font-size="7.5" font-weight="bold"
        text-anchor="middle" fill="{PURPLE}" filter="url(#g)">C#</text>
''')

# ── PHP ───────────────────────────────────────────────────────────────────────
write("php.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{PURPLE}" opacity="0.10" stroke="{PURPLE}" stroke-width="0.7"/>
  <text x="8" y="11.5" font-family="monospace" font-size="7" font-weight="bold"
        text-anchor="middle" fill="{PURPLE}" filter="url(#g)">PHP</text>
''')

# ── Ruby ──────────────────────────────────────────────────────────────────────
write("ruby.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{RED}" opacity="0.10" stroke="{RED}" stroke-width="0.7"/>
  <polygon points="8,3 12,6 12,10 8,13 4,10 4,6" fill="none" stroke="{RED}" stroke-width="0.8" filter="url(#g)"/>
  <circle cx="8" cy="8" r="2" fill="{RED}" opacity="0.4"/>
''')

# ── Shell ─────────────────────────────────────────────────────────────────────
write("shell.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{GREEN}" opacity="0.10" stroke="{GREEN}" stroke-width="0.7"/>
  <text x="3" y="9" font-family="monospace" font-size="7" font-weight="bold"
        fill="{GREEN}" filter="url(#g)">$_</text>
''')

# ── YAML ──────────────────────────────────────────────────────────────────────
write("yaml.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{RED}" opacity="0.10" stroke="{RED}" stroke-width="0.7"/>
  <text x="8" y="11" font-family="monospace" font-size="5.5" font-weight="bold"
        text-anchor="middle" fill="{RED}" filter="url(#g)">YAML</text>
''')

# ── TOML ──────────────────────────────────────────────────────────────────────
write("toml.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{AMBER}" opacity="0.10" stroke="{AMBER}" stroke-width="0.7"/>
  <text x="8" y="11" font-family="monospace" font-size="5.5" font-weight="bold"
        text-anchor="middle" fill="{AMBER}" filter="url(#g)">TOML</text>
''')

# ── XML ───────────────────────────────────────────────────────────────────────
write("xml.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{AMBER}" opacity="0.10" stroke="{AMBER}" stroke-width="0.7"/>
  <text x="8" y="11.5" font-family="monospace" font-size="7" font-weight="bold"
        text-anchor="middle" fill="{AMBER}" filter="url(#g)">XML</text>
''')

# ── SVG file ──────────────────────────────────────────────────────────────────
write("svg-file.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{GREEN}" opacity="0.10" stroke="{GREEN}" stroke-width="0.7"/>
  <text x="8" y="11.5" font-family="monospace" font-size="7" font-weight="bold"
        text-anchor="middle" fill="{GREEN}" filter="url(#g)">SVG</text>
''')

# ── Image ─────────────────────────────────────────────────────────────────────
write("image.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{MAGENTA}" opacity="0.10" stroke="{MAGENTA}" stroke-width="0.7"/>
  <circle cx="5.5" cy="5.5" r="1.5" fill="{AMBER}" opacity="0.7"/>
  <path d="M1 11 L5 7 L8 10 L11 7 L15 11 L15 14 Q15 15 14 15 L2 15 Q1 15 1 14 Z"
        fill="{MAGENTA}" opacity="0.4"/>
''')

# ── Video ─────────────────────────────────────────────────────────────────────
write("video.svg", f'''
  <rect x="1" y="3" width="10" height="10" rx="1.5" fill="{PURPLE}" opacity="0.15" stroke="{PURPLE}" stroke-width="0.7"/>
  <polygon points="12,5 15,8 12,11" fill="{PURPLE}" opacity="0.8"/>
  <polygon points="5,6 5,10 9,8" fill="{CYAN}" opacity="0.9" filter="url(#g)"/>
''')

# ── Audio ─────────────────────────────────────────────────────────────────────
write("audio.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{PURPLE}" opacity="0.10" stroke="{PURPLE}" stroke-width="0.7"/>
  <path d="M5 6 L5 10 L7 10 L10 12 L10 4 L7 6 Z" fill="{PURPLE}" opacity="0.8" filter="url(#g)"/>
  <path d="M11.5 6 Q13 8 11.5 10" fill="none" stroke="{CYAN}" stroke-width="0.9"/>
''')

# ── PDF ───────────────────────────────────────────────────────────────────────
write("pdf.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{RED}" opacity="0.10" stroke="{RED}" stroke-width="0.7"/>
  <text x="8" y="11.5" font-family="monospace" font-size="7" font-weight="bold"
        text-anchor="middle" fill="{RED}" filter="url(#g)">PDF</text>
''')

# ── ZIP ───────────────────────────────────────────────────────────────────────
write("zip.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{AMBER}" opacity="0.10" stroke="{AMBER}" stroke-width="0.7"/>
  <rect x="6" y="1" width="4" height="8" rx="0.5" fill="none" stroke="{AMBER}" stroke-width="0.7"/>
  <line x1="8" y1="2" x2="8" y2="8" stroke="{AMBER}" stroke-width="0.5" stroke-dasharray="1,1"/>
  <rect x="3" y="8" width="10" height="6" rx="1" fill="{AMBER}" opacity="0.2" stroke="{AMBER}" stroke-width="0.7"/>
''')

# ── Git ───────────────────────────────────────────────────────────────────────
write("git.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{RED}" opacity="0.10" stroke="{RED}" stroke-width="0.7"/>
  <circle cx="5" cy="5" r="1.5" fill="{RED}" filter="url(#g)"/>
  <circle cx="11" cy="5" r="1.5" fill="{RED}" filter="url(#g)"/>
  <circle cx="8" cy="11" r="1.5" fill="{RED}" filter="url(#g)"/>
  <path d="M5 6.5 Q5 9 8 9.5" fill="none" stroke="{RED}" stroke-width="0.7"/>
  <path d="M11 6.5 Q11 9 8 9.5" fill="none" stroke="{RED}" stroke-width="0.7"/>
''')

# ── Docker ────────────────────────────────────────────────────────────────────
write("docker.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{BLUE}" opacity="0.10" stroke="{BLUE}" stroke-width="0.7"/>
  <rect x="2" y="7" width="3" height="2.5" rx="0.3" fill="{BLUE}" opacity="0.7"/>
  <rect x="6" y="7" width="3" height="2.5" rx="0.3" fill="{BLUE}" opacity="0.7"/>
  <rect x="10" y="7" width="3" height="2.5" rx="0.3" fill="{BLUE}" opacity="0.7"/>
  <rect x="6" y="4" width="3" height="2.5" rx="0.3" fill="{BLUE}" opacity="0.5"/>
  <path d="M1 10 Q4 13 8 12 Q12 11 15 10" fill="none" stroke="{CYAN}" stroke-width="0.6" opacity="0.6"/>
''')

# ── ENV ───────────────────────────────────────────────────────────────────────
write("env.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{GREEN}" opacity="0.10" stroke="{GREEN}" stroke-width="0.7"/>
  <text x="8" y="11" font-family="monospace" font-size="5.5" font-weight="bold"
        text-anchor="middle" fill="{GREEN}" filter="url(#g)">.ENV</text>
''')

# ── Lock ──────────────────────────────────────────────────────────────────────
write("lock.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{AMBER}" opacity="0.10" stroke="{AMBER}" stroke-width="0.7"/>
  <rect x="4" y="7" width="8" height="7" rx="1" fill="{AMBER}" opacity="0.25" stroke="{AMBER}" stroke-width="0.7"/>
  <path d="M5.5 7 L5.5 5 Q5.5 2.5 8 2.5 Q10.5 2.5 10.5 5 L10.5 7"
        fill="none" stroke="{AMBER}" stroke-width="0.9"/>
  <circle cx="8" cy="10.5" r="1.2" fill="{AMBER}" opacity="0.8"/>
''')

# ── Package ───────────────────────────────────────────────────────────────────
write("package.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{GREEN}" opacity="0.10" stroke="{GREEN}" stroke-width="0.7"/>
  <polygon points="8,2 14,5 14,11 8,14 2,11 2,5" fill="none" stroke="{GREEN}" stroke-width="0.7" filter="url(#g)"/>
  <line x1="8" y1="2" x2="8" y2="14" stroke="{GREEN}" stroke-width="0.5" opacity="0.5"/>
  <line x1="2" y1="5" x2="14" y2="5" stroke="{GREEN}" stroke-width="0.5" opacity="0.5"/>
''')

# ── Test ──────────────────────────────────────────────────────────────────────
write("test.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{GREEN}" opacity="0.10" stroke="{GREEN}" stroke-width="0.7"/>
  <path d="M4 4 L7 4 L10 10 L13 4" fill="none" stroke="{GREEN}" stroke-width="0.9" filter="url(#g)"/>
  <rect x="6" y="10" width="4" height="4" rx="0.5" fill="{GREEN}" opacity="0.3" stroke="{GREEN}" stroke-width="0.6"/>
''')

# ── Config ────────────────────────────────────────────────────────────────────
write("config.svg", f'''
  <rect x="1" y="1" width="14" height="14" rx="2" fill="{CYAN}" opacity="0.10" stroke="{CYAN}" stroke-width="0.7"/>
  <circle cx="8" cy="8" r="3" fill="none" stroke="{CYAN}" stroke-width="0.8" filter="url(#g)"/>
  <circle cx="8" cy="8" r="1.2" fill="{CYAN}" opacity="0.6"/>
  <line x1="8" y1="2" x2="8" y2="4.5" stroke="{CYAN}" stroke-width="0.8"/>
  <line x1="8" y1="11.5" x2="8" y2="14" stroke="{CYAN}" stroke-width="0.8"/>
  <line x1="2" y1="8" x2="4.5" y2="8" stroke="{CYAN}" stroke-width="0.8"/>
  <line x1="11.5" y1="8" x2="14" y2="8" stroke="{CYAN}" stroke-width="0.8"/>
''')

# ── Folder variants ───────────────────────────────────────────────────────────
def folder_variant(name, color, label, open_=False):
    if open_:
        body = f'''
  <path d="M1 5 Q1 4 2 4 L6 4 L7.5 5.5 L14 5.5 Q15 5.5 15 6.5 L15 7 L1 7 Z"
        fill="{BG2}" stroke="{color}" stroke-width="0.7"/>
  <path d="M1 7 L15 7 L13 13 L1 13 Z"
        fill="{BG2}" stroke="{color}" stroke-width="0.7" filter="url(#g)"/>
  <text x="7.5" y="11.5" font-family="monospace" font-size="4" font-weight="bold"
        text-anchor="middle" fill="{color}" opacity="0.9">{label}</text>'''
    else:
        body = f'''
  <path d="M1 4 Q1 3 2 3 L6 3 L7.5 4.5 L14 4.5 Q15 4.5 15 5.5 L15 12 Q15 13 14 13 L2 13 Q1 13 1 12 Z"
        fill="{BG2}" stroke="{color}" stroke-width="0.7" filter="url(#g)"/>
  <line x1="1" y1="6" x2="15" y2="6" stroke="{color}" stroke-width="0.5" opacity="0.5"/>
  <text x="8" y="11" font-family="monospace" font-size="4" font-weight="bold"
        text-anchor="middle" fill="{color}" opacity="0.9">{label}</text>'''
    write(name, body)

folder_variant("folder-src.svg",        CYAN,    "SRC")
folder_variant("folder-src-open.svg",   CYAN,    "SRC",  True)
folder_variant("folder-node.svg",       GREEN,   "NPM")
folder_variant("folder-node-open.svg",  GREEN,   "NPM",  True)
folder_variant("folder-dist.svg",       AMBER,   "DIST")
folder_variant("folder-dist-open.svg",  AMBER,   "DIST", True)
folder_variant("folder-git.svg",        RED,     "GIT")
folder_variant("folder-git-open.svg",   RED,     "GIT",  True)
folder_variant("folder-test.svg",       GREEN,   "TEST")
folder_variant("folder-test-open.svg",  GREEN,   "TEST", True)
folder_variant("folder-assets.svg",     MAGENTA, "RES")
folder_variant("folder-assets-open.svg",MAGENTA, "RES",  True)
folder_variant("folder-components.svg",       PURPLE, "CMP")
folder_variant("folder-components-open.svg",  PURPLE, "CMP",  True)

print("\n✅ All T5X icons generated successfully!")