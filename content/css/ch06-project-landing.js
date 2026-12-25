/* Khóa CSS — Dự án cuối: Landing page responsive */
window.MamCode.registerLessons('css', [
  {
    id: 'css-26',
    chapterId: 'css-ch06',
    chapterTitle: 'Dự án cuối khóa: Landing page responsive',
    title: 'Hoàn thiện landing page cho quán cà phê',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 15,
    isChapterSummary: false,
    isFinalProject: true,
    viewportWidth: 375,
    theory:
      '<p>Dự án cuối khóa kết hợp Flexbox cho thanh điều hướng, Grid cho danh sách món, biến CSS cho màu thương hiệu và box model cho card.</p>' +
      '<p>Khung có sẵn: <code>.navbar</code>, <code>.hero</code>, lưới <code>.danh-sach-mon</code>, các card <code>.mon</code> và nút <code>.nut-dat-ban</code>. Bài được kiểm tra ở viewport mobile 375px.</p>',
    examples: [{ label: 'Khung giao diện quán cà phê', code: ':root { --mau-chu-dao: rgb(44, 62, 80); }\n.navbar { display: flex; flex-wrap: wrap; }\n.danh-sach-mon { display: grid; grid-template-columns: 1fr; }\n@media (min-width: 768px) { .danh-sach-mon { grid-template-columns: repeat(3, 1fr); } }' }],
    requirements: ['Dùng biến CSS cho màu chính và áp dụng vào hero', 'Dùng Flexbox để sắp xếp navbar', 'Tạo lưới món mobile một cột và media query cho desktop', 'Định dạng card với box-sizing, padding và bo góc; thêm transition cho nút'],
    starterCode: '/* Hoàn thiện landing page của quán cà phê cho mobile và desktop */\n',
    extraFiles: { html: '<header class="navbar"><a class="logo" href="#top">Mộc Cà Phê</a><nav><a href="#mon">Thực đơn</a><a href="#gioi-thieu">Câu chuyện</a></nav></header><main id="top"><section class="hero"><h1>Cà phê chậm, ngày an yên</h1><p>Hạt rang mỗi tuần tại Đà Lạt.</p><button class="nut-dat-ban">Đặt bàn</button></section><section id="mon" class="danh-sach-mon"><article class="mon"><h2>Americano</h2><p>Vị đậm, hậu ngọt.</p></article><article class="mon"><h2>Cà phê sữa</h2><p>Hương vị thân quen.</p></article><article class="mon"><h2>Trà đào</h2><p>Thơm mát mỗi ngày.</p></article></section></main>' },
    tests: [
      { id: 'css-26-t1', label: 'Navbar dùng Flexbox', type: 'css-prop', selector: '.navbar', prop: 'display', expected: 'flex', errorMessage: 'Đặt display: flex cho .navbar.' },
      { id: 'css-26-t2', label: 'Hero dùng màu biến thương hiệu', type: 'css-prop', selector: '.hero', prop: 'background-color', expected: 'rgb(44, 62, 80)', errorMessage: 'Khai báo biến màu trong :root và dùng biến đó cho .hero.' },
      { id: 'css-26-t3', label: 'Lưới mobile một cột và có media query', type: 'js-check', code: 'var grid = document.querySelector(".danh-sach-mon"); var css = code.toLowerCase(); if (!grid) return false; return css.indexOf("@media") !== -1 && css.indexOf("repeat(3, 1fr)") !== -1 && getComputedStyle(grid).gridTemplateColumns.trim().split(/\\s+/).length === 1;', errorMessage: 'Ở 375px lưới cần một cột; thêm media query để mở rộng thành ba cột.' },
      { id: 'css-26-t4', label: 'Card tính cả padding trong kích thước', type: 'css-prop', selector: '.mon', prop: 'box-sizing', expected: 'border-box', errorMessage: 'Đặt box-sizing: border-box cho các card món.' },
      { id: 'css-26-t5', label: 'Nút có transition 0.25 giây', type: 'css-prop', selector: '.nut-dat-ban', prop: 'transition-duration', expected: '0.25s', errorMessage: 'Thêm transition 0.25s cho nút đặt bàn.' }
    ],
    hints: ['Gợi ý 1: Khai báo màu bằng custom property trong :root; dùng Flexbox cho navbar.', 'Gợi ý 2: Đặt grid một cột trước, rồi dùng media query min-width 768px cho desktop.'],
    solution: ':root {\n  --mau-chu-dao: rgb(44, 62, 80);\n  --mau-nen-card: rgb(248, 249, 250);\n}\n* {\n  box-sizing: border-box;\n}\n.navbar {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  padding: 16px;\n}\n.navbar nav {\n  display: flex;\n  gap: 12px;\n}\n.hero {\n  padding: 32px 20px;\n  background-color: var(--mau-chu-dao);\n  color: rgb(255, 255, 255);\n}\n.danh-sach-mon {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 16px;\n  padding: 20px;\n}\n.mon {\n  box-sizing: border-box;\n  padding: 18px;\n  border-radius: 12px;\n  background-color: var(--mau-nen-card);\n}\n.nut-dat-ban {\n  padding: 10px 16px;\n  background-color: rgb(25, 135, 84);\n  color: rgb(255, 255, 255);\n  transition: background-color 0.25s ease;\n}\n.nut-dat-ban:hover {\n  background-color: rgb(16, 95, 60);\n}\n@media (min-width: 768px) {\n  .danh-sach-mon {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n',
    glossaryTerms: [
      { term: 'landing page', vi: 'Trang đích', desc: 'Trang tập trung giới thiệu một sản phẩm, dịch vụ hoặc lời kêu gọi hành động.' },
      { term: 'breakpoint', vi: 'Điểm ngắt', desc: 'Ngưỡng điều kiện thường dùng trong media query để đổi bố cục.' }
    ]
  }
]);
