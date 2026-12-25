/* Quản lý giao diện Sáng / Tối, lưu lựa chọn vào localStorage */
(function () {
  const MC = window.MamCode;
  const KEY = 'mamcode_theme';

  function themeIcon(mode) {
    return mode === 'dark'
      ? '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
      : '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.6 8.6 0 1 0 20.5 15.2Z"/></svg>';
  }

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    return 'dark';
  }

  MC.theme = {
    current: getInitialTheme(),

    apply: function (mode) {
      const next = mode === 'dark' ? 'dark' : 'light';
      this.current = next;
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(KEY, next); } catch (e) {}

      // Cập nhật nhãn nút đổi theme nếu có trên trang
      document.querySelectorAll('[data-action="toggle-theme"]').forEach(function (btn) {
        btn.innerHTML = themeIcon(next);
        btn.title = next === 'dark' ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối';
        btn.setAttribute('aria-label', btn.title);
      });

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
