/* Accessible header menu for course navigation. */
(function () {
  const MC = window.MamCode;
  const menu = document.querySelector('[data-course-menu]');
  if (!menu) return;

  const button = menu.querySelector('.course-menu__toggle');
  const panel = menu.querySelector('#course-menu-panel');
  const items = menu.querySelector('[data-course-menu-items]');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const courseNames = {
    html: 'HTML',
    css: 'CSS',
    js: 'JavaScript',
    python: 'Python',
    career: 'Công cụ nghề nghiệp'
  };
  let closeTimer = null;

  items.innerHTML = MC.courseOrder.map(function (courseId) {
    const course = MC.getCourse(courseId);
    if (!course) return '';
    const progress = MC.storage.getCourseProgress(courseId);
    const description = MC.utils.escapeHtml(course.description || '');

    return (
      '<a class="course-menu__item" data-course-id="' + courseId + '" href="#/courses/' + encodeURIComponent(courseId) + '">' +
        MC.courseIcon(courseId, 'course-menu__icon') +
        '<span class="course-menu__copy">' +
          '<span class="course-menu__heading">' +
            '<span class="course-menu__title">' + courseNames[courseId] + '</span>' +
            '<span class="course-menu__progress">' + progress.done + '/' + progress.total + ' bài</span>' +
          '</span>' +
          '<span class="course-menu__description">' + description + '</span>' +
        '</span>' +
      '</a>'
    );
  }).join('');

  function setOpen(open, returnFocus) {
    window.clearTimeout(closeTimer);
    menu.classList.toggle('is-open', open);
    panel.hidden = !open;
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.setAttribute('aria-label', open ? 'Đóng menu khóa học' : 'Mở menu khóa học');
    if (returnFocus) button.focus();
  }

  button.addEventListener('click', function (event) {
    if (finePointer.matches && event.detail > 0) {
      setOpen(true);
      return;
    }
    setOpen(panel.hidden);
  });

  menu.addEventListener('pointerenter', function () {
    if (finePointer.matches) setOpen(true);
  });

  menu.addEventListener('pointerleave', function () {
    if (!finePointer.matches) return;
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(function () {
      if (!menu.contains(document.activeElement) || document.activeElement === button) setOpen(false);
    }, 150);
  });

  menu.addEventListener('focusout', function () {
    window.setTimeout(function () {
      if (!menu.contains(document.activeElement) && !(finePointer.matches && menu.matches(':hover'))) {
        setOpen(false);
      }
    }, 0);
  });

  menu.addEventListener('click', function (event) {
    if (event.target.closest('.course-menu__item, .course-menu__all')) setOpen(false);
  });

  document.addEventListener('click', function (event) {
    if (!menu.contains(event.target)) setOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !panel.hidden) {
      event.preventDefault();
      setOpen(false, true);
    }
  });

  window.addEventListener('hashchange', function () {
    setOpen(false);
  });
})();
