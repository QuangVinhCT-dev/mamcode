/* Trang Từ điển thuật ngữ Anh–Việt (tự gom từ các bài học) */
(function () {
  const MC = window.MamCode;

  MC.views = MC.views || {};
  MC.views.glossary = function (container) {
    const esc = MC.utils.escapeHtml;
    const allTerms = MC.glossary.getAllTerms();

    container.innerHTML =
      '<div class="container">' +
        '<h1 class="section-title" style="font-size:28px">Từ điển thuật ngữ Anh–Việt</h1>' +
        '<p class="section-sub">Tự động gom từ toàn bộ bài học để bạn tiện tra cứu thuật ngữ đi làm.</p>' +
        '<div class="search-bar">' +
          '<input class="input" type="search" data-glossary-search placeholder="Tìm thuật ngữ (ví dụ: heading, tag, element...)" />' +
          '<select class="input" style="flex:0 0 180px" data-glossary-course>' +
            '<option value="all">Tất cả khóa</option>' +
            MC.courseOrder.map(function (cid) {
              const c = MC.getCourse(cid);
              return c ? '<option value="' + esc(cid) + '">' + esc(c.shortTitle || c.title) + '</option>' : '';
            }).join('') +
          '</select>' +
        '</div>' +
        '<div class="glossary-list" data-glossary-list></div>' +
      '</div>';

    const input = container.querySelector('[data-glossary-search]');
    const select = container.querySelector('[data-glossary-course]');
    const listEl = container.querySelector('[data-glossary-list]');

    function render() {
      const q = (input.value || '').trim().toLowerCase();
      const cid = select.value;
      const filtered = allTerms.filter(function (item) {
        if (cid !== 'all' && item.courseId !== cid) return false;
        if (!q) return true;
        return item.term.toLowerCase().indexOf(q) !== -1 ||
          item.vi.toLowerCase().indexOf(q) !== -1 ||
          item.desc.toLowerCase().indexOf(q) !== -1;
      });

      if (!filtered.length) {
        listEl.innerHTML = '<div class="empty-state">Chưa tìm thấy thuật ngữ phù hợp.</div>';
        return;
      }

      listEl.innerHTML = filtered.map(function (item) {
        return (
          '<article class="glossary-item">' +
            '<div class="glossary-item__head">' +
              '<span class="glossary-item__term">' + esc(item.term) + '</span>' +
              '<strong>— ' + esc(item.vi) + '</strong>' +
              '<span class="badge">' + esc(item.courseId.toUpperCase()) + '</span>' +
            '</div>' +
            '<div class="muted" style="font-size:13.5px">' + esc(item.desc) + '</div>' +
            '<div style="font-size:12.5px;margin-top:6px"><a href="#/lesson/' + esc(item.lessonId) + '">Gặp ở bài: ' + esc(item.lessonTitle) + '</a></div>' +
          '</article>'
        );
      }).join('');
    }

    input.addEventListener('input', render);
    select.addEventListener('change', render);
    render();
  };
})();
