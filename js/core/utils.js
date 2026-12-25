/* Các hàm tiện ích dùng chung */
(function () {
  const MC = window.MamCode;

  MC.utils = {
    /* Chống chèn mã độc khi render văn bản người dùng hoặc code mẫu vào HTML */
    escapeHtml: function (str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    /* Trả về ngày theo định dạng YYYY-MM-DD ở múi giờ máy người dùng */
    todayKey: function () {
      const d = new Date();
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return y + '-' + m + '-' + day;
    },

    /* Hiển thị thông báo nhanh (toast) ở góc dưới bên phải */
    toast: function (message, type) {
      let box = document.querySelector('.toast-container');
      if (!box) {
        box = document.createElement('div');
        box.className = 'toast-container';
        document.body.appendChild(box);
      }
      const el = document.createElement('div');
      el.className = 'toast' + (type ? ' toast--' + type : '');
      el.textContent = message;
      box.appendChild(el);
      setTimeout(function () {
        el.remove();
      }, 3200);
    },

    /* Tải file JSON về máy người dùng */
    downloadJson: function (filename, data) {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }
  };
})();
