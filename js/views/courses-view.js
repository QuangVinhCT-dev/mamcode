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
        ? '<div class="course-preview-list">' +
            lessons.slice(0, 4).map(function (l) {
              const done = MC.storage.isCompleted(l.id);
              const unlocked = MC.views.isLessonUnlocked(l.id);
              const icon = done
                ? '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>'
                : unlocked
                  ? '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 9 6-9 6z"/></svg>'
                  : '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
              return unlocked
                ? '<a class="course-preview-item" href="#/lesson/' + esc(l.id) + '">' + icon + '<span>' + esc(l.title) + '</span></a>'
                : '<span class="course-preview-item is-locked">' + icon + '<span>' + esc(l.title) + '</span></span>';
            }).join('') +
          '</div>'
        : '<p class="muted" style="font-size:13px">' + esc(c.plannedLabel || 'Nội dung sẽ được mở ở giai đoạn tiếp theo.') + '</p>';

      return (
        '<article class="card">' +
          '<div style="display:flex;align-items:center;gap:12px">' +
            '<div class="course-icon" style="background:' + esc(c.color) + '">' + esc(c.badge) + '</div>' +
            '<div>' +
              '<h3 style="margin:0">' + esc(c.title) + '</h3>' +
              '<div class="muted tabular-nums" style="font-size:12.5px">' + (lessons.length ? (prog.done + ' / ' + prog.total + ' bài (' + prog.percent + '%)') : esc(c.plannedLabel || 'Chưa có bài học')) + '</div>' +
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
