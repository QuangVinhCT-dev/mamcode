/*
 * Engine chạy và chấm bài HTML / CSS / JS bên trong <iframe sandbox="allow-scripts">.
 * Quan trọng: KHÔNG dùng allow-same-origin. Toàn bộ kết quả console và kết quả chấm bài
 * đều chạy ngay trong iframe rồi gửi ra ngoài bằng window.parent.postMessage.
 */
(function () {
  const MC = window.MamCode;
  let seq = 0;

  /* Chống chuỗi </script> trong code người dùng làm vỡ thẻ script nhúng */
  function safeJsonForScript(obj) {
    return JSON.stringify(obj == null ? null : obj)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026');
  }

  /* Đoạn mã cầu nối + bộ chấm chạy bên trong iframe sandbox */
  function buildBridgeScript(runId, rawCode, tests) {
    return [
      '(function(){',
      'var RUN_ID = ' + safeJsonForScript(runId) + ';',
      'var RAW_CODE = ' + safeJsonForScript(rawCode || '') + ';',
      'var TESTS = ' + safeJsonForScript(tests || []) + ';',
      'var LOGS = [];',
      'function fmt(v){',
      '  if (typeof v === "string") return v;',
      '  try { return JSON.stringify(v); } catch(e) { return String(v); }',
      '}',
      'function send(type, payload){',
      '  try { window.parent.postMessage({ source: "mamcode-sandbox", runId: RUN_ID, type: type, payload: payload }, "*"); } catch(e) {}',
      '}',
      '["log","warn","error","info"].forEach(function(level){',
      '  var orig = console[level];',
      '  console[level] = function(){',
      '    var args = Array.prototype.slice.call(arguments).map(fmt).join(" ");',
      '    LOGS.push({ level: level, text: args });',
      '    send("console", { level: level, text: args });',
      '    if (orig) orig.apply(console, arguments);',
      '  };',
      '});',
      'window.addEventListener("error", function(ev){',
      '  var msg = ev.message || "Runtime error";',
      '  LOGS.push({ level: "error", text: msg });',
      '  send("console", { level: "error", text: msg });',
      '});',
      'window.addEventListener("unhandledrejection", function(ev){',
      '  var msg = "Unhandled Promise Rejection: " + fmt(ev.reason);',
      '  LOGS.push({ level: "error", text: msg });',
      '  send("console", { level: "error", text: msg });',
      '});',
      'function createMemoryStorage(){',
      '  var values = Object.create(null);',
      '  return {',
      '    getItem: function(key){',
      '      var name = String(key);',
      '      return Object.prototype.hasOwnProperty.call(values, name) ? values[name] : null;',
      '    },',
      '    setItem: function(key, value){ values[String(key)] = String(value); },',
      '    removeItem: function(key){ delete values[String(key)]; },',
      '    clear: function(){ values = Object.create(null); },',
      '    key: function(index){',
      '      var keys = Object.keys(values);',
      '      return keys[index] === undefined ? null : keys[index];',
      '    },',
      '    get length(){ return Object.keys(values).length; }',
      '  };',
      '}',
      'try {',
      '  window.localStorage;',
      '} catch(err) {',
      '  if (!err || err.name !== "SecurityError") throw err;',
      '  Object.defineProperty(window, "localStorage", { configurable: true, value: createMemoryStorage() });',
      '}',
      /* Loại bỏ comment HTML và nội dung script/style trước khi phân tích thẻ */
      'function stripNonMarkup(src){',
      '  return String(src || "")',
      '    .replace(/<!--[\\s\\S]*?-->/g, "")',
      '    .replace(/<script\\b[^>]*>[\\s\\S]*?<\\/script\\s*>/gi, "")',
      '    .replace(/<style\\b[^>]*>[\\s\\S]*?<\\/style\\s*>/gi, "");',
      '}',
      /* Kiểm tra đóng/mở thẻ theo kiểu ngăn xếp (stack), không phân biệt hoa/thường, cho phép thuộc tính & xuống dòng */
      'function checkBalancedTag(src, tagName){',
      '  var clean = stripNonMarkup(src);',
      '  var tag = String(tagName || "").toLowerCase();',
      '  var escTag = tag.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&");',
      '  var tagRe = new RegExp("<\\\\s*(\\\\/?)\\\\s*" + escTag + "(?=\\\\s|\\\\/?>)(?:\\\\s+(?:\\"[^\\"]*\\"|\'[^\']*\'|[^>\\"\'])*)?\\\\s*(\\\\/?)\\\\s*>", "gi");',
      '  var stack = [];',
      '  var totalOpens = 0;',
      '  var m;',
      '  while ((m = tagRe.exec(clean)) !== null) {',
      '    var isClose = m[1] === "/";',
      '    var isSelfClose = m[2] === "/";',
      '    if (isClose) {',
      '      if (stack.length === 0) {',
      '        return { ok: false, reason: "extra-close", msg: "Bạn có thẻ </" + tag + "> thừa" };',
      '      }',
      '      stack.pop();',
      '    } else if (isSelfClose) {',
      '      totalOpens += 1;',
      '    } else {',
      '      totalOpens += 1;',
      '      stack.push(tag);',
      '    }',
      '  }',
      '  if (totalOpens === 0) {',
      '    return { ok: false, reason: "missing-open", msg: "Bạn chưa mở thẻ <" + tag + ">." };',
      '  }',
      '  if (stack.length > 0) {',
      '    return { ok: false, reason: "unclosed", msg: "Bạn chưa đóng thẻ </" + tag + ">." };',
      '  }',
      '  return { ok: true, reason: "ok", msg: "" };',
      '}',
      /* Hàm chạy từng bài test ngay trong DOM sandbox */
      'async function evalTest(t){',
      '  var ok = false;',
      '  var customErr = "";',
      '  var detail = "";',
      '  try {',
      '    if (t.type === "dom-exists") {',
      '      var els = document.querySelectorAll(t.selector);',
      '      ok = els.length > 0;',
      '      if (ok && t.textIncludes) {',
      '        var needle = String(t.textIncludes).toLowerCase();',
      '        ok = Array.prototype.some.call(els, function(el){ return (el.textContent || "").toLowerCase().indexOf(needle) !== -1; });',
      '      }',
      '    } else if (t.type === "dom-nonempty") {',
      '      var list = document.querySelectorAll(t.selector);',
      '      ok = list.length > 0 && Array.prototype.some.call(list, function(el){ return (el.textContent || "").trim().length >= (t.minLen || 1); });',
      '    } else if (t.type === "dom-count") {',
      '      var c = document.querySelectorAll(t.selector).length;',
      '      ok = c >= (t.min != null ? t.min : 1) && (t.max == null || c <= t.max);',
      '    } else if (t.type === "dom-attr") {',
      '      var found = document.querySelectorAll(t.selector);',
      '      ok = Array.prototype.some.call(found, function(el){',
      '        if (!el.hasAttribute(t.attr)) return false;',
      '        var val = el.getAttribute(t.attr) || "";',
      '        if (t.nonEmpty && !val.trim()) return false;',
      '        if (t.valueEquals != null && val !== t.valueEquals) return false;',
      '        if (t.valueIncludes != null && val.indexOf(t.valueIncludes) === -1) return false;',
      '        return true;',
      '      });',
      '    } else if (t.type === "html-closed-tag") {',
      '      var check = checkBalancedTag(RAW_CODE, t.tag);',
      '      ok = check.ok;',
      '      if (!ok) {',
      '        customErr = check.reason === "extra-close" ? check.msg : (t.errorMessage || check.msg);',
      '      }',
      '    } else if (t.type === "html-includes") {',
      '      ok = RAW_CODE.toLowerCase().indexOf(String(t.text || "").toLowerCase()) !== -1;',
      '    } else if (t.type === "css-prop") {',
      '      var node = document.querySelector(t.selector);',
      '      if (node) {',
      '        var val = getComputedStyle(node).getPropertyValue(t.prop).trim().toLowerCase();',
      '        ok = t.expected ? val.indexOf(String(t.expected).toLowerCase()) !== -1 : val.length > 0;',
      '        if (!ok) detail = "Thực tế: " + (val || "(rỗng)") + " | Kỳ vọng: " + (t.expected || "(khác rỗng)");',
      '      } else {',
      '        detail = "Không tìm thấy selector: " + t.selector;',
      '      }',
      '    } else if (t.type === "console-includes") {',
      '      var target = String(t.text || "").toLowerCase();',
      '      ok = LOGS.some(function(l){ return l.text.toLowerCase().indexOf(target) !== -1; });',
      '    } else if (t.type === "js-check") {',
      '      var fn = new Function("document", "window", "logs", "code", t.code);',
      '      ok = Boolean(await fn(document, window, LOGS, RAW_CODE));',
      '    }',
      '  } catch (err) {',
      '    ok = false;',
      '    if (t.type === "css-prop") detail = "Không thể đọc kiểu đã tính: " + (err && err.message ? err.message : String(err));',
      '  }',
      '  return { id: t.id, label: t.label, passed: ok, errorMessage: ok ? "" : (customErr || t.errorMessage || "Chưa đạt yêu cầu này."), detail: ok ? "" : detail };',
      '}',
      'if (TESTS && TESTS.length) {',
      '  window.addEventListener("load", function(){',
      '    setTimeout(function(){',
      '      void (document.documentElement && document.documentElement.offsetHeight);',
      '      if (document.body) void document.body.getBoundingClientRect();',
      '      Promise.all(TESTS.map(evalTest)).then(function(results){',
      '        send("test-results", results);',
      '      });',
      '    }, 60);',
      '  });',
      '} else {',
      '  window.addEventListener("load", function(){',
      '    var bodyText = (document.body && document.body.textContent || "").trim();',
      '    send("preview-ready", { hasVisibleContent: bodyText.length > 0 || Boolean(document.querySelector("img,svg,canvas,input,button,video,audio,table,hr")) });',
      '  });',
      '}',
      '})();'
    ].join('\n');
  }

  /* Ghép tài liệu HTML hoàn chỉnh tùy theo loại bài (html / css / js) */
  function buildSrcdoc(lesson, code, runId, tests) {
    const bridge = '<script>' + buildBridgeScript(runId, code, tests) + '<\/script>';
    const type = lesson ? lesson.type : 'html';
    const extra = (lesson && lesson.extraFiles) || {};

    if (type === 'css') {
      const htmlBody = extra.html || '<div>Hello</div>';
      return '<!doctype html><html lang="vi"><head><meta charset="utf-8">' +
        '<style>' + code + '</style>' + bridge +
        '</head><body>' + htmlBody + '</body></html>';
    }

    if (type === 'js') {
      const htmlBody = extra.html || '';
      const cssBody = extra.css || '';
      return '<!doctype html><html lang="vi"><head><meta charset="utf-8">' +
        '<style>' + cssBody + '</style>' + bridge +
        '</head><body>' + htmlBody + '<script>' + code + '<\/script></body></html>';
    }

    // Bài HTML (hoặc project web)
    if (/<html[\s>]/i.test(code)) {
      if (/<head[\s>]/i.test(code)) {
        return code.replace(/<head([^>]*)>/i, '<head$1>' + bridge);
      }
      return bridge + code;
    }

    return '<!doctype html><html lang="vi"><head><meta charset="utf-8">' +
      '<style>body{font-family:system-ui,sans-serif;padding:14px;line-height:1.5;color:#0f172a;}</style>' +
      bridge + '</head><body>' + code + '</body></html>';
  }

  MC.webRunner = {
    /* Chạy code trong iframe hiển thị trên màn hình (chỉ xem trước + bắt console, KHÔNG chấm điểm) */
    runPreview: function (iframe, lesson, code, onConsole, onReady) {
      seq += 1;
      const runId = 'preview-' + seq + '-' + Date.now();
      iframe.setAttribute('sandbox', 'allow-scripts');

      if (this._previewListener) {
        window.removeEventListener('message', this._previewListener);
      }
      this._previewListener = function (ev) {
        const d = ev.data;
        if (!d || d.source !== 'mamcode-sandbox' || d.runId !== runId) return;
        if (d.type === 'console' && typeof onConsole === 'function') {
          onConsole(d.payload);
        } else if (d.type === 'preview-ready' && typeof onReady === 'function') {
          onReady(d.payload || {});
        }
      };
      window.addEventListener('message', this._previewListener);

      // Gán trực tiếp srcdoc (tránh xóa-rồi-gán đồng bộ gây trắng khung trên chế độ tab mobile)
      const html = buildSrcdoc(lesson, code, runId, []);
      iframe.srcdoc = html;
    },

    /* Chấm bài bằng cách chạy test ngay bên trong một iframe sandbox ẩn/tách biệt */
    grade: function (lesson, code, options) {
      const opts = options || {};
      const tests = lesson.tests || [];
      const configuredWidth = opts.viewportWidth != null
        ? opts.viewportWidth
        : (lesson && lesson.viewportWidth != null ? lesson.viewportWidth : 1280);
      const viewportWidth = Number(configuredWidth);
      if (!Number.isFinite(viewportWidth) || viewportWidth <= 0) {
        throw new RangeError('viewportWidth must be a positive number.');
      }
      seq += 1;
      const runId = 'grade-' + seq + '-' + Date.now();

      return new Promise(function (resolve) {
        const iframe = document.createElement('iframe');
        iframe.setAttribute('sandbox', 'allow-scripts');
        iframe.style.position = 'fixed';
        iframe.style.left = '0';
        iframe.style.top = '0';
        iframe.style.width = viewportWidth + 'px';
        iframe.style.height = '800px';
        iframe.style.opacity = '0';
        iframe.style.pointerEvents = 'none';
        iframe.style.zIndex = '-1';
        iframe.style.border = '0';
        iframe.setAttribute('aria-hidden', 'true');

        let settled = false;
        const timer = setTimeout(function () {
          cleanup();
          resolve({
            passed: false,
            results: tests.map(function (t) {
              return { id: t.id, label: t.label, passed: false, errorMessage: 'Quá thời gian chạy kiểm tra. Hãy kiểm tra xem có vòng lặp vô hạn không.' };
            }),
            consoleLogs: logs
          });
        }, opts.timeoutMs || 4000);

        const logs = [];

        function onMessage(ev) {
          const d = ev.data;
          if (!d || d.source !== 'mamcode-sandbox' || d.runId !== runId) return;
          if (d.type === 'console') {
            logs.push(d.payload);
          } else if (d.type === 'test-results') {
            const results = Array.isArray(d.payload) ? d.payload : [];
            const allPass = results.length > 0 && results.every(function (r) { return r.passed; });
            cleanup();
            resolve({ passed: allPass, results: results, consoleLogs: logs });
          }
        }

        function cleanup() {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          window.removeEventListener('message', onMessage);
          if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
        }

        window.addEventListener('message', onMessage);
        iframe.srcdoc = buildSrcdoc(lesson, code, runId, tests);
        document.body.appendChild(iframe);
      });
    }
  };
})();
