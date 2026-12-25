/* Khởi tạo namespace duy nhất window.MamCode để chạy mượt trên cả file:// lẫn npx serve */
(function () {
  window.MamCode = window.MamCode || {};
  const MC = window.MamCode;

  MC.brand = {
    name: 'MầmCode',
    tagline: 'Gieo từng dòng code, vững bước vào nghề'
  };

  /* Danh mục khóa học hiển thị trên toàn ứng dụng */
  MC.courseOrder = ['html', 'css', 'js', 'python', 'career'];
  MC.courses = {};
  MC.lessonsById = {};
  MC.chapterBuffer = {};

  /* Đăng ký siêu dữ liệu cho một khóa học */
  MC.registerCourse = function (courseMeta) {
    const existing = MC.courses[courseMeta.id] || { lessons: [] };
    MC.courses[courseMeta.id] = Object.assign({}, existing, courseMeta);
    const buffered = MC.chapterBuffer[courseMeta.id] || [];
    if (buffered.length && !MC.courses[courseMeta.id].lessons.length) {
      MC.courses[courseMeta.id].lessons = buffered;
    }
  };

  /* Đăng ký các bài học theo từng chương (giữ mỗi file dữ liệu gọn nhẹ dưới 400 dòng) */
  MC.registerLessons = function (courseId, lessons) {
    if (!Array.isArray(lessons)) return;
    if (!MC.chapterBuffer[courseId]) MC.chapterBuffer[courseId] = [];

    lessons.forEach(function (lesson) {
      lesson.courseId = courseId;
      MC.chapterBuffer[courseId].push(lesson);
      MC.lessonsById[lesson.id] = lesson;
    });

    if (MC.courses[courseId]) {
      MC.courses[courseId].lessons = MC.chapterBuffer[courseId];
    }
  };

  MC.getCourse = function (courseId) {
    return MC.courses[courseId] || null;
  };

  MC.getLesson = function (lessonId) {
    return MC.lessonsById[lessonId] || null;
  };

  MC.getAllLessons = function () {
    const all = [];
    MC.courseOrder.forEach(function (cid) {
      const c = MC.courses[cid];
      if (c && Array.isArray(c.lessons)) {
        c.lessons.forEach(function (l) { all.push(l); });
      }
    });
    return all;
  };
})();
