/* Khóa CSS — Chương 5: Grid, responsive và transition */
window.MamCode.registerLessons('css', [
  {
    id: 'css-21',
    chapterId: 'css-ch05',
    chapterTitle: 'Chương 5: Grid, responsive và transition',
    title: 'Chia bố cục thành cột bằng CSS Grid',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory:
      '<p>CSS Grid phù hợp với bố cục hai chiều gồm hàng và cột. <code>grid-template-columns</code> khai báo các cột; <code>gap</code> tạo khoảng trống đều giữa các ô.</p>' +
      '<p>Khung có sẵn: <code>.luoi-mon</code> rộng 600px chứa ba thẻ <code>.mon</code>. Hãy tạo ba cột bằng nhau và gap 16px.</p>',
    examples: [{ label: 'Lưới ba món', code: '.luoi-mon { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }' }],
    requirements: ['Bật CSS Grid cho .luoi-mon', 'Tạo ba cột bằng nhau', 'Đặt khoảng cách cột là 16px'],
    starterCode: '/* Tạo lưới ba món cho trang thực đơn */\n',
    extraFiles: { html: '<div class="luoi-mon" style="width: 600px;"><article class="mon">Phở gà</article><article class="mon">Bún riêu</article><article class="mon">Cơm rang</article></div>' },
    tests: [
      { id: 'css-21-t1', label: 'Danh sách món dùng Grid', type: 'css-prop', selector: '.luoi-mon', prop: 'display', expected: 'grid', errorMessage: 'Đặt display: grid cho .luoi-mon.' },
      { id: 'css-21-t2', label: 'Lưới có ba cột', type: 'js-check', code: 'var grid = document.querySelector(".luoi-mon"); if (!grid) return false; return getComputedStyle(grid).gridTemplateColumns.trim().split(/\\s+/).length === 3;', errorMessage: 'Tạo ba cột bằng nhau trong .luoi-mon.' },
      { id: 'css-21-t3', label: 'Khoảng cách cột là 16px', type: 'css-prop', selector: '.luoi-mon', prop: 'column-gap', expected: '16px', errorMessage: 'Đặt gap 16px giữa các cột.' }
    ],
    hints: ['Gợi ý 1: Grid được bật trên phần tử cha bằng display: grid.', 'Gợi ý 2: Dùng repeat(3, 1fr) và gap: 16px.'],
    solution: '.luoi-mon {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}\n',
    glossaryTerms: [
      { term: 'CSS Grid', vi: 'Lưới CSS', desc: 'Mô hình bố cục hai chiều để sắp xếp nội dung theo hàng và cột.' },
      { term: 'grid-template-columns', vi: 'Khai báo cột lưới', desc: 'Thuộc tính xác định số lượng và kích thước cột của Grid.' }
    ]
  },
  {
    id: 'css-22',
    chapterId: 'css-ch05',
    chapterTitle: 'Chương 5: Grid, responsive và transition',
    title: 'Bắt đầu mobile-first với media query',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 8,
    isChapterSummary: false,
    viewportWidth: 375,
    theory:
      '<p>Thiết kế mobile-first đặt kiểu cho màn hình nhỏ trước, rồi dùng <strong>media query (truy vấn phương tiện)</strong> để mở rộng bố cục khi màn hình đủ rộng.</p>' +
      '<p>Khung có sẵn: <code>.luoi-lich</code> chứa ba thẻ lịch học. Ở 375px hãy để một cột; từ 768px trở lên chuyển thành ba cột.</p>',
    examples: [{ label: 'Lịch học thích ứng', code: '.luoi-lich { display: grid; grid-template-columns: 1fr; }\n@media (min-width: 768px) { .luoi-lich { grid-template-columns: repeat(3, 1fr); } }' }],
    requirements: ['Đặt kiểu cơ sở một cột cho màn hình nhỏ', 'Dùng media query từ 768px để chuyển thành ba cột'],
    starterCode: '/* Viết kiểu mobile trước, rồi mở rộng cho màn hình lớn */\n',
    extraFiles: { html: '<div class="luoi-lich"><article>Thứ hai</article><article>Thứ tư</article><article>Thứ sáu</article></div>' },
    tests: [
      { id: 'css-22-t1', label: 'Bố cục mobile một cột và có breakpoint desktop', type: 'js-check', code: 'var grid = document.querySelector(".luoi-lich"); var css = code.toLowerCase(); if (!grid) return false; return css.indexOf("@media") !== -1 && css.indexOf("min-width: 768px") !== -1 && css.indexOf("repeat(3, 1fr)") !== -1 && getComputedStyle(grid).gridTemplateColumns.trim().split(/\\s+/).length === 1;', errorMessage: 'Ở 375px cần một cột; thêm media query min-width 768px để có ba cột.' },
      { id: 'css-22-t2', label: 'Danh sách lịch học là Grid', type: 'css-prop', selector: '.luoi-lich', prop: 'display', expected: 'grid', errorMessage: 'Đặt display: grid cho .luoi-lich.' }
    ],
    hints: ['Gợi ý 1: Khai báo grid-template-columns: 1fr bên ngoài media query.', 'Gợi ý 2: Trong @media (min-width: 768px), chuyển lưới thành repeat(3, 1fr).'],
    solution: '.luoi-lich {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n@media (min-width: 768px) {\n  .luoi-lich {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n',
    glossaryTerms: [
      { term: 'media query', vi: 'Truy vấn phương tiện', desc: 'Quy tắc áp dụng CSS khi điều kiện như chiều rộng màn hình được thỏa mãn.' },
      { term: 'mobile-first', vi: 'Ưu tiên thiết bị di động', desc: 'Cách viết kiểu cơ sở cho màn hình nhỏ rồi bổ sung cho màn hình rộng.' }
    ]
  },
  {
    id: 'css-23',
    chapterId: 'css-ch05',
    chapterTitle: 'Chương 5: Grid, responsive và transition',
    title: 'Tái sử dụng màu bằng biến CSS',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p><strong>Biến CSS (custom property)</strong> thường khai báo trong <code>:root</code> với tên bắt đầu bằng hai dấu gạch ngang, rồi dùng lại qua <code>var(...)</code>.</p>' +
      '<p>Khung có sẵn: nút <code>.nut-dat-ban</code>. Hãy dùng biến <code>--mau-chu-dao</code> để tô nền xanh lá cho nút.</p>',
    examples: [{ label: 'Biến màu chủ đạo của quán', code: ':root { --mau-chu-dao: rgb(25, 135, 84); }\n.nut-dat-ban { background-color: var(--mau-chu-dao); }' }],
    requirements: ['Khai báo --mau-chu-dao trong :root', 'Dùng biến đó làm màu nền của nút đặt bàn'],
    starterCode: '/* Khai báo và sử dụng biến màu của thương hiệu */\n',
    extraFiles: { html: '<button class="nut-dat-ban">Đặt bàn</button>' },
    tests: [
      { id: 'css-23-t1', label: 'Nền nút được tính từ biến màu', type: 'css-prop', selector: '.nut-dat-ban', prop: 'background-color', expected: 'rgb(25, 135, 84)', errorMessage: 'Nền nút cần dùng biến --mau-chu-dao có màu xanh lá.' },
      { id: 'css-23-t2', label: 'Mã có khai báo và sử dụng biến CSS', type: 'js-check', code: 'var css = code.toLowerCase(); return css.indexOf("--mau-chu-dao") !== -1 && css.indexOf("var(--mau-chu-dao)") !== -1 && css.indexOf(":root") !== -1;', errorMessage: 'Khai báo biến trong :root rồi sử dụng bằng var(--mau-chu-dao).' }
    ],
    hints: ['Gợi ý 1: Khai báo biến trong selector :root.', 'Gợi ý 2: Đặt background-color: var(--mau-chu-dao) cho nút.'],
    solution: ':root {\n  --mau-chu-dao: rgb(25, 135, 84);\n}\n.nut-dat-ban {\n  background-color: var(--mau-chu-dao);\n}\n',
    glossaryTerms: [
      { term: 'custom property', vi: 'Thuộc tính tùy chỉnh', desc: 'Biến CSS do người viết đặt tên và tái sử dụng trong nhiều quy tắc.' },
      { term: 'var()', vi: 'Hàm lấy biến CSS', desc: 'Hàm đọc giá trị custom property để dùng trong một khai báo CSS.' }
    ]
  },
  {
    id: 'css-24',
    chapterId: 'css-ch05',
    chapterTitle: 'Chương 5: Grid, responsive và transition',
    title: 'Tạo chuyển động nhẹ với transition',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p><code>transition</code> giúp thay đổi giá trị CSS diễn ra mượt trong một khoảng thời gian. Nên chỉ định thuộc tính cần chuyển và thời lượng vừa phải để giao diện không gây mất tập trung.</p>' +
      '<p>Khung có sẵn: nút <code>.nut-xem-thuc-don</code>. Hãy chuyển màu nền trong 0.3 giây khi người dùng rê chuột lên nút.</p>',
    examples: [{ label: 'Nút đổi màu nhẹ nhàng', code: '.nut-xem-thuc-don { transition: background-color 0.3s ease; }\n.nut-xem-thuc-don:hover { background-color: rgb(25, 135, 84); }' }],
    requirements: ['Tạo transition cho background-color', 'Đặt thời lượng chuyển tiếp 0.3 giây'],
    starterCode: '/* Làm màu nền nút chuyển đổi mượt hơn */\n',
    extraFiles: { html: '<button class="nut-xem-thuc-don">Xem thực đơn</button>' },
    tests: [
      { id: 'css-24-t1', label: 'Thuộc tính chuyển tiếp là màu nền', type: 'css-prop', selector: '.nut-xem-thuc-don', prop: 'transition-property', expected: 'background-color', errorMessage: 'Đặt transition cho thuộc tính background-color.' },
      { id: 'css-24-t2', label: 'Thời lượng chuyển tiếp là 0.3 giây', type: 'css-prop', selector: '.nut-xem-thuc-don', prop: 'transition-duration', expected: '0.3s', errorMessage: 'Đặt thời lượng transition là 0.3s.' }
    ],
    hints: ['Gợi ý 1: Khai báo transition trên nút ở trạng thái bình thường.', 'Gợi ý 2: Dùng transition: background-color 0.3s ease.'],
    solution: '.nut-xem-thuc-don {\n  background-color: rgb(52, 58, 64);\n  transition: background-color 0.3s ease;\n}\n.nut-xem-thuc-don:hover {\n  background-color: rgb(25, 135, 84);\n}\n',
    glossaryTerms: [
      { term: 'transition', vi: 'Chuyển tiếp', desc: 'Hiệu ứng làm thay đổi giá trị CSS mượt theo thời gian.' },
      { term: 'transition-duration', vi: 'Thời lượng chuyển tiếp', desc: 'Khoảng thời gian hiệu ứng transition diễn ra.' }
    ]
  },
  {
    id: 'css-25',
    chapterId: 'css-ch05',
    chapterTitle: 'Chương 5: Grid, responsive và transition',
    title: 'Tổng kết Chương 5: Trang giới thiệu quán cà phê',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 10,
    isChapterSummary: true,
    viewportWidth: 375,
    theory:
      '<p>Trong bài tổng kết, hãy kết hợp biến màu, bố cục Grid mobile-first và transition cho nút kêu gọi hành động.</p>' +
      '<p>Khung HTML có sẵn: <code>.gioi-thieu</code>, lưới <code>.luoi-do-uong</code> gồm ba card và nút <code>.nut-dat-ban</code>. Bài được chấm ở viewport rộng 375px.</p>',
    examples: [{ label: 'Hero và lưới đồ uống responsive', code: ':root { --mau-chu-dao: rgb(25, 135, 84); }\n.luoi-do-uong { display: grid; grid-template-columns: 1fr; }\n@media (min-width: 768px) { .luoi-do-uong { grid-template-columns: repeat(2, 1fr); } }\n.nut-dat-ban { transition: background-color 0.25s ease; }' }],
    requirements: ['Dùng biến CSS trong :root cho màu chủ đạo', 'Tạo lưới một cột trên mobile và nhiều cột ở màn hình rộng', 'Thêm transition cho nút đặt bàn'],
    starterCode: '/* Hoàn thiện trang giới thiệu quán cho cả điện thoại và máy tính */\n',
    extraFiles: { html: '<header class="gioi-thieu"><h1>Góc Nhỏ Cà Phê</h1><p>Cà phê rang xay mỗi sáng.</p><button class="nut-dat-ban">Đặt bàn</button></header><section class="luoi-do-uong"><article class="card">Cà phê sữa</article><article class="card">Trà sen</article><article class="card">Bạc xỉu</article></section>' },
    tests: [
      { id: 'css-25-t1', label: 'Màu chủ đạo được áp dụng qua biến', type: 'css-prop', selector: '.gioi-thieu', prop: 'background-color', expected: 'rgb(25, 135, 84)', errorMessage: 'Dùng biến --mau-chu-dao làm nền phần giới thiệu.' },
      { id: 'css-25-t2', label: 'Lưới mobile một cột và có quy tắc breakpoint', type: 'js-check', code: 'var grid = document.querySelector(".luoi-do-uong"); var css = code.toLowerCase(); if (!grid) return false; return css.indexOf(":root") !== -1 && css.indexOf("var(--mau-chu-dao)") !== -1 && css.indexOf("@media") !== -1 && css.indexOf("repeat(2, 1fr)") !== -1 && getComputedStyle(grid).gridTemplateColumns.trim().split(/\\s+/).length === 1;', errorMessage: 'Ở 375px cần một cột; dùng biến CSS và media query để mở rộng ở màn hình lớn.' },
      { id: 'css-25-t3', label: 'Nút có chuyển tiếp màu nền', type: 'css-prop', selector: '.nut-dat-ban', prop: 'transition-property', expected: 'background-color', errorMessage: 'Thêm transition cho background-color của nút.' },
      { id: 'css-25-t4', label: 'Nút chuyển tiếp trong 0.25 giây', type: 'css-prop', selector: '.nut-dat-ban', prop: 'transition-duration', expected: '0.25s', errorMessage: 'Đặt thời lượng transition của nút là 0.25s.' }
    ],
    hints: ['Gợi ý 1: Khai báo màu trong :root và dùng var(--mau-chu-dao).', 'Gợi ý 2: Đặt lưới một cột trước, rồi thêm media query cho màn hình rộng.'],
    solution: ':root {\n  --mau-chu-dao: rgb(25, 135, 84);\n}\n.gioi-thieu {\n  box-sizing: border-box;\n  padding: 24px;\n  background-color: var(--mau-chu-dao);\n  color: rgb(255, 255, 255);\n}\n.luoi-do-uong {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 16px;\n}\n.card {\n  padding: 16px;\n  border-radius: 12px;\n}\n.nut-dat-ban {\n  transition: background-color 0.25s ease;\n}\n.nut-dat-ban:hover {\n  background-color: rgb(16, 95, 60);\n}\n@media (min-width: 768px) {\n  .luoi-do-uong {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n',
    glossaryTerms: [
      { term: 'responsive design', vi: 'Thiết kế đáp ứng', desc: 'Cách thiết kế giúp bố cục thích nghi với nhiều kích thước màn hình.' },
      { term: 'CSS custom property', vi: 'Biến CSS', desc: 'Giá trị CSS có tên riêng, có thể dùng lại qua hàm var().' }
    ],
    englishReading: [
      { phrase: 'Mobile-first approach', explanation: 'Cụm thường gặp trong tài liệu responsive, chỉ cách bắt đầu từ bố cục màn hình nhỏ.' },
      { phrase: 'CSS custom properties', explanation: 'Tên gọi trong MDN cho các biến CSS khai báo bằng tên bắt đầu với hai dấu gạch ngang.' }
    ]
  }
]);
