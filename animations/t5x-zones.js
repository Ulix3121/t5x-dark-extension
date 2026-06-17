/**
 * T5X Dark — Zone Identity System · Level 3
 * Partículas · Scan lines · Glow ambiental · por zona
 * OpenRouter Agent (ZihadHasan) detector incluido
 */

(function T5XZones() {
  'use strict';

  /* ── Zone palette ────────────────────────────────────────── */
  const Z = {
    explorer: { color: '#00e5ff', rgb: '0,229,255',   name: 'EXPLORER' },
    editor:   { color: '#2979ff', rgb: '41,121,255',  name: 'EDITOR'   },
    ai:       { color: '#d400ff', rgb: '212,0,255',   name: 'AI AGENT' },
    terminal: { color: '#00ff9d', rgb: '0,255,157',   name: 'TERMINAL' },
    output:   { color: '#ffb300', rgb: '255,179,0',   name: 'OUTPUT'   },
  };

  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Utility ─────────────────────────────────────────────── */
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];

  /* ============================================================
     1. ZONE PARTICLE SYSTEMS
     Cada zona tiene su propio canvas con partículas del color
     de su identidad visual
     ============================================================ */

  function createZoneParticles(container, zone, count = 12) {
    if (REDUCED || !container) return;

    const canvas = document.createElement('canvas');
    Object.assign(canvas.style, {
      position:      'absolute',
      inset:         '0',
      width:         '100%',
      height:        '100%',
      pointerEvents: 'none',
      zIndex:        '0',
      opacity:       '0.55',
    });
    container.style.position = 'relative';
    container.insertBefore(canvas, container.firstChild);

    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width  = container.offsetWidth  || 300;
      canvas.height = container.offsetHeight || 400;
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const particles = Array.from({ length: count }, () => ({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      r:     Math.random() * 1.2 + 0.2,
      vx:    (Math.random() - 0.5) * 0.25,
      vy:    (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.4 + 0.1,
      phase: Math.random() * Math.PI * 2,
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        const pulse = Math.sin(frame * 0.018 + p.phase) * 0.35 + 0.65;

        // Core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = zone.color;
        ctx.globalAlpha = p.alpha * pulse;
        ctx.fill();

        // Glow halo
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
        g.addColorStop(0, `rgba(${zone.rgb},0.3)`);
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.globalAlpha = p.alpha * 0.25 * pulse;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ============================================================
     2. ZONE SCAN LINES
     Cada zona tiene su propia línea de scan con su color
     ============================================================ */

  function createZoneScanLine(container, zone, interval = 7000) {
    if (REDUCED || !container) return;

    const line = document.createElement('div');
    Object.assign(line.style, {
      position:      'absolute',
      left:          '0',
      right:         '0',
      height:        '1px',
      background:    `linear-gradient(90deg, transparent, ${zone.color}, transparent)`,
      boxShadow:     `0 0 8px ${zone.color}, 0 0 16px rgba(${zone.rgb},0.3)`,
      pointerEvents: 'none',
      zIndex:        '50',
      opacity:       '0',
      top:           '0',
    });
    container.style.position = 'relative';
    container.style.overflow = 'hidden';
    container.appendChild(line);

    function scan() {
      line.style.transition = 'none';
      line.style.top = '0';
      line.style.opacity = '0';

      requestAnimationFrame(() => {
        const h = container.offsetHeight || 400;
        line.style.transition = `top ${interval * 0.65}ms linear, opacity 300ms ease`;
        line.style.opacity = '0.8';
        line.style.top = `${h}px`;

        setTimeout(() => { line.style.opacity = '0'; }, interval * 0.6);
      });
    }

    // Stagger start times so all zones don't scan simultaneously
    const stagger = { explorer: 0, editor: 1400, ai: 2800, terminal: 4200, output: 5600 };
    setTimeout(() => {
      scan();
      setInterval(scan, interval);
    }, stagger[zone.name.toLowerCase().replace(' agent', '')] || 0);
  }

  /* ============================================================
     3. ZONE AMBIENT GLOW
     Glow ambiental en los bordes de cada zona
     ============================================================ */

  function createAmbientGlow(container, zone, side = 'left') {
    if (REDUCED || !container) return;

    const glow = document.createElement('div');
    const isVertical = side === 'left' || side === 'right';

    Object.assign(glow.style, {
      position:      'absolute',
      pointerEvents: 'none',
      zIndex:        '1',
      ...(isVertical ? {
        top: '0', bottom: '0',
        [side]: '0',
        width: '40px',
        background: `linear-gradient(${side === 'left' ? '90deg' : '270deg'},
          rgba(${zone.rgb},0.06), transparent)`,
      } : {
        left: '0', right: '0',
        [side]: '0',
        height: '40px',
        background: `linear-gradient(${side === 'top' ? '180deg' : '0deg'},
          rgba(${zone.rgb},0.06), transparent)`,
      }),
    });

    container.style.position = 'relative';
    container.appendChild(glow);
  }

  /* ============================================================
     4. ZONE HEADER BADGE
     Badge flotante con nombre de zona en la esquina
     ============================================================ */

  function createZoneBadge(container, zone, position = 'top-right') {
    if (!container) return;

    const badge = document.createElement('div');
    const [v, h] = position.split('-');

    Object.assign(badge.style, {
      position:      'absolute',
      [v]:           '6px',
      [h]:           '8px',
      fontSize:      '7px',
      fontWeight:    '800',
      letterSpacing: '2px',
      color:         zone.color,
      opacity:       '0.35',
      pointerEvents: 'none',
      zIndex:        '200',
      fontFamily:    'monospace',
      textShadow:    `0 0 6px ${zone.color}`,
      userSelect:    'none',
    });
    badge.textContent = `◈ ${zone.name}`;

    container.style.position = 'relative';
    container.appendChild(badge);

    // Pulse animation
    if (!REDUCED) {
      let op = 0.35, dir = 1;
      setInterval(() => {
        op += dir * 0.005;
        if (op >= 0.55) dir = -1;
        if (op <= 0.2)  dir = 1;
        badge.style.opacity = op.toString();
      }, 50);
    }
  }

  /* ============================================================
     5. OPENROUTER AGENT DETECTOR
     Detecta el panel de ZihadHasan.openrouter-agent y aplica
     identidad visual de zona AI
     ============================================================ */

  function detectOpenRouterPanel() {
    const selectors = [
      // Panel lateral derecho (auxiliary bar)
      '[id*="openrouter"]',
      '[data-view-id*="openrouter"]',
      '[class*="openrouter"]',
      // Webview containers
      '.webview-editor',
      // Generic AI panel selectors
      '[id*="cline"]',
      '[data-view-id*="cline"]',
      '[id*="agent"]',
      '[data-view-id*="agent"]',
      // Auxiliary bar (where extensions usually dock)
      '.auxiliarybar',
      '[id="workbench.parts.auxiliarybar"]',
    ];

    for (const sel of selectors) {
      const el = $(sel);
      if (el) return el;
    }
    return null;
  }

  function applyAIZoneToPanel(panel) {
    if (!panel) return;

    // Apply zone color vars
    panel.style.setProperty('--zone-color', Z.ai.color);
    panel.style.setProperty('--zone-rgb',   Z.ai.rgb);

    // Border
    panel.style.borderLeft = `2px solid ${Z.ai.color}`;
    panel.style.boxShadow  = `inset 2px 0 16px rgba(${Z.ai.rgb},0.06)`;

    // Particles
    createZoneParticles(panel, Z.ai, 10);

    // Scan line
    createZoneScanLine(panel, Z.ai, 8000);

    // Ambient glow
    createAmbientGlow(panel, Z.ai, 'left');

    // Badge
    createZoneBadge(panel, Z.ai, 'top-right');

    console.log('%c ◈ T5X AI Zone applied to OpenRouter panel ', [
      `background: rgba(${Z.ai.rgb},0.15)`,
      `color: ${Z.ai.color}`,
      'font-weight: bold',
      'padding: 2px 8px',
      'border-radius: 4px',
    ].join(';'));
  }

  /* ============================================================
     6. ZONE FOCUS INDICATOR
     Cuando el usuario hace click en una zona, aparece un
     indicador de "zona activa" en el status bar
     ============================================================ */

  function initZoneFocusIndicator() {
    const indicator = document.createElement('div');
    Object.assign(indicator.style, {
      position:      'fixed',
      bottom:        '22px',
      right:         '12px',
      padding:       '3px 10px',
      borderRadius:  '4px',
      fontSize:      '9px',
      fontWeight:    '800',
      letterSpacing: '2px',
      fontFamily:    'monospace',
      pointerEvents: 'none',
      zIndex:        '9999',
      opacity:       '0',
      transition:    'opacity 300ms ease, color 200ms ease, border-color 200ms ease',
      border:        '1px solid',
      background:    'rgba(15,17,23,0.9)',
    });
    document.body.appendChild(indicator);

    let hideTimer;

    function showZone(zone) {
      clearTimeout(hideTimer);
      indicator.textContent  = `◈ ${zone.name}`;
      indicator.style.color  = zone.color;
      indicator.style.borderColor = zone.color;
      indicator.style.boxShadow   = `0 0 8px rgba(${zone.rgb},0.3)`;
      indicator.style.opacity = '1';
      hideTimer = setTimeout(() => { indicator.style.opacity = '0'; }, 1800);
    }

    // Zone detection by click target
    document.addEventListener('mousedown', e => {
      const t = e.target;
      const path = e.composedPath ? e.composedPath() : [];

      const inZone = (selectors) =>
        selectors.some(s => path.some(el => el.matches && el.matches(s)));

      if (inZone(['.sidebar', '[id="workbench.parts.sidebar"]',
                  '.activitybar', '[id="workbench.parts.activitybar"]'])) {
        showZone(Z.explorer);
      } else if (inZone(['.auxiliarybar', '[id="workbench.parts.auxiliarybar"]',
                         '.secondary-sidebar', '[id*="openrouter"]', '[id*="cline"]'])) {
        showZone(Z.ai);
      } else if (inZone(['.panel', '[id="workbench.parts.panel"]',
                         '.terminal-wrapper', '.xterm'])) {
        showZone(Z.terminal);
      } else if (inZone(['.editor-group-container', '.monaco-editor',
                         '[id="workbench.parts.editor"]'])) {
        showZone(Z.editor);
      }
    }, { passive: true });
  }

  /* ============================================================
     7. ZONE TRANSITION ANIMATIONS
     Animaciones de entrada únicas por zona
     ============================================================ */

  function injectZoneTransitions() {
    const style = document.createElement('style');
    style.id = 't5x-zone-transitions';
    style.textContent = `

      /* Explorer — slide from left */
      .sidebar {
        animation: t5x-z1-enter 500ms cubic-bezier(0.16,1,0.3,1) both;
      }
      @keyframes t5x-z1-enter {
        from { transform: translateX(-8px); opacity: 0.7; }
        to   { transform: translateX(0);    opacity: 1;   }
      }

      /* Editor — scale from center */
      .editor-group-container {
        animation: t5x-z2-enter 400ms cubic-bezier(0.16,1,0.3,1) both;
      }
      @keyframes t5x-z2-enter {
        from { transform: perspective(800px) scale(0.99) translateZ(-8px); opacity: 0.8; }
        to   { transform: perspective(800px) scale(1)    translateZ(0);    opacity: 1;   }
      }

      /* AI Panel — slide from right */
      .auxiliarybar {
        animation: t5x-z3-enter 500ms cubic-bezier(0.16,1,0.3,1) both;
      }
      @keyframes t5x-z3-enter {
        from { transform: translateX(8px); opacity: 0.7; }
        to   { transform: translateX(0);   opacity: 1;   }
      }

      /* Terminal — slide from bottom */
      .panel {
        animation: t5x-z4-enter 400ms cubic-bezier(0.16,1,0.3,1) both;
      }
      @keyframes t5x-z4-enter {
        from { transform: translateY(8px); opacity: 0.7; }
        to   { transform: translateY(0);   opacity: 1;   }
      }

      /* Zone hover micro-lift */
      .sidebar:hover       { box-shadow: inset -1px 0 20px rgba(0,229,255,0.10),
                             20px 0 40px -12px rgba(0,229,255,0.08) !important; }
      .auxiliarybar:hover  { box-shadow: inset 1px 0 20px rgba(212,0,255,0.10),
                             -20px 0 40px -12px rgba(212,0,255,0.08) !important; }
      .panel:hover         { box-shadow: 0 -4px 20px -4px rgba(0,255,157,0.12) !important; }

      /* Active editor group — stronger glow */
      .editor-group-container.active .tabs-container {
        box-shadow: 0 2px 12px -4px rgba(41,121,255,0.2) !important;
      }

      /* Inactive editor group — dimmed */
      .editor-group-container:not(.active) {
        filter: brightness(0.92);
        transition: filter 300ms ease;
      }
      .editor-group-container:not(.active):hover {
        filter: brightness(0.97);
      }
    `;
    document.head.appendChild(style);
  }

  /* ============================================================
     8. ZONE CORNER ACCENTS
     Pequeños triángulos de color en las esquinas de cada zona
     ============================================================ */

  function injectCornerAccents() {
    const style = document.createElement('style');
    style.id = 't5x-corner-accents';
    style.textContent = `

      /* Explorer — top-left corner */
      .sidebar::after {
        content: '';
        position: absolute;
        top: 0; left: 0;
        width: 0; height: 0;
        border-style: solid;
        border-width: 12px 12px 0 0;
        border-color: rgba(0,229,255,0.5) transparent transparent transparent;
        pointer-events: none;
        z-index: 200;
      }

      /* AI Panel — top-right corner */
      .auxiliarybar::before {
        content: '';
        position: absolute;
        top: 0; right: 0;
        width: 0; height: 0;
        border-style: solid;
        border-width: 0 12px 12px 0;
        border-color: transparent rgba(212,0,255,0.5) transparent transparent;
        pointer-events: none;
        z-index: 200;
      }

      /* Terminal — top-left corner */
      .panel::after {
        content: '';
        position: absolute;
        top: 0; left: 0;
        width: 0; height: 0;
        border-style: solid;
        border-width: 10px 10px 0 0;
        border-color: rgba(0,255,157,0.5) transparent transparent transparent;
        pointer-events: none;
        z-index: 200;
      }
    `;
    document.head.appendChild(style);
  }

  /* ============================================================
     9. ZONE KEYBOARD SHORTCUT HINTS
     Muestra qué zona está activa al usar Ctrl+número
     ============================================================ */

  function initZoneKeyboardHints() {
    const hints = {
      '1': Z.explorer,
      '2': Z.editor,
      '3': Z.ai,
      '4': Z.terminal,
      '5': Z.output,
    };

    document.addEventListener('keydown', e => {
      if (!e.ctrlKey && !e.metaKey) return;
      const zone = hints[e.key];
      if (!zone) return;

      // Flash zone indicator
      const flash = document.createElement('div');
      Object.assign(flash.style, {
        position:      'fixed',
        top:           '50%',
        left:          '50%',
        transform:     'translate(-50%, -50%)',
        padding:       '8px 20px',
        borderRadius:  '6px',
        fontSize:      '11px',
        fontWeight:    '800',
        letterSpacing: '3px',
        fontFamily:    'monospace',
        color:         zone.color,
        border:        `1px solid ${zone.color}`,
        background:    'rgba(15,17,23,0.95)',
        boxShadow:     `0 0 20px rgba(${zone.rgb},0.3)`,
        pointerEvents: 'none',
        zIndex:        '99999',
        opacity:       '0',
        transition:    'opacity 150ms ease',
      });
      flash.textContent = `◈ ${zone.name}`;
      document.body.appendChild(flash);

      requestAnimationFrame(() => {
        flash.style.opacity = '1';
        setTimeout(() => {
          flash.style.opacity = '0';
          setTimeout(() => flash.remove(), 200);
        }, 700);
      });
    }, { passive: true });
  }

  /* ============================================================
     10. MUTATION OBSERVER — detectar cuando se abren paneles
     ============================================================ */

  function watchForPanels() {
    const applied = new WeakSet();

    const observer = new MutationObserver(() => {
      // Explorer
      const sidebar = $('.sidebar, [id="workbench.parts.sidebar"]');
      if (sidebar && !applied.has(sidebar)) {
        applied.add(sidebar);
        createZoneParticles(sidebar, Z.explorer, 8);
        createZoneScanLine(sidebar, Z.explorer, 9000);
        createAmbientGlow(sidebar, Z.explorer, 'right');
      }

      // AI Panel
      const aiPanel = detectOpenRouterPanel();
      if (aiPanel && !applied.has(aiPanel)) {
        applied.add(aiPanel);
        applyAIZoneToPanel(aiPanel);
      }

      // Terminal / Panel
      const panel = $('.panel, [id="workbench.parts.panel"]');
      if (panel && !applied.has(panel)) {
        applied.add(panel);
        createZoneParticles(panel, Z.terminal, 10);
        createZoneScanLine(panel, Z.terminal, 6000);
        createAmbientGlow(panel, Z.terminal, 'top');
      }

      // Editor
      const editors = $$('.editor-group-container');
      editors.forEach(ed => {
        if (!applied.has(ed)) {
          applied.add(ed);
          createZoneScanLine(ed, Z.editor, 11000);
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree:   true,
    });
  }

  /* ============================================================
     BOOT
     ============================================================ */

  function boot() {
    injectZoneTransitions();
    injectCornerAccents();
    watchForPanels();
    initZoneFocusIndicator();
    initZoneKeyboardHints();

    // Initial pass
    setTimeout(() => {
      const aiPanel = detectOpenRouterPanel();
      if (aiPanel) applyAIZoneToPanel(aiPanel);
    }, 1000);

    // Retry for lazy-loaded panels
    setTimeout(() => {
      const aiPanel = detectOpenRouterPanel();
      if (aiPanel) applyAIZoneToPanel(aiPanel);
    }, 3000);

    console.log('%c ◈ T5X Zone System · Level 3 · Loaded ', [
      'background: linear-gradient(90deg,#00e5ff22,#d400ff22,#00ff9d22)',
      'color: #c8d3f5',
      'font-weight: bold',
      'padding: 4px 12px',
      'border-radius: 4px',
      'border: 1px solid rgba(0,229,255,0.3)',
    ].join(';'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})();