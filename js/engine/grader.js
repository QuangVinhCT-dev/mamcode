/* Điều phối chấm bài cho tất cả các loại bài học */
(function () {
  const MC = window.MamCode;

  function gradeQuiz(lesson, code) {
    const questions = lesson.questions || [];
    let answers = {};
    let parseError = '';

    try {
      answers = JSON.parse(code || '{}');
      if (!answers || typeof answers !== 'object' || Array.isArray(answers)) {
        parseError = 'Đáp án cần là một đối tượng JSON gồm mã câu hỏi và lựa chọn.';
        answers = {};
      }
    } catch (err) {
      parseError = 'Không đọc được đáp án JSON. Hãy chọn đáp án cho các câu hỏi rồi chấm lại.';
      answers = {};
    }

    const results = questions.map(function (question, index) {
      const hasAnswer = Object.prototype.hasOwnProperty.call(answers, question.id);
      const selected = hasAnswer ? String(answers[question.id]) : '';
      const passed = !parseError && hasAnswer && selected === String(question.answer);
      const explanation = question.explanation || 'Hãy xem lại câu hỏi và tài liệu trong bài.';
      let errorMessage = explanation;

      if (parseError) {
        errorMessage = parseError + ' ' + explanation;
      } else if (!hasAnswer) {
        errorMessage = 'Bạn chưa chọn đáp án. ' + explanation;
      }

      return {
        id: question.id,
        label: 'Câu ' + (index + 1),
        passed: passed,
        selectedKey: selected,
        correctKey: String(question.answer),
        explanation: explanation,
        errorMessage: errorMessage
      };
    });

    return {
      passed: results.length > 0 && results.every(function (result) { return result.passed; }),
      results: results,
      error: questions.length ? '' : 'Bài trắc nghiệm chưa có câu hỏi.'
    };
  }

  MC.grader = {
    grade: async function (lesson, code) {
      if (!lesson) {
        return { passed: false, results: [], error: 'Không tìm thấy bài học.' };
      }

      if (lesson.type === 'cli') {
        if (MC.cliSimulator && typeof MC.cliSimulator.grade === 'function') {
          return MC.cliSimulator.grade(lesson, code);
        }
        return {
          passed: false,
          results: [{ id: 'cli', label: 'Engine Terminal', passed: false, errorMessage: 'Engine Terminal chưa được tải.' }]
        };
      }

      if (lesson.type === 'quiz') {
        return gradeQuiz(lesson, code);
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
