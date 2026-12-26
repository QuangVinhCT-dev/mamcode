/* Trang Từ điển Anh–Việt và các chế độ ôn tập */
(function () {
  const MC = window.MamCode;
  MC.views = MC.views || {};

  MC.views.glossary = function (container) {
    const esc = MC.utils.escapeHtml;
    const allTerms = MC.glossary.getAllTerms();
    const storageKey = 'mamcode.glossary.v1';
    const remembered = new Set();
    const validTermIds = new Set();
    let storageError = '';
    let query = '';
    let selectedCourse = 'all';
    let selectedLetter = 'all';
    let renderVersion = 0;
    let featuredTerm = null;
    let featuredLabel = 'Từ của hôm nay';
    let flashcardIndex = 0;
    let flashcardFlipped = false;
    let quizQuestions = [];
    let quizIndex = 0;
    let quizScore = 0;
    let quizAnswered = false;
    let quizFinished = false;

    function termId(item) {
      return item.courseId + '::' + item.term.toLowerCase();
    }

    allTerms.forEach(function (item) { validTermIds.add(termId(item)); });
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.remembered)) {
          parsed.remembered.forEach(function (id) {
            if (validTermIds.has(id)) remembered.add(id);
          });
        } else {
          storageError = 'Dữ liệu ôn tập không đúng định dạng; trạng thái Đã nhớ chưa được khôi phục.';
        }
      }
    } catch (error) {
      storageError = 'Không thể đọc trạng thái ôn tập từ bộ nhớ trình duyệt.';
    }

    const now = new Date();
    const dayOfYear = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) -
      Date.UTC(now.getFullYear(), 0, 1)) / 86400000);
    featuredTerm = allTerms.length ? allTerms[dayOfYear % allTerms.length] : null;

    container.innerHTML =
      '<div class="container glossary-page">' +
        '<header class="glossary-page__header">' +
          '<p class="glossary-eyebrow">Tra cứu và ôn tập</p>' +
          '<h1 class="section-title">Từ điển thuật ngữ Anh–Việt</h1>' +
          '<p class="section-sub">Thuật ngữ được tổng hợp từ các bài học. Tìm nhanh, nghe phát âm và luyện nhớ theo nhịp của bạn.</p>' +
        '</header>' +
        '<section class="glossary-daily" aria-labelledby="glossary-daily-title">' +
          '<div class="glossary-daily__heading"><div><p class="glossary-eyebrow" data-featured-label>Từ của hôm nay</p>' +
          '<h2 id="glossary-daily-title">Một thuật ngữ mỗi ngày</h2></div>' +
          '<button class="btn btn-secondary glossary-random" type="button" data-random-word>Chọn từ ngẫu nhiên</button></div>' +
          '<div data-featured-card aria-live="polite"></div>' +
        '</section>' +
        '<nav class="glossary-modes" aria-label="Chế độ Từ điển">' +
          '<button type="button" class="glossary-mode" data-mode="browse" aria-pressed="true">Tra cứu</button>' +
          '<button type="button" class="glossary-mode" data-mode="flashcards" aria-pressed="false">Thẻ ghi nhớ</button>' +
          '<button type="button" class="glossary-mode" data-mode="quiz" aria-pressed="false">Đố nhanh</button>' +
        '</nav>' +
        '<p class="glossary-storage-note" data-storage-note role="status" hidden></p>' +
        '<section class="glossary-mode-panel" data-mode-panel="browse" aria-label="Tra cứu thuật ngữ">' +
          '<div class="glossary-search-row"><label class="glossary-search-label" for="glossary-search">Tìm thuật ngữ</label>' +
          '<input class="input glossary-search" id="glossary-search" type="search" data-glossary-search placeholder="Ví dụ: heading, tag, element..." autocomplete="off" />' +
          '<p class="glossary-result-count" data-result-count aria-live="polite"></p></div>' +
          '<div class="glossary-filter-group"><h2>Lọc theo khóa</h2><div class="glossary-course-filters" data-course-filters></div></div>' +
          '<div class="glossary-filter-group"><h2>Lọc theo chữ cái</h2><div class="glossary-letter-filters" data-letter-filters></div></div>' +
          '<div class="glossary-list" data-glossary-list aria-live="polite" aria-busy="false"></div>' +
        '</section>' +
        '<section class="glossary-mode-panel" data-mode-panel="flashcards" aria-label="Thẻ ghi nhớ" hidden>' +
          '<div class="glossary-study-heading"><div><h2>Thẻ ghi nhớ</h2><p>Chọn thẻ để lật. Đánh dấu các từ bạn đã nhớ hoặc cần ôn lại.</p></div>' +
          '<p class="glossary-memory-count" data-memory-count></p></div>' +
          '<div data-flashcard-content></div>' +
        '</section>' +
        '<section class="glossary-mode-panel" data-mode-panel="quiz" aria-label="Đố nhanh" hidden>' +
          '<div class="glossary-study-heading"><div><h2>Đố nhanh</h2><p>10 câu, mỗi câu có 4 đáp án. Kết quả được tính sau từng lựa chọn.</p></div></div>' +
          '<div data-quiz-content></div>' +
        '</section>' +
      '</div>';

    const page = container.querySelector('.glossary-page');
    const featureEl = page.querySelector('[data-featured-card]');
    const featureLabel = page.querySelector('[data-featured-label]');
    const searchInput = page.querySelector('[data-glossary-search]');
    const listEl = page.querySelector('[data-glossary-list]');
    const resultCount = page.querySelector('[data-result-count]');
    const storageNote = page.querySelector('[data-storage-note]');
    const flashContent = page.querySelector('[data-flashcard-content]');
    const quizContent = page.querySelector('[data-quiz-content]');
    const uniqueTranslations = new Set(allTerms.map(function (item) {
      return item.vi.trim().toLowerCase();
    }).filter(Boolean));

    function showStorageError(message) {
      storageError = message;
      storageNote.textContent = message;
      storageNote.hidden = false;
    }

    if (storageError) showStorageError(storageError);

    function renderFeatured() {
      featureLabel.textContent = featuredLabel;
      featureEl.innerHTML = featuredTerm
        ? MC.glossaryCards.render(featuredTerm, query, true, remembered)
        : '<p class="empty-state">Chưa có thuật ngữ để hiển thị.</p>';
    }

    function updateFilterButtons() {
      page.querySelectorAll('[data-course-filter]').forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.dataset.courseFilter === selectedCourse));
      });
      page.querySelectorAll('[data-letter-filter]').forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.dataset.letterFilter === selectedLetter));
      });
    }

    function renderBrowse() {
      const version = ++renderVersion;
      const filtered = allTerms.filter(function (item) {
        if (selectedCourse !== 'all' && item.courseId !== selectedCourse) return false;
        if (selectedLetter !== 'all' && item.term.charAt(0).toUpperCase() !== selectedLetter) return false;
        const haystack = (item.term + ' ' + item.vi + ' ' + item.desc).toLowerCase();
        return !query || haystack.indexOf(query.toLowerCase()) !== -1;
      });
      resultCount.textContent = filtered.length + ' thuật ngữ';
      updateFilterButtons();
      listEl.setAttribute('aria-busy', 'false');
      if (!filtered.length) {
        listEl.innerHTML = '<div class="empty-state glossary-empty">Không tìm thấy thuật ngữ phù hợp. Hãy thử từ khóa hoặc bộ lọc khác.</div>';
        return;
      }

      listEl.innerHTML = '';
      listEl.setAttribute('aria-busy', 'true');
      let offset = 0;
      function appendBatch() {
        if (version !== renderVersion) return;
        const batch = filtered.slice(offset, offset + 32);
        const template = document.createElement('template');
        template.innerHTML = batch.map(function (item) {
          return MC.glossaryCards.render(item, query, false, remembered);
        }).join('');
        listEl.appendChild(template.content);
        offset += batch.length;
        if (offset < filtered.length) {
          window.requestAnimationFrame(appendBatch);
        } else {
          listEl.setAttribute('aria-busy', 'false');
        }
      }
      window.requestAnimationFrame(appendBatch);
    }

    function updateMemory(item, known) {
      if (known) remembered.add(termId(item));
      else remembered.delete(termId(item));
      try {
        window.localStorage.setItem(storageKey, JSON.stringify({ remembered: Array.from(remembered) }));
        storageError = '';
        storageNote.hidden = true;
      } catch (error) {
        showStorageError('Không thể lưu trạng thái ôn tập. Hãy kiểm tra quyền lưu trữ của trình duyệt.');
      }
    }

    function renderFlashcard(restoreFocus) {
      const item = allTerms[flashcardIndex];
      page.querySelector('[data-memory-count]').textContent = remembered.size + ' / ' + allTerms.length + ' đã nhớ';
      if (!item) {
        flashContent.innerHTML = '<div class="empty-state">Chưa có thuật ngữ để ôn tập.</div>';
        return;
      }
      flashContent.innerHTML =
        '<div class="glossary-flashcard-wrap">' +
          '<div class="glossary-flashcard-count">Thẻ ' + (flashcardIndex + 1) + ' / ' + allTerms.length +
          (remembered.has(termId(item)) ? ' · Đã nhớ' : '') + '</div>' +
          '<button class="glossary-flashcard" type="button" data-flash-flip aria-pressed="' + String(flashcardFlipped) +
          '" aria-label="' + (flashcardFlipped ? 'Thẻ đang lật, nghĩa tiếng Việt' : 'Lật thẻ để xem nghĩa tiếng Việt') + '">' +
            '<span class="glossary-flashcard__inner' + (flashcardFlipped ? ' is-flipped' : '') + '">' +
              '<span class="glossary-flashcard__face glossary-flashcard__front" aria-hidden="' + String(flashcardFlipped) + '">' +
                '<span class="glossary-flashcard__label">Tiếng Anh</span><strong>' + esc(item.term) + '</strong><span>Nhấn Enter hoặc Space để lật</span>' +
              '</span>' +
              '<span class="glossary-flashcard__face glossary-flashcard__back" aria-hidden="' + String(!flashcardFlipped) + '">' +
                '<span class="glossary-flashcard__label">Tiếng Việt</span><strong>' + esc(item.vi) + '</strong><span>' +
                esc(item.desc || '') + '</span></span>' +
            '</span>' +
          '</button>' +
          '<div class="glossary-flashcard__controls">' +
            '<button class="btn btn-secondary" type="button" data-flash-previous' + (flashcardIndex === 0 ? ' disabled' : '') + '>Trước</button>' +
            '<button class="btn btn-secondary" type="button" data-memory="review">Ôn lại</button>' +
            '<button class="btn btn-primary" type="button" data-memory="known">Đã nhớ</button>' +
            '<button class="btn btn-secondary" type="button" data-flash-next' + (flashcardIndex === allTerms.length - 1 ? ' disabled' : '') + '>Sau</button>' +
          '</div>' +
          '<p class="glossary-key-help">Dùng phím mũi tên trái/phải để chuyển thẻ.</p>' +
        '</div>';
      if (restoreFocus) page.querySelector('[data-flash-flip]').focus();
    }

    function shuffled(items) {
      const copy = items.slice();
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const value = copy[i];
        copy[i] = copy[j];
        copy[j] = value;
      }
      return copy;
    }

    function buildQuiz() {
      const uniqueTerms = [];
      const seenTerms = new Set();
      allTerms.forEach(function (item) {
        const key = item.term.toLowerCase();
        if (item.vi && !seenTerms.has(key)) {
          seenTerms.add(key);
          uniqueTerms.push(item);
        }
      });
      const pool = shuffled(uniqueTerms);
      const questions = [];
      for (let i = 0; i < 10 && pool.length; i += 1) {
        const item = pool[i % pool.length];
        const answers = [];
        const seenAnswers = new Set([item.vi.trim().toLowerCase()]);
        shuffled(allTerms).some(function (candidate) {
          const answer = candidate.vi.trim();
          const normalized = answer.toLowerCase();
          if (answer && !seenAnswers.has(normalized)) {
            answers.push(answer);
            seenAnswers.add(normalized);
          }
          return answers.length === 3;
        });
        questions.push({ item: item, answers: shuffled([item.vi].concat(answers)) });
      }
      return questions;
    }

    function renderQuiz() {
      if (quizFinished) {
        quizContent.innerHTML =
          '<div class="glossary-quiz-result" role="status"><p class="glossary-eyebrow">Hoàn thành</p>' +
          '<h3>Bạn trả lời đúng ' + quizScore + ' / 10 câu</h3>' +
          '<p>' + (quizScore >= 8 ? 'Rất tốt! Bạn đã nắm chắc nhiều thuật ngữ.' : 'Hãy ôn lại các thẻ rồi thử thêm một lượt nhé.') + '</p>' +
          '<button class="btn btn-primary" type="button" data-quiz-restart>Chơi lại</button></div>';
        return;
      }
      if (!quizQuestions.length) {
        quizContent.innerHTML =
          '<div class="empty-state">' + (uniqueTranslations.size < 4
            ? 'Chưa có đủ 4 nghĩa tiếng Việt khác nhau để tạo câu đố.'
            : 'Sẵn sàng chưa? Mỗi lượt có 10 câu và 4 đáp án cho mỗi câu.') + '</div>' +
          '<button class="btn btn-primary" type="button" data-quiz-start' + (uniqueTranslations.size < 4 ? ' disabled' : '') + '>Bắt đầu đố</button>';
        return;
      }

      const question = quizQuestions[quizIndex];
      quizContent.innerHTML =
        '<div class="glossary-quiz-card"><p class="glossary-quiz-progress">Câu ' + (quizIndex + 1) + ' / 10 <span>Điểm: ' + quizScore + '</span></p>' +
        '<h3>“' + esc(question.item.term) + '” nghĩa là gì?</h3>' +
        '<div class="glossary-quiz-answers">' + question.answers.map(function (answer, index) {
          let stateClass = '';
          if (quizAnswered && answer.toLowerCase() === question.item.vi.trim().toLowerCase()) stateClass = ' is-correct';
          else if (quizAnswered && answer === question.selectedAnswer) stateClass = ' is-wrong';
          return '<button class="glossary-quiz-answer' + stateClass + '" type="button" data-quiz-answer="' + index +
            '"' + (quizAnswered ? ' disabled' : '') + '><span>' + String.fromCharCode(65 + index) + '</span>' + esc(answer) + '</button>';
        }).join('') + '</div>' +
        (quizAnswered
          ? '<p class="glossary-quiz-feedback ' + (question.selectedAnswer.toLowerCase() === question.item.vi.trim().toLowerCase() ? 'is-correct' : 'is-wrong') +
            '" role="status">' + (question.selectedAnswer.toLowerCase() === question.item.vi.trim().toLowerCase()
              ? 'Chính xác!' : 'Chưa đúng. Đáp án: ' + esc(question.item.vi)) + '</p>' +
            '<button class="btn btn-primary" type="button" data-quiz-next>' + (quizIndex === 9 ? 'Xem kết quả' : 'Câu tiếp theo') + '</button>'
          : '') +
        '</div>';
    }

    function setMode(mode) {
      page.querySelectorAll('[data-mode]').forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
      });
      page.querySelectorAll('[data-mode-panel]').forEach(function (panel) {
        panel.hidden = panel.dataset.modePanel !== mode;
      });
      if (mode === 'browse') renderBrowse();
      if (mode === 'flashcards') renderFlashcard(false);
      if (mode === 'quiz') renderQuiz();
    }

    MC.courseOrder.forEach(function (courseId) {
      const course = MC.getCourse(courseId);
      if (!course) return;
      page.querySelector('[data-course-filters]').insertAdjacentHTML('beforeend',
        '<button class="glossary-course-filter" type="button" data-course-filter="' + esc(courseId) +
        '" data-course="' + esc(courseId) + '" aria-pressed="false">' + esc(course.shortTitle || course.title) + '</button>');
    });
    page.querySelector('[data-course-filters]').insertAdjacentHTML('afterbegin',
      '<button class="glossary-course-filter" type="button" data-course-filter="all" aria-pressed="true">Tất cả khóa</button>');
    page.querySelector('[data-letter-filters]').innerHTML =
      '<button class="glossary-letter-filter" type="button" data-letter-filter="all" aria-pressed="true">Tất cả</button>' +
      'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function (letter) {
        return '<button class="glossary-letter-filter" type="button" data-letter-filter="' + letter +
          '" aria-pressed="false">' + letter + '</button>';
      }).join('');

    renderFeatured();
    renderBrowse();
    renderFlashcard(false);

    page.addEventListener('input', function (event) {
      if (event.target.matches('[data-glossary-search]')) {
        query = event.target.value.trim();
        renderBrowse();
        renderFeatured();
      }
    });

    page.addEventListener('click', function (event) {
      const button = event.target.closest('button');
      if (!button || !page.contains(button)) return;
      if (button.dataset.mode) return setMode(button.dataset.mode);
      if (button.hasAttribute('data-random-word')) {
        if (allTerms.length) {
          let index = Math.floor(Math.random() * allTerms.length);
          if (allTerms.length > 1 && allTerms[index] === featuredTerm) index = (index + 1) % allTerms.length;
          featuredTerm = allTerms[index];
          featuredLabel = 'Từ ngẫu nhiên';
          renderFeatured();
        }
        return;
      }
      if (button.dataset.courseFilter) {
        selectedCourse = button.dataset.courseFilter;
        renderBrowse();
        return;
      }
      if (button.dataset.letterFilter) {
        selectedLetter = button.dataset.letterFilter;
        renderBrowse();
        return;
      }
      if (button.dataset.speakTerm && window.speechSynthesis && window.SpeechSynthesisUtterance) {
        window.speechSynthesis.cancel();
        const utterance = new window.SpeechSynthesisUtterance(button.dataset.speakTerm);
        utterance.lang = 'en-US';
        window.speechSynthesis.speak(utterance);
        return;
      }
      if (button.hasAttribute('data-flash-flip')) {
        flashcardFlipped = !flashcardFlipped;
        renderFlashcard(true);
        return;
      }
      if (button.hasAttribute('data-flash-previous') && flashcardIndex > 0) {
        flashcardIndex -= 1;
        flashcardFlipped = false;
        renderFlashcard(true);
        return;
      }
      if (button.hasAttribute('data-flash-next') && flashcardIndex < allTerms.length - 1) {
        flashcardIndex += 1;
        flashcardFlipped = false;
        renderFlashcard(true);
        return;
      }
      if (button.dataset.memory) {
        updateMemory(allTerms[flashcardIndex], button.dataset.memory === 'known');
        flashcardFlipped = false;
        renderFlashcard(true);
        return;
      }
      if (button.hasAttribute('data-quiz-start') || button.hasAttribute('data-quiz-restart')) {
        quizQuestions = buildQuiz();
        quizIndex = 0;
        quizScore = 0;
        quizAnswered = false;
        quizFinished = false;
        renderQuiz();
        return;
      }
      if (button.hasAttribute('data-quiz-answer') && !quizAnswered) {
        const question = quizQuestions[quizIndex];
        question.selectedAnswer = question.answers[Number(button.dataset.quizAnswer)];
        quizAnswered = true;
        if (question.selectedAnswer.toLowerCase() === question.item.vi.trim().toLowerCase()) quizScore += 1;
        renderQuiz();
        return;
      }
      if (button.hasAttribute('data-quiz-next')) {
        if (quizIndex === 9) quizFinished = true;
        else quizIndex += 1;
        quizAnswered = false;
        renderQuiz();
      }
    });

    page.querySelector('[data-flashcard-content]').addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft' && flashcardIndex > 0) {
        flashcardIndex -= 1;
        flashcardFlipped = false;
        renderFlashcard(true);
      } else if (event.key === 'ArrowRight' && flashcardIndex < allTerms.length - 1) {
        flashcardIndex += 1;
        flashcardFlipped = false;
        renderFlashcard(true);
      } else {
        return;
      }
      event.preventDefault();
    });
  };
})();
