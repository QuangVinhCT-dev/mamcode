/* Điều phối chấm bài cho tất cả các loại bài học */
(function () {
  const MC = window.MamCode;

  MC.grader = {
    grade: async function (lesson, code) {
      if (!lesson) {
        return { passed: false, results: [], error: 'Không tìm thấy bài học.' };
      }

      if (lesson.type === 'html' || lesson.type === 'css' || lesson.type === 'js' || lesson.type === 'project') {
        return MC.webRunner.grade(lesson, code);
      }

      if (lesson.type === 'python') {
        if (MC.pythonRunner && typeof MC.pythonRunner.grade === 'function') {
          return MC.pythonRunner.grade(lesson, code);
        }
        return {
          passed: false,
          results: [{ id: 'py', label: 'Engine Python', passed: false, errorMessage: 'Engine Python (Pyodide) sẽ được tích hợp ở Giai đoạn 6.' }]
        };
      }

      return {
        passed: false,
        results: [{ id: 'unknown', label: 'Kiểm tra', passed: false, errorMessage: 'Loại bài học chưa được hỗ trợ.' }]
      };
    }
  };
})();
