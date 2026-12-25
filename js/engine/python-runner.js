/* Worker bridge for Python preview and grading. */
(function () {
  var MC = window.MamCode;
  var scriptUrl = document.currentScript && document.currentScript.src;
  var workerUrl = scriptUrl ? new URL('python-worker.js', scriptUrl).href : 'js/engine/python-worker.js';
  var worker = null;
  var pyodideReady = false;
  var queue = [];
  var activeTask = null;
  var nextId = 0;

  function fileProtocolError() {
    return 'Python cần Web Worker và không thể chạy khi mở bằng file://. Hãy mở bằng Live Server, chạy npx serve . hoặc dùng https://quangvinhct-dev.github.io/mamcode/.';
  }

  function createWorker() {
    if (worker) return worker;
    worker = new Worker(workerUrl);
    worker.onmessage = handleMessage;
    worker.onerror = function (event) {
      var message = event && event.message
        ? 'Không thể tải hoặc chạy Pyodide: ' + event.message
        : 'Không thể tải hoặc chạy Pyodide trong Web Worker.';
      failActive(message, false);
    };
    worker.onmessageerror = function () {
      failActive('Không đọc được phản hồi từ Python Worker. Hãy thử chạy lại.', false);
    };
    return worker;
  }

  function emit(task, level, text) {
    if (typeof task.onConsole === 'function') task.onConsole({ level: level, text: text });
  }

  function errorResult(task, message) {
    var result = {
      passed: false,
      results: task.mode === 'grade'
        ? (task.tests || []).map(function (test) {
          return {
            id: test.id,
            label: test.label,
            passed: false,
            errorMessage: message,
            detail: ''
          };
        })
        : [],
      stdout: '',
      stderr: '',
      error: message
    };
    if (task.mode === 'grade' && !result.results.length) {
      result.results.push({
        id: 'python-runner',
        label: 'Engine Python',
        passed: false,
        errorMessage: message,
        detail: ''
      });
    }
    return result;
  }

  function settle(task, result) {
    if (task.timer) clearTimeout(task.timer);
    if (task.loadTimer) clearTimeout(task.loadTimer);
    if (activeTask === task) activeTask = null;
    task.resolve(result);
    pump();
  }

  function terminateWorker() {
    if (worker) worker.terminate();
    worker = null;
    pyodideReady = false;
  }

  function failActive(message, timedOut) {
    if (!activeTask) {
      terminateWorker();
      return;
    }
    var task = activeTask;
    if (timedOut) {
      message = 'Python chạy quá 5 giây và đã bị dừng để tránh vòng lặp vô hạn. Hãy sửa code rồi thử lại.';
    }
    emit(task, 'error', message);
    terminateWorker();
    settle(task, errorResult(task, message));
  }

  function handleMessage(event) {
    var message = event.data || {};
    if (!activeTask || message.id !== activeTask.id) return;
    if (message.type === 'ready') {
      pyodideReady = true;
    } else if (message.type === 'started') {
      if (activeTask.loadTimer) {
        clearTimeout(activeTask.loadTimer);
        activeTask.loadTimer = null;
      }
      activeTask.timer = setTimeout(function () { failActive('', true); }, 5000);
    } else if (message.type === 'log') {
      emit(activeTask, message.payload.level || 'log', message.payload.text || '');
    } else if (message.type === 'done') {
      settle(activeTask, message.payload || errorResult(activeTask, 'Python Worker không trả kết quả.'));
    }
  }

  function pump() {
    if (activeTask || !queue.length) return;
    var task = queue.shift();
    if (window.location.protocol === 'file:') {
      emit(task, 'error', fileProtocolError());
      if (typeof task.onReady === 'function') task.onReady({ error: fileProtocolError() });
      settle(task, errorResult(task, fileProtocolError()));
      return;
    }

    activeTask = task;
    task.id = 'python-' + (++nextId) + '-' + Date.now();
    if (!pyodideReady) emit(task, 'info', 'Đang tải Pyodide lần đầu từ jsDelivr…');
    try {
      createWorker();
      task.loadTimer = setTimeout(function () {
        failActive('Không tải được Pyodide trong thời gian chờ. Hãy kiểm tra kết nối Internet rồi thử lại.', false);
      }, 60000);
      worker.postMessage({
        id: task.id,
        type: task.mode,
        code: task.code,
        tests: task.tests || []
      });
    } catch (error) {
      failActive('Không thể khởi tạo Python Worker: ' + (error && error.message ? error.message : String(error)), false);
    }
  }

  function request(mode, lesson, code, onConsole, onReady) {
    if (window.location.protocol === 'file:') {
      var message = fileProtocolError();
      if (typeof onConsole === 'function') onConsole({ level: 'error', text: message });
      if (typeof onReady === 'function') onReady({ error: message });
      return Promise.resolve(errorResult({ mode: mode, tests: lesson && lesson.tests }, message));
    }
    return new Promise(function (resolve) {
      queue.push({
        mode: mode,
        code: code || '',
        tests: lesson && lesson.tests ? lesson.tests : [],
        onConsole: onConsole,
        onReady: onReady,
        resolve: function (result) {
          if (typeof onReady === 'function' && mode === 'run') onReady(result);
          resolve(result);
        }
      });
      pump();
    });
  }

  MC.pythonRunner = {
    runPreview: function (iframe, lesson, code, onConsole, onReady) {
      return request('run', lesson, code, onConsole, function (result) {
        var output = String(result.stdout || '');
        if (result.stderr) output += (output ? '\n' : '') + result.stderr;
        if (result.error && !output) output = result.error;
        var content = output || 'Chương trình đã chạy nhưng chưa có đầu ra.';
        iframe.srcdoc = '<!doctype html><html lang="vi"><meta charset="utf-8">' +
          '<style>body{font:14px/1.6 system-ui,sans-serif;padding:12px;white-space:pre-wrap;color:#0f172a}' +
          'pre{white-space:pre-wrap;overflow-wrap:anywhere}</style><body><pre>' +
          content.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') +
          '</pre></body></html>';
        if (typeof onReady === 'function') onReady(result);
      });
    },
    grade: function (lesson, code) {
      return request('grade', lesson, code);
    },
    isReady: function () {
      return pyodideReady;
    }
  };
})();
