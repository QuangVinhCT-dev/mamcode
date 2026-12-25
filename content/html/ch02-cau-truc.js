/* Khóa HTML — Chương 2: Cấu trúc một tài liệu HTML hoàn chỉnh */
window.MamCode.registerLessons('html', [
  {
    id: 'html-07',
    chapterId: 'html-ch02',
    chapterTitle: 'Chương 2: Cấu trúc một tài liệu HTML hoàn chỉnh',
    title: 'Khai báo tài liệu HTML5',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    theory:
      '<p>Dòng <code>&lt;!doctype html&gt;</code> khai báo tài liệu dùng chuẩn HTML hiện đại. Nó không phải thẻ HTML và thường nằm ở dòng đầu tiên.</p>' +
      '<p>Phần tử gốc (root element) <code>&lt;html&gt;</code> bao toàn bộ trang. Thuộc tính <code>lang="vi"</code> giúp trình duyệt và công cụ hỗ trợ nhận biết ngôn ngữ nội dung.</p>',
    examples: [{ label: 'Ví dụ trang giới thiệu quán ăn', code: '<!doctype html>\n<html lang="vi">\n</html>' }],
    requirements: [
      'Khai báo chuẩn HTML5 bằng dòng <code>&lt;!doctype html&gt;</code>',
      'Đặt thuộc tính <code>lang="vi"</code> cho phần tử gốc <code>&lt;html&gt;</code>'
    ],
    starterCode: '<!-- Khai báo tài liệu và ngôn ngữ tiếng Việt -->\n',
    tests: [
      { id: 'html-07-t1', label: 'Có khai báo doctype HTML5', type: 'html-includes', text: '<!doctype html>', errorMessage: 'Hãy thêm <!doctype html> ở đầu tài liệu để trình duyệt dùng chuẩn HTML5.' },
      { id: 'html-07-t2', label: 'Phần tử gốc khai báo ngôn ngữ tiếng Việt', type: 'dom-attr', selector: 'html', attr: 'lang', valueEquals: 'vi', errorMessage: 'Hãy đặt lang="vi" trên thẻ <html> để khai báo ngôn ngữ của trang.' }
    ],
    hints: [
      'Gợi ý 1: Dòng khai báo doctype bắt đầu bằng dấu nhỏ hơn, dấu chấm than và chữ doctype.',
      'Gợi ý 2: Bao nội dung trang bằng phần tử gốc có thuộc tính lang="vi".'
    ],
    solution: '<!doctype html>\n<html lang="vi">\n</html>\n',
    glossaryTerms: [
      { term: 'doctype', vi: 'Khai báo loại tài liệu', desc: 'Dòng đầu giúp trình duyệt nhận diện trang dùng chuẩn HTML hiện đại.' },
      { term: 'root element', vi: 'Phần tử gốc', desc: 'Phần tử html bao toàn bộ nội dung của tài liệu HTML.' }
    ]
  },
  {
    id: 'html-08',
    chapterId: 'html-ch02',
    chapterTitle: 'Chương 2: Cấu trúc một tài liệu HTML hoàn chỉnh',
    title: 'Tạo phần đầu và khai báo bảng mã',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    theory:
      '<p>Phần tử <code>&lt;head&gt;</code> chứa thông tin về trang, thường không hiển thị trực tiếp trong phần nội dung. Trong đó, thẻ meta với thuộc tính <code>charset="utf-8"</code> khai báo bảng mã UTF-8.</p>' +
      '<p>UTF-8 hiển thị đúng tiếng Việt có dấu. Hãy đặt khai báo này sớm trong phần head để trình duyệt đọc văn bản chính xác.</p>',
    examples: [{ label: 'Ví dụ trang thông tin tuyển dụng', code: '<head>\n  <meta charset="utf-8">\n</head>' }],
    requirements: [
      'Thêm phần tử <code>&lt;head&gt;</code> vào tài liệu',
      'Khai báo bảng mã bằng thẻ meta có <code>charset="utf-8"</code>'
    ],
    starterCode: '<!doctype html>\n<html lang="vi">\n<!-- Thêm phần thông tin của trang -->\n</html>\n',
    tests: [
      { id: 'html-08-t1', label: 'Có phần tử <head>', type: 'dom-exists', selector: 'head', errorMessage: 'Tài liệu cần có phần tử <head> để chứa thông tin của trang.' },
      { id: 'html-08-t2', label: 'Khai báo bảng mã UTF-8 trong <head>', type: 'dom-attr', selector: 'head > meta[charset]', attr: 'charset', valueEquals: 'utf-8', errorMessage: 'Trong <head>, hãy thêm thẻ meta với charset="utf-8" để tiếng Việt hiển thị đúng.' }
    ],
    hints: [
      'Gợi ý 1: Phần tử head nằm bên trong html, trước phần body.',
      'Gợi ý 2: Dùng thẻ meta có thuộc tính charset với giá trị utf-8 ở trong head.'
    ],
    solution: '<!doctype html>\n<html lang="vi">\n<head>\n  <meta charset="utf-8">\n</head>\n</html>\n',
    glossaryTerms: [
      { term: 'head element', vi: 'Phần tử head', desc: 'Phần chứa tiêu đề và metadata, tức thông tin mô tả tài liệu.' },
      { term: 'character encoding', vi: 'Bảng mã ký tự', desc: 'Quy tắc biểu diễn ký tự; UTF-8 hỗ trợ tiếng Việt có dấu.' }
    ]
  },
  {
    id: 'html-09',
    chapterId: 'html-ch02',
    chapterTitle: 'Chương 2: Cấu trúc một tài liệu HTML hoàn chỉnh',
    title: 'Tối ưu hiển thị trên điện thoại',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    theory:
      '<p>Thẻ meta viewport hướng dẫn trình duyệt di động đặt chiều rộng trang theo chiều rộng màn hình. Nếu thiếu thiết lập này, trang có thể bị thu nhỏ như phiên bản máy tính.</p>' +
      '<p>Giá trị <code>width=device-width, initial-scale=1.0</code> là cấu hình phổ biến cho giao diện responsive (thích ứng màn hình).</p>',
    examples: [{ label: 'Ví dụ trang đăng ký lớp học trên điện thoại', code: '<meta name="viewport" content="width=device-width, initial-scale=1.0">' }],
    requirements: [
      'Thêm thẻ meta viewport bên trong <code>&lt;head&gt;</code>',
      'Đặt nội dung viewport gồm <code>width=device-width</code> và <code>initial-scale=1.0</code>'
    ],
    starterCode: '<!doctype html>\n<html lang="vi">\n<head>\n  <meta charset="utf-8">\n  <!-- Thêm cấu hình hiển thị trên điện thoại -->\n</head>\n</html>\n',
    tests: [
      { id: 'html-09-t1', label: 'Có meta viewport trong <head>', type: 'dom-attr', selector: 'head > meta[name="viewport"]', attr: 'name', valueEquals: 'viewport', errorMessage: 'Hãy thêm thẻ meta có name="viewport" bên trong <head>.' },
      { id: 'html-09-t2', label: 'Viewport phù hợp với màn hình thiết bị', type: 'dom-attr', selector: 'head > meta[name="viewport"]', attr: 'content', valueIncludes: 'width=device-width', errorMessage: 'Thuộc tính content cần có width=device-width để trang khớp với chiều rộng màn hình.' },
      { id: 'html-09-t3', label: 'Viewport đặt tỷ lệ ban đầu', type: 'dom-attr', selector: 'head > meta[name="viewport"]', attr: 'content', valueIncludes: 'initial-scale=1.0', errorMessage: 'Thuộc tính content cần có initial-scale=1.0 để đặt tỷ lệ phóng ban đầu.' }
    ],
    hints: [
      'Gợi ý 1: Thẻ meta viewport có hai thuộc tính quan trọng là name và content.',
      'Gợi ý 2: Trong content, đặt width=device-width, initial-scale=1.0.'
    ],
    solution: '<!doctype html>\n<html lang="vi">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n</head>\n</html>\n',
    glossaryTerms: [
      { term: 'viewport', vi: 'Vùng hiển thị', desc: 'Khu vực trang web đang được hiển thị trên màn hình thiết bị.' },
      { term: 'responsive', vi: 'Thích ứng màn hình', desc: 'Cách thiết kế giúp giao diện phù hợp với nhiều kích thước màn hình.' }
    ]
  },
  {
    id: 'html-10',
    chapterId: 'html-ch02',
    chapterTitle: 'Chương 2: Cấu trúc một tài liệu HTML hoàn chỉnh',
    title: 'Đặt tiêu đề cho tab trình duyệt',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    theory:
      '<p>Phần tử <code>&lt;title&gt;</code> nằm trong <code>&lt;head&gt;</code> và đặt tên cho tab trình duyệt. Tiêu đề rõ ràng giúp người dùng nhận ra trang khi mở nhiều tab.</p>' +
      '<p>Với hồ sơ tìm việc, hãy dùng tên ngắn gọn như "Hồ sơ cá nhân - Lan Nguyễn" thay vì để tiêu đề trống hoặc chung chung.</p>',
    examples: [{ label: 'Ví dụ hồ sơ ứng tuyển thực tập', code: '<title>Hồ sơ Frontend - Lan Nguyễn</title>' }],
    requirements: [
      'Thêm thẻ <code>&lt;title&gt;</code> có nội dung trong <code>&lt;head&gt;</code>',
      'Đóng đúng thẻ <code>&lt;/title&gt;</code>'
    ],
    starterCode: '<!doctype html>\n<html lang="vi">\n<head>\n  <meta charset="utf-8">\n  <!-- Đặt tên dễ nhận biết cho tab trình duyệt -->\n</head>\n</html>\n',
    tests: [
      { id: 'html-10-t1', label: 'Có tiêu đề trang trong <head>', type: 'dom-exists', selector: 'head > title', textIncludes: 'Hồ sơ cá nhân', errorMessage: 'Hãy thêm <title>Hồ sơ cá nhân</title> bên trong <head> để đặt tên cho tab.' },
      { id: 'html-10-t2', label: 'Đóng đúng thẻ </title>', type: 'html-closed-tag', tag: 'title', errorMessage: 'Bạn chưa đóng thẻ </title>. Tiêu đề cần có cả thẻ mở và thẻ đóng.' }
    ],
    hints: [
      'Gợi ý 1: Thẻ title đặt trong head, không đặt trong body.',
      'Gợi ý 2: Viết một tiêu đề chứa cụm "Hồ sơ cá nhân" ở giữa cặp thẻ title.'
    ],
    solution: '<!doctype html>\n<html lang="vi">\n<head>\n  <meta charset="utf-8">\n  <title>Hồ sơ cá nhân - Lan Nguyễn</title>\n</head>\n</html>\n',
    glossaryTerms: [
      { term: 'title element', vi: 'Phần tử title', desc: 'Phần tử trong head xác định tiêu đề hiển thị trên tab trình duyệt.' },
      { term: 'metadata', vi: 'Siêu dữ liệu', desc: 'Thông tin mô tả tài liệu, chẳng hạn bảng mã và tiêu đề trang.' }
    ]
  },
  {
    id: 'html-11',
    chapterId: 'html-ch02',
    chapterTitle: 'Chương 2: Cấu trúc một tài liệu HTML hoàn chỉnh',
    title: 'Viết nội dung bên trong body',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    theory:
      '<p>Phần tử <code>&lt;body&gt;</code> chứa nội dung chính người dùng nhìn thấy trên trang: tiêu đề, đoạn văn, hình ảnh và liên kết.</p>' +
      '<p>Giữ metadata trong head và nội dung hiển thị trong body giúp tài liệu dễ đọc, dễ bảo trì — một thói quen thường được mong đợi khi làm việc với mã nguồn HTML.</p>',
    examples: [{ label: 'Ví dụ giới thiệu ứng viên', code: '<body>\n  <h1>Lan Nguyễn</h1>\n  <p>Ứng viên Frontend Developer tại Đà Nẵng.</p>\n</body>' }],
    requirements: [
      'Tạo phần tử <code>&lt;body&gt;</code> cho nội dung trang',
      'Đặt trong body một thẻ <code>&lt;h1&gt;</code> có nội dung',
      'Thêm đoạn <code>&lt;p&gt;</code> mô tả bản thân bên trong body'
    ],
    starterCode: '<!doctype html>\n<html lang="vi">\n<head>\n  <meta charset="utf-8">\n  <title>Hồ sơ cá nhân</title>\n</head>\n<!-- Thêm nội dung người xem sẽ đọc -->\n</html>\n',
    tests: [
      { id: 'html-11-t1', label: 'Có phần tử <body>', type: 'dom-exists', selector: 'body', errorMessage: 'Tài liệu cần có phần tử <body> để chứa nội dung hiển thị.' },
      { id: 'html-11-t2', label: 'Body có tiêu đề chính', type: 'dom-nonempty', selector: 'body > h1', minLen: 2, errorMessage: 'Hãy thêm thẻ <h1> có tên hoặc tiêu đề bên trong <body>.' },
      { id: 'html-11-t3', label: 'Body có đoạn giới thiệu', type: 'dom-nonempty', selector: 'body > p', minLen: 10, errorMessage: 'Hãy thêm một đoạn <p> dài ít nhất 10 ký tự để giới thiệu trong <body>.' }
    ],
    hints: [
      'Gợi ý 1: Mở thẻ body sau phần head và đặt nội dung hiển thị vào trong.',
      'Gợi ý 2: Thêm tên bằng h1 và một câu giới thiệu dài ít nhất 10 ký tự bằng p.'
    ],
    solution: '<!doctype html>\n<html lang="vi">\n<head>\n  <meta charset="utf-8">\n  <title>Hồ sơ cá nhân</title>\n</head>\n<body>\n  <h1>Lan Nguyễn</h1>\n  <p>Mình đang ứng tuyển vị trí Frontend Developer tại Đà Nẵng.</p>\n</body>\n</html>\n',
    glossaryTerms: [
      { term: 'body element', vi: 'Phần tử body', desc: 'Phần tử chứa nội dung chính hiển thị trong trang web.' },
      { term: 'document structure', vi: 'Cấu trúc tài liệu', desc: 'Cách sắp xếp các phần tử tạo nên một tài liệu HTML hoàn chỉnh.' }
    ]
  },
  {
    id: 'html-12',
    chapterId: 'html-ch02',
    chapterTitle: 'Chương 2: Cấu trúc một tài liệu HTML hoàn chỉnh',
    title: 'Tổng kết Chương 2: Khung trang hồ sơ cá nhân',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 8,
    isChapterSummary: true,
    theory:
      '<p>Một trang HTML cơ bản thường bắt đầu bằng doctype, có phần tử gốc html, phần thông tin head và nội dung hiển thị trong body.</p>' +
      '<p>Hãy kết hợp bảng mã UTF-8, viewport cho thiết bị di động, tiêu đề tab và nội dung giới thiệu để tạo khung ban đầu cho hồ sơ ứng tuyển.</p>',
    examples: [{ label: 'Ví dụ hồ sơ thực tập', code: '<!doctype html>\n<html lang="vi">\n<head>\n  <meta charset="utf-8">\n  <title>Hồ sơ thực tập - Lan Nguyễn</title>\n</head>\n<body>\n  <h1>Lan Nguyễn</h1>\n</body>\n</html>' }],
    requirements: [
      'Tạo tài liệu HTML5 có phần tử gốc khai báo <code>lang="vi"</code>',
      'Trong head, khai báo UTF-8, viewport và title có cụm "Hồ sơ"',
      'Trong body, tạo thẻ <code>&lt;h1&gt;</code> và đoạn giới thiệu <code>&lt;p&gt;</code>'
    ],
    starterCode: '<!-- Hoàn thiện khung trang hồ sơ cá nhân -->\n',
    tests: [
      { id: 'html-12-t1', label: 'Tài liệu bắt đầu bằng doctype HTML5', type: 'html-includes', text: '<!doctype html>', errorMessage: 'Hãy khai báo <!doctype html> ở đầu tài liệu.' },
      { id: 'html-12-t2', label: 'Phần tử gốc khai báo tiếng Việt', type: 'dom-attr', selector: 'html', attr: 'lang', valueEquals: 'vi', errorMessage: 'Phần tử <html> cần có thuộc tính lang="vi".' },
      { id: 'html-12-t3', label: 'Head khai báo UTF-8, viewport và tiêu đề', type: 'dom-attr', selector: 'head > meta[charset]', attr: 'charset', valueEquals: 'utf-8', errorMessage: 'Trong <head>, hãy khai báo bảng mã UTF-8 bằng charset="utf-8".' },
      { id: 'html-12-t4', label: 'Có cấu hình viewport cho thiết bị', type: 'dom-attr', selector: 'head > meta[name="viewport"]', attr: 'content', valueIncludes: 'width=device-width', errorMessage: 'Thêm meta viewport có width=device-width trong <head>.' },
      { id: 'html-12-t5', label: 'Tiêu đề trang có cụm "Hồ sơ"', type: 'dom-exists', selector: 'head > title', textIncludes: 'Hồ sơ', errorMessage: 'Đặt tiêu đề có cụm "Hồ sơ" trong phần <head>.' },
      { id: 'html-12-t6', label: 'Body có tiêu đề và đoạn giới thiệu', type: 'dom-nonempty', selector: 'body > h1', minLen: 2, errorMessage: 'Thêm tên hoặc tiêu đề chính trong <h1> bên trong <body>.' },
      { id: 'html-12-t7', label: 'Đoạn giới thiệu nằm trong body', type: 'dom-nonempty', selector: 'body > p', minLen: 10, errorMessage: 'Thêm đoạn <p> giới thiệu dài ít nhất 10 ký tự bên trong <body>.' }
    ],
    hints: [
      'Gợi ý 1: Sắp xếp lần lượt doctype, html, head rồi body; đặt lang="vi" trên html.',
      'Gợi ý 2: Trong head thêm charset, viewport và title; trong body thêm h1 cùng đoạn p.'
    ],
    solution:
      '<!doctype html>\n' +
      '<html lang="vi">\n' +
      '<head>\n' +
      '  <meta charset="utf-8">\n' +
      '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
      '  <title>Hồ sơ Frontend - Lan Nguyễn</title>\n' +
      '</head>\n' +
      '<body>\n' +
      '  <h1>Lan Nguyễn</h1>\n' +
      '  <p>Mình đang tìm cơ hội Junior Frontend Developer tại Đà Nẵng.</p>\n' +
      '</body>\n' +
      '</html>\n',
    glossaryTerms: [
      { term: 'HTML document', vi: 'Tài liệu HTML', desc: 'Tệp văn bản có cấu trúc HTML mà trình duyệt phân tích để tạo trang web.' },
      { term: 'mobile viewport', vi: 'Vùng hiển thị di động', desc: 'Thiết lập giúp trang dùng chiều rộng và tỷ lệ phù hợp trên thiết bị di động.' }
    ],
    englishReading: [
      { phrase: 'The head element', explanation: 'Trong tài liệu MDN, phần tử head chứa metadata về tài liệu như title và khai báo charset.' },
      { phrase: 'The body element', explanation: 'Phần tử body chứa nội dung chính của tài liệu HTML, thường được hiển thị trong cửa sổ trình duyệt.' }
    ]
  }
]);
