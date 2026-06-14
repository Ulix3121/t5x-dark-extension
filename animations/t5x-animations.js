/**
 * T5X Dark — Interactive 3D Micro-animations
 * Futuristic · GPU-accelerated · Non-intrusive
 * Compatible: VS Code WebView / Cursor
 */

(function T5XAnimations() {
  'use strict';

  /* ── Config ──────────────────────────────────────────────── */
  const CFG = {
    TILT_MAX:       6,      // degrees max tilt on hover
    TILT_SCALE:     1.02,   // scale on tilt
    RIPPLE_DUR:     600,    // ms ripple duration
    PARTICLE_COUNT: 18,     // ambient particles
    SCAN_INTERVAL:  8000,   // ms between scan lines
    GLOW_RADIUS:    120,    // px cursor glow radius
    REDUCED_MOTION: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  };

  /* ── Utility ─────────────────────────────────────────────── */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ── 1. Cursor Neon Glow ─────────────────────────────────── */
  function initCursorGlow() {
    if (CFG.REDUCED_MOTION) return;

    const canvas = document.createElement('canvas');
    Object.assign(canvas.style, {
      position:      'fixed',
      top:           '0',
      left:          '0',
      width:         '100vw',
      height:        '100vh',
      pointerEvents: 'none',
      zIndex:        '9999',
      mixBlendMode:  'screen',
      opacity:       '0.35',
    });
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let mx = -200, my = -200;
    let cx = -200, cy = -200;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
    }, { passive: true });

    const COLORS = ['#00e5ff', '#aa00ff', '#ff00aa'];
    let colorIdx = 0, colorT = 0;

    function getGlowColor(t) {
      const a = COLORS[colorIdx % COLORS.length];
      const b = COLORS[(colorIdx + 1) % COLORS.length];
      return lerpColor(a, b, t);
    }

    function lerpColor(a, b, t) {
      const ah = parseInt(a.slice(1), 16);
      const bh = parseInt(b.slice(1), 16);
      const ar = (ah >> 16) & 0xff, ag = (ah >> 8) & 0xff, ab = ah & 0xff;
      const br = (bh >> 16) & 0xff, bg = (bh >> 8) & 0xff, bb = bh & 0xff;
      const r = Math.round(lerp(ar, br, t));
      const g = Math.round(lerp(ag, bg, t));
      const bv = Math.round(lerp(ab, bb, t));
      return `rgb(${r},${g},${bv})`;
    }

    function tick() {
      cx = lerp(cx, mx, 0.12);
      cy = lerp(cy, my, 0.12);

      colorT += 0.004;
      if (colorT >= 1) { colorT = 0; colorIdx++; }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const color = getGlowColor(colorT);
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, CFG.GLOW_RADIUS);
      grad.addColorStop(0,   color.replace('rgb', 'rgba').replace(')', ',0.18)'));
      grad.addColorStop(0.4, color.replace('rgb', 'rgba').replace(')', ',0.06)'));
      grad.addColorStop(1,   'rgba(0,0,0,0)');

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ── 2. 3D Card Tilt ─────────────────────────────────────── */
  function initTilt(selector) {
    if (CFG.REDUCED_MOTION) return;

    $$(selector).forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width  - 0.5;   // -0.5 → 0.5
        const ny = (e.clientY - r.top)  / r.height - 0.5;
        const rx = clamp(-ny * CFG.TILT_MAX * 2, -CFG.TILT_MAX, CFG.TILT_MAX);
        const ry = clamp( nx * CFG.TILT_MAX * 2, -CFG.TILT_MAX, CFG.TILT_MAX);
        el.style.transform =
          `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${CFG.TILT_SCALE})`;
        el.style.transition = 'transform 60ms linear';
      }, { passive: true });

      el.addEventListener('mouseleave', () => {
        el.style.transform  = 'perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)';
        el.style.transition = 'transform 400ms cubic-bezier(0.16,1,0.3,1)';
      }, { passive: true });
    });
  }

  /* ── 3. Ripple on Click ──────────────────────────────────── */
  function initRipple(selector) {
    $$(selector).forEach(el => {
      el.addEventListener('click', e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const size = Math.max(r.width, r.height) * 2;

        const ripple = document.createElement('span');
        Object.assign(ripple.style, {
          position:     'absolute',
          left:         `${x - size / 2}px`,
          top:          `${y - size / 2}px`,
          width:        `${size}px`,
          height:       `${size}px`,
          borderRadius: '50%',
          background:   'radial-gradient(circle, rgba(0,229,255,0.25) 0%, transparent 70%)',
          transform:    'scale(0)',
          animation:    `t5x-ripple ${CFG.RIPPLE_DUR}ms cubic-bezier(0.16,1,0.3,1) forwards`,
          pointerEvents:'none',
        });

        // Inject keyframes once
        if (!document.getElementById('t5x-ripple-kf')) {
          const style = document.createElement('style');
          style.id = 't5x-ripple-kf';
          style.textContent = `
            @keyframes t5x-ripple {
              to { transform: scale(1); opacity: 0; }
            }`;
          document.head.appendChild(style);
        }

        el.style.position = 'relative';
        el.style.overflow  = 'hidden';
        el.appendChild(ripple);
        setTimeout(() => ripple.remove(), CFG.RIPPLE_DUR);
      });
    });
  }

  /* ── 4. Ambient Floating Particles ──────────────────────── */
  function initParticles() {
    if (CFG.REDUCED_MOTION) return;

    const canvas = document.createElement('canvas');
    Object.assign(canvas.style, {
      position:      'fixed',
      top:           '0',
      left:          '0',
      width:         '100vw',
      height:        '100vh',
      pointerEvents: 'none',
      zIndex:        '1',
      opacity:       '0.4',
    });
    document.body.insertBefore(canvas, document.body.firstChild);

    const ctx = canvas.getContext('2d');
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const PALETTE = ['#00e5ff', '#aa00ff', '#ff00aa', '#ffb300', '#00ff9d'];

    const particles = Array.from({ length: CFG.PARTICLE_COUNT }, () => ({
      x:     Math.random() * window.innerWidth,
      y:     Math.random() * window.innerHeight,
      r:     Math.random() * 1.5 + 0.3,
      vx:    (Math.random() - 0.5) * 0.3,
      vy:    (Math.random() - 0.5) * 0.3,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      alpha: Math.random() * 0.5 + 0.1,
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

        const pulse = Math.sin(frame * 0.02 + p.phase) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * pulse;
        ctx.fill();

        // Tiny glow
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        grad.addColorStop(0, p.color + '44');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.globalAlpha = p.alpha * 0.3 * pulse;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ── 5. Scan Line Effect ─────────────────────────────────── */
  function initScanLine() {
    if (CFG.REDUCED_MOTION) return;

    const line = document.createElement('div');
    Object.assign(line.style, {
      position:      'fixed',
      top:           '-2px',
      left:          '0',
      width:         '100%',
      height:        '2px',
      background:    'linear-gradient(90deg, transparent, #00e5ff, #aa00ff, #ff00aa, transparent)',
      pointerEvents: 'none',
      zIndex:        '9998',
      opacity:       '0',
      boxShadow:     '0 0 8px #00e5ff, 0 0 16px #aa00ff',
    });
    document.body.appendChild(line);

    function scan() {
      line.style.transition = 'none';
      line.style.top = '-2px';
      line.style.opacity = '0';

      requestAnimationFrame(() => {
        line.style.transition = `top ${CFG.SCAN_INTERVAL * 0.7}ms linear, opacity 200ms ease`;
        line.style.opacity = '0.7';
        line.style.top = '100vh';

        setTimeout(() => {
          line.style.opacity = '0';
        }, CFG.SCAN_INTERVAL * 0.65);
      });
    }

    scan();
    setInterval(scan, CFG.SCAN_INTERVAL);
  }

  /* ── 6. Staggered List Entrance ──────────────────────────── */
  function initStaggeredEntrance(selector, delay = 30) {
    if (CFG.REDUCED_MOTION) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const items = $$(selector, entry.target);
        items.forEach((item, i) => {
          item.style.opacity   = '0';
          item.style.transform = 'translateX(-8px) translateZ(-4px)';
          setTimeout(() => {
            item.style.transition = `opacity 300ms ease, transform 400ms cubic-bezier(0.34,1.56,0.64,1)`;
            item.style.opacity    = '1';
            item.style.transform  = 'translateX(0) translateZ(0)';
          }, i * delay);
        });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1 });

    $$('.explorer-folders-view, .list-rows-wrapper, .tree-explorer-viewlet-tree-view')
      .forEach(el => observer.observe(el));
  }

  /* ── 7. Tab Indicator Slide ──────────────────────────────── */
  function initTabIndicator() {
    if (CFG.REDUCED_MOTION) return;

    const indicator = document.createElement('div');
    Object.assign(indicator.style, {
      position:     'absolute',
      bottom:       '0',
      height:       '2px',
      background:   'linear-gradient(90deg, #00e5ff, #aa00ff)',
      boxShadow:    '0 0 8px #00e5ff',
      borderRadius: '2px 2px 0 0',
      transition:   'left 300ms cubic-bezier(0.34,1.56,0.64,1), width 300ms cubic-bezier(0.34,1.56,0.64,1)',
      pointerEvents:'none',
      zIndex:       '10',
    });

    const tabBar = $('.tabs-container, .tab-actions-container');
    if (tabBar) {
      tabBar.style.position = 'relative';
      tabBar.appendChild(indicator);

      function updateIndicator() {
        const active = $('.tab.active, .tab[aria-selected="true"]', tabBar);
        if (!active) return;
        const r = active.getBoundingClientRect();
        const pr = tabBar.getBoundingClientRect();
        indicator.style.left  = `${r.left - pr.left}px`;
        indicator.style.width = `${r.width}px`;
      }

      const mo = new MutationObserver(updateIndicator);
      mo.observe(tabBar, { attributes: true, subtree: true, attributeFilter: ['class', 'aria-selected'] });
      updateIndicator();
    }
  }

  /* ── 8. Typing Sparkle ───────────────────────────────────── */
  function initTypingSparkle() {
    if (CFG.REDUCED_MOTION) return;

    let lastKey = 0;
    document.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const now = Date.now();
      if (now - lastKey < 80) return;   // throttle
      lastKey = now;

      const cursor = $('.cursor, .monaco-editor .cursor');
      if (!cursor) return;

      const r = cursor.getBoundingClientRect();
      const spark = document.createElement('div');
      const colors = ['#00e5ff', '#aa00ff', '#ff00aa', '#ffb300'];
      const color  = colors[Math.floor(Math.random() * colors.length)];
      const angle  = Math.random() * 360;
      const dist   = 12 + Math.random() * 16;

      Object.assign(spark.style, {
        position:     'fixed',
        left:         `${r.left + r.width / 2}px`,
        top:          `${r.top + r.height / 2}px`,
        width:        '3px',
        height:       '3px',
        borderRadius: '50%',
        background:   color,
        boxShadow:    `0 0 4px ${color}`,
        pointerEvents:'none',
        zIndex:       '9999',
        transform:    'translate(-50%, -50%) scale(1)',
        transition:   'all 400ms cubic-bezier(0.16,1,0.3,1)',
        opacity:      '1',
      });

      document.body.appendChild(spark);
      requestAnimationFrame(() => {
        const dx = Math.cos(angle * Math.PI / 180) * dist;
        const dy = Math.sin(angle * Math.PI / 180) * dist;
        spark.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0)`;
        spark.style.opacity   = '0';
      });
      setTimeout(() => spark.remove(), 420);
    });
  }

  /* ── 9. Status Bar Hover Segments ───────────────────────── */
  function initStatusBarHover() {
    $$('.statusbar-item, .status-bar-info').forEach(item => {
      item.addEventListener('mouseenter', () => {
        item.style.transition = 'all 150ms cubic-bezier(0.16,1,0.3,1)';
        item.style.transform  = 'translateY(-1px)';
        item.style.textShadow = '0 0 8px #00e5ff';
      });
      item.addEventListener('mouseleave', () => {
        item.style.transform  = 'translateY(0)';
        item.style.textShadow = 'none';
      });
    });
  }

  /* ── 10. Neon Border Pulse on Focus ─────────────────────── */
  function initFocusPulse() {
    if (CFG.REDUCED_MOTION) return;

    const style = document.createElement('style');
    style.textContent = `
      .monaco-inputbox.synthetic-focus,
      .monaco-inputbox:focus-within,
      input:focus,
      textarea:focus {
        box-shadow: 0 0 0 1px #00e5ff,
                    0 0 12px rgba(0,229,255,0.3),
                    0 0 24px rgba(0,229,255,0.1) !important;
        transition: box-shadow 200ms ease !important;
      }
    `;
    document.head.appendChild(style);
  }

  /* ── Boot ────────────────────────────────────────────────── */
  function boot() {
    try { initCursorGlow();    } catch(e) {}
    try { initParticles();     } catch(e) {}
    try { initScanLine();      } catch(e) {}
    try { initTypingSparkle(); } catch(e) {}
    try { initFocusPulse();    } catch(e) {}
    try { initStatusBarHover();} catch(e) {}
    try { initTabIndicator();  } catch(e) {}
    try { initStaggeredEntrance('[role="treeitem"]'); } catch(e) {}
    try {
      initTilt('.notification-toast, .suggest-widget, .monaco-hover');
      initRipple('button, .monaco-button, .action-label');
    } catch(e) {}

    console.log('%c T5X Dark ⚡ Animations loaded ', [
      'background: linear-gradient(90deg,#00e5ff,#aa00ff,#ff00aa)',
      'color: #0f1117',
      'font-weight: bold',
      'padding: 4px 12px',
      'border-radius: 4px',
    ].join(';'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})();