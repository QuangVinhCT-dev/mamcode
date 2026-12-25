/* Quản lý giao diện Sáng / Tối, lưu lựa chọn vào localStorage */
(function () {
  const MC = window.MamCode;
  const KEY = 'mamcode_theme';

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    return 'light';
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
        btn.textContent = next === 'dark' ? '☀️' : '🌙';
        btn.title = next === 'dark' ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối';
        btn.setAttribute('aria-label', btn.title);
      });

      // Đồng bộ theme với CodeMirror nếu đang mở
      if (MC.editor && typeof MC.editor.setTheme === 'function') {
        MC.editor.setTheme(next);
      }
    },

    toggle: function () {
      this.apply(this.current === 'dark' ? 'light' : 'dark');
    }
  };

  MC.theme.apply(MC.theme.current);
})();
