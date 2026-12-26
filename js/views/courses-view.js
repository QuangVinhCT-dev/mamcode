/* Trang danh sách khóa học */
(function () {
  const MC = window.MamCode;

  MC.views = MC.views || {};
  const checkIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';
  const chevronIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const lockIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
  const courseIllustrations = {
    html: '<svg viewBox="0 0 320 220" role="presentation"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="53" y="34" width="174" height="148" rx="6" opacity=".28" fill="currentColor"/><rect x="72" y="52" width="136" height="38" rx="3"/><path d="M86 66h42m-42 10h70"/><rect x="72" y="101" width="62" height="62" rx="3"/><path d="M146 105h62v58h-62z"/><path d="M157 119h39m-39 11h30m-30 11h34"/><path d="M44 195h194"/></g><text x="88" y="137" fill="currentColor" font-size="17" font-family="monospace">&lt;h1&gt;</text><text x="156" y="151" fill="currentColor" font-size="16" font-family="monospace">&lt;/&gt;</text></svg>',
    css: '<svg viewBox="0 0 320 220" role="presentation"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="60" y="30" width="180" height="160" rx="5" opacity=".14" fill="currentColor"/><rect x="80" y="50" width="140" height="120" rx="4" opacity=".24" fill="currentColor"/><rect x="101" y="72" width="98" height="76" rx="3" opacity=".38" fill="currentColor"/><rect x="122" y="91" width="56" height="38" rx="2"/><path d="M48 30v160m-7-153 7-7 7 7m-7 146 7 7-7 7M255 50v120m-7-113 7-7 7 7m-7 106 7 7-7 7"/></g><text x="63" y="22" fill="currentColor" font-size="11" font-family="monospace">margin</text><text x="84" y="46" fill="currentColor" font-size="10" font-family="monospace">border</text><text x="125" y="111" fill="currentColor" font-size="10" font-family="monospace">content</text></svg>',
    js: '<svg viewBox="0 0 320 220" role="presentation"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M112 48c-20 0-22 12-22 26v14c0 12-7 17-17 19 10 2 17 7 17 19v14c0 14 2 26 22 26"/><path d="M208 48c20 0 22 12 22 26v14c0 12 7 17 17 19-10 2-17 7-17 19v14c0 14-2 26-22 26"/><rect x="103" y="126" width="114" height="44" rx="4" opacity=".16" fill="currentColor"/><path d="m118 144 8 6-8 6m17 0h18"/></g><text x="153" y="84" fill="currentColor" font-size="18" font-family="monospace">JS</text><circle cx="191" cy="145" r="3" fill="currentColor"/><path d="M194 145h14" stroke="currentColor" stroke-width="2"/></svg>',
    python: '<svg viewBox="0 0 320 220" role="presentation"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="74" y="42" width="105" height="50" rx="6" opacity=".25" fill="currentColor"/><rect x="141" y="128" width="105" height="50" rx="6" opacity=".25" fill="currentColor"/><path d="M91 59h45m-45 13h28m69 73h39m-39 12h26"/><path d="M179 67h26a18 18 0 0 1 18 18v12m-44 56h-27a18 18 0 0 1-18-18v-12"/><path d="m217 92 6 6 6-6m-97 36-6-6-6 6"/></g><circle cx="158" cy="59" r="3" fill="currentColor"/><circle cx="226" cy="146" r="3" fill="currentColor"/><text x="101" y="106" fill="currentColor" font-size="13" font-family="monospace">def()</text><text x="161" y="119" fill="currentColor" font-size="12" font-family="monospace">for x in</text></svg>',
    career: '<svg viewBox="0 0 320 220" role="presentation"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="45" y="38" width="156" height="116" rx="5" opacity=".2" fill="currentColor"/><path d="M45 58h156m-142-10h.01m12 0h.01m12 0h.01M65 82l9 8-9 8m18 0h25"/><path d="M224 53v25a26 26 0 0 1-26 26h-22a23 23 0 0 0-23 23v27"/><path d="M153 146v12m0 0-8-8m8 8 8-8"/><circle cx="224" cy="49" r="6" fill="currentColor"/><circle cx="153" cy="170" r="6" fill="currentColor"/><circle cx="176" cy="104" r="5" fill="currentColor"/><path d="M63 174h99"/></g><text x="79" y="90" fill="currentColor" font-size="12" font-family="monospace">$ git</text></svg>'
  };

  function renderCourseDetail(container, course) {
    const esc = MC.utils.escapeHtml;
    const courseId = course.id;
    const lessons = course.lessons || [];
    const progress = MC.storage.getCourseProgress(courseId);
    const chapters = [];
    const firstUnfinished = lessons.find(function (lesson) {
      return !MC.storage.isCompleted(lesson.id);
    });

    lessons.forEach(function (lesson, index) {
      const key = lesson.chapterId || lesson.chapterTitle || 'default';
      let chapter = chapters[chapters.length - 1];
      if (!chapter || chapter.key !== key) {
        chapter = {
          key: key,
          title: lesson.chapterTitle || course.title,
          lessons: []
        };
        chapters.push(chapter);
      }
      chapter.lessons.push({ lesson: lesson, number: index + 1 });
    });

    const activeChapter = chapters.findIndex(function (chapter) {
      return chapter.lessons.some(function (entry) {
        return !MC.storage.isCompleted(entry.lesson.id);
      });
    });

    const chapterHtml = chapters.map(function (chapter, chapterIndex) {
      const chapterDone = chapter.lessons.every(function (entry) {
        return MC.storage.isCompleted(entry.lesson.id);
      });
      const chapterTitle = chapter.title.replace(/^Chương\s+\d+\s*:\s*/i, '');
      const rows = chapter.lessons.map(function (entry) {
        const lesson = entry.lesson;
        const done = MC.storage.isCompleted(lesson.id);
        const unlocked = MC.views.isLessonUnlocked(lesson.id);
        const href = '#/lesson/' + esc(lesson.id);
        let action;
        if (done) {
          action = '<a class="course-lesson__action is-done" href="' + href + '" title="Học lại: ' + esc(lesson.title) + '">Done ' + checkIcon + '</a>';
        } else if (unlocked) {
          action = '<a class="course-lesson__action is-start" href="' + href + '">Start</a>';
        } else {
          action = '<button class="course-lesson__action is-start is-locked" type="button" aria-disabled="true" aria-label="Locked. Hoàn thành bài trước để mở" title="Hoàn thành bài trước để mở">' +
            lockIcon + 'Locked</button>';
        }
        return (
          '<div class="course-lesson' + (done ? ' is-complete' : '') + '">' +
            '<span class="course-lesson__number">Bài ' + entry.number + '</span>' +
            '<span class="course-lesson__title">' + esc(lesson.title) + '</span>' +
            action +
          '</div>'
        );
      }).join('');

      return (
        '<details class="course-chapter"' + (chapterIndex === activeChapter ? ' open' : '') + '>' +
          '<summary class="course-chapter__summary">' +
            '<span class="course-chapter__number">' + (chapterIndex + 1) + '</span>' +
            '<span class="course-chapter__title">' + esc(chapterTitle) + '</span>' +
            (chapterDone ? '<span class="course-chapter__done" aria-label="Đã hoàn thành" title="Đã hoàn thành">' + checkIcon + '</span>' : '') +
            '<span class="course-chapter__chevron">' + chevronIcon + '</span>' +
          '</summary>' +
          '<div class="course-chapter__lessons">' + rows + '</div>' +
        '</details>'
      );
    }).join('');

    const nextLesson = firstUnfinished || lessons[0];
    const actionLabel = progress.done === 0
      ? 'Bắt đầu học'
      : firstUnfinished
        ? 'Học tiếp'
        : 'Học lại khóa';
    const heroAction = nextLesson
      ? '<a class="btn btn-primary course-detail__cta" href="#/lesson/' + esc(nextLesson.id) + '">' + actionLabel + '</a>'
      : '';
    const illustration = courseIllustrations[courseId] || '';

    container.innerHTML =
      '<div class="container course-detail" data-course-id="' + esc(courseId) + '">' +
        '<section class="course-detail__hero">' +
          '<div class="course-detail__intro">' +
            '<span class="course-detail__level">Người mới</span>' +
            '<div class="course-detail__title-row">' +
              '<div class="course-icon">' + MC.courseIcon(courseId) + '</div>' +
              '<h1>' + esc(course.title) + '</h1>' +
            '</div>' +
            '<p class="course-detail__description">' + esc(course.description || '') + '</p>' +
            '<div class="course-detail__actions">' +
              heroAction +
              '<span class="course-detail__count tabular-nums">' + progress.total + ' bài</span>' +
            '</div>' +
            '<div class="course-detail__progress">' +
              '<div class="course-detail__progress-label"><span>Tiến độ</span><span class="tabular-nums">' + progress.done + ' / ' + progress.total + ' bài</span></div>' +
              '<div class="progress-bar"><div class="progress-bar__fill" style="width:' + progress.percent + '%"></div></div>' +
            '</div>' +
          '</div>' +
          '<div class="course-detail__illustration" aria-hidden="true">' + illustration + '</div>' +
        '</section>' +
        (lessons.length
          ? '<section class="course-curriculum"><h2 class="course-curriculum__heading">Nội dung khóa học</h2><div class="course-chapters">' + chapterHtml + '</div></section>'
          : '<p class="course-detail__empty">Đang cập nhật</p>') +
      '</div>';
  }

  MC.views.courses = function (container, params) {
    const esc = MC.utils.escapeHtml;
    const requestedCourse = params && params.courseId;
    const selectedCourse = requestedCourse && MC.getCourse(requestedCourse) ? requestedCourse : null;
    if (selectedCourse) {
      renderCourseDetail(container, MC.getCourse(selectedCourse));
      return;
    }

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
                  : lockIcon;
              return unlocked
                ? '<a class="course-preview-item" href="#/lesson/' + esc(l.id) + '">' + icon + '<span>' + esc(l.title) + '</span></a>'
                : '<span class="course-preview-item is-locked">' + icon + '<span>' + esc(l.title) + '</span></span>';
            }).join('') +
          '</div>'
        : '<p class="muted" style="font-size:13px">' + esc(c.plannedLabel || 'Nội dung sẽ được mở ở giai đoạn tiếp theo.') + '</p>';

      return (
        '<article class="card">' +
          '<div style="display:flex;align-items:center;gap:12px">' +
            '<div class="course-icon">' + MC.courseIcon(cid) + '</div>' +
            '<div>' +
              '<h3 style="margin:0">' + esc(c.title) + '</h3>' +
              '<div class="muted tabular-nums" style="font-size:12.5px">' + (lessons.length ? (prog.done + ' / ' + prog.total + ' bài (' + prog.percent + '%)') : esc(c.plannedLabel || 'Chưa có bài học')) + '</div>' +
            '</div>' +
          '</div>' +
          '<p>' + esc(c.description) + '</p>' +
          (lessons.length ? '<div class="progress-bar"><div class="progress-bar__fill" style="width:' + prog.percent + '%"></div></div>' : '') +
          listPreview +
          (firstLesson
            ? '<div style="margin-top:10px"><a class="btn btn-primary btn-sm" href="#/courses/' + esc(cid) + '">Vào học khóa ' + esc(c.shortTitle || c.title) + '</a></div>'
            : '') +
        '</article>'
      );
    }).join('');

    container.innerHTML =
      '<div class="container">' +
        '<h1 class="section-title" style="font-size:28px">Danh sách khóa học</h1>' +
        '<p class="section-sub">Hoàn thành đúng bài trước để mở khóa bài sau. Tiến độ của bạn được tự động lưu ngay trên trình duyệt.</p>' +
        '<div class="card-grid course-grid">' + cards + '</div>' +
      '</div>';
  };
})();
