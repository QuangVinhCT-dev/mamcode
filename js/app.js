/* Khởi động ứng dụng MầmCode */
(function () {
  const MC = window.MamCode;

  MC.renderCurrentRoute = function () {
    const route = MC.router.parse();
    const main = document.getElementById('app-main');
    if (!main) return;

    if (MC.motion) MC.motion.beforeRouteChange();

    const isLesson = route.name === 'lesson';
    document.body.classList.toggle('mode-lesson', isLesson);

    if (!isLesson && MC.editor && typeof MC.editor.destroy === 'function') {
      MC.editor.destroy();
    }

    document.querySelectorAll('.main-nav a').forEach(function (a) {
      const target = a.getAttribute('data-nav');
      const isCurrent = target === route.name;
      a.classList.toggle('is-active', isCurrent);
      if (isCurrent) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    if (route.name === 'courses') {
      MC.views.courses(main, route.params);
    } else if (route.name === 'lesson') {
      MC.views.lesson(main, route.params);
    } else if (route.name === 'glossary') {
      MC.views.glossary(main, route.params);
    } else if (route.name === 'progress') {
      MC.views.progress(main, route.params);
    } else {
      MC.views.home(main, route.params);
    }

    MC.theme.apply(MC.theme.current);
    if (MC.themeSwitch) {
      document.querySelectorAll('[data-theme-switch]').forEach(function (container) {
        MC.themeSwitch.mount(container);
      });
    }
    if (MC.universe) {
      MC.universe.setIntensity(route.name === 'home' ? 1 : (isLesson ? 0.18 : 0.55));
      MC.universe.syncButtons();
    }
    if (MC.motion) MC.motion.routeChanged(main, route.name);
    window.scrollTo(0, 0);
  };

  /* Gắn sự kiện bật/tắt nền vũ trụ toàn cục */
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-action="toggle-universe"]') && MC.universe) {
      MC.universe.toggle();
    }
  });

  window.addEventListener('hashchange', MC.renderCurrentRoute);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', MC.renderCurrentRoute);
  } else {
    MC.renderCurrentRoute();
  }
})();
