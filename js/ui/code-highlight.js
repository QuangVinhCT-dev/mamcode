(function () {
  const MC = window.MamCode;
  MC.ui = MC.ui || {};

  const tokenPatterns = {
    html: /<!--[\s\S]*?-->|<\/?[a-z][^>]*>|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|[a-z][\w-]*|[^\s]/gi,
    css: /\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[\da-f]{3,8}\b|@\w[\w-]*|\b\d+(?:\.\d+)?(?:%|px|rem|em)?\b|[a-z_-][\w-]*|[^\s]/gi,
    js: /\/\*[\s\S]*?\*\/|\/\/[^\r\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|[a-z_$][\w$]*|[^\s]/gi,
    python: /#[^\r\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|[a-z_]\w*|[^\s]/gi,
    default: /\/\*[\s\S]*?\*\/|\/\/[^\r\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|[a-z_$][\w$]*|[^\s]/gi
  };
  const keywords = {
    js: /\b(?:const|let|var|function|return|if|else|for|while|of|in|new|class|true|false|null|undefined|console|log)\b/,
    python: /\b(?:def|return|if|elif|else|for|while|in|range|print|True|False|None|import|from|as|class)\b/,
    css: /^@(?:media|import|supports|keyframes)\b/i
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[character];
    });
  }

  MC.ui.highlightCode = function (source, language) {
    const code = String(source || '');
    const lang = language === 'javascript' ? 'js' : language;
    const pattern = tokenPatterns[lang] || tokenPatterns.default;
    const keywordPattern = keywords[lang];
    let result = '';
    let cursor = 0;
    let match;

    while ((match = pattern.exec(code))) {
      const token = match[0];
      let tokenClass = '';
      if (/^(?:<!--|\/\*|\/\/)/.test(token) || (lang === 'python' && token.charAt(0) === '#')) {
        tokenClass = 'comment';
      } else if (lang === 'html' && /^<\/?[a-z]/i.test(token)) {
        tokenClass = 'tag';
      } else if (/^(?:"|'|`)/.test(token)) {
        tokenClass = 'string';
      } else if (/^(?:#?[\da-f]{3,8}|[0-9])\b/i.test(token)) {
        tokenClass = 'number';
      } else if (lang === 'css' && /^[a-z_-][\w-]*$/i.test(token) && /^\s*:/.test(code.slice(match.index + token.length))) {
        tokenClass = 'property';
      } else if (keywordPattern && keywordPattern.test(token)) {
        tokenClass = 'keyword';
      } else if (/^[{}()[\];,.<>:+*/=!?&|%-]$/.test(token)) {
        tokenClass = 'operator';
      }

      result += escapeHtml(code.slice(cursor, match.index));
      result += tokenClass
        ? '<span class="code-token code-token--' + tokenClass + '">' + escapeHtml(token) + '</span>'
        : escapeHtml(token);
      cursor = match.index + token.length;
    }

    return result + escapeHtml(code.slice(cursor));
  };
})();
