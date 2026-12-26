/* Quản lý giao diện Sáng / Tối, lưu lựa chọn vào localStorage */
(function () {
  const MC = window.MamCode;
  const KEY = 'mamcode_theme';
  const MIGRATION_KEY = 'mamcode_v2_theme_migrated';

  function getInitialTheme() {
    try {
      if (localStorage.getItem(MIGRATION_KEY) !== 'true') {
        localStorage.setItem(KEY, 'dark');
        localStorage.setItem(MIGRATION_KEY, 'true');
        return 'dark';
      }
      const saved = localStorage.getItem(KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (error) {
      console.warn('Không thể đọc hoặc di chuyển tùy chọn giao diện.', error);
    }
    return 'dark';
  }

  MC.theme = {
    current: getInitialTheme(),

    apply: function (mode) {
      const next = mode === 'dark' ? 'dark' : 'light';
      this.current = next;
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(KEY, next);
      } catch (error) {
        console.warn('Không thể lưu tùy chọn giao diện.', error);
      }

      // Đồng bộ theme với CodeMirror nếu đang mở
      if (MC.editor && typeof MC.editor.setTheme === 'function') {
        MC.editor.setTheme(next);
      }
      if (MC.universe && typeof MC.universe.setTheme === 'function') {
        MC.universe.setTheme(next);
      }
    },

    toggle: function () {
      this.apply(this.current === 'dark' ? 'light' : 'dark');
    }
  };

  MC.theme.apply(MC.theme.current);
})();
