/* Ngăn kéo danh sách bài học trong màn hình học */
(function () {
  const MC = window.MamCode;

  MC.views = MC.views || {};
  const interviewLessons = ['career-11', 'career-12', 'career-13', 'career-14'];

  MC.views.isLessonUnlocked = function (lessonId) {
    const lesson = MC.getLesson(lessonId);
    return MC.storage.isUnlocked(lessonId) ||
      Boolean(lesson && lesson.courseId === 'career' && interviewLessons.indexOf(lessonId) !== -1);
  };

  MC.views.openLessonDrawer = function (course, currentLessonId) {
    const esc = MC.utils.escapeHtml;
    const existing = document.querySelector('.drawer-backdrop');
    if (existing) existing.remove();

    const backdrop = document.createElement('div');
    backdrop.className = 'drawer-backdrop';

    let previousChapter = '';
    const itemsHtml = (course.lessons || []).map(function (l, idx) {
      const done = MC.storage.isCompleted(l.id);
      const unlocked = MC.views.isLessonUnlocked(l.id);
      const isCurrent = l.id === currentLessonId;
      const chapter = l.chapterTitle || '';
      const chapterHeading = chapter !== previousChapter
        ? '<h3 class="lesson-chapter-heading">' + esc(chapter) + '</h3>'
        : '';
      previousChapter = chapter;
      const icon = done
        ? '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>'
        : unlocked
          ? '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 9 6-9 6z"/></svg>'
          : '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
      return (
        chapterHeading + '<button class="lesson-list-item' + (isCurrent ? ' is-current' : '') + (done ? ' is-complete' : '') + '"' +
          (unlocked ? ' data-lesson-id="' + esc(l.id) + '"' : ' disabled title="Hoàn thành bài trước để mở khóa"') + '>' +
          icon +
          '<span>' + (idx + 1) + '. ' + esc(l.title) + '</span>' +
        '</button>'
      );
    }).join('');

    backdrop.innerHTML =
      '<div class="drawer-panel" role="dialog" aria-label="Danh sách bài học">' +
        '<div class="drawer-panel__head">' +
          '<span>' + esc(course.title) + '</span>' +
          '<button class="btn btn-ghost btn-icon" data-close-drawer aria-label="Đóng"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>' +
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
