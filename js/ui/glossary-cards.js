(function () {
  const MC = window.MamCode;
  const esc = MC.utils.escapeHtml;
  const speechAvailable = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);

  function markText(value, needle) {
    const text = String(value || '');
    if (!needle) return esc(text);
    const lower = text.toLowerCase();
    const search = needle.toLowerCase();
    let output = '';
    let cursor = 0;
    let position = lower.indexOf(search);
    while (position !== -1) {
      output += esc(text.slice(cursor, position)) + '<mark>' + esc(text.slice(position, position + search.length)) + '</mark>';
      cursor = position + search.length;
      position = lower.indexOf(search, cursor);
    }
    return output + esc(text.slice(cursor));
  }

  function speechButton(term) {
    if (!speechAvailable) return '';
    return '<button class="glossary-speak" type="button" data-speak-term="' + esc(term) +
      '" aria-label="Phát âm ' + esc(term) + '" title="Nghe phát âm">' +
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Zm12-2a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/></svg></button>';
  }

  MC.glossaryCards = {
    render: function (item, search, featured, remembered) {
      const course = MC.getCourse(item.courseId);
      const courseLabel = course ? (course.shortTitle || course.title) : item.courseId;
      const id = item.courseId + '::' + item.term.toLowerCase();
      const memoryBadge = remembered.has(id) ? '<span class="glossary-memory-pill">Đã nhớ</span>' : '';
      return '<article class="' + (featured ? 'glossary-featured-card' : 'glossary-item') +
        '" data-course="' + esc(item.courseId) + '">' +
          '<div class="glossary-term-row"><span class="glossary-item__term">' + markText(item.term, search) + '</span>' +
          speechButton(item.term) + '<span class="glossary-item__translation">' + markText(item.vi, search) + '</span></div>' +
          '<div class="glossary-item__meta"><span class="glossary-course-badge" data-course="' + esc(item.courseId) + '">' +
          esc(courseLabel) + '</span>' + memoryBadge + '</div>' +
          '<p class="glossary-item__description">' + markText(item.desc || 'Thuật ngữ trong lộ trình học.', search) + '</p>' +
          '<a class="glossary-lesson-link" href="#/lesson/' + esc(item.lessonId) + '">Gặp ở bài: <strong>' +
          esc(item.lessonTitle) + '</strong></a>' +
        '</article>';
    }
  };
})();
