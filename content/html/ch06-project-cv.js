/* Khóa HTML — Dự án cuối: CV cá nhân cho vị trí Junior */
window.MamCode.registerLessons('html', [
  {
    id: 'html-36',
    chapterId: 'html-ch06',
    chapterTitle: 'Dự án cuối khóa: CV cá nhân Junior',
    title: 'Dựng trang CV cá nhân hoàn chỉnh',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 15,
    isChapterSummary: false,
    isFinalProject: true,
    theory:
      '<p>Hãy kết hợp kiến thức HTML đã học để tạo trang CV cá nhân có cấu trúc rõ ràng: metadata, vùng semantic, kỹ năng, kinh nghiệm, liên kết và form liên hệ.</p>' +
      '<p>Chọn đúng phần tử cho từng nội dung, cung cấp alt cho ảnh, liên kết label với trường nhập và dùng bảng cho dữ liệu dạng hàng/cột. Form trong dự án tĩnh chỉ minh họa giao diện, chưa gửi dữ liệu lên máy chủ.</p>',
    examples: [{ label: 'Khung CV ứng tuyển Junior', code: '<header><h1>Nguyễn Minh Anh</h1><p>Frontend Junior</p></header>\n<main><section><h2>Kỹ năng</h2><ul><li>HTML</li><li>CSS</li></ul></section></main>' }],
    requirements: [
      'Tạo tài liệu HTML5 tiếng Việt có title và meta description',
      'Dùng header, nav, main, section, article và footer để tổ chức CV',
      'Trình bày kỹ năng bằng danh sách lồng nhau, kinh nghiệm bằng bảng, kèm liên kết và ảnh có alt',
      'Tạo form liên hệ có label liên kết, email bắt buộc, textarea và nút gửi'
    ],
    starterCode: '<!-- Xây dựng CV cá nhân hoàn chỉnh từ khung tài liệu -->\n',
    tests: [
      { id: 'html-36-t1', label: 'Khai báo doctype HTML5', type: 'html-includes', text: '<!doctype html>', errorMessage: 'Tài liệu cần bắt đầu bằng khai báo <!doctype html>.' },
      { id: 'html-36-t2', label: 'Tài liệu đặt ngôn ngữ tiếng Việt', type: 'dom-attr', selector: 'html', attr: 'lang', valueEquals: 'vi', errorMessage: 'Đặt lang="vi" trên phần tử html.' },
      { id: 'html-36-t3', label: 'Có tiêu đề và mô tả trang', type: 'dom-nonempty', selector: 'head > title', minLen: 5, errorMessage: 'Thêm title có tên ứng viên và vị trí ứng tuyển trong head.' },
      { id: 'html-36-t4', label: 'Có các vùng semantic chính', type: 'dom-exists', selector: 'header > nav', errorMessage: 'CV cần header có nav chứa điều hướng.' },
      { id: 'html-36-t5', label: 'Có nội dung main và footer', type: 'dom-exists', selector: 'main > section', errorMessage: 'Đặt nội dung CV trong main và section.' },
      { id: 'html-36-t6', label: 'CV có đúng một tiêu đề h1', type: 'dom-count', selector: 'h1', min: 1, max: 1, errorMessage: 'Dùng đúng một h1 cho tên ứng viên.' },
      { id: 'html-36-t7', label: 'Có danh sách kỹ năng lồng nhau', type: 'dom-count', selector: 'section#ky-nang ul > li > ul > li', min: 3, errorMessage: 'Nhóm kỹ năng cần có ít nhất ba mục trong danh sách con.' },
      { id: 'html-36-t8', label: 'Bảng kinh nghiệm có tiêu đề và dữ liệu', type: 'dom-exists', selector: 'table > thead', errorMessage: 'Tạo thead để chứa tiêu đề các cột kinh nghiệm.' },
      { id: 'html-36-t9', label: 'Bảng có hàng dữ liệu', type: 'dom-nonempty', selector: 'table > tbody td', minLen: 2, errorMessage: 'Thêm dữ liệu kinh nghiệm vào các ô td trong tbody.' },
      { id: 'html-36-t10', label: 'Có liên kết email liên hệ', type: 'dom-attr', selector: 'a[href^="mailto:"]', attr: 'href', valueIncludes: 'mailto:', errorMessage: 'Thêm liên kết mailto để nhà tuyển dụng liên hệ.' },
      { id: 'html-36-t11', label: 'Ảnh hồ sơ có mô tả thay thế', type: 'dom-attr', selector: 'img', attr: 'alt', nonEmpty: true, errorMessage: 'Ảnh hồ sơ cần có alt mô tả phù hợp.' },
      { id: 'html-36-t12', label: 'Form có nhãn email liên kết', type: 'dom-exists', selector: 'form label[for="email-lien-he"]', errorMessage: 'Tạo label for="email-lien-he" cho trường email.' },
      { id: 'html-36-t13', label: 'Email liên hệ là trường bắt buộc', type: 'dom-attr', selector: 'form input[type="email"][id="email-lien-he"]', attr: 'required', errorMessage: 'Thêm required cho trường email liên hệ có id="email-lien-he".' },
      { id: 'html-36-t14', label: 'Form có ô nhắn tin và nút gửi', type: 'dom-exists', selector: 'form textarea', errorMessage: 'Thêm textarea để người xem viết lời nhắn.' },
      { id: 'html-36-t15', label: 'Có nút gửi biểu mẫu', type: 'dom-exists', selector: 'form button[type="submit"]', errorMessage: 'Thêm button type="submit" vào form liên hệ.' },
      { id: 'html-36-t16', label: 'Có meta description trong head', type: 'dom-attr', selector: 'head > meta[name="description"]', attr: 'content', nonEmpty: true, errorMessage: 'Thêm meta description có nội dung mô tả CV.' },
      { id: 'html-36-t17', label: 'Có article cho dự án', type: 'dom-exists', selector: 'main article', errorMessage: 'Dùng article cho nội dung dự án có thể đứng riêng.' },
      { id: 'html-36-t18', label: 'Có footer cuối CV', type: 'dom-exists', selector: 'footer', errorMessage: 'Thêm footer có thông tin cuối trang CV.' },
      { id: 'html-36-t19', label: 'Ảnh hồ sơ có đường dẫn nguồn', type: 'dom-attr', selector: 'img', attr: 'src', nonEmpty: true, errorMessage: 'Thêm thuộc tính src trỏ đến ảnh hồ sơ.' }
    ],
    hints: [
      'Gợi ý 1: Hoàn thiện doctype/head trước, sau đó chia CV thành header, nav, main, các section và footer.',
      'Gợi ý 2: Kiểm tra từng nhóm: danh sách kỹ năng, bảng kinh nghiệm, ảnh-alt, liên kết email và form có label.'
    ],
    solution:
      '<!doctype html>\n' +
      '<html lang="vi">\n' +
      '<head>\n' +
      '  <meta charset="utf-8">\n' +
      '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
      '  <title>CV Nguyễn Minh Anh - Frontend Junior</title>\n' +
      '  <meta name="description" content="CV của Nguyễn Minh Anh, ứng viên Frontend Junior tại Đà Nẵng.">\n' +
      '</head>\n' +
      '<body>\n' +
      '  <header>\n' +
      '    <img src="assets/logo.svg" alt="Biểu tượng hồ sơ của Nguyễn Minh Anh">\n' +
      '    <h1>Nguyễn Minh Anh</h1>\n' +
      '    <p>Ứng viên Frontend Junior tại Đà Nẵng</p>\n' +
      '    <nav aria-label="Điều hướng CV"><a href="#ky-nang">Kỹ năng</a> <a href="#kinh-nghiem">Kinh nghiệm</a> <a href="#lien-he">Liên hệ</a></nav>\n' +
      '  </header>\n' +
      '  <main>\n' +
      '    <section id="gioi-thieu"><h2>Giới thiệu</h2><article><p>Mình yêu thích xây dựng giao diện dễ dùng và đang tìm cơ hội đầu tiên trong ngành.</p></article></section>\n' +
      '    <section id="ky-nang"><h2>Kỹ năng</h2><ul><li>Frontend<ul><li>HTML ngữ nghĩa</li><li>CSS responsive</li><li>JavaScript cơ bản</li></ul></li><li>Công cụ<ul><li>Git và GitHub</li></ul></li></ul></section>\n' +
      '    <section id="kinh-nghiem"><h2>Kinh nghiệm và học vấn</h2><table>\n' +
      '      <thead><tr><th scope="col">Thời gian</th><th scope="col">Nội dung</th></tr></thead>\n' +
      '      <tbody><tr><th scope="row">2025</th><td>Dự án nhóm: trang giới thiệu quán cà phê</td></tr><tr><th scope="row">2024–2025</th><td>Học phát triển web tại MầmCode</td></tr></tbody>\n' +
      '    </table></section>\n' +
      '    <section id="du-an"><h2>Dự án tiêu biểu</h2><article><h3>Trang giới thiệu quán cà phê</h3><p>Xây trang menu và thông tin liên hệ bằng HTML.</p><a href="https://github.com/">Xem mã nguồn trên GitHub</a></article></section>\n' +
      '    <section id="lien-he"><h2>Liên hệ</h2><p>Email: <a href="mailto:minhanh@example.com">minhanh@example.com</a></p>\n' +
      '      <form><label for="email-lien-he">Email của bạn</label><input id="email-lien-he" type="email" name="email" required placeholder="ten@vidu.vn">\n' +
      '        <label for="loi-nhan">Lời nhắn</label><textarea id="loi-nhan" name="loi-nhan"></textarea><button type="submit">Gửi lời nhắn</button></form>\n' +
      '    </section>\n' +
      '  </main>\n' +
      '  <footer><p>CV cá nhân của Nguyễn Minh Anh</p></footer>\n' +
      '</body>\n' +
      '</html>\n',
    glossaryTerms: [
      { term: 'portfolio', vi: 'Hồ sơ năng lực', desc: 'Tập hợp thông tin, kỹ năng và dự án giúp ứng viên giới thiệu năng lực.' },
      { term: 'final project', vi: 'Dự án cuối khóa', desc: 'Bài thực hành tổng hợp kiến thức đã học thành một sản phẩm hoàn chỉnh.' }
    ]
  }
]);
