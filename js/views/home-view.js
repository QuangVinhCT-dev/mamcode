/* Trang chủ MầmCode */
(function () {
  const MC = window.MamCode;

  MC.views = MC.views || {};
  MC.views.home = function (container) {
    const esc = MC.utils.escapeHtml;
    const totalDone = MC.storage.getTotalCompleted();
    const streak = MC.storage.getStreak();
    const allLessons = MC.getAllLessons().length;

    const courseCards = MC.courseOrder.map(function (cid) {
      const c = MC.getCourse(cid);
      if (!c) return '';
      const prog = MC.storage.getCourseProgress(cid);
      const firstLesson = c.lessons && c.lessons[0];
      const courseHref = '#/courses/' + esc(cid);
      const action = firstLesson
        ? '<a class="btn btn-primary btn-sm" href="' + courseHref + '">' + (prog.done > 0 ? 'Học tiếp' : 'Bắt đầu học') + '</a>'
        : '<span class="badge">' + esc(c.plannedLabel || 'Chưa có bài học') + '</span>';

      return (
        '<article class="card">' +
          '<div class="course-icon">' + MC.courseIcon(cid) + '</div>' +
          '<h3>' + esc(c.title) + '</h3>' +
          '<p>' + esc(c.description) + '</p>' +
          (cid === 'career' ? '<p class="course-highlight">40 câu phỏng vấn Junior</p>' : '') +
          '<div class="muted" style="font-size:12.5px">' +
            (c.lessons && c.lessons.length ? ('<span class="tabular-nums">' + prog.done + ' / ' + prog.total + '</span> bài hoàn thành') : esc(c.plannedLabel || 'Đang biên soạn')) +
          '</div>' +
          (c.lessons && c.lessons.length
            ? '<div class="progress-bar"><div class="progress-bar__fill" style="width:' + prog.percent + '%"></div></div>'
            : '') +
          '<div style="margin-top:6px">' + action + '</div>' +
        '</article>'
      );
    }).join('');

    container.innerHTML =
      '<div class="container">' +
        '<section class="hero">' +
          '<div>' +
            '<p class="hero__eyebrow">Học miễn phí • 100% tiếng Việt • Không cần cài đặt</p>' +
            '<h1 class="hero__title">Gieo từng dòng code,<br><em>vững bước vào nghề</em><br>cùng MầmCode</h1>' +
            '<p class="hero__desc">Lộ trình thực hành trực tiếp ngay trên trình duyệt từ HTML, CSS, JavaScript đến Python và kỹ năng phỏng vấn Junior — viết cho người Việt mới bắt đầu.</p>' +
            '<div class="hero__actions">' +
              '<a class="btn btn-primary btn-lg" href="#/lesson/html-01">Bắt đầu bài HTML đầu tiên</a>' +
              '<a class="btn btn-secondary btn-lg" href="#/courses">Xem các khóa học</a>' +
            '</div>' +
          '</div>' +
          '<div class="hero-card">' +
            '<strong class="hero-card__title">Tiến độ của bạn</strong>' +
            '<div class="hero-card__row"><span>Bài đã hoàn thành</span><strong class="tabular-nums">' + totalDone + ' / ' + allLessons + '</strong></div>' +
            '<div class="hero-card__row"><span>Chuỗi ngày học</span><strong class="tabular-nums"><svg class="icon streak-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22a7 7 0 0 0 7-7c0-3.8-2.8-6-4.6-8.1-.8 2.2-2.1 3.1-3.2 3.6C11.7 7.2 10.2 4.7 7.6 2 8.1 7.1 5 9.2 5 14a7 7 0 0 0 7 8Z"/><path d="M12 22a3.5 3.5 0 0 0 3.5-3.5c0-1.7-1.2-2.8-2.5-4-.4 1.3-1.2 2-2.1 2.5-.1-1.2-.7-2.1-1.7-3.1.1 3.1-1 3.6-1 4.6A3.5 3.5 0 0 0 12 22Z"/></svg>' + streak + ' ngày</strong></div>' +
            '<div class="hero-card__row"><span>Chế độ chạy code</span><span class="status-note">Sandbox an toàn</span></div>' +
            '<div class="hero-card__row"><span>Lưu tiến độ</span><span>Trình duyệt + JSON</span></div>' +
          '</div>' +
        '</section>' +
        '<section>' +
          '<h2 class="section-title">Lộ trình 5 khóa học</h2>' +
          '<p class="section-sub">Mỗi bài học là 1 màn hình 3 cột: Lý thuyết ngắn — Soạn code — Xem kết quả &amp; chấm tự động.</p>' +
          '<div class="card-grid course-grid">' + courseCards + '</div>' +
        '</section>' +
      '</div>';
  };
})();
