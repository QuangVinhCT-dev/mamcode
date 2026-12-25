/* Nền vũ trụ Canvas 2D nhẹ, không phụ thuộc mạng hoặc WebGL */
(function () {
  const MC = window.MamCode;
  const canvas = document.getElementById('universe-canvas');
  const context = canvas && canvas.getContext('2d');
  if (!canvas || !context) return;

  const STORAGE_KEY = 'mamcode_universe_motion';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const state = {
    enabled: true,
    theme: document.documentElement.getAttribute('data-theme') || 'dark',
    mode: 'home',
    width: 0,
    height: 0,
    ratio: 1,
    stars: [],
    pointerX: 0.5,
    pointerY: 0.5,
    targetX: 0.5,
    targetY: 0.5,
    frameId: 0
  };

  function readPreference() {
    try {
      return localStorage.getItem(STORAGE_KEY) !== 'off';
    } catch (error) {
      console.warn('Không thể đọc tùy chọn nền vũ trụ từ localStorage.', error);
      return true;
    }
  }

  function savePreference() {
    try {
      localStorage.setItem(STORAGE_KEY, state.enabled ? 'on' : 'off');
    } catch (error) {
      console.warn('Không thể lưu tùy chọn nền vũ trụ vào localStorage.', error);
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

  function resize() {
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    state.ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(state.width * state.ratio);
    canvas.height = Math.round(state.height * state.ratio);
    canvas.style.width = state.width + 'px';
    canvas.style.height = state.height + 'px';
    context.setTransform(state.ratio, 0, 0, state.ratio, 0, 0);

    const count = Math.max(42, Math.min(150, Math.round((state.width * state.height) / 9000)));
    state.stars = [];
    for (let i = 0; i < count; i += 1) {
      state.stars.push({
        x: Math.random() * state.width,
        y: Math.random() * state.height,
        depth: 0.2 + Math.random() * 0.8,
        radius: 0.35 + Math.random() * 0.65,
        alpha: 0.12 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2
      });
    }
    if (state.enabled && reducedMotion.matches) draw(0);
  }

  function glow(x, y, radius, color) {
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    context.fillStyle = gradient;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  function draw(timestamp) {
    const time = reducedMotion.matches ? 0 : (timestamp || 0) * 0.000025;
    if (!reducedMotion.matches) {
      state.pointerX += (state.targetX - state.pointerX) * 0.035;
      state.pointerY += (state.targetY - state.pointerY) * 0.035;
    }

    const dark = state.theme === 'dark';
    const lessonFocus = state.mode === 'lesson';
    const offsetX = (state.pointerX - 0.5) * -18;
    const offsetY = (state.pointerY - 0.5) * -14;
    context.clearRect(0, 0, state.width, state.height);

    if (dark) {
      glow(state.width * 0.24 + offsetX, state.height * 0.3 + offsetY, state.width * 0.48, 'rgba(76, 105, 142, 0.075)');
      glow(state.width * 0.78 + offsetX * 0.6, state.height * 0.72 + offsetY * 0.6, state.width * 0.4, 'rgba(87, 111, 142, 0.052)');
      glow(state.width * 0.56 + offsetX * 0.25, state.height * 0.42 + offsetY * 0.25, state.width * 0.22, 'rgba(42, 115, 96, 0.028)');
      glow(state.pointerX * state.width, state.pointerY * state.height, state.width * 0.24, 'rgba(133, 164, 194, 0.055)');
    } else {
      glow(state.width * 0.25 + offsetX, state.height * 0.22 + offsetY, state.width * 0.46, 'rgba(137, 157, 184, 0.14)');
      glow(state.width * 0.78 + offsetX * 0.5, state.height * 0.76 + offsetY * 0.5, state.width * 0.42, 'rgba(151, 170, 191, 0.12)');
      glow(state.pointerX * state.width, state.pointerY * state.height, state.width * 0.2, 'rgba(162, 179, 199, 0.1)');
    }

    const starColor = dark ? '242, 246, 252' : '90, 105, 123';
    state.stars.forEach(function (star) {
      const drift = reducedMotion.matches ? 0 : Math.sin(time + star.phase) * 0.7;
      const x = star.x + offsetX * star.depth + drift;
      const y = star.y + offsetY * star.depth;
      context.fillStyle = 'rgba(' + starColor + ', ' + star.alpha + ')';
      context.fillRect(x, y, star.radius, star.radius);
    });

    context.save();
    context.strokeStyle = dark ? 'rgba(190, 207, 228, 0.045)' : 'rgba(91, 108, 129, 0.075)';
    context.lineWidth = 0.75;
    context.beginPath();
    context.ellipse(state.width * 0.53, state.height * 0.48, state.width * 0.38, state.height * 0.25, -0.16 + time * 0.025, 0.18, 4.9);
    context.stroke();
    context.beginPath();
    context.ellipse(state.width * 0.5, state.height * 0.55, state.width * 0.3, state.height * 0.36, 0.52 - time * 0.018, 2.5, 5.7);
    context.stroke();
    context.restore();

    canvas.style.opacity = lessonFocus ? '0.16' : (state.mode === 'home' || state.mode === 'courses' ? '1' : '0.46');
  }

  function tick(timestamp) {
    state.frameId = 0;
    if (!state.enabled || document.hidden) return;
    draw(timestamp);
    if (!reducedMotion.matches) state.frameId = window.requestAnimationFrame(tick);
  }

  function stop() {
    if (state.frameId) window.cancelAnimationFrame(state.frameId);
    state.frameId = 0;
  }

  function start() {
    stop();
    if (!state.enabled || document.hidden) return;
    if (reducedMotion.matches) draw(0);
    else state.frameId = window.requestAnimationFrame(tick);
  }

  function setEnabled(enabled, persist) {
    state.enabled = Boolean(enabled);
    canvas.style.display = state.enabled ? 'block' : 'none';
    if (persist) savePreference();
    updateButtons();
    start();
  }

  MC.universe = {
    setTheme: function (theme) {
      state.theme = theme;
      if (state.enabled) start();
    },
    setMode: function (routeName) {
      state.mode = routeName;
      if (state.enabled && reducedMotion.matches) draw(0);
    },
    toggle: function () {
      setEnabled(!state.enabled, true);
    }
  };

  window.addEventListener('resize', function () {
    resize();
    start();
  });
  window.addEventListener('pointermove', function (event) {
    if (reducedMotion.matches) return;
    state.targetX = event.clientX / Math.max(window.innerWidth, 1);
    state.targetY = event.clientY / Math.max(window.innerHeight, 1);
  }, { passive: true });
  document.addEventListener('visibilitychange', start);
  if (typeof reducedMotion.addEventListener === 'function') reducedMotion.addEventListener('change', start);
  else if (typeof reducedMotion.addListener === 'function') reducedMotion.addListener(start);

  state.enabled = readPreference();
  resize();
  setEnabled(state.enabled, false);
})();
