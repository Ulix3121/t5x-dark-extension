'use strict';

const vscode = require('vscode');
const path   = require('path');
const fs     = require('fs');

/* ── Constants ───────────────────────────────────────────── */
const EXT_ID      = 'T5X Dark';
const THEME_ID    = 'T5X Dark';
const ICON_ID     = 't5x-icons';
const CFG_KEY     = 't5xDark';

/* ── Helpers ─────────────────────────────────────────────── */
function cfg(key) {
  return vscode.workspace.getConfiguration(CFG_KEY).get(key);
}

async function setCfg(key, value, global = true) {
  await vscode.workspace.getConfiguration(CFG_KEY)
    .update(key, value, global
      ? vscode.ConfigurationTarget.Global
      : vscode.ConfigurationTarget.Workspace);
}

function notify(msg, type = 'info') {
  const fn = type === 'error'   ? vscode.window.showErrorMessage
           : type === 'warning' ? vscode.window.showWarningMessage
           :                      vscode.window.showInformationMessage;
  fn(`⚡ T5X Dark — ${msg}`);
}

/* ── Status Bar Item ─────────────────────────────────────── */
let statusItem;

function createStatusItem(ctx) {
  statusItem = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Right, 100
  );
  statusItem.command  = 't5xDark.toggleAnimations';
  statusItem.tooltip  = 'T5X Dark: Click to toggle animations';
  updateStatusItem();
  statusItem.show();
  ctx.subscriptions.push(statusItem);
}

function updateStatusItem() {
  const on = cfg('animations');
  statusItem.text = on ? '$(zap) T5X' : '$(circle-slash) T5X';
  statusItem.color = on ? '#00e5ff' : '#3a3f5c';
}

/* ── Apply full theme ────────────────────────────────────── */
async function applyFullTheme() {
  const workbench = vscode.workspace.getConfiguration('workbench');
  await workbench.update('colorTheme', THEME_ID, vscode.ConfigurationTarget.Global);
  await workbench.update('iconTheme',  ICON_ID,  vscode.ConfigurationTarget.Global);
  notify('Theme + Icons applied! Enjoy the neon. 🚀');
}

/* ── Toggle animations ───────────────────────────────────── */
async function toggleAnimations() {
  const current = cfg('animations');
  await setCfg('animations', !current);
  updateStatusItem();
  notify(`Animations ${!current ? 'enabled ✨' : 'disabled'}`);
}

/* ── Toggle particles ────────────────────────────────────── */
async function toggleParticles() {
  const current = cfg('particles');
  await setCfg('particles', !current);
  notify(`Particles ${!current ? 'enabled 🌟' : 'disabled'}`);
}

/* ── Toggle zone system ──────────────────────────────────── */
async function toggleZones() {
  const current = cfg('zoneSystem');
  await setCfg('zoneSystem', !current);
  notify(`Zone Identity System ${!current ? 'enabled ◈' : 'disabled'}`);
}

/* ── Show zone color map ─────────────────────────────────── */
async function showZoneMap(context) {
  const panel = vscode.window.createWebviewPanel(
    't5xZoneMap',
    '◈ T5X Zone Color Map',
    vscode.ViewColumn.Beside,
    { enableScripts: false }
  );

  panel.webview.html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
* { margin:0; padding:0; box-sizing:border-box; }
body {
  background: #0f1117;
  color: #c8d3f5;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  padding: 32px;
  min-height: 100vh;
}
h1 {
  font-size: 13px;
  letter-spacing: 4px;
  color: #4a5080;
  margin-bottom: 32px;
  text-transform: uppercase;
}
.zone {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 18px 20px;
  border-radius: 8px;
  margin-bottom: 12px;
  border: 1px solid;
  position: relative;
  overflow: hidden;
  transition: transform 200ms ease;
}
.zone:hover { transform: translateX(4px); }
.zone::before {
  content: '';
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 3px;
}
.z1 { background: rgba(0,229,255,0.05);   border-color: rgba(0,229,255,0.2);   }
.z1::before { background: #00e5ff; box-shadow: 0 0 8px #00e5ff; }
.z2 { background: rgba(41,121,255,0.05);  border-color: rgba(41,121,255,0.2);  }
.z2::before { background: #2979ff; box-shadow: 0 0 8px #2979ff; }
.z3 { background: rgba(212,0,255,0.05);   border-color: rgba(212,0,255,0.2);   }
.z3::before { background: #d400ff; box-shadow: 0 0 8px #d400ff; }
.z4 { background: rgba(0,255,157,0.05);   border-color: rgba(0,255,157,0.2);   }
.z4::before { background: #00ff9d; box-shadow: 0 0 8px #00ff9d; }
.z5 { background: rgba(255,179,0,0.05);   border-color: rgba(255,179,0,0.2);   }
.z5::before { background: #ffb300; box-shadow: 0 0 8px #ffb300; }
.dot {
  width: 14px; height: 14px;
  border-radius: 50%;
  flex-shrink: 0;
}
.info { flex: 1; }
.name { font-size: 11px; font-weight: 800; letter-spacing: 2px; margin-bottom: 4px; }
.desc { font-size: 10px; color: #4a5080; letter-spacing: 1px; }
.hex  { font-size: 10px; opacity: 0.5; font-family: monospace; }
.badge {
  font-size: 8px;
  font-weight: 800;
  letter-spacing: 2px;
  padding: 3px 8px;
  border-radius: 3px;
  border: 1px solid;
  opacity: 0.6;
}
</style>
</head>
<body>
<h1>◈ T5X Dark — Zone Identity Map</h1>

<div class="zone z1">
  <div class="dot" style="background:#00e5ff;box-shadow:0 0 8px #00e5ff"></div>
  <div class="info">
    <div class="name" style="color:#00e5ff">ZONE 1 — EXPLORER</div>
    <div class="desc">File tree · Activity bar · Source control</div>
  </div>
  <div class="hex">#00e5ff</div>
  <div class="badge" style="color:#00e5ff;border-color:#00e5ff44">CYAN</div>
</div>

<div class="zone z2">
  <div class="dot" style="background:#2979ff;box-shadow:0 0 8px #2979ff"></div>
  <div class="info">
    <div class="name" style="color:#2979ff">ZONE 2 — EDITOR</div>
    <div class="desc">Code editor · Tabs · Cursor · Suggestions</div>
  </div>
  <div class="hex">#2979ff</div>
  <div class="badge" style="color:#2979ff;border-color:#2979ff44">BLUE</div>
</div>

<div class="zone z3">
  <div class="dot" style="background:#d400ff;box-shadow:0 0 8px #d400ff"></div>
  <div class="info">
    <div class="name" style="color:#d400ff">ZONE 3 — AI AGENT</div>
    <div class="desc">OpenRouter · Cline · Copilot Chat · Auxiliary bar</div>
  </div>
  <div class="hex">#d400ff</div>
  <div class="badge" style="color:#d400ff;border-color:#d400ff44">PURPLE</div>
</div>

<div class="zone z4">
  <div class="dot" style="background:#00ff9d;box-shadow:0 0 8px #00ff9d"></div>
  <div class="info">
    <div class="name" style="color:#00ff9d">ZONE 4 — TERMINAL</div>
    <div class="desc">Integrated terminal · Shell · REPL</div>
  </div>
  <div class="hex">#00ff9d</div>
  <div class="badge" style="color:#00ff9d;border-color:#00ff9d44">GREEN</div>
</div>

<div class="zone z5">
  <div class="dot" style="background:#ffb300;box-shadow:0 0 8px #ffb300"></div>
  <div class="info">
    <div class="name" style="color:#ffb300">ZONE 5 — OUTPUT / DEBUG</div>
    <div class="desc">Problems · Output · Debug console · Ports</div>
  </div>
  <div class="hex">#ffb300</div>
  <div class="badge" style="color:#ffb300;border-color:#ffb30044">AMBER</div>
</div>

</body>
</html>`;

  context.subscriptions.push(panel);
}

/* ── Set intensity ───────────────────────────────────────── */
async function setIntensity() {
  const choice = await vscode.window.showQuickPick(
    [
      { label: '$(circle-outline) Subtle',  description: 'Minimal effects, max performance', value: 'subtle' },
      { label: '$(zap)           Normal',   description: 'Balanced effects (recommended)',   value: 'normal' },
      { label: '$(flame)         Vivid',    description: 'Full neon intensity',              value: 'vivid'  },
    ],
    {
      placeHolder: 'Select T5X animation intensity',
      title: '⚡ T5X Dark — Animation Intensity',
    }
  );
  if (!choice) return;
  await setCfg('intensity', choice.value);
  notify(`Intensity set to "${choice.value}" 🎨`);
}

/* ── Welcome message (first install) ────────────────────── */
function showWelcome(ctx) {
  const key = 't5x.welcomed.v1';
  const welcomed = ctx.globalState.get(key, false);
  if (welcomed) return;

  vscode.window.showInformationMessage(
    '⚡ T5X Dark installed! Apply theme + icons now?',
    'Apply Everything',
    'Theme Only',
    'Later'
  ).then(choice => {
    if (choice === 'Apply Everything') applyFullTheme();
    else if (choice === 'Theme Only') {
      vscode.workspace.getConfiguration('workbench')
        .update('colorTheme', THEME_ID, vscode.ConfigurationTarget.Global);
    }
  });

  ctx.globalState.update(key, true);
}

/* ── CSS injection helper (custom CSS ext compatibility) ─── */
function getAnimationCSS(extPath) {
  const cssPath = path.join(extPath, 'animations', 't5x-animations.css');
  try {
    return fs.readFileSync(cssPath, 'utf8');
  } catch {
    return '';
  }
}

function getAnimationJS(extPath) {
  const jsPath = path.join(extPath, 'animations', 't5x-animations.js');
  try {
    return fs.readFileSync(jsPath, 'utf8');
  } catch {
    return '';
  }
}

function getZonesCSS(extPath) {
  const p = path.join(extPath, 'animations', 't5x-zones.css');
  try { return fs.readFileSync(p, 'utf8'); } catch { return ''; }
}

function getZonesJS(extPath) {
  const p = path.join(extPath, 'animations', 't5x-zones.js');
  try { return fs.readFileSync(p, 'utf8'); } catch { return ''; }
}

/* ── Webview panel (animation preview) ──────────────────── */
async function showAnimationPreview(ctx) {
  const panel = vscode.window.createWebviewPanel(
    't5xPreview',
    '⚡ T5X Dark — Animation Preview',
    vscode.ViewColumn.Beside,
    { enableScripts: true, retainContextWhenHidden: true }
  );

  const css      = getAnimationCSS(ctx.extensionPath);
  const js       = getAnimationJS(ctx.extensionPath);
  const zonesCss = getZonesCSS(ctx.extensionPath);
  const zonesJs  = getZonesJS(ctx.extensionPath);

  panel.webview.html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>T5X Dark Preview</title>
<style>
* { margin:0; padding:0; box-sizing:border-box; }
body {
  background: #0f1117;
  color: #c8d3f5;
  font-family: 'Segoe UI', system-ui, sans-serif;
  min-height: 100vh;
  overflow: hidden;
}

/* ── Logo area ── */
.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  gap: 24px;
  position: relative;
  z-index: 2;
}

.logo-ring {
  width: 120px;
  height: 120px;
  border-radius: 28px;
  background: #050810;
  border: 2px solid transparent;
  background-clip: padding-box;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: logo-float 4s ease-in-out infinite;
}

.logo-ring::before {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: 30px;
  background: linear-gradient(135deg, #00e5ff, #aa00ff, #ff00aa);
  z-index: -1;
  animation: border-spin 4s linear infinite;
}

@keyframes border-spin {
  0%   { filter: hue-rotate(0deg)   drop-shadow(0 0 8px #00e5ff); }
  50%  { filter: hue-rotate(180deg) drop-shadow(0 0 16px #ff00aa); }
  100% { filter: hue-rotate(360deg) drop-shadow(0 0 8px #00e5ff); }
}

@keyframes logo-float {
  0%,100% { transform: translateY(0) scale(1); }
  50%     { transform: translateY(-10px) scale(1.03); }
}

.logo-text {
  font-size: 36px;
  font-weight: 900;
  letter-spacing: 4px;
  background: linear-gradient(90deg, #00e5ff, #aa00ff, #ff00aa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 0 12px rgba(0,229,255,0.5));
  animation: text-glow 3s ease-in-out infinite alternate;
}

@keyframes text-glow {
  from { filter: drop-shadow(0 0 8px rgba(0,229,255,0.4)); }
  to   { filter: drop-shadow(0 0 20px rgba(170,0,255,0.6)); }
}

.tagline {
  font-size: 13px;
  color: #4a5080;
  letter-spacing: 3px;
  text-transform: uppercase;
}

/* ── Feature pills ── */
.pills {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
  max-width: 480px;
}

.pill {
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  border: 1px solid;
  cursor: default;
  transition: all 200ms cubic-bezier(0.34,1.56,0.64,1);
}
.pill:hover {
  transform: translateY(-2px) scale(1.05);
}
.pill-cyan    { color:#00e5ff; border-color:#00e5ff44; background:#00e5ff0a; }
.pill-purple  { color:#aa00ff; border-color:#aa00ff44; background:#aa00ff0a; }
.pill-magenta { color:#ff00aa; border-color:#ff00aa44; background:#ff00aa0a; }
.pill-amber   { color:#ffb300; border-color:#ffb30044; background:#ffb3000a; }
.pill-green   { color:#00ff9d; border-color:#00ff9d44; background:#00ff9d0a; }

/* ── Color palette strip ── */
.palette {
  display: flex;
  gap: 8px;
  align-items: center;
}

.swatch {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  transition: transform 200ms cubic-bezier(0.34,1.56,0.64,1);
  cursor: default;
}
.swatch:hover { transform: scale(1.3) translateY(-4px); }

/* ── Scan line overlay ── */
.scan-overlay {
  position: fixed;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0,229,255,0.015) 2px,
    rgba(0,229,255,0.015) 4px
  );
  pointer-events: none;
  z-index: 1;
}

${css}

/* ── Zone Identity System ── */
${zonesCss}
</style>
</head>
<body>
<div class="scan-overlay"></div>

<div class="hero">
  <div class="logo-ring">
    <span class="logo-text">T5X</span>
  </div>

  <p class="tagline">Dark · Cyberpunk · Immersive</p>

  <div class="pills">
    <span class="pill pill-cyan">⚡ 3D Animations</span>
    <span class="pill pill-purple">🎨 Neon Theme</span>
    <span class="pill pill-magenta">✦ File Icons</span>
    <span class="pill pill-amber">◈ Syntax Colors</span>
    <span class="pill pill-green">◉ Cursor Glow</span>
    <span class="pill pill-cyan">✧ Particles</span>
    <span class="pill pill-purple">⟳ Scan Lines</span>
    <span class="pill pill-magenta">❋ Typing Sparks</span>
  </div>

  <div class="palette">
    <div class="swatch" style="background:#00e5ff;box-shadow:0 0 10px #00e5ff66" title="Cyan #00e5ff"></div>
    <div class="swatch" style="background:#aa00ff;box-shadow:0 0 10px #aa00ff66" title="Purple #aa00ff"></div>
    <div class="swatch" style="background:#ff00aa;box-shadow:0 0 10px #ff00aa66" title="Magenta #ff00aa"></div>
    <div class="swatch" style="background:#ffb300;box-shadow:0 0 10px #ffb30066" title="Amber #ffb300"></div>
    <div class="swatch" style="background:#00ff9d;box-shadow:0 0 10px #00ff9d66" title="Green #00ff9d"></div>
    <div class="swatch" style="background:#0f1117;border:1px solid #1e2133"      title="BG #0f1117"></div>
  </div>
</div>

<script>
${js}

/* ── Zone Identity System ── */
${zonesJs}
</script>
</body>
</html>`;

  ctx.subscriptions.push(panel);
}

/* ── Activate ────────────────────────────────────────────── */
function activate(context) {
  // Status bar
  createStatusItem(context);

  // Commands
  context.subscriptions.push(
    vscode.commands.registerCommand('t5xDark.toggleAnimations', toggleAnimations),
    vscode.commands.registerCommand('t5xDark.toggleParticles',  toggleParticles),
    vscode.commands.registerCommand('t5xDark.setIntensity',     setIntensity),
    vscode.commands.registerCommand('t5xDark.applyAll',         applyFullTheme),
    vscode.commands.registerCommand('t5xDark.preview',   () => showAnimationPreview(context)),
    vscode.commands.registerCommand('t5xDark.toggleZones',      toggleZones),
    vscode.commands.registerCommand('t5xDark.showZoneMap', () => showZoneMap(context)),
  );

  // Config change listener
  context.subscriptions.push(
    vscode.workspace.onDidChangeConfiguration(e => {
      if (e.affectsConfiguration(CFG_KEY)) updateStatusItem();
    })
  );

  // Welcome on first install
  showWelcome(context);

  console.log('⚡ T5X Dark extension activated');
}

/* ── Deactivate ──────────────────────────────────────────── */
function deactivate() {
  console.log('T5X Dark deactivated');
}

module.exports = { activate, deactivate };