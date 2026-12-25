/* Ngăn kéo danh sách bài học trong màn hình học */
(function () {
  const MC = window.MamCode;

  MC.views = MC.views || {};
  MC.views.openLessonDrawer = function (course, currentLessonId) {
    const esc = MC.utils.escapeHtml;
    const existing = document.querySelector('.drawer-backdrop');
    if (existing) existing.remove();

    const backdrop = document.createElement('div');
    backdrop.className = 'drawer-backdrop';

    const itemsHtml = (course.lessons || []).map(function (l, idx) {
      const done = MC.storage.isCompleted(l.id);
      const unlocked = MC.storage.isUnlocked(l.id);
      const isCurrent = l.id === currentLessonId;
      const icon = done ? '✅' : (unlocked ? '🟢' : '🔒');
      return (
        '<button class="lesson-list-item' + (isCurrent ? ' is-current' : '') + '"' +
          (unlocked ? ' data-lesson-id="' + esc(l.id) + '"' : ' disabled title="Hoàn thành bài trước để mở khóa"') + '>' +
          '<span>' + icon + '</span>' +
          '<span>' + (idx + 1) + '. ' + esc(l.title) + '</span>' +
        '</button>'
      );
    }).join('');

    backdrop.innerHTML =
      '<div class="drawer-panel" role="dialog" aria-label="Danh sách bài học">' +
        '<div class="drawer-panel__head">' +
          '<span>' + esc(course.title) + '</span>' +
          '<button class="btn btn-ghost btn-icon" data-close-drawer aria-label="Đóng">✕</button>' +
        '</div>' +
        '<div class="drawer-panel__body">' + itemsHtml + '</div>' +
      '</div>';

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop || e.target.closest('[data-close-drawer]')) {
        backdrop.remove();
        return;
      }
      const btn = e.target.closest('[data-lesson-id]');
      if (btn) {
        const id = btn.getAttribute('data-lesson-id');
        backdrop.remove();
        MC.router.go('/lesson/' + id);
      }
    });

    document.body.appendChild(backdrop);
  };
})();
