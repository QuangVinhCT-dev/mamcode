/* Tự động gom toàn bộ thuật ngữ Anh–Việt từ các bài học vào Từ điển */
(function () {
  const MC = window.MamCode;

  MC.glossary = {
    getAllTerms: function () {
      const seen = new Set();
      const items = [];
      const lessons = MC.getAllLessons();

      lessons.forEach(function (lesson) {
        if (!Array.isArray(lesson.glossaryTerms)) return;
        lesson.glossaryTerms.forEach(function (entry) {
          const key = String(entry.term || '').toLowerCase() + '::' + lesson.courseId;
          if (!entry.term || seen.has(key)) return;
          seen.add(key);
          items.push({
            term: entry.term,
            vi: entry.vi || '',
            desc: entry.desc || '',
            courseId: lesson.courseId,
            lessonId: lesson.id,
            lessonTitle: lesson.title
          });
        });
      });

      items.sort(function (a, b) {
        return a.term.localeCompare(b.term, 'en');
      });
      return items;
    }
  };
})();
