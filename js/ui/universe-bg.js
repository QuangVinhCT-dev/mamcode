/* Nền vũ trụ Canvas 2D, không phụ thuộc mạng hoặc WebGL */
(function () {
  const MC = window.MamCode;
  const canvas = document.getElementById('universe-canvas');
  const context = canvas && canvas.getContext('2d');
  if (!MC || !canvas || !context) return;

  const STORAGE_KEY = 'mamcode_universe_motion';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const farCanvas = document.createElement('canvas');
  const farContext = farCanvas.getContext('2d');
  const state = {
    enabled: true,
    paused: false,
    theme: document.documentElement.getAttribute('data-theme') || 'dark',
    intensity: 1,
    width: 0,
    height: 0,
    ratio: 1,
    layers: [[], [], []],
    pointerX: 0.5,
    pointerY: 0.5,
    targetX: 0.5,
    targetY: 0.5,
    pointerActive: false,
    frameId: 0,
    tickerActive: false,
    lastFrame: 0,
    fpsStart: 0,
    fpsFrames: 0,
    quality: 1,
    resizeTimer: 0,
    hideTimer: 0,
    bursts: [],
    meteor: null,
    nextMeteor: 0
  };

  function readPreference() {
    try {
      return localStorage.getItem(STORAGE_KEY) !== 'off';
    } catch (error) {
      console.warn('Không thể đọc tùy chọn nền vũ trụ từ localStorage.', error);
      return true;
    }
  }

  function updateButtons() {
    document.querySelectorAll('[data-action="toggle-universe"]').forEach(function (button) {
      const label = state.enabled ? 'Tắt nền vũ trụ động' : 'Bật nền vũ trụ động';
      button.setAttribute('aria-pressed', String(state.enabled));
      button.setAttribute('aria-label', label);
      button.title = label;
    });
  }

  function isMobile() {
    return window.innerWidth <= 767.5 || window.matchMedia('(pointer: coarse)').matches;
  }

  function makeStar(depth) {
    return {
      x: Math.random() * state.width,
      y: Math.random() * state.height,
      depth: depth,
      radius: 0.35 + Math.random() * (depth > 0.7 ? 1.05 : 0.55),
      alpha: 0.16 + Math.random() * 0.48,
      phase: Math.random() * Math.PI * 2,
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0
    };
  }

  function rebuildStars() {
    const total = Math.round((isMobile() ? 50 : 120) * state.quality);
    const counts = [Math.round(total * 0.46), Math.round(total * 0.34), 0];
    counts[2] = total - counts[0] - counts[1];
    state.layers = [[], [], []];
    const depths = [0.18, 0.5, 0.9];
    counts.forEach(function (count, layer) {
      for (let i = 0; i < count; i += 1) state.layers[layer].push(makeStar(depths[layer]));
    });

    farCanvas.width = Math.round(state.width * state.ratio);
    farCanvas.height = Math.round(state.height * state.ratio);
    farContext.setTransform(state.ratio, 0, 0, state.ratio, 0, 0);
    farContext.clearRect(0, 0, state.width, state.height);
    state.layers[0].forEach(function (star) {
      farContext.fillStyle = 'rgba(230, 238, 250, ' + star.alpha * 0.62 + ')';
      farContext.fillRect(star.x, star.y, star.radius, star.radius);
    });
  }

  function resize() {
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    state.ratio = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2);
    canvas.width = Math.round(state.width * state.ratio);
    canvas.height = Math.round(state.height * state.ratio);
    canvas.style.width = state.width + 'px';
    canvas.style.height = state.height + 'px';
    context.setTransform(state.ratio, 0, 0, state.ratio, 0, 0);
    rebuildStars();
  }

  function queueResize() {
    window.clearTimeout(state.resizeTimer);
    state.resizeTimer = window.setTimeout(function () {
      resize();
      start();
    }, 120);
  }

  function addBurst(x, y) {
    if (reducedMotion.matches || state.theme !== 'dark') return;
    const burst = { x: x, y: y, time: performance.now(), radius: 150 };
    state.bursts.push(burst);
    state.layers[1].concat(state.layers[2]).forEach(function (star) {
      const sx = star.x + star.dx;
      const sy = star.y + star.dy;
      const dx = sx - x;
      const dy = sy - y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance > 0 && distance < burst.radius) {
        const impulse = (1 - distance / burst.radius) * 28;
        star.vx += dx / distance * impulse;
        star.vy += dy / distance * impulse;
      }
    });
  }

  function drawNebula(offsetX, offsetY) {
    const x = state.width * 0.54 + offsetX * 0.28;
    const y = state.height * 0.48 + offsetY * 0.28;
    const radius = Math.max(state.width, state.height) * 0.52;
    const cloud = context.createRadialGradient(x, y, 0, x, y, radius);
    cloud.addColorStop(0, 'rgba(132, 151, 176, 0.07)');
    cloud.addColorStop(0.55, 'rgba(132, 151, 176, 0.025)');
    cloud.addColorStop(1, 'rgba(132, 151, 176, 0)');
    context.fillStyle = cloud;
    context.fillRect(0, 0, state.width, state.height);
  }

  function drawVignette() {
    const radius = Math.max(state.width, state.height) * 0.76;
    const vignette = context.createRadialGradient(
      state.width * 0.5, state.height * 0.46, radius * 0.18,
      state.width * 0.5, state.height * 0.46, radius
    );
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(1, 'rgba(0, 0, 0, 0.58)');
    context.fillStyle = vignette;
    context.fillRect(0, 0, state.width, state.height);
  }

  function drawConnections(pointerX, pointerY) {
    if (!state.pointerActive || state.intensity <= 0) return;
    const closeStars = [];
    state.layers[2].forEach(function (star) {
      const x = star.x + star.dx;
      const y = star.y + star.dy;
      const dx = x - pointerX;
      const dy = y - pointerY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance <= 140) closeStars.push({ x: x, y: y, distance: distance });
    });
    context.lineWidth = 0.65;
    closeStars.forEach(function (star) {
      context.strokeStyle = 'rgba(190, 207, 228, ' + (0.11 * (1 - star.distance / 140)) + ')';
      context.beginPath();
      context.moveTo(pointerX, pointerY);
      context.lineTo(star.x, star.y);
      context.stroke();
    });
  }

  function drawMeteor(now) {
    if (reducedMotion.matches) return;
    if (!state.nextMeteor) state.nextMeteor = now + 14000 + Math.random() * 16000;
    if (!state.meteor && now >= state.nextMeteor) {
      state.meteor = {
        x: Math.random() * state.width * 0.8,
        y: Math.random() * state.height * 0.45,
        start: now
      };
      state.nextMeteor = now + 14000 + Math.random() * 16000;
    }
    if (!state.meteor) return;

    const progress = (now - state.meteor.start) / 850;
    if (progress >= 1) {
      state.meteor = null;
      return;
    }
    const x = state.meteor.x + progress * 230;
    const y = state.meteor.y + progress * 150;
    const tail = context.createLinearGradient(x - 58, y - 38, x, y);
    tail.addColorStop(0, 'rgba(225, 235, 248, 0)');
    tail.addColorStop(1, 'rgba(225, 235, 248, 0.55)');
    context.strokeStyle = tail;
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(x - 58, y - 38);
    context.lineTo(x, y);
    context.stroke();
  }

  function updateStars(delta) {
    const dt = Math.min(delta / 1000, 0.032);
    const pointerX = state.pointerX * state.width;
    const pointerY = state.pointerY * state.height;
    state.layers[1].concat(state.layers[2]).forEach(function (star) {
      if (star.depth > 0.7 && state.pointerActive) {
        const dx = pointerX - (star.x + star.dx);
        const dy = pointerY - (star.y + star.dy);
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance > 0 && distance < 110) {
          const force = (1 - distance / 110) * (star.phase % 2 < 1 ? 8 : -8);
          star.vx += dx / distance * force * dt;
          star.vy += dy / distance * force * dt;
        }
      }
      star.vx -= star.dx * 12 * dt;
      star.vy -= star.dy * 12 * dt;
      star.vx *= Math.exp(-7 * dt);
      star.vy *= Math.exp(-7 * dt);
      star.dx += star.vx * dt;
      star.dy += star.vy * dt;
    });
  }

  function draw(timestamp, delta) {
    const now = timestamp || performance.now();
    const elapsed = delta || (state.lastFrame ? now - state.lastFrame : 16);
    state.pointerX += (state.targetX - state.pointerX) * 0.025;
    state.pointerY += (state.targetY - state.pointerY) * 0.025;
    if (!reducedMotion.matches) updateStars(elapsed);

    const px = (state.pointerX - 0.5) * -22;
    const py = (state.pointerY - 0.5) * -18;
    context.clearRect(0, 0, state.width, state.height);
    drawNebula(px, py);
    context.drawImage(farCanvas, 0, 0, farCanvas.width, farCanvas.height, px * 0.2, py * 0.2, state.width, state.height);
    drawConnections(state.pointerX * state.width, state.pointerY * state.height);

    state.layers.slice(1).forEach(function (layer) {
      layer.forEach(function (star) {
        const drift = reducedMotion.matches ? 0 : Math.sin(now * 0.0007 + star.phase) * 0.28;
        const x = star.x + star.dx + px * star.depth + drift;
        const y = star.y + star.dy + py * star.depth;
        context.fillStyle = 'rgba(235, 241, 250, ' + star.alpha + ')';
        context.fillRect(x, y, star.radius, star.radius);
      });
    });
    state.bursts.forEach(function (burst) {
      const progress = (now - burst.time) / 900;
      context.strokeStyle = 'rgba(190, 207, 228, ' + (0.13 * (1 - progress)) + ')';
      context.lineWidth = 0.7;
      context.beginPath();
      context.arc(burst.x, burst.y, burst.radius * progress, 0, Math.PI * 2);
      context.stroke();
    });
    drawMeteor(now);
    drawVignette();
    state.bursts = state.bursts.filter(function (burst) { return now - burst.time < 900; });
  }

  function tick() {
    if (!state.enabled || state.paused || document.hidden || state.theme !== 'dark') return;
    const now = performance.now();
    const delta = state.lastFrame ? now - state.lastFrame : 16;
    state.lastFrame = now;
    draw(now, delta);
    state.fpsFrames += 1;
    if (!state.fpsStart) state.fpsStart = now;
    if (now - state.fpsStart >= 2000) {
      if (state.fpsFrames * 1000 / (now - state.fpsStart) < 45 && state.quality > 0.55) {
        state.quality = Math.max(0.55, state.quality - 0.15);
        rebuildStars();
      }
      state.fpsStart = now;
      state.fpsFrames = 0;
    }
    if (!window.gsap || !window.gsap.ticker) state.frameId = window.requestAnimationFrame(tick);
  }

  function stop() {
    if (state.frameId) window.cancelAnimationFrame(state.frameId);
    state.frameId = 0;
    if (state.tickerActive && window.gsap && window.gsap.ticker) window.gsap.ticker.remove(tick);
    state.tickerActive = false;
    state.lastFrame = 0;
  }

  function start() {
    stop();
    window.clearTimeout(state.hideTimer);
    const visible = state.enabled && state.theme === 'dark';
    if (visible) {
      canvas.style.display = 'block';
      canvas.style.opacity = String(state.intensity);
    } else {
      canvas.style.opacity = '0';
      state.hideTimer = window.setTimeout(function () {
        if (!state.enabled || state.theme !== 'dark') canvas.style.display = 'none';
      }, 420);
    }
    if (!visible || state.paused || document.hidden) return;
    if (reducedMotion.matches) {
      draw(performance.now(), 0);
      return;
    }
    if (window.gsap && window.gsap.ticker) {
      state.tickerActive = true;
      window.gsap.ticker.add(tick);
    } else {
      state.frameId = window.requestAnimationFrame(tick);
    }
  }

  function setEnabled(enabled) {
    state.enabled = Boolean(enabled);
    try {
      localStorage.setItem(STORAGE_KEY, state.enabled ? 'on' : 'off');
    } catch (error) {
      console.warn('Không thể lưu tùy chọn nền vũ trụ vào localStorage.', error);
    }
    updateButtons();
    start();
  }

  MC.universe = {
    setIntensity: function (value) {
      const next = Number(value);
      state.intensity = Number.isFinite(next) ? Math.max(0, Math.min(1, next)) : 0;
      if (state.enabled && state.theme === 'dark') canvas.style.opacity = String(state.intensity);
    },
    pause: function () {
      state.paused = true;
      stop();
    },
    resume: function () {
      state.paused = false;
      start();
    },
    burst: addBurst,
    setEnabled: setEnabled,
    setTheme: function (theme) {
      state.theme = theme === 'dark' ? 'dark' : 'light';
      start();
    },
    syncButtons: updateButtons,
    toggle: function () {
      setEnabled(!state.enabled);
    }
  };

  window.addEventListener('pointermove', function (event) {
    if (reducedMotion.matches) return;
    state.targetX = event.clientX / Math.max(window.innerWidth, 1);
    state.targetY = event.clientY / Math.max(window.innerHeight, 1);
    state.pointerActive = true;
  }, { passive: true });
  window.addEventListener('pointerdown', function (event) {
    if (event.isPrimary !== false) addBurst(event.clientX, event.clientY);
  }, { passive: true });
  window.addEventListener('pointerout', function (event) {
    if (!event.relatedTarget) state.pointerActive = false;
  }, { passive: true });
  window.addEventListener('resize', queueResize);
  if (typeof ResizeObserver === 'function') {
    new ResizeObserver(queueResize).observe(document.documentElement);
  }
  document.addEventListener('visibilitychange', start);
  if (typeof reducedMotion.addEventListener === 'function') reducedMotion.addEventListener('change', start);
  else if (typeof reducedMotion.addListener === 'function') reducedMotion.addListener(start);

  state.enabled = readPreference();
  resize();
  updateButtons();
  start();
})();
