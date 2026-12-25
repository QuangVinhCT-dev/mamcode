/*
 * Pyodide 0.27.7 is loaded from jsDelivr. Pyodide's default MEMFS is kept
 * in memory, so Python open() works without mounting a host filesystem.
 */
var PYODIDE_VERSION = '0.27.7';
var pyodideInstance = null;
var pyodideLoading = null;
var activeStdout = '';
var activeStderr = '';
var activeId = null;

function send(type, payload, id) {
  self.postMessage({ type: type, payload: payload, id: id });
}

function loadPyodide() {
  if (pyodideInstance) return Promise.resolve(pyodideInstance);
  if (pyodideLoading) return pyodideLoading;

  pyodideLoading = new Promise(function (resolve, reject) {
    try {
      importScripts('https://cdn.jsdelivr.net/pyodide/v' + PYODIDE_VERSION + '/full/pyodide.js');
      if (typeof self.loadPyodide !== 'function') {
        throw new Error('CDN không cung cấp bộ chạy Pyodide.');
      }
      self.loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v' + PYODIDE_VERSION + '/full/'
      }).then(function (instance) {
        pyodideInstance = instance;
        resolve(instance);
      }, reject);
    } catch (error) {
      reject(error);
    }
  }).catch(function (error) {
    pyodideLoading = null;
    throw new Error(
      'Không tải được Pyodide từ jsDelivr. Hãy kiểm tra kết nối Internet hoặc thử lại. ' +
      (error && error.message ? error.message : String(error))
    );
  });
  return pyodideLoading;
}

function writeLog(level, text) {
  if (!text) return;
  var value = String(text);
  if (level === 'log') activeStdout += value;
  if (level === 'error') activeStderr += value;
  send('log', { level: level, text: value }, activeId);
}

function captureOutput(pyodide) {
  activeStdout = '';
  activeStderr = '';
  pyodide.setStdout({
    batched: function (text) { writeLog('log', text); }
  });
  pyodide.setStderr({
    batched: function (text) { writeLog('error', text); }
  });
}

function makeNamespace(pyodide) {
  var namespace = pyodide.runPython('dict()');
  namespace.set('__name__', '__main__');
  return namespace;
}

function testResult(test, passed, detail) {
  return {
    id: test.id,
    label: test.label,
    passed: Boolean(passed),
    errorMessage: passed ? '' : (test.errorMessage || 'Chưa đạt yêu cầu này.'),
    detail: passed ? '' : (detail || '')
  };
}

function evaluateTest(pyodide, test, namespace, learnerCode, stdout, stderr) {
  try {
    if (test.type === 'py-stdout-includes') {
      var expected = String(test.text || '');
      var actual = String(stdout || '');
      if (test.caseSensitive !== true) {
        expected = expected.toLowerCase();
        actual = actual.toLowerCase();
      }
      return testResult(test, actual.indexOf(expected) !== -1);
    }

    if (test.type === 'py-code-includes') {
      var source = String(learnerCode || '');
      var found = false;
      if (test.text != null) {
        found = source.indexOf(String(test.text)) !== -1;
      } else if (test.pattern != null) {
        found = new RegExp(String(test.pattern)).test(source);
      }
      return testResult(test, found);
    }

    if (test.type === 'py-check') {
      var scope = pyodide.runPython('dict()');
      var value = null;
      try {
        scope.set('stdout', pyodide.toPy(String(stdout || '')));
        scope.set('stderr', pyodide.toPy(String(stderr || '')));
        scope.set('ns', namespace);
        scope.set('code', pyodide.toPy(String(learnerCode || '')));
        var lines = String(test.code || '').split('\n');
        var body = lines.map(function (line) { return '        ' + line; }).join('\n');
        var sourceCode = [
          'def __mamcode_check(stdout, stderr, ns, code):',
          '    try:',
          body || '        return False',
          '    except Exception:',
          '        return False',
          '__mamcode_check(stdout, stderr, ns, code)'
        ].join('\n');
        value = pyodide.runPython(sourceCode, { globals: scope, locals: scope });
        return testResult(test, Boolean(value));
      } finally {
        if (value && typeof value.destroy === 'function') value.destroy();
        scope.destroy();
      }
    }

    return testResult(test, false, 'Loại test Python chưa được hỗ trợ.');
  } catch (error) {
    return testResult(test, false, error && error.message ? error.message : String(error));
  }
}

function execute(message) {
  var code = String(message.code || '');
  var tests = Array.isArray(message.tests) ? message.tests : [];
  var pyodide;
  var namespace;
  activeId = message.id;

  return loadPyodide().then(function (instance) {
    pyodide = instance;
    send('ready', {}, message.id);
    captureOutput(pyodide);
    namespace = makeNamespace(pyodide);
    send('started', {}, message.id);
    try {
      pyodide.runPython(code, { globals: namespace, locals: namespace });
    } catch (error) {
      var runtimeMessage = error && error.message ? error.message : String(error);
      writeLog('error', runtimeMessage);
      var failedResults = tests.map(function (test) {
        return testResult(test, false, 'Lỗi khi chạy Python: ' + runtimeMessage);
      });
      return {
        passed: false,
        results: failedResults,
        stdout: activeStdout,
        stderr: activeStderr,
        error: runtimeMessage
      };
    }

    var learnerStdout = activeStdout;
    var learnerStderr = activeStderr;
    var results = tests.map(function (test) {
      return evaluateTest(pyodide, test, namespace, code, learnerStdout, learnerStderr);
    });
    return {
      passed: results.length > 0 && results.every(function (result) { return result.passed; }),
      results: results,
      stdout: learnerStdout,
      stderr: learnerStderr,
      error: ''
    };
  }).then(function (result) {
    send('done', result, message.id);
  }, function (error) {
    var messageText = error && error.message ? error.message : String(error);
    writeLog('error', messageText);
    send('done', {
      passed: false,
      results: tests.map(function (test) { return testResult(test, false, messageText); }),
      stdout: activeStdout || '',
      stderr: activeStderr || '',
      error: messageText
    }, message.id);
  }).then(function () {
    if (namespace) namespace.destroy();
    namespace = null;
  });
}

self.onmessage = function (event) {
  var message = event.data || {};
  if (message.type !== 'run' && message.type !== 'grade') return;
  execute(message);
};
