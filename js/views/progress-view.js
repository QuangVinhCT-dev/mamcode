/* Trang tiến độ cá nhân + xuất/nhập file JSON */
(function () {
  const MC = window.MamCode;

  MC.views = MC.views || {};
  MC.views.progress = function (container) {
    const esc = MC.utils.escapeHtml;
    const totalDone = MC.storage.getTotalCompleted();
    const totalLessons = MC.getAllLessons().length;
    const streak = MC.storage.getStreak();
    const percent = totalLessons ? Math.round((totalDone / totalLessons) * 100) : 0;

    const courseRows = MC.courseOrder.map(function (cid) {
      const c = MC.getCourse(cid);
      if (!c) return '';
      const p = MC.storage.getCourseProgress(cid);
      return (
        '<div class="card" style="gap:8px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center">' +
            '<strong>' + esc(c.title) + '</strong>' +
            '<span class="badge">' + p.done + '/' + p.total + ' bài</span>' +
          '</div>' +
          '<div class="progress-bar"><div class="progress-bar__fill" style="width:' + p.percent + '%"></div></div>' +
        '</div>'
      );
    }).join('');

    container.innerHTML =
      '<div class="container">' +
        '<h1 class="section-title" style="font-size:28px">Tiến độ cá nhân</h1>' +
        '<p class="section-sub">Dữ liệu được lưu cục bộ trên trình duyệt. Hãy xuất file JSON định kỳ để sao lưu.</p>' +
        '<div class="stats-grid">' +
          '<div class="stat-card"><div class="stat-card__value">' + totalDone + '/' + totalLessons + '</div><div class="stat-card__label">Bài học đã hoàn thành</div></div>' +
          '<div class="stat-card"><div class="stat-card__value">' + percent + '%</div><div class="stat-card__label">Tỉ lệ hoàn thành</div></div>' +
          '<div class="stat-card"><div class="stat-card__value">' + streak + ' 🔥</div><div class="stat-card__label">Chuỗi ngày học liên tiếp</div></div>' +
        '</div>' +
        '<div class="card-grid" style="grid-template-columns:1fr">' + courseRows + '</div>' +
        '<div class="progress-actions">' +
          '<button class="btn btn-primary" data-btn-export>⬇ Xuất tiến độ (JSON)</button>' +
          '<label class="btn btn-secondary" style="cursor:pointer">⬆ Nhập tiến độ (JSON)<input type="file" accept="application/json" hidden data-input-import /></label>' +
          '<button class="btn btn-ghost" data-btn-reset-all>Xóa toàn bộ tiến độ</button>' +
        '</div>' +
      '</div>';

    container.querySelector('[data-btn-export]').addEventListener('click', function () {
      MC.storage.exportData();
    });

    container.querySelector('[data-input-import]').addEventListener('change', function (e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          MC.storage.importData(String(reader.result || ''));
          MC.views.progress(container);
        } catch (err) {
          MC.utils.toast(err.message || 'Không đọc được file JSON.', 'error');
        }
      };
      reader.readAsText(file);
    });

    container.querySelector('[data-btn-reset-all]').addEventListener('click', function () {
      if (window.confirm('Bạn có chắc muốn xóa toàn bộ tiến độ học tập đã lưu trên máy này?')) {
        MC.storage.resetAll();
        MC.views.progress(container);
        MC.utils.toast('Đã đặt lại tiến độ.', 'success');
      }
    });
  };
})();
