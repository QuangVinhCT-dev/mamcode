/* Màn hình học tương tác 3 cột: Lý thuyết | Trình soạn code | Kết quả & Console */
(function () {
  const MC = window.MamCode;

  MC.views = MC.views || {};
  MC.views.lesson = function (container, params) {
    const esc = MC.utils.escapeHtml;
    const checkIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';
    const crossIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
    const playIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 9 6-9 6z"/></svg>';
    const nextIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m10 18 6-6-6-6M4 12h12"/></svg>';
    const hintIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6m-5 4h4m-2-20a7 7 0 0 0-4 12.75c.6.42 1 1.12 1 1.9V17h6v-.35c0-.78.4-1.48 1-1.9A7 7 0 0 0 12 2Z"/></svg>';
    const eyeIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
    const resetIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 2.64-6.36L3 8"/><path d="M3 3v5h5"/></svg>';
    const listIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/></svg>';
    const sparkleIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></svg>';
    const warningIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 22 20H2L12 3Z"/><path d="M12 9v4m0 3h.01"/></svg>';
    const outputIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
    const lesson = MC.getLesson(params.lessonId);

    if (!lesson) {
      container.innerHTML =
        '<div class="container"><div class="empty-state">' +
        '<h2>Không tìm thấy bài học</h2>' +
        '<p>Bài học này chưa tồn tại hoặc đã bị đổi tên.</p>' +
        '<a class="btn btn-primary" href="#/courses">Quay lại danh sách khóa</a>' +
        '</div></div>';
      return;
    }

    const course = MC.getCourse(lesson.courseId);
    const lessons = (course && course.lessons) || [];
    const idx = lessons.findIndex(function (l) { return l.id === lesson.id; });
    const prevLesson = idx > 0 ? lessons[idx - 1] : null;
    const nextLesson = idx >= 0 && idx < lessons.length - 1 ? lessons[idx + 1] : null;

    if (!MC.views.isLessonUnlocked(lesson.id)) {
      container.innerHTML =
        '<div class="container"><div class="empty-state">' +
        '<h2><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg> Bài học đang bị khóa</h2>' +
        '<p>Hãy hoàn thành đúng bài trước đó để mở khóa bài <strong>' + esc(lesson.title) + '</strong>.</p>' +
        (prevLesson ? '<a class="btn btn-primary" href="#/lesson/' + esc(prevLesson.id) + '">Quay lại bài trước</a>' : '') +
        '</div></div>';
      return;
    }

    const prog = MC.storage.getCourseProgress(lesson.courseId);
    const savedDraft = MC.storage.getDraft(lesson.id);
    const initialCode = savedDraft !== null ? savedDraft : (lesson.starterCode || '');
    const isQuiz = lesson.type === 'quiz';
    const isCli = lesson.type === 'cli';
    let hintLevel = 0;
    let lastResults = null;
    let cliSession = isCli && MC.cliSimulator
      ? MC.cliSimulator.createSession(lesson.initialState)
      : null;

    const reqHtml = (lesson.requirements || []).map(function (req, i) {
      return (
        '<li class="req-item" data-req-index="' + i + '">' +
          '<span class="req-item__icon"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/></svg></span>' +
          '<span>' + req + '</span>' +
        '</li>'
      );
    }).join('');

    const examplesHtml = (lesson.examples || []).map(function (ex) {
      return '<div style="margin-top:8px"><div class="muted" style="font-size:12.5px;font-weight:600">' +
        esc(ex.label) + '</div><pre class="lesson-example"><code>' + MC.ui.highlightCode(ex.code, lesson.type) + '</code></pre></div>';
    }).join('');

    const quizQuestionsHtml = isQuiz ? (lesson.questions || []).map(function (question, index) {
      const name = 'quiz-' + lesson.id + '-' + question.id;
      return '<fieldset class="quiz-question" data-quiz-question="' + esc(question.id) + '">' +
        '<legend><span class="quiz-question__number">Câu ' + (index + 1) + '</span> ' + esc(question.prompt) + '</legend>' +
        '<div class="quiz-question__options">' + (question.options || []).map(function (option) {
          return '<label class="quiz-option">' +
            '<input type="radio" name="' + esc(name) + '" value="' + esc(option.key) + '" data-quiz-answer data-question-id="' + esc(question.id) + '">' +
            '<span><strong>' + esc(option.key.toUpperCase()) + '.</strong> ' + esc(option.text) + '</span>' +
          '</label>';
        }).join('') + '</div>' +
      '</fieldset>';
    }).join('') : '';

    const glossaryHtml = (lesson.glossaryTerms || []).length
      ? '<h3 class="lesson-block-title">Thuật ngữ cần nhớ</h3><div style="display:flex;flex-wrap:wrap;gap:6px">' +
        lesson.glossaryTerms.map(function (g) {
          return '<a class="badge lesson-term-chip" href="#/glossary" title="' + esc(g.desc || '') + '">' + esc(g.vi) + ' (' + esc(g.term) + ')</a>';
        }).join('') + '</div>'
      : '';

    const readingHtml = (lesson.englishReading || []).length
      ? '<h3 class="lesson-block-title">Đọc tài liệu tiếng Anh</h3>' +
        lesson.englishReading.map(function (r) {
          return '<div class="hint-box" style="border-left-color:var(--info);background:var(--info-bg)"><strong>' +
            esc(r.phrase) + ':</strong> ' + esc(r.explanation) + '</div>';
        }).join('')
      : '';

    const nextUnlocked = nextLesson && MC.views.isLessonUnlocked(nextLesson.id);
    const nextButtonTitle = nextLesson ? 'Hoàn thành bài này để mở bài sau' : 'Bạn đã đến bài cuối khóa';

    container.innerHTML =
      '<div class="lesson-shell">' +
        '<header class="lesson-topbar">' +
          '<div class="lesson-topbar__left">' +
            '<a class="btn btn-ghost btn-sm" href="#/courses" title="Về danh sách khóa"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m14 18-6-6 6-6M8 12h12"/></svg> Khóa học</a>' +
            '<span class="lesson-topbar__title">' + esc(course.shortTitle || course.title) + ' • ' + esc(lesson.title) + '</span>' +
          '</div>' +
          '<div class="lesson-topbar__progress">' +
            '<div class="progress-bar"><div class="progress-bar__fill" data-progress-fill style="width:' + prog.percent + '%"></div></div>' +
            '<span class="tabular-nums" data-progress-text>' + prog.done + ' / ' + prog.total + '</span>' +
          '</div>' +
          '<div class="lesson-topbar__right">' +
            '<a class="btn btn-ghost btn-sm" href="#/glossary" title="Từ điển">Từ điển</a>' +
            '<button class="btn btn-ghost btn-icon universe-toggle" data-action="toggle-universe" aria-label="Tắt nền vũ trụ động" title="Tắt nền vũ trụ động" aria-pressed="true"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.5"/><ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(-28 12 12)"/></svg></button>' +
            '<span class="theme-switch" data-theme-switch></span>' +
          '</div>' +
        '</header>' +

        '<div class="mobile-pane-tabs" role="tablist">' +
          '<button class="is-active" data-pane-tab="theory">Lý thuyết</button>' +
          '<button data-pane-tab="code">' + (isQuiz ? 'Câu hỏi' : isCli ? 'Terminal' : 'Code') + '</button>' +
          '<button data-pane-tab="output">' + (isCli ? 'Terminal' : isQuiz ? 'Giải thích' : 'Kết quả') + '</button>' +
        '</div>' +

        '<main class="lesson-grid">' +
          /* Cột trái: Lý thuyết, yêu cầu, gợi ý, kết quả chấm */
          '<section class="lesson-pane is-mobile-active" data-pane="theory">' +
            '<div class="pane-scroll">' +
              '<div class="lesson-chapter-tag">' + esc(lesson.chapterTitle || course.title) + '</div>' +
              '<h1 class="lesson-heading">' + esc(lesson.title) + '</h1>' +
              '<div class="lesson-theory">' + (lesson.theory || '') + '</div>' +
              examplesHtml +
              '<h3 class="lesson-block-title">Yêu cầu bài tập</h3>' +
              '<ul class="req-list">' + reqHtml + '</ul>' +
              '<div class="lesson-tools-row">' +
                '<button class="btn btn-secondary btn-sm" data-btn-hint>' + hintIcon + ' Gợi ý (0/' + (lesson.hints ? lesson.hints.length : 0) + ')</button>' +
                '<button class="btn btn-ghost btn-sm" data-btn-solution hidden>' + eyeIcon + ' Xem lời giải mẫu</button>' +
              '</div>' +
              '<div data-hints-container></div>' +
              '<div data-solution-container></div>' +
              '<div data-grade-container></div>' +
              glossaryHtml +
              readingHtml +
            '</div>' +
          '</section>' +

          /* Cột giữa: Trình soạn code */
          '<section class="lesson-pane' + (isQuiz ? ' lesson-pane--quiz' : isCli ? ' lesson-pane--cli' : '') + '" data-pane="code">' +
            '<div class="pane-header">' +
              '<span>' + (isQuiz ? 'Câu hỏi trắc nghiệm' : isCli ? 'Terminal mô phỏng' : 'Trình soạn code (' + esc(lesson.type.toUpperCase()) + ')') + '</span>' +
              '<div class="pane-header__actions">' +
                '<button class="btn btn-ghost btn-sm" data-btn-reset title="' + (isQuiz ? 'Bỏ chọn đáp án' : 'Khôi phục code khởi đầu') + '">' + resetIcon + ' ' + (isQuiz ? 'Bỏ chọn' : 'Đặt lại') + '</button>' +
                '<button class="btn btn-secondary btn-sm" data-btn-run' + (isQuiz ? ' hidden' : '') + '>' + playIcon + ' ' + (isCli ? 'Chạy lệnh' : 'Chạy') + '</button>' +
                '<button class="btn btn-primary btn-sm" data-btn-submit>' + checkIcon + ' ' + (isQuiz ? 'Chấm bài' : isCli ? 'Chấm lệnh' : 'Nộp bài') + '</button>' +
              '</div>' +
            '</div>' +
            (isQuiz
              ? '<div class="quiz-workspace">' + quizQuestionsHtml + '</div>'
              : '<div class="editor-wrap" data-editor-mount></div>') +
          '</section>' +

          /* Cột phải: Xem trước & Console */
          '<section class="lesson-pane' + (isCli ? ' lesson-pane--terminal-output' : '') + '" data-pane="output">' +
            '<div class="pane-header"><span>' + (isCli ? 'Terminal' : isQuiz ? 'Kết quả trắc nghiệm' : 'Kết quả hiển thị') + '</span><span class="muted" data-preview-status>' + (isCli ? 'Sẵn sàng chạy lệnh' : isQuiz ? 'Chọn đáp án rồi chấm bài' : 'iframe sandbox') + '</span></div>' +
            '<iframe class="preview-frame" data-preview-frame title="Kết quả bài học" sandbox="allow-scripts"' + (isCli || isQuiz ? ' style="display:none"' : '') + '></iframe>' +
            '<div class="console-panel">' +
              '<div class="console-panel__head">' +
                '<span>' + (isCli ? 'Terminal output' : isQuiz ? 'Giải thích từng câu' : 'Console') + '</span>' +
                '<button class="btn btn-ghost btn-sm" style="color:#94a3b8;padding:2px 6px" data-btn-clear-console>Xóa</button>' +
              '</div>' +
              '<div class="console-panel__body" data-console-body><div class="console-placeholder">' + (isCli ? 'Kết quả lệnh sẽ hiển thị tại đây.' : isQuiz ? 'Giải thích sẽ hiện sau khi chấm bài.' : 'Console sẽ hiển thị thông báo và lỗi tại đây.') + '</div></div>' +
            '</div>' +
          '</section>' +
        '</main>' +

        '<footer class="lesson-footer">' +
          '<button class="btn btn-secondary btn-sm" data-btn-list>' + listIcon + ' Danh sách bài (' + (idx + 1) + '/' + lessons.length + ')</button>' +
          '<div style="display:flex;gap:8px">' +
            '<button class="btn btn-secondary btn-sm" data-btn-prev' + (prevLesson ? '' : ' disabled') + '><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m14 18-6-6 6-6M8 12h12"/></svg> Trước</button>' +
            '<button class="btn btn-primary btn-sm" data-btn-next' + (nextUnlocked ? '' : ' disabled title="' + esc(nextButtonTitle) + '"') + '>Sau <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m10 18 6-6-6-6M4 12h12"/></svg></button>' +
          '</div>' +
        '</footer>' +
      '</div>';

    /* Kết nối các thành phần DOM */
    const editorMount = container.querySelector('[data-editor-mount]');
    const iframe = container.querySelector('[data-preview-frame]');
    const previewStatus = container.querySelector('[data-preview-status]');
    const consoleBody = container.querySelector('[data-console-body]');
    const hintsBox = container.querySelector('[data-hints-container]');
    const solutionBox = container.querySelector('[data-solution-container]');
    const gradeBox = container.querySelector('[data-grade-container]');
    const hintBtn = container.querySelector('[data-btn-hint]');
    const solutionBtn = container.querySelector('[data-btn-solution]');
    const nextBtn = container.querySelector('[data-btn-next]');
    const progressFill = container.querySelector('[data-progress-fill]');
    const progressText = container.querySelector('[data-progress-text]');

    function showGradeMotion(passed) {
      if (MC.motion) MC.motion.lessonResult(container, gradeBox, passed);
    }

    function switchMobileTab(name) {
      container.querySelectorAll('[data-pane-tab]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-pane-tab') === name);
      });
      container.querySelectorAll('[data-pane]').forEach(function (p) {
        p.classList.toggle('is-mobile-active', p.getAttribute('data-pane') === name);
      });
      if (name === 'code' && !isQuiz) MC.editor.refresh();
    }

    function clearConsole() {
      consoleBody.innerHTML = '';
    }

    function appendConsole(entry) {
      if (consoleBody.firstChild && consoleBody.firstChild.classList && !consoleBody.firstChild.classList.contains('console-line')) {
        consoleBody.innerHTML = '';
      }
      const line = document.createElement('div');
      line.className = 'console-line' + (entry.level === 'error' ? ' console-line--error' : (entry.level === 'warn' ? ' console-line--warn' : ''));
      line.innerHTML = entry.level === 'error' ? crossIcon : entry.level === 'warn' ? warningIcon : outputIcon;
      const message = document.createElement('span');
      message.textContent = entry.text;
      line.appendChild(message);

      if (entry.level === 'error') {
        const vi = MC.errorTranslator.explain(entry.text);
        if (vi) {
          const note = document.createElement('span');
          note.className = 'console-line__vi';
          note.textContent = 'Giải thích: ' + vi;
          line.appendChild(note);
        }
      }
      consoleBody.appendChild(line);
      consoleBody.scrollTop = consoleBody.scrollHeight;
    }

    function runCode(autoSwitchMobile) {
      if (isQuiz) return;
      if (autoSwitchMobile) {
        const tabBar = container.querySelector('.mobile-pane-tabs');
        if (tabBar && window.getComputedStyle(tabBar).display !== 'none') {
          switchMobileTab('output');
        }
      }

      const code = MC.editor.getValue();
      if (isCli) {
        const commands = code.split(/\r\n|\r|\n/);
        let ranCommand = false;
        clearConsole();
        if (!MC.cliSimulator) {
          appendConsole({ level: 'error', text: 'Engine Terminal chưa được tải.' });
          if (previewStatus) previewStatus.textContent = 'Lỗi engine';
          return;
        }
        cliSession = MC.cliSimulator.createSession(lesson.initialState);
        commands.forEach(function (rawCommand) {
          const command = rawCommand.trim();
          if (!command || command.charAt(0) === '#') return;
          ranCommand = true;
          if (command === 'clear') clearConsole();
          appendConsole({ level: 'info', text: '$ ' + command });
          const result = MC.cliSimulator.runCommand(cliSession, command);
          if (result.error) {
            appendConsole({ level: 'error', text: result.error });
          } else if (result.output) {
            result.output.split('\n').forEach(function (line) {
              appendConsole({ level: 'info', text: line });
            });
          }
        });
        if (!ranCommand) {
          appendConsole({ level: 'info', text: 'Nhập một hoặc nhiều lệnh, mỗi dòng một lệnh, rồi bấm Chạy lệnh.' });
        }
        if (previewStatus) previewStatus.textContent = 'Đã chạy trong phiên giả lập mới';
        return;
      }

      const now = new Date();
      const timeStr = now.toTimeString().slice(0, 8);
      let hasLogs = false;

      clearConsole();
      if (previewStatus) {
        previewStatus.textContent = lesson.type === 'python' && MC.pythonRunner && !MC.pythonRunner.isReady()
          ? 'Đang tải Pyodide lần đầu...'
          : 'Đang chạy...';
      }

      // Đợi 1 khung hình để tab Kết quả bỏ display:none hoàn toàn trước khi render iframe
      requestAnimationFrame(function () {
        var onConsole = function (entry) {
          hasLogs = true;
          appendConsole(entry);
        };
        var onReady = function (info) {
          if (info && info.error) {
            if (previewStatus) previewStatus.textContent = 'Lỗi khi chạy';
            return;
          }
          if (previewStatus) previewStatus.textContent = 'Đã chạy lúc ' + timeStr;
          if (!hasLogs) {
            const note = document.createElement('div');
            note.className = 'console-line';
            note.style.color = '#94a3b8';
            note.textContent = lesson.type === 'python'
              ? 'Đã chạy lúc ' + timeStr + ' (không có stdout hoặc stderr).'
              : info && info.hasVisibleContent
                ? 'Đã chạy lúc ' + timeStr + ' (không có lỗi hay console.log).'
                : 'Đã chạy lúc ' + timeStr + ' (trang hiện chưa có nội dung hiển thị — hãy gõ thêm chữ vào bên trong thẻ HTML).';
            consoleBody.appendChild(note);
          }
        };
        if (lesson.type === 'python' && MC.pythonRunner) {
          MC.pythonRunner.runPreview(iframe, lesson, code, onConsole, onReady);
        } else {
          MC.webRunner.runPreview(iframe, lesson, code, onConsole, onReady);
        }
      });
    }

    function updateProgressBar() {
      const p = MC.storage.getCourseProgress(lesson.courseId);
      progressFill.style.width = p.percent + '%';
      progressText.textContent = p.done + ' / ' + p.total;
    }

    function renderGrade(res) {
      lastResults = res.results || [];
      if (isQuiz) {
        const resultsByQuestion = {};
        lastResults.forEach(function (result) { resultsByQuestion[result.id] = result; });
        container.querySelectorAll('[data-quiz-question]').forEach(function (questionEl) {
          const result = resultsByQuestion[questionEl.getAttribute('data-quiz-question')];
          if (!result) return;
          questionEl.classList.toggle('is-pass', result.passed);
          questionEl.classList.toggle('is-fail', !result.passed);
        });

        const feedbackHtml = (lesson.questions || []).map(function (question, index) {
          const result = resultsByQuestion[question.id] || {};
          const explanation = result.errorMessage || result.explanation || 'Hãy xem lại nội dung bài học.';
          return '<li class="quiz-feedback__item ' + (result.passed ? 'is-pass' : 'is-fail') + '">' +
            '<strong>Câu ' + (index + 1) + ': ' + (result.passed ? 'Chính xác' : 'Cần xem lại') + '</strong>' +
            '<p>' + esc(explanation) + '</p>' +
          '</li>';
        }).join('');

        if (res.passed) {
          MC.storage.markCompleted(lesson.id);
          updateProgressBar();
          if (nextLesson) {
            nextBtn.disabled = false;
            nextBtn.removeAttribute('title');
          }
          gradeBox.innerHTML =
            '<div class="grade-result grade-result--pass">' +
              '<strong>' + sparkleIcon + ' Xuất sắc! Bạn đã hoàn thành bài học này.</strong>' +
              '<ol class="quiz-feedback">' + feedbackHtml + '</ol>' +
              (nextLesson ? '<div style="margin-top:8px"><button class="btn btn-primary btn-sm" data-inline-next>Sang bài tiếp theo ' + nextIcon + '</button></div>' : '') +
            '</div>';
          const inlineNext = gradeBox.querySelector('[data-inline-next]');
          if (inlineNext) inlineNext.addEventListener('click', function () { MC.router.go('/lesson/' + nextLesson.id); });
          MC.utils.toast('Đã trả lời đúng tất cả câu hỏi!', 'success');
        } else {
          const attempts = MC.storage.incrementAttempt(lesson.id);
          if (attempts >= 2 && lesson.solution) solutionBtn.hidden = false;
          gradeBox.innerHTML =
            '<div class="grade-result grade-result--fail">' +
              '<strong>Hãy xem lại đáp án và giải thích cho từng câu:</strong>' +
              '<ol class="quiz-feedback">' + feedbackHtml + '</ol>' +
            '</div>';
          MC.utils.toast('Còn câu hỏi chưa trả lời đúng.', 'error');
        }
        showGradeMotion(res.passed);
        if (window.innerWidth <= 980) switchMobileTab('theory');
        return;
      }

      const items = container.querySelectorAll('[data-req-index]');
      items.forEach(function (el, i) {
        const r = lastResults[i];
        if (!r) return;
        el.classList.toggle('is-pass', r.passed);
        el.classList.toggle('is-fail', !r.passed);
        el.querySelector('.req-item__icon').innerHTML = r.passed ? checkIcon : crossIcon;
      });

      if (res.passed) {
        MC.storage.markCompleted(lesson.id);
        updateProgressBar();
        if (nextLesson) {
          nextBtn.disabled = false;
          nextBtn.removeAttribute('title');
        }
        gradeBox.innerHTML =
          '<div class="grade-result grade-result--pass">' +
            '<strong>' + sparkleIcon + ' Xuất sắc! Bạn đã hoàn thành bài học này.</strong>' +
            (nextLesson ? '<div style="margin-top:8px"><button class="btn btn-primary btn-sm" data-inline-next>Sang bài tiếp theo ' + nextIcon + '</button></div>' : '') +
          '</div>';
        const inlineNext = gradeBox.querySelector('[data-inline-next]');
        if (inlineNext) inlineNext.addEventListener('click', function () { MC.router.go('/lesson/' + nextLesson.id); });
        MC.utils.toast('Đã vượt qua tất cả bài kiểm tra!', 'success');
      } else {
        const attempts = MC.storage.incrementAttempt(lesson.id);
        if (attempts >= 2 && lesson.solution) {
          solutionBtn.hidden = false;
        }
        const fails = lastResults.filter(function (r) { return !r.passed; });
        gradeBox.innerHTML =
          '<div class="grade-result grade-result--fail">' +
            '<strong>Chưa đúng hết, bạn xem lại các điểm sau nhé:</strong>' +
            '<ul>' + fails.map(function (f) { return '<li>' + esc(f.errorMessage) + '</li>'; }).join('') + '</ul>' +
          '</div>';
        MC.utils.toast('Còn ' + fails.length + ' yêu cầu chưa đạt.', 'error');
      }

      showGradeMotion(res.passed);
      if (window.innerWidth <= 980) switchMobileTab('theory');
    }

    async function submitCode() {
      let code;
      if (isQuiz) {
        const answers = {};
        container.querySelectorAll('[data-quiz-answer]:checked').forEach(function (input) {
          answers[input.getAttribute('data-question-id')] = input.value;
        });
        code = JSON.stringify(answers);
      } else {
        code = MC.editor.getValue();
        if (!isCli) runCode(false);
      }
      gradeBox.innerHTML = '<div class="grade-result">' +
        (lesson.type === 'python'
          ? 'Đang chấm bài bằng Pyodide...'
          : isQuiz
            ? 'Đang chấm đáp án...'
            : isCli
              ? 'Đang kiểm tra lệnh trong Terminal giả lập...'
              : 'Đang chấm bài trong sandbox...') +
        '</div>';
      const res = await MC.grader.grade(lesson, code);
      renderGrade(res);
    }

    /* Khởi tạo trình soạn code */
    if (!isQuiz) {
      MC.editor.mount(editorMount, {
        lessonType: lesson.type,
        value: initialCode,
        onChange: function (val) { MC.storage.saveDraft(lesson.id, val); },
        onRun: function () { runCode(true); }
      });
    }

    /* Gắn sự kiện các nút */
    container.querySelectorAll('[data-pane-tab]').forEach(function (tab) {
      tab.addEventListener('click', function () { switchMobileTab(tab.getAttribute('data-pane-tab')); });
    });
    container.querySelector('[data-btn-run]').addEventListener('click', function () { runCode(true); });
    container.querySelector('[data-btn-submit]').addEventListener('click', submitCode);
    container.querySelector('[data-btn-clear-console]').addEventListener('click', clearConsole);
    container.querySelector('[data-btn-reset]').addEventListener('click', function () {
      if (isQuiz) {
        container.querySelectorAll('[data-quiz-answer]').forEach(function (input) {
          input.checked = false;
        });
        container.querySelectorAll('[data-quiz-question]').forEach(function (questionEl) {
          questionEl.classList.remove('is-pass', 'is-fail');
        });
      } else {
        MC.editor.setValue(lesson.starterCode || '');
        MC.storage.clearDraft(lesson.id);
      }
      if (isCli && MC.cliSimulator) cliSession = MC.cliSimulator.createSession(lesson.initialState);
      gradeBox.innerHTML = '';
      clearConsole();
      if (!isQuiz) runCode(false);
    });
    container.querySelector('[data-btn-list]').addEventListener('click', function () {
      MC.views.openLessonDrawer(course, lesson.id);
    });
    if (prevLesson) {
      container.querySelector('[data-btn-prev]').addEventListener('click', function () {
        MC.router.go('/lesson/' + prevLesson.id);
      });
    }
    nextBtn.addEventListener('click', function () {
      if (nextLesson && MC.views.isLessonUnlocked(nextLesson.id)) {
        MC.router.go('/lesson/' + nextLesson.id);
      }
    });

    hintBtn.addEventListener('click', function () {
      const hints = lesson.hints || [];
      if (hintLevel < hints.length) {
        hintLevel += 1;
        hintBtn.innerHTML = hintIcon + ' Gợi ý (' + hintLevel + '/' + hints.length + ')';
        const div = document.createElement('div');
        div.className = 'hint-box';
        div.textContent = hints[hintLevel - 1];
        hintsBox.appendChild(div);
        if (hintLevel >= hints.length && lesson.solution) {
          solutionBtn.hidden = false;
        }
      }
    });

    solutionBtn.addEventListener('click', function () {
      if (isQuiz) {
        solutionBox.innerHTML =
          '<div class="solution-box">' +
            '<strong>Đáp án và giải thích</strong>' +
            '<ol class="quiz-solutions">' + (lesson.questions || []).map(function (question) {
              const option = (question.options || []).filter(function (item) {
                return String(item.key) === String(question.answer);
              })[0];
              return '<li><strong>' + esc(option ? option.key.toUpperCase() + '. ' + option.text : question.answer) +
                '</strong><p>' + esc(question.explanation || '') + '</p></li>';
            }).join('') + '</ol>' +
          '</div>';
        return;
      }
      solutionBox.innerHTML =
        '<div class="solution-box">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">' +
            '<strong>Lời giải mẫu</strong>' +
            '<button class="btn btn-secondary btn-sm" data-apply-solution>Chép vào trình soạn</button>' +
          '</div>' +
          '<pre><code>' + esc(lesson.solution) + '</code></pre>' +
        '</div>';
      solutionBox.querySelector('[data-apply-solution]').addEventListener('click', function () {
        MC.editor.setValue(lesson.solution);
        runCode(false);
      });
    });

    /* Nếu bài đã hoàn thành trước đó thì đánh dấu trạng thái */
    if (MC.storage.isCompleted(lesson.id)) {
      gradeBox.innerHTML = '<div class="grade-result grade-result--pass">' + checkIcon + ' Bạn đã hoàn thành bài học này. Bạn vẫn có thể thực hành lại bất cứ lúc nào.</div>';
    }

    if (!isCli) runCode(false);
  };
})();
