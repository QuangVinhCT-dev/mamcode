/* Lưu tiến độ học, code nháp, chuỗi ngày học (streak) và xuất/nhập JSON */
(function () {
  const MC = window.MamCode;
  const KEY = 'mamcode_progress_v1';

  function defaultState() {
    return {
      version: 1,
      completed: {},     // { 'html-01': '2026-12-20T...' }
      drafts: {},        // { 'html-01': '<h1>...</h1>' }
      attempts: {},      // { 'html-01': 2 }
      activeDays: [],    // ['2026-12-19', '2026-12-20']
      lastLessonId: null
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      return defaultState();
    }
  }

  const state = loadState();

  function saveState() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      MC.utils.toast('Không thể lưu vào trình duyệt (localStorage bị đầy hoặc bị chặn).', 'error');
    }
  }

  function recordActiveToday() {
    const today = MC.utils.todayKey();
    if (state.activeDays.indexOf(today) === -1) {
      state.activeDays.push(today);
      state.activeDays.sort();
    }
  }

  MC.storage = {
    getState: function () {
      return state;
    },

    isCompleted: function (lessonId) {
      return Boolean(state.completed[lessonId]);
    },

    markCompleted: function (lessonId) {
      if (!state.completed[lessonId]) {
        state.completed[lessonId] = new Date().toISOString();
      }
      recordActiveToday();
      state.lastLessonId = lessonId;
      saveState();
    },

    incrementAttempt: function (lessonId) {
      state.attempts[lessonId] = (state.attempts[lessonId] || 0) + 1;
      saveState();
      return state.attempts[lessonId];
    },

    getAttempts: function (lessonId) {
      return state.attempts[lessonId] || 0;
    },

    saveDraft: function (lessonId, code) {
      state.drafts[lessonId] = code;
      state.lastLessonId = lessonId;
      saveState();
    },

    getDraft: function (lessonId) {
      return Object.prototype.hasOwnProperty.call(state.drafts, lessonId)
        ? state.drafts[lessonId]
        : null;
    },

    clearDraft: function (lessonId) {
      delete state.drafts[lessonId];
      saveState();
    },

    /* Bài đầu tiên của khóa luôn mở; bài sau mở khi bài ngay trước đã hoàn thành */
    isUnlocked: function (lessonId) {
      const lesson = MC.getLesson(lessonId);
      if (!lesson) return false;
      const course = MC.getCourse(lesson.courseId);
      if (!course || !course.lessons) return false;
      const idx = course.lessons.findIndex(function (l) { return l.id === lessonId; });
      if (idx <= 0) return true;
      const prev = course.lessons[idx - 1];
      return this.isCompleted(prev.id) || this.isCompleted(lessonId);
    },

    getCourseProgress: function (courseId) {
      const course = MC.getCourse(courseId);
      if (!course || !course.lessons || !course.lessons.length) {
        return { done: 0, total: 0, percent: 0 };
      }
      const done = course.lessons.filter(function (l) {
        return Boolean(state.completed[l.id]);
      }).length;
      const total = course.lessons.length;
      return {
        done: done,
        total: total,
        percent: Math.round((done / total) * 100)
      };
    },

    getTotalCompleted: function () {
      return Object.keys(state.completed).length;
    },

    /* Tính chuỗi ngày học liên tiếp (streak) tính từ hôm nay hoặc hôm qua */
    getStreak: function () {
      if (!state.activeDays.length) return 0;
      const daySet = new Set(state.activeDays);
      const cursor = new Date();
      cursor.setHours(0, 0, 0, 0);

      const toKey = function (d) {
        return d.getFullYear() + '-' +
          String(d.getMonth() + 1).padStart(2, '0') + '-' +
          String(d.getDate()).padStart(2, '0');
      };

      if (!daySet.has(toKey(cursor))) {
        cursor.setDate(cursor.getDate() - 1);
      }

      let streak = 0;
      while (daySet.has(toKey(cursor))) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      }
      return streak;
    },

    exportData: function () {
      MC.utils.downloadJson('mamcode-progress-' + MC.utils.todayKey() + '.json', state);
      MC.utils.toast('Đã xuất file tiến độ JSON.', 'success');
    },

    importData: function (jsonText) {
      const parsed = JSON.parse(jsonText);
      if (!parsed || typeof parsed !== 'object' || typeof parsed.completed !== 'object') {
        throw new Error('File JSON không đúng định dạng tiến độ của MầmCode.');
      }
      Object.assign(state, defaultState(), parsed);
      saveState();
      MC.utils.toast('Đã nhập tiến độ học tập thành công!', 'success');
    },

    resetAll: function () {
      Object.assign(state, defaultState());
      saveState();
    }
  };
})();
