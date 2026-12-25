/* Khóa CSS — Chương 1: Selector, màu sắc và chữ */
window.MamCode.registerLessons('css', [
  {
    id: 'css-01',
    chapterId: 'css-ch01',
    chapterTitle: 'Chương 1: Selector, màu sắc và chữ',
    title: 'Chọn phần tử theo tên thẻ',
    type: 'css',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p><strong>Bộ chọn (selector)</strong> cho CSS biết cần trang trí phần tử nào. Bộ chọn theo tên thẻ như <code>h2</code> áp dụng cho mọi tiêu đề cấp hai.</p>' +
      '<p>Khung HTML có sẵn: <code>&lt;h2&gt;Món ngon hôm nay&lt;/h2&gt;</code>. Hãy đặt màu chữ để tên món nổi bật như bảng quán ăn.</p>',
    examples: [{ label: 'Tô màu tiêu đề thực đơn', code: 'h2 {\n  color: rgb(13, 110, 253);\n}' }],
    requirements: ['Chọn phần tử bằng tên thẻ h2', 'Đặt màu chữ xanh dương cho tiêu đề'],
    starterCode: '/* Viết quy tắc CSS cho tiêu đề h2 */\n',
    extraFiles: { html: '<h2>Món ngon hôm nay</h2>' },
    tests: [
      { id: 'css-01-t1', label: 'Tiêu đề có màu chữ xanh', type: 'css-prop', selector: 'h2', prop: 'color', expected: 'rgb(13, 110, 253)', errorMessage: 'Hãy chọn h2 và đặt màu chữ xanh dương.' }
    ],
    hints: ['Gợi ý 1: Tên thẻ h2 đứng trước cặp ngoặc nhọn.', 'Gợi ý 2: Dùng thuộc tính color với rgb(13, 110, 253).'],
    solution: 'h2 {\n  color: rgb(13, 110, 253);\n}\n',
    glossaryTerms: [
      { term: 'selector', vi: 'Bộ chọn', desc: 'Mẫu CSS xác định phần tử HTML sẽ nhận kiểu.' },
      { term: 'declaration', vi: 'Khai báo CSS', desc: 'Một cặp thuộc tính và giá trị nằm trong quy tắc CSS.' }
    ]
  },
  {
    id: 'css-02',
    chapterId: 'css-ch01',
    chapterTitle: 'Chương 1: Selector, màu sắc và chữ',
    title: 'Chọn nhóm phần tử bằng class',
    type: 'css',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p><strong>Class (lớp)</strong> dùng để áp dụng chung một kiểu cho nhiều phần tử. Trong CSS, đặt dấu chấm trước tên class.</p>' +
      '<p>Khung HTML có sẵn: <code>&lt;p class="mon-moi"&gt;Bún chả Hà Nội&lt;/p&gt;</code>. Màu nền dịu giúp món nổi bật mà chữ vẫn dễ đọc.</p>',
    examples: [{ label: 'Làm nổi bật món mới', code: '.mon-moi {\n  background-color: rgb(255, 243, 205);\n}' }],
    requirements: ['Chọn phần tử bằng class mon-moi', 'Đặt màu nền vàng nhạt cho món'],
    starterCode: '/* Tô nền cho phần tử có class mon-moi */\n',
    extraFiles: { html: '<p class="mon-moi">Bún chả Hà Nội</p>' },
    tests: [
      { id: 'css-02-t1', label: 'Món có nền vàng nhạt', type: 'css-prop', selector: '.mon-moi', prop: 'background-color', expected: 'rgb(255, 243, 205)', errorMessage: 'Hãy chọn class mon-moi và đặt nền vàng nhạt.' }
    ],
    hints: ['Gợi ý 1: Bộ chọn class bắt đầu bằng dấu chấm.', 'Gợi ý 2: Dùng background-color: rgb(255, 243, 205).'],
    solution: '.mon-moi {\n  background-color: rgb(255, 243, 205);\n}\n',
    glossaryTerms: [
      { term: 'class selector', vi: 'Bộ chọn class', desc: 'Bộ chọn bắt đầu bằng dấu chấm, có thể dùng cho nhiều phần tử.' },
      { term: 'background color', vi: 'Màu nền', desc: 'Màu được vẽ phía sau nội dung và vùng đệm của phần tử.' }
    ]
  },
  {
    id: 'css-03',
    chapterId: 'css-ch01',
    chapterTitle: 'Chương 1: Selector, màu sắc và chữ',
    title: 'Chọn phần tử duy nhất bằng id',
    type: 'css',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p><strong>Id (mã định danh)</strong> thường nhận diện một phần tử riêng trên trang. Bộ chọn id trong CSS bắt đầu bằng dấu thăng.</p>' +
      '<p>Khung HTML có sẵn: <code>&lt;p id="uu-dai"&gt;Giảm giá cuối tuần&lt;/p&gt;</code>. Dùng id khi cần nhắm chính xác thông báo quan trọng này.</p>',
    examples: [{ label: 'Nhấn mạnh thông báo ưu đãi', code: '#uu-dai {\n  color: rgb(220, 53, 69);\n}' }],
    requirements: ['Chọn phần tử bằng id uu-dai', 'Đặt màu chữ đỏ cho thông báo'],
    starterCode: '/* Viết quy tắc cho id uu-dai */\n',
    extraFiles: { html: '<p id="uu-dai">Giảm giá cuối tuần</p>' },
    tests: [
      { id: 'css-03-t1', label: 'Thông báo có màu đỏ', type: 'css-prop', selector: '#uu-dai', prop: 'color', expected: 'rgb(220, 53, 69)', errorMessage: 'Hãy chọn id uu-dai bằng dấu thăng và đặt màu đỏ.' }
    ],
    hints: ['Gợi ý 1: Bộ chọn id bắt đầu bằng dấu #.', 'Gợi ý 2: Đặt color thành rgb(220, 53, 69).'],
    solution: '#uu-dai {\n  color: rgb(220, 53, 69);\n}\n',
    glossaryTerms: [
      { term: 'id selector', vi: 'Bộ chọn id', desc: 'Bộ chọn bắt đầu bằng dấu thăng để nhắm phần tử mang id tương ứng.' },
      { term: 'unique identifier', vi: 'Mã định danh duy nhất', desc: 'Giá trị id nên chỉ xuất hiện một lần trong cùng tài liệu.' }
    ]
  },
  {
    id: 'css-04',
    chapterId: 'css-ch01',
    chapterTitle: 'Chương 1: Selector, màu sắc và chữ',
    title: 'Kết hợp bộ chọn và độ ưu tiên',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory:
      '<p>Có thể ghép selector để chọn phần tử theo quan hệ, chẳng hạn <code>#bang-tin .tieu-de</code> chọn class nằm bên trong id đó. Khi nhiều quy tắc cùng áp dụng, <strong>độ đặc hiệu (specificity)</strong> cao hơn thường được ưu tiên.</p>' +
      '<p>Khung HTML có sẵn: <code>&lt;section id="bang-tin"&gt;&lt;h2 class="tieu-de"&gt;Tin tuyển dụng&lt;/h2&gt;&lt;/section&gt;</code>.</p>',
    examples: [{ label: 'Quy tắc cụ thể ghi đè màu chung', code: '.tieu-de { color: rgb(108, 117, 125); }\n#bang-tin .tieu-de { color: rgb(25, 135, 84); }' }],
    requirements: ['Tạo quy tắc chung cho class tieu-de', 'Dùng selector kết hợp id và class để đổi tiêu đề thành xanh lá'],
    starterCode: '/* Thử selector chung, sau đó tăng độ cụ thể cho tin tuyển dụng */\n',
    extraFiles: { html: '<section id="bang-tin"><h2 class="tieu-de">Tin tuyển dụng</h2></section>' },
    tests: [
      { id: 'css-04-t1', label: 'Quy tắc kết hợp áp dụng màu xanh lá', type: 'css-prop', selector: '#bang-tin .tieu-de', prop: 'color', expected: 'rgb(25, 135, 84)', errorMessage: 'Quy tắc cụ thể cho tiêu đề trong bang-tin cần đặt màu xanh lá.' }
    ],
    hints: ['Gợi ý 1: Viết trước .tieu-de với màu xám để tạo kiểu chung.', 'Gợi ý 2: Thêm #bang-tin .tieu-de với màu xanh lá; id làm selector cụ thể hơn.'],
    solution: '.tieu-de {\n  color: rgb(108, 117, 125);\n}\n#bang-tin .tieu-de {\n  color: rgb(25, 135, 84);\n}\n',
    glossaryTerms: [
      { term: 'specificity', vi: 'Độ đặc hiệu', desc: 'Mức ưu tiên của selector khi nhiều quy tắc cùng tác động một thuộc tính.' },
      { term: 'descendant selector', vi: 'Bộ chọn hậu duệ', desc: 'Selector có khoảng trắng chọn phần tử nằm bên trong phần tử khác.' }
    ]
  },
  {
    id: 'css-05',
    chapterId: 'css-ch01',
    chapterTitle: 'Chương 1: Selector, màu sắc và chữ',
    title: 'Dùng đơn vị px, phần trăm và rem',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory:
      '<p><code>px</code> phù hợp với kích thước cố định nhỏ; <code>%</code> thay đổi theo vùng chứa; <code>rem</code> dựa trên cỡ chữ gốc của trang (thường là 16px).</p>' +
      '<p>Khung HTML có sẵn: vùng <code>.khung</code> rộng 400px, bên trong là <code>.muc-tieu</code>. Hãy cho mục tiêu rộng một nửa vùng chứa và chữ 1.25rem.</p>',
    examples: [{ label: 'Mục tiêu vừa khung nội dung', code: '.muc-tieu {\n  width: 50%;\n  font-size: 1.25rem;\n}' }],
    requirements: ['Đặt chiều rộng mục tiêu bằng 50% vùng chứa', 'Đặt cỡ chữ bằng 1.25rem'],
    starterCode: '/* Điều chỉnh kích thước mục tiêu theo vùng chứa và cỡ chữ gốc */\n',
    extraFiles: { html: '<div class="khung" style="width: 400px; font-size: 16px;"><p class="muc-tieu">Hoàn thiện hồ sơ Junior</p></div>' },
    tests: [
      { id: 'css-05-t1', label: 'Mục tiêu rộng 200px', type: 'css-prop', selector: '.muc-tieu', prop: 'width', expected: '200px', errorMessage: 'Chiều rộng 50% của vùng 400px cần tính thành 200px.' },
      { id: 'css-05-t2', label: 'Cỡ chữ tính thành 20px', type: 'css-prop', selector: '.muc-tieu', prop: 'font-size', expected: '20px', errorMessage: 'Dùng 1.25rem để có cỡ chữ 20px khi cỡ gốc là 16px.' }
    ],
    hints: ['Gợi ý 1: Khai báo width: 50% để kích thước phụ thuộc vùng chứa.', 'Gợi ý 2: 1.25rem bằng 20px khi cỡ chữ gốc là 16px.'],
    solution: '.muc-tieu {\n  width: 50%;\n  font-size: 1.25rem;\n}\n',
    glossaryTerms: [
      { term: 'relative unit', vi: 'Đơn vị tương đối', desc: 'Đơn vị như % hoặc rem thay đổi theo vùng chứa hay thiết lập gốc.' },
      { term: 'root em', vi: 'Đơn vị rem', desc: 'Đơn vị dựa trên cỡ chữ của phần tử gốc html.' }
    ]
  },
  {
    id: 'css-06',
    chapterId: 'css-ch01',
    chapterTitle: 'Chương 1: Selector, màu sắc và chữ',
    title: 'Tổng kết Chương 1: Tiêu đề hồ sơ Junior',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 8,
    isChapterSummary: true,
    theory:
      '<p>Bài tổng kết kết hợp selector class, màu sắc, đơn vị và kiểu chữ để làm phần đầu CV dễ đọc. Selector <code>.ten-ung-vien</code> nhắm tiêu đề; <code>.gioi-thieu</code> nhắm đoạn giới thiệu.</p>' +
      '<p>Khung HTML có sẵn: <code>&lt;header&gt;&lt;h1 class="ten-ung-vien"&gt;...&lt;/h1&gt;&lt;p class="gioi-thieu"&gt;...&lt;/p&gt;&lt;/header&gt;</code>.</p>',
    examples: [{ label: 'Định dạng tên và phần giới thiệu', code: '.ten-ung-vien { font-size: 32px; font-weight: 700; text-align: center; }\n.gioi-thieu { line-height: 28px; color: rgb(73, 80, 87); }' }],
    requirements: ['Dùng class để định dạng tên ứng viên', 'Đặt cỡ chữ 32px, độ đậm 700 và căn giữa tên', 'Đặt line-height 28px và màu chữ dễ đọc cho lời giới thiệu'],
    starterCode: '/* Hoàn thiện kiểu chữ cho phần đầu CV */\n',
    extraFiles: { html: '<header><h1 class="ten-ung-vien">Nguyễn Minh Anh</h1><p class="gioi-thieu">Ứng viên Frontend Junior tại Đà Nẵng</p></header>' },
    tests: [
      { id: 'css-06-t1', label: 'Tên có cỡ chữ 32px', type: 'css-prop', selector: '.ten-ung-vien', prop: 'font-size', expected: '32px', errorMessage: 'Tên ứng viên cần có cỡ chữ 32px.' },
      { id: 'css-06-t2', label: 'Tên có độ đậm 700', type: 'css-prop', selector: '.ten-ung-vien', prop: 'font-weight', expected: '700', errorMessage: 'Đặt font-weight: 700 cho tên ứng viên.' },
      { id: 'css-06-t3', label: 'Tên được căn giữa', type: 'css-prop', selector: '.ten-ung-vien', prop: 'text-align', expected: 'center', errorMessage: 'Căn giữa tên bằng text-align: center.' },
      { id: 'css-06-t4', label: 'Lời giới thiệu có dòng cao 28px', type: 'css-prop', selector: '.gioi-thieu', prop: 'line-height', expected: '28px', errorMessage: 'Đặt line-height: 28px để đoạn giới thiệu dễ đọc.' }
    ],
    hints: ['Gợi ý 1: Dùng selector .ten-ung-vien cho font-size, font-weight và text-align.', 'Gợi ý 2: Tạo quy tắc riêng cho .gioi-thieu và đặt line-height thành 28px.'],
    solution: '.ten-ung-vien {\n  font-size: 32px;\n  font-weight: 700;\n  text-align: center;\n}\n.gioi-thieu {\n  line-height: 28px;\n  color: rgb(73, 80, 87);\n}\n',
    glossaryTerms: [
      { term: 'typography', vi: 'Kiểu chữ', desc: 'Các lựa chọn về cỡ, độ đậm, khoảng cách dòng và căn chỉnh chữ.' },
      { term: 'line height', vi: 'Chiều cao dòng', desc: 'Khoảng cách theo chiều dọc dành cho mỗi dòng văn bản.' }
    ],
    englishReading: [
      { phrase: 'CSS selector', explanation: 'Cụm từ thường gặp trong MDN, chỉ mẫu dùng để chọn phần tử cần định dạng.' },
      { phrase: 'font-weight', explanation: 'Tên thuộc tính CSS điều chỉnh độ đậm của chữ.' }
    ]
  }
]);
