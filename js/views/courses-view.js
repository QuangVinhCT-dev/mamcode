/* Trang danh sách khóa học */
(function () {
  const MC = window.MamCode;

  MC.views = MC.views || {};
  MC.views.courses = function (container) {
    const esc = MC.utils.escapeHtml;

    const cards = MC.courseOrder.map(function (cid) {
      const c = MC.getCourse(cid);
      if (!c) return '';
      const prog = MC.storage.getCourseProgress(cid);
      const lessons = c.lessons || [];
      const firstLesson = lessons[0];

      const listPreview = lessons.length
        ? '<div style="margin-top:8px;display:grid;gap:6px">' +
            lessons.slice(0, 4).map(function (l) {
              const done = MC.storage.isCompleted(l.id);
              const unlocked = MC.storage.isUnlocked(l.id);
              const icon = done ? '✅' : (unlocked ? '▶️' : '🔒');
              return unlocked
                ? '<a href="#/lesson/' + esc(l.id) + '" style="font-size:13.5px;display:flex;gap:6px;align-items:center">' + icon + ' ' + esc(l.title) + '</a>'
                : '<span class="muted" style="font-size:13.5px;display:flex;gap:6px;align-items:center">' + icon + ' ' + esc(l.title) + '</span>';
            }).join('') +
          '</div>'
        : '<p class="muted" style="font-size:13px">' + esc(c.plannedLabel || 'Nội dung sẽ được mở ở giai đoạn tiếp theo.') + '</p>';

      return (
        '<article class="card">' +
          '<div style="display:flex;align-items:center;gap:12px">' +
            '<div class="course-icon" style="background:' + esc(c.color) + '">' + esc(c.badge) + '</div>' +
            '<div>' +
              '<h3 style="margin:0">' + esc(c.title) + '</h3>' +
              '<div class="muted" style="font-size:12.5px">' + (lessons.length ? (prog.done + '/' + prog.total + ' bài (' + prog.percent + '%)') : esc(c.plannedLabel || 'Chưa có bài học')) + '</div>' +
            '</div>' +
          '</div>' +
          '<p>' + esc(c.description) + '</p>' +
          (lessons.length ? '<div class="progress-bar"><div class="progress-bar__fill" style="width:' + prog.percent + '%"></div></div>' : '') +
          listPreview +
          (firstLesson
            ? '<div style="margin-top:10px"><a class="btn btn-primary btn-sm" href="#/lesson/' + esc(firstLesson.id) + '">Vào học khóa ' + esc(c.shortTitle || c.title) + '</a></div>'
            : '') +
        '</article>'
      );
    }).join('');

    container.innerHTML =
      '<div class="container">' +
        '<h1 class="section-title" style="font-size:28px">Danh sách khóa học</h1>' +
        '<p class="section-sub">Hoàn thành đúng bài trước để mở khóa bài sau. Tiến độ của bạn được tự động lưu ngay trên trình duyệt.</p>' +
        '<div class="card-grid">' + cards + '</div>' +
      '</div>';
  };
})();
