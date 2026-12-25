/* Khóa CSS — Chương 2: Box model */
window.MamCode.registerLessons('css', [
  {
    id: 'css-07',
    chapterId: 'css-ch02',
    chapterTitle: 'Chương 2: Box model',
    title: 'Tạo khoảng đệm bằng padding',
    type: 'css',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p><strong>Padding (vùng đệm)</strong> tạo khoảng trống giữa nội dung và đường viền. Có thể đặt riêng từng cạnh để kiểm soát bố cục chính xác.</p>' +
      '<p>Khung HTML có sẵn: <code>&lt;div class="the-thong-bao"&gt;Lịch khai giảng&lt;/div&gt;</code>. Thêm khoảng đệm phía trên và bên trái để chữ không sát mép.</p>',
    examples: [{ label: 'Đệm thông báo khai giảng', code: '.the-thong-bao {\n  padding-top: 12px;\n  padding-left: 24px;\n}' }],
    requirements: ['Đặt padding phía trên 12px', 'Đặt padding bên trái 24px'],
    starterCode: '/* Tạo khoảng trống bên trong thẻ thông báo */\n',
    extraFiles: { html: '<div class="the-thong-bao">Lịch khai giảng lớp Frontend</div>' },
    tests: [
      { id: 'css-07-t1', label: 'Đệm phía trên là 12px', type: 'css-prop', selector: '.the-thong-bao', prop: 'padding-top', expected: '12px', errorMessage: 'Đặt padding-top thành 12px.' },
      { id: 'css-07-t2', label: 'Đệm bên trái là 24px', type: 'css-prop', selector: '.the-thong-bao', prop: 'padding-left', expected: '24px', errorMessage: 'Đặt padding-left thành 24px.' }
    ],
    hints: ['Gợi ý 1: Tạo selector .the-thong-bao.', 'Gợi ý 2: Khai báo padding-top: 12px và padding-left: 24px.'],
    solution: '.the-thong-bao {\n  padding-top: 12px;\n  padding-left: 24px;\n}\n',
    glossaryTerms: [
      { term: 'padding', vi: 'Vùng đệm', desc: 'Khoảng trống nằm giữa nội dung phần tử và đường viền.' },
      { term: 'box model', vi: 'Mô hình hộp', desc: 'Cách trình duyệt tính nội dung, padding, border và margin của phần tử.' }
    ]
  },
  {
    id: 'css-08',
    chapterId: 'css-ch02',
    chapterTitle: 'Chương 2: Box model',
    title: 'Tạo khoảng cách và căn giữa bằng margin',
    type: 'css',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p><strong>Margin (lề ngoài)</strong> tạo khoảng cách bên ngoài đường viền. Với phần tử khối có chiều rộng nhỏ hơn vùng cha, <code>margin: 0 auto</code> căn giữa theo chiều ngang.</p>' +
      '<p>Khung HTML có sẵn: <code>.khung</code> rộng 600px chứa <code>.noi-dung</code> rộng 400px. Hãy căn phần nội dung vào giữa khung.</p>',
    examples: [{ label: 'Căn giữa khu vực giới thiệu', code: '.noi-dung {\n  margin: 0 auto;\n}' }],
    requirements: ['Chọn phần tử .noi-dung', 'Dùng margin tự động hai bên để căn giữa'],
    starterCode: '/* Căn giữa phần giới thiệu trong khung */\n',
    extraFiles: { html: '<div class="khung" style="width: 600px;"><div class="noi-dung" style="width: 400px;">Lớp học buổi tối</div></div>' },
    tests: [
      { id: 'css-08-t1', label: 'Lề trái tự tính thành 100px', type: 'js-check', code: 'var node = document.querySelector(".noi-dung"); var parent = node && node.parentElement; if (!node || !parent) return false; var nodeRect = node.getBoundingClientRect(); var parentRect = parent.getBoundingClientRect(); var parentStyle = getComputedStyle(parent); var parentBorderLeft = parseFloat(parentStyle.borderLeftWidth) || 0; var parentBorderRight = parseFloat(parentStyle.borderRightWidth) || 0; var leftGap = nodeRect.left - parentRect.left - parentBorderLeft; var rightGap = parentRect.right - parentBorderRight - nodeRect.right; var css = code.replace(/\\/\\*[\\s\\S]*?\\*\\//g, ""); var hasAutoMargin = /\\bmargin\\s*:[^;{}]*\\bauto\\b/i.test(css) || (/\\bmargin-left\\s*:\\s*auto\\b/i.test(css) && /\\bmargin-right\\s*:\\s*auto\\b/i.test(css)); return hasAutoMargin && Math.abs(leftGap - 100) <= 2 && Math.abs(rightGap - 100) <= 2 && Math.abs(leftGap - rightGap) <= 2;', errorMessage: 'Dùng margin: 0 auto để căn phần rộng 400px giữa khung rộng 600px.' }
    ],
    hints: ['Gợi ý 1: Chiều rộng phần nội dung đã có sẵn là 400px.', 'Gợi ý 2: Khai báo margin: 0 auto để chia đều khoảng trống hai bên.'],
    solution: '.noi-dung {\n  margin: 0 auto;\n}\n',
    glossaryTerms: [
      { term: 'margin', vi: 'Lề ngoài', desc: 'Khoảng trống bên ngoài đường viền của phần tử.' },
      { term: 'auto margin', vi: 'Lề tự động', desc: 'Giá trị auto giúp trình duyệt chia khoảng trống còn lại, thường dùng để căn giữa.' }
    ]
  },
  {
    id: 'css-09',
    chapterId: 'css-ch02',
    chapterTitle: 'Chương 2: Box model',
    title: 'Thêm đường viền và bo góc',
    type: 'css',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p><strong>Border (đường viền)</strong> bao quanh padding và nội dung. Có thể đặt độ dày, kiểu và màu; <strong>border-radius</strong> làm mềm các góc.</p>' +
      '<p>Khung HTML có sẵn: <code>&lt;article class="mon-an"&gt;Cà phê sữa đá&lt;/article&gt;</code>. Hãy tạo viền 2px và bo góc 12px cho thẻ món.</p>',
    examples: [{ label: 'Thẻ món có viền mềm', code: '.mon-an {\n  border: 2px solid rgb(108, 117, 125);\n  border-radius: 12px;\n}' }],
    requirements: ['Tạo viền liền dày 2px', 'Bo góc trên bên trái 12px'],
    starterCode: '/* Tạo đường viền và bo góc cho thẻ món */\n',
    extraFiles: { html: '<article class="mon-an">Cà phê sữa đá</article>' },
    tests: [
      { id: 'css-09-t1', label: 'Viền trên dày 2px', type: 'js-check', code: 'var node = document.querySelector(".mon-an"); if (!node) return false; var cs = getComputedStyle(node); return cs.borderTopStyle === "solid" && Math.abs(parseFloat(cs.borderTopWidth) - 2) <= 0.6;', errorMessage: 'Thẻ món cần có viền trên kiểu solid, dày xấp xỉ 2px.' },
      { id: 'css-09-t2', label: 'Góc trên trái bo 12px', type: 'css-prop', selector: '.mon-an', prop: 'border-top-left-radius', expected: '12px', errorMessage: 'Bo góc trên bên trái 12px bằng border-radius.' }
    ],
    hints: ['Gợi ý 1: Border cần có độ dày, kiểu solid và màu.', 'Gợi ý 2: Đặt border-radius: 12px để bo đều các góc.'],
    solution: '.mon-an {\n  border: 2px solid rgb(108, 117, 125);\n  border-radius: 12px;\n}\n',
    glossaryTerms: [
      { term: 'border', vi: 'Đường viền', desc: 'Đường bao quanh vùng đệm và nội dung của phần tử.' },
      { term: 'border radius', vi: 'Độ bo góc', desc: 'Bán kính làm tròn góc của đường viền.' }
    ]
  },
  {
    id: 'css-10',
    chapterId: 'css-ch02',
    chapterTitle: 'Chương 2: Box model',
    title: 'Tính kích thước dễ đoán với border-box',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory:
      '<p>Mặc định, <code>width</code> chỉ tính vùng nội dung; padding và border làm hộp rộng thêm. Với <code>box-sizing: border-box</code>, width đã gồm cả padding và border nên dễ kiểm soát kích thước.</p>' +
      '<p>Khung HTML có sẵn: <code>&lt;input class="o-nhap"&gt;</code>. Hãy giữ tổng chiều rộng hộp ở 240px dù có đệm và viền.</p>',
    examples: [{ label: 'Ô nhập có kích thước cố định', code: '.o-nhap {\n  box-sizing: border-box;\n  width: 240px;\n  padding-left: 16px;\n  border-left: 2px solid rgb(108, 117, 125);\n}' }],
    requirements: ['Đặt box-sizing thành border-box', 'Đặt width thành 240px và có padding'],
    starterCode: '/* Giữ tổng kích thước ô nhập đúng theo width */\n',
    extraFiles: { html: '<input class="o-nhap" aria-label="Từ khóa tìm việc">' },
    tests: [
      { id: 'css-10-t1', label: 'Ô nhập dùng border-box', type: 'css-prop', selector: '.o-nhap', prop: 'box-sizing', expected: 'border-box', errorMessage: 'Đặt box-sizing: border-box cho ô nhập.' },
      { id: 'css-10-t2', label: 'Tổng chiều rộng là 240px', type: 'css-prop', selector: '.o-nhap', prop: 'width', expected: '240px', errorMessage: 'Giữ width của toàn bộ ô nhập ở 240px.' }
    ],
    hints: ['Gợi ý 1: box-sizing là thuộc tính quyết định cách tính width.', 'Gợi ý 2: Kết hợp box-sizing: border-box với width: 240px.'],
    solution: '.o-nhap {\n  box-sizing: border-box;\n  width: 240px;\n  padding-left: 16px;\n  border-left: 2px solid rgb(108, 117, 125);\n}\n',
    glossaryTerms: [
      { term: 'box-sizing', vi: 'Cách tính kích thước hộp', desc: 'Thuộc tính xác định width và height có bao gồm padding, border hay không.' },
      { term: 'border-box', vi: 'Hộp gồm cả viền', desc: 'Cách tính trong đó kích thước khai báo bao gồm nội dung, padding và border.' }
    ]
  },
  {
    id: 'css-11',
    chapterId: 'css-ch02',
    chapterTitle: 'Chương 2: Box model',
    title: 'Tổng kết Chương 2: Card quán cà phê',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 8,
    isChapterSummary: true,
    theory:
      '<p>Bài tổng kết dựng một card giới thiệu món mới cho quán cà phê. Kết hợp padding, margin, border, bo góc và <code>border-box</code> để kích thước không bị cộng ngoài dự kiến.</p>' +
      '<p>Khung HTML có sẵn: <code>.khung-menu</code> rộng 600px chứa <code>&lt;article class="card-ca-phe"&gt;...&lt;/article&gt;</code>.</p>',
    examples: [{ label: 'Card món mới cân đối', code: '.card-ca-phe { box-sizing: border-box; width: 320px; padding: 24px; margin: 0 auto; border: 2px solid rgb(121, 85, 72); border-radius: 16px; }' }],
    requirements: ['Giữ tổng chiều rộng card ở 320px bằng border-box', 'Tạo padding 24px và viền 2px', 'Bo góc 16px và căn giữa card trong khung'],
    starterCode: '/* Hoàn thiện card món mới trong menu */\n',
    extraFiles: { html: '<div class="khung-menu" style="width: 600px;"><article class="card-ca-phe"><h2>Cà phê muối</h2><p>Món mới của quán tuần này.</p></article></div>' },
    tests: [
      { id: 'css-11-t1', label: 'Card có tổng chiều rộng 320px', type: 'css-prop', selector: '.card-ca-phe', prop: 'width', expected: '320px', errorMessage: 'Đặt width 320px và dùng border-box để gồm cả đệm, viền.' },
      { id: 'css-11-t2', label: 'Card có padding trái 24px', type: 'css-prop', selector: '.card-ca-phe', prop: 'padding-left', expected: '24px', errorMessage: 'Tạo khoảng đệm bên trong card 24px.' },
      { id: 'css-11-t3', label: 'Card căn giữa trong khung', type: 'js-check', code: 'var node = document.querySelector(".card-ca-phe"); var parent = node && node.parentElement; if (!node || !parent) return false; var nodeRect = node.getBoundingClientRect(); var parentRect = parent.getBoundingClientRect(); var parentStyle = getComputedStyle(parent); var parentBorderLeft = parseFloat(parentStyle.borderLeftWidth) || 0; var parentBorderRight = parseFloat(parentStyle.borderRightWidth) || 0; var leftGap = nodeRect.left - parentRect.left - parentBorderLeft; var rightGap = parentRect.right - parentBorderRight - nodeRect.right; var css = code.replace(/\\/\\*[\\s\\S]*?\\*\\//g, ""); var hasAutoMargin = /\\bmargin\\s*:[^;{}]*\\bauto\\b/i.test(css) || (/\\bmargin-left\\s*:\\s*auto\\b/i.test(css) && /\\bmargin-right\\s*:\\s*auto\\b/i.test(css)); return hasAutoMargin && Math.abs(leftGap - 140) <= 2 && Math.abs(rightGap - 140) <= 2 && Math.abs(leftGap - rightGap) <= 2;', errorMessage: 'Dùng margin: 0 auto để căn card 320px giữa khung 600px.' },
      { id: 'css-11-t4', label: 'Góc card bo 16px', type: 'css-prop', selector: '.card-ca-phe', prop: 'border-top-left-radius', expected: '16px', errorMessage: 'Bo góc card 16px.' }
    ],
    hints: ['Gợi ý 1: Bắt đầu bằng box-sizing: border-box và width: 320px.', 'Gợi ý 2: Thêm padding, border, border-radius rồi dùng margin: 0 auto.'],
    solution: '.card-ca-phe {\n  box-sizing: border-box;\n  width: 320px;\n  padding: 24px;\n  margin: 0 auto;\n  border: 2px solid rgb(121, 85, 72);\n  border-radius: 16px;\n}\n',
    glossaryTerms: [
      { term: 'content box', vi: 'Hộp nội dung', desc: 'Phần nội dung bên trong padding và border.' },
      { term: 'margin collapse', vi: 'Gộp lề', desc: 'Một số lề dọc liền kề có thể gộp thành một khoảng cách duy nhất.' }
    ],
    englishReading: [
      { phrase: 'The box model', explanation: 'Cụm từ trong tài liệu MDN nói về nội dung, padding, border và margin của một phần tử.' },
      { phrase: 'box-sizing: border-box', explanation: 'Cách tính để width và height đã bao gồm padding cùng border.' }
    ]
  }
]);
