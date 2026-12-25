/* Hash router đơn giản (#/, #/courses, #/lesson/html-01, #/glossary, #/progress) */
(function () {
  const MC = window.MamCode;

  MC.router = {
    parse: function () {
      const raw = (window.location.hash || '#/').replace(/^#/, '');
      const clean = raw.startsWith('/') ? raw : '/' + raw;
      const parts = clean.split('/').filter(Boolean);

      if (parts.length === 0) return { name: 'home', params: {} };
      if (parts[0] === 'courses') return { name: 'courses', params: { courseId: parts[1] || null } };
      if (parts[0] === 'lesson' && parts[1]) return { name: 'lesson', params: { lessonId: parts[1] } };
      if (parts[0] === 'glossary') return { name: 'glossary', params: {} };
      if (parts[0] === 'progress') return { name: 'progress', params: {} };
      return { name: 'home', params: {} };
    },

    go: function (path) {
      const target = path.startsWith('#') ? path : '#' + path;
      if (window.location.hash === target) {
        if (typeof MC.renderCurrentRoute === 'function') MC.renderCurrentRoute();
      } else {
        window.location.hash = target;
      }
    }
  };
})();
