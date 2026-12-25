/* Khóa HTML — Chương 1: Những thẻ HTML đầu tiên (6 bài, kèm bài tổng kết chương) */
window.MamCode.registerLessons('html', [
  {
    id: 'html-01',
    chapterId: 'html-ch01',
    chapterTitle: 'Chương 1: Những thẻ HTML đầu tiên',
    title: 'Tiêu đề đầu tiên với thẻ <h1>',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    theory:
      '<p><strong>HTML</strong> là bộ khung của mọi trang web. Mọi nội dung hiển thị đều nằm trong các <strong>phần tử HTML (HTML element)</strong> được tạo bởi cặp thẻ mở và thẻ đóng.</p>' +
      '<p>Thẻ <code>&lt;h1&gt;</code> dùng cho tiêu đề chính quan trọng nhất của trang — giống như tên quán phở in lớn nhất trên biển hiệu.</p>',
    examples: [{ label: 'Ví dụ biển hiệu quán ăn', code: '<h1>Phở Bò Hà Nội</h1>' }],
    requirements: [
      'Tạo một thẻ tiêu đề <code>&lt;h1&gt;</code> có nội dung chứa chữ <strong>"Xin chào"</strong>',
      'Đảm bảo đã đóng đúng thẻ <code>&lt;/h1&gt;</code>'
    ],
    starterCode: '<!-- Viết code HTML của bạn ở đây -->\n<h1></h1>\n',
    tests: [
      { id: 'html-01-t1', label: 'Có thẻ <h1> chứa "Xin chào"', type: 'dom-exists', selector: 'h1', textIncludes: 'Xin chào', errorMessage: 'Bạn chưa đặt chữ "Xin chào" bên trong thẻ <h1>. Hãy kiểm tra lại chính tả nhé!' },
      { id: 'html-01-t2', label: 'Đóng đúng thẻ </h1>', type: 'html-closed-tag', tag: 'h1', errorMessage: 'Bạn chưa đóng thẻ </h1>. Mọi thẻ <h1> đều cần cặp </h1> đi kèm.' }
    ],
    hints: [
      'Gợi ý 1: Nội dung tiêu đề cần nằm giữa thẻ mở <h1> và thẻ đóng </h1>.',
      'Gợi ý 2: Thử gõ: <h1>Xin chào MầmCode</h1>'
    ],
    solution: '<h1>Xin chào MầmCode</h1>\n',
    glossaryTerms: [
      { term: 'HTML element', vi: 'Phần tử HTML', desc: 'Thành phần hoàn chỉnh gồm thẻ mở, nội dung bên trong và thẻ đóng.' },
      { term: 'heading', vi: 'Thẻ tiêu đề', desc: 'Nhóm thẻ từ h1 đến h6 thể hiện cấp bậc tiêu đề trên trang web.' }
    ]
  },
  {
    id: 'html-02',
    chapterId: 'html-ch01',
    chapterTitle: 'Chương 1: Những thẻ HTML đầu tiên',
    title: 'Viết đoạn văn với thẻ <p>',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    theory:
      '<p>Sau tiêu đề chính, ta dùng thẻ <strong>đoạn văn (paragraph)</strong> <code>&lt;p&gt;</code> để viết phần giới thiệu hoặc nội dung chi tiết.</p>' +
      '<p>Thẻ <code>&lt;p&gt;</code> là một <strong>phần tử khối (block element)</strong>, tự chiếm trọn một dòng ngang và xuống dòng mới ở phía sau.</p>',
    examples: [{ label: 'Ví dụ tiêu đề kèm đoạn văn', code: '<h1>Quán Cà Phê Sáng</h1>\n<p>Mở cửa từ 6h30 mỗi ngày tại quận 1.</p>' }],
    requirements: [
      'Có một thẻ <code>&lt;h1&gt;</code> chứa tiêu đề',
      'Thêm một thẻ đoạn văn <code>&lt;p&gt;</code> dài ít nhất 10 ký tự',
      'Đóng đúng thẻ <code>&lt;/p&gt;</code>'
    ],
    starterCode: '<h1>Giới thiệu bản thân</h1>\n<!-- Thêm thẻ p bên dưới -->\n',
    tests: [
      { id: 'html-02-t1', label: 'Có thẻ <h1> chứa nội dung', type: 'dom-nonempty', selector: 'h1', minLen: 2, errorMessage: 'Trang cần có một thẻ <h1> chứa tiêu đề.' },
      { id: 'html-02-t2', label: 'Có thẻ <p> dài ít nhất 10 ký tự', type: 'dom-nonempty', selector: 'p', minLen: 10, errorMessage: 'Bạn chưa viết thẻ <p> hoặc nội dung còn quá ngắn (cần ít nhất 10 ký tự).' },
      { id: 'html-02-t3', label: 'Đóng đúng thẻ </p>', type: 'html-closed-tag', tag: 'p', errorMessage: 'Bạn chưa đóng thẻ </p>.' }
    ],
    hints: [
      'Gợi ý 1: Dùng cặp thẻ <p>...</p> ngay bên dưới thẻ <h1>.',
      'Gợi ý 2: Ví dụ: <p>Mình đang học lập trình web tại MầmCode.</p>'
    ],
    solution: '<h1>Giới thiệu bản thân</h1>\n<p>Mình đang học lập trình web tại MầmCode để sẵn sàng đi làm.</p>\n',
    glossaryTerms: [
      { term: 'paragraph', vi: 'Đoạn văn', desc: 'Nội dung văn bản được bao bởi thẻ <p> và </p>.' },
      { term: 'block element', vi: 'Phần tử khối', desc: 'Phần tử mặc định chiếm hết chiều ngang và tự xuống dòng mới.' }
    ]
  },
  {
    id: 'html-03',
    chapterId: 'html-ch01',
    chapterTitle: 'Chương 1: Những thẻ HTML đầu tiên',
    title: 'Phân cấp tiêu đề từ <h1> đến <h3>',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    theory:
      '<p>HTML có 6 cấp tiêu đề từ <code>&lt;h1&gt;</code> (quan trọng nhất) đến <code>&lt;h6&gt;</code> (nhỏ nhất). Trên mỗi trang chỉ nên có <strong>một thẻ <code>&lt;h1&gt;</code></strong> để tốt cho cả người đọc lẫn công cụ tìm kiếm (SEO).</p>' +
      '<p>Tiêu đề mục lớn dùng <code>&lt;h2&gt;</code>, mục con bên trong dùng <code>&lt;h3&gt;</code> — giống mục lục một cuốn sách.</p>',
    examples: [{ label: 'Ví dụ phân cấp tiêu đề CV', code: '<h1>Nguyễn Minh Anh</h1>\n<h2>Kinh nghiệm</h2>\n<h3>Thực tập sinh Frontend</h3>' }],
    requirements: [
      'Có đúng 1 thẻ <code>&lt;h1&gt;</code> làm tên trang/tên bạn',
      'Có ít nhất 1 thẻ <code>&lt;h2&gt;</code> làm mục lớn',
      'Có ít nhất 1 thẻ <code>&lt;h3&gt;</code> làm mục con'
    ],
    starterCode: '<h1>Hồ sơ của mình</h1>\n<!-- Thêm h2 và h3 bên dưới -->\n',
    tests: [
      { id: 'html-03-t1', label: 'Có đúng 1 thẻ <h1>', type: 'dom-count', selector: 'h1', min: 1, max: 1, errorMessage: 'Mỗi trang chỉ nên có đúng 1 thẻ <h1>.' },
      { id: 'html-03-t2', label: 'Có thẻ <h2> chứa nội dung', type: 'dom-nonempty', selector: 'h2', minLen: 2, errorMessage: 'Bạn chưa thêm thẻ <h2> có nội dung.' },
      { id: 'html-03-t3', label: 'Có thẻ <h3> chứa nội dung', type: 'dom-nonempty', selector: 'h3', minLen: 2, errorMessage: 'Bạn chưa thêm thẻ <h3> có nội dung.' }
    ],
    hints: [
      'Gợi ý 1: Thêm cặp thẻ <h2>Kỹ năng</h2> và <h3>HTML cơ bản</h3> ngay dưới <h1>.',
      'Gợi ý 2: Đảm bảo không tạo thêm thẻ <h1> thứ hai.'
    ],
    solution: '<h1>Hồ sơ của mình</h1>\n<h2>Kỹ năng</h2>\n<h3>HTML &amp; CSS cơ bản</h3>\n',
    glossaryTerms: [
      { term: 'heading hierarchy', vi: 'Phân cấp tiêu đề', desc: 'Cách sắp xếp h1 -> h2 -> h3 hợp lý giúp dễ đọc và tốt cho SEO.' }
    ]
  },
  {
    id: 'html-04',
    chapterId: 'html-ch01',
    chapterTitle: 'Chương 1: Những thẻ HTML đầu tiên',
    title: 'Nhấn mạnh chữ với <strong> và <em>',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    theory:
      '<p>Để nhấn mạnh ý quan trọng bên trong đoạn văn mà không xuống dòng, ta dùng <strong>phần tử nội tuyến (inline element)</strong>:</p>' +
      '<p><code>&lt;strong&gt;</code> in đậm thể hiện mức độ <strong>quan trọng</strong>; <code>&lt;em&gt;</code> in nghiêng thể hiện sự <em>nhấn giọng</em>.</p>',
    examples: [{ label: 'Ví dụ nhấn mạnh lưu ý', code: '<p>Bạn cần nộp bài <strong>trước 17h</strong>, đừng quên <em>kiểm tra chính tả</em>.</p>' }],
    requirements: [
      'Có một thẻ <code>&lt;p&gt;</code> chứa nội dung câu văn',
      'Bên trong có thẻ <code>&lt;strong&gt;</code> (in đậm) có chữ',
      'Bên trong có thẻ <code>&lt;em&gt;</code> (in nghiêng) có chữ'
    ],
    starterCode: '<p>Học lập trình cần kiên trì và thực hành mỗi ngày.</p>\n',
    tests: [
      { id: 'html-04-t1', label: 'Có thẻ <p> chứa nội dung', type: 'dom-nonempty', selector: 'p', minLen: 5, errorMessage: 'Hãy giữ câu văn bên trong thẻ <p>.' },
      { id: 'html-04-t2', label: 'Có thẻ <strong> trong <p>', type: 'dom-nonempty', selector: 'p strong', minLen: 2, errorMessage: 'Hãy bọc từ quan trọng bằng thẻ <strong>...</strong> bên trong <p>.' },
      { id: 'html-04-t3', label: 'Có thẻ <em> trong <p>', type: 'dom-nonempty', selector: 'p em', minLen: 2, errorMessage: 'Hãy bọc từ cần nhấn giọng bằng thẻ <em>...</em> bên trong <p>.' }
    ],
    hints: [
      'Gợi ý 1: Bọc chữ "kiên trì" bằng <strong>kiên trì</strong>.',
      'Gợi ý 2: Bọc chữ "mỗi ngày" bằng <em>mỗi ngày</em>.'
    ],
    solution: '<p>Học lập trình cần <strong>kiên trì</strong> và thực hành <em>mỗi ngày</em>.</p>\n',
    glossaryTerms: [
      { term: 'inline element', vi: 'Phần tử nội tuyến', desc: 'Phần tử nằm trên cùng một dòng với văn bản xung quanh như strong, em, span, a.' }
    ]
  },
  {
    id: 'html-05',
    chapterId: 'html-ch01',
    chapterTitle: 'Chương 1: Những thẻ HTML đầu tiên',
    title: 'Danh sách không thứ tự & có thứ tự',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    theory:
      '<p>HTML có hai loại danh sách thường gặp:</p>' +
      '<p>• <strong><code>&lt;ul&gt;</code> (unordered list)</strong>: danh sách dấu chấm đầu dòng (ví dụ: kỹ năng, nguyên liệu nấu ăn).<br>' +
      '• <strong><code>&lt;ol&gt;</code> (ordered list)</strong>: danh sách đánh số 1, 2, 3 (ví dụ: các bước pha cà phê phin).</p>',
    examples: [{ label: 'Ví dụ các bước học', code: '<ol>\n  <li>Đọc lý thuyết</li>\n  <li>Gõ code</li>\n</ol>' }],
    requirements: [
      'Tạo một danh sách không thứ tự <code>&lt;ul&gt;</code> có ít nhất 2 mục <code>&lt;li&gt;</code>',
      'Tạo một danh sách có thứ tự <code>&lt;ol&gt;</code> có ít nhất 2 mục <code>&lt;li&gt;</code>',
      'Đóng đúng tất cả thẻ <code>&lt;/li&gt;</code>'
    ],
    starterCode: '<h2>Mục tiêu tuần này</h2>\n<ul>\n  <li>Hoàn thành Chương 1 HTML</li>\n</ul>\n\n<h2>Các bước học mỗi ngày</h2>\n',
    tests: [
      { id: 'html-05-t1', label: 'Có <ul> với ít nhất 2 mục <li>', type: 'dom-count', selector: 'ul li', min: 2, errorMessage: 'Danh sách <ul> cần có ít nhất 2 thẻ <li>.' },
      { id: 'html-05-t2', label: 'Có <ol> với ít nhất 2 mục <li>', type: 'dom-count', selector: 'ol li', min: 2, errorMessage: 'Danh sách <ol> cần có ít nhất 2 thẻ <li>.' },
      { id: 'html-05-t3', label: 'Đóng đúng tất cả thẻ </li>', type: 'html-closed-tag', tag: 'li', errorMessage: 'Bạn có thẻ <li> chưa được đóng bằng </li>.' }
    ],
    hints: [
      'Gợi ý 1: Thêm thêm 1 thẻ <li> vào trong <ul>.',
      'Gợi ý 2: Bên dưới tiêu đề thứ hai, thêm <ol> chứa 2 thẻ <li>.'
    ],
    solution:
      '<h2>Mục tiêu tuần này</h2>\n' +
      '<ul>\n  <li>Hoàn thành Chương 1 HTML</li>\n  <li>Thuộc lòng thẻ h1, p, ul, ol</li>\n</ul>\n' +
      '<h2>Các bước học mỗi ngày</h2>\n' +
      '<ol>\n  <li>Đọc ngắn phần lý thuyết</li>\n  <li>Tự gõ lại code và nộp bài</li>\n</ol>\n',
    glossaryTerms: [
      { term: 'unordered list', vi: 'Danh sách không thứ tự', desc: 'Danh sách dấu chấm đầu dòng tạo bởi thẻ <ul>.' },
      { term: 'ordered list', vi: 'Danh sách có thứ tự', desc: 'Danh sách đánh số 1, 2, 3 tạo bởi thẻ <ol>.' },
      { term: 'list item', vi: 'Mục danh sách', desc: 'Từng dòng nội dung bên trong <ul> hoặc <ol>, tạo bởi thẻ <li>.' }
    ]
  },
  {
    id: 'html-06',
    chapterId: 'html-ch01',
    chapterTitle: 'Chương 1: Những thẻ HTML đầu tiên',
    title: 'Tổng kết Chương 1: Trang giới thiệu đầu tay',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 8,
    isChapterSummary: true,
    theory:
      '<p>Chúc mừng bạn đã đi hết các thẻ cơ bản nhất! Trong bài tổng kết chương này, bạn hãy tự tạo một <strong>trang giới thiệu bản thân mini</strong> kết hợp toàn bộ kiến thức vừa học.</p>' +
      '<p>Thêm một mẹo nhỏ: dùng <code>&lt;hr&gt;</code> để kẻ đường ngang phân cách giữa các phần và <code>&lt;!-- ... --&gt;</code> để ghi chú (comment) cho bản thân.</p>',
    examples: [{ label: 'Đường kẻ ngang & ghi chú', code: '<!-- Phần kỹ năng -->\n<hr>' }],
    requirements: [
      'Có đúng 1 thẻ <code>&lt;h1&gt;</code> (tên của bạn hoặc biệt danh)',
      'Có ít nhất 1 thẻ <code>&lt;p&gt;</code> chứa thẻ <code>&lt;strong&gt;</code> giới thiệu ngắn',
      'Có 1 tiêu đề <code>&lt;h2&gt;</code> (ví dụ: Sở thích / Mục tiêu)',
      'Có danh sách <code>&lt;ul&gt;</code> gồm ít nhất 3 mục <code>&lt;li&gt;</code>'
    ],
    starterCode: '<!-- Trang giới thiệu đầu tay của bạn -->\n<h1></h1>\n',
    tests: [
      { id: 'html-06-t1', label: 'Có đúng 1 thẻ <h1> có nội dung', type: 'dom-count', selector: 'h1', min: 1, max: 1, errorMessage: 'Cần có đúng 1 thẻ <h1>.' },
      { id: 'html-06-t2', label: '<h1> không được để trống', type: 'dom-nonempty', selector: 'h1', minLen: 2, errorMessage: 'Bạn chưa điền tên vào thẻ <h1>.' },
      { id: 'html-06-t3', label: 'Có <p> chứa <strong>', type: 'dom-nonempty', selector: 'p strong', minLen: 2, errorMessage: 'Trong thẻ <p> cần nhấn mạnh một cụm từ bằng <strong>.' },
      { id: 'html-06-t4', label: 'Có thẻ <h2> có nội dung', type: 'dom-nonempty', selector: 'h2', minLen: 2, errorMessage: 'Hãy thêm thẻ <h2> cho mục con.' },
      { id: 'html-06-t5', label: 'Có <ul> gồm ít nhất 3 mục <li>', type: 'dom-count', selector: 'ul li', min: 3, errorMessage: 'Danh sách <ul> cần ít nhất 3 thẻ <li>.' }
    ],
    hints: [
      'Gợi ý 1: Bắt đầu với <h1>Tên của bạn</h1> và <p>Mình muốn trở thành <strong>Frontend Developer</strong>.</p>',
      'Gợi ý 2: Thêm <hr>, tiếp theo là <h2>Mục tiêu học tập</h2> và <ul> có 3 thẻ <li>.'
    ],
    solution:
      '<!-- Trang giới thiệu đầu tay của bạn -->\n' +
      '<h1>Trần Bảo Nam</h1>\n' +
      '<p>Mình là người mới bắt đầu, đặt mục tiêu trở thành <strong>Frontend Developer</strong> trong năm tới.</p>\n' +
      '<hr>\n' +
      '<h2>Lộ trình sắp tới</h2>\n' +
      '<ul>\n' +
      '  <li>Làm chủ HTML ngữ nghĩa</li>\n' +
      '  <li>Thiết kế giao diện responsive bằng CSS</li>\n' +
      '  <li>Xây dựng ứng dụng web với JavaScript</li>\n' +
      '</ul>\n',
    glossaryTerms: [
      { term: 'comment', vi: 'Chú thích HTML', desc: 'Đoạn ghi chú <!-- ... --> không hiển thị trên trình duyệt, dùng để giải thích code.' },
      { term: 'horizontal rule', vi: 'Đường kẻ ngang', desc: 'Thẻ tự đóng <hr> tạo một đường phân cách nội dung.' }
    ],
    englishReading: [
      { phrase: 'block-level element', explanation: 'Trong tài liệu MDN, cụm từ này chỉ các phần tử khối chiếm trọn một dòng ngang như <h1>, <p>, <ul>.' },
      { phrase: 'semantic meaning', explanation: 'Ý nghĩa ngữ nghĩa — chọn đúng thẻ cho đúng vai trò (tiêu đề dùng h1, danh sách dùng ul/li) thay vì chỉ để trang trí.' }
    ]
  }
]);
