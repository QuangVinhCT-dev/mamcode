/* Wrapper cho CodeMirror 5 (CDN) kèm fallback textarea nếu mất mạng */
(function () {
  const MC = window.MamCode;
  let cmInstance = null;
  let fallbackEl = null;
  let onChangeHandler = null;
  let onRunHandler = null;

  function resolveMode(lessonType) {
    if (lessonType === 'css') return 'css';
    if (lessonType === 'js') return 'javascript';
    if (lessonType === 'python') return 'python';
    return 'htmlmixed';
  }

  MC.editor = {
    mount: function (container, options) {
      this.destroy();
      const opts = options || {};
      onChangeHandler = opts.onChange || null;
      onRunHandler = opts.onRun || null;
      const mode = resolveMode(opts.lessonType);
      const initialCode = opts.value || '';

      if (typeof window.CodeMirror === 'function') {
        const cmTheme = MC.theme && MC.theme.current === 'dark' ? 'material-darker' : 'default';
        cmInstance = window.CodeMirror(container, {
          value: initialCode,
          mode: mode,
          theme: cmTheme,
          lineNumbers: true,
          tabSize: opts.lessonType === 'python' ? 4 : 2,
          indentWithTabs: false,
          lineWrapping: true,
          autoCloseBrackets: true,
          autoCloseTags: opts.lessonType === 'html',
          extraKeys: {
            'Ctrl-Enter': function () { if (onRunHandler) onRunHandler(); },
            'Cmd-Enter': function () { if (onRunHandler) onRunHandler(); },
            Tab: function (cm) {
              cm.replaceSelection(opts.lessonType === 'python' ? '    ' : '  ', 'end');
            }
          }
        });
        cmInstance.on('change', function () {
          if (onChangeHandler) onChangeHandler(cmInstance.getValue());
        });
        setTimeout(function () { cmInstance.refresh(); }, 40);
      } else {
        fallbackEl = document.createElement('textarea');
        fallbackEl.className = 'editor-fallback';
        fallbackEl.spellcheck = false;
        fallbackEl.value = initialCode;
        fallbackEl.addEventListener('input', function () {
          if (onChangeHandler) onChangeHandler(fallbackEl.value);
        });
        fallbackEl.addEventListener('keydown', function (e) {
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && onRunHandler) {
            e.preventDefault();
            onRunHandler();
          }
        });
        container.appendChild(fallbackEl);
      }
    },

    getValue: function () {
      if (cmInstance) return cmInstance.getValue();
      if (fallbackEl) return fallbackEl.value;
      return '';
    },

    setValue: function (code) {
      if (cmInstance) {
        cmInstance.setValue(code || '');
        cmInstance.focus();
      } else if (fallbackEl) {
        fallbackEl.value = code || '';
      }
    },

    setTheme: function (mode) {
      if (cmInstance) {
        cmInstance.setOption('theme', mode === 'dark' ? 'material-darker' : 'default');
      }
    },

    refresh: function () {
      if (cmInstance) cmInstance.refresh();
    },

    destroy: function () {
      cmInstance = null;
      fallbackEl = null;
    }
  };
})();
