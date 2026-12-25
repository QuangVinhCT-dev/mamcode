/* Khóa HTML — Chương 5: Ngữ nghĩa, accessibility, SEO và media */
window.MamCode.registerLessons('html', [
  {
    id: 'html-29',
    chapterId: 'html-ch05',
    chapterTitle: 'Chương 5: Ngữ nghĩa, accessibility, SEO và media',
    title: 'Dùng các vùng ngữ nghĩa chính',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p>Các phần tử ngữ nghĩa (semantic elements) cho biết vai trò của từng vùng trang. <code>&lt;header&gt;</code> thường chứa phần mở đầu; <code>&lt;nav&gt;</code> chứa điều hướng; <code>&lt;main&gt;</code> bao nội dung chính.</p>' +
      '<p>Dùng <code>&lt;footer&gt;</code> cho thông tin cuối trang. Chọn đúng vùng giúp trình duyệt, công cụ hỗ trợ và lập trình viên hiểu cấu trúc nhanh hơn.</p>',
    examples: [{ label: 'Trang giới thiệu câu lạc bộ ở trường', code: '<header><h1>Câu lạc bộ Lập trình</h1><nav aria-label="Điều hướng chính"><a href="#hoat-dong">Hoạt động</a></nav></header>\n<main id="hoat-dong"><h2>Hoạt động tuần này</h2></main>\n<footer><p>Liên hệ ban chủ nhiệm</p></footer>' }],
    requirements: [
      'Tạo header có nav chứa liên kết điều hướng',
      'Đặt nội dung chính bên trong main',
      'Thêm footer có thông tin cuối trang'
    ],
    starterCode: '<!-- Tạo khung ngữ nghĩa cho trang câu lạc bộ -->\n',
    tests: [
      { id: 'html-29-t1', label: 'Có nav bên trong header', type: 'dom-exists', selector: 'header > nav', errorMessage: 'Đặt thẻ <nav> điều hướng bên trong <header>.' },
      { id: 'html-29-t2', label: 'Có vùng nội dung chính', type: 'dom-exists', selector: 'main', errorMessage: 'Dùng thẻ <main> để bao nội dung chính của trang.' },
      { id: 'html-29-t3', label: 'Có vùng cuối trang', type: 'dom-exists', selector: 'footer', errorMessage: 'Thêm thẻ <footer> cho thông tin cuối trang.' }
    ],
    hints: [
      'Gợi ý 1: Đặt tiêu đề và nav trong header, rồi tạo main cho phần nội dung.',
      'Gợi ý 2: Thêm footer sau main và đặt thông tin liên hệ vào bên trong.'
    ],
    solution: '<header><h1>Câu lạc bộ Lập trình</h1><nav aria-label="Điều hướng chính"><a href="#hoat-dong">Hoạt động</a></nav></header>\n<main id="hoat-dong"><h2>Hoạt động tuần này</h2></main>\n<footer><p>Liên hệ ban chủ nhiệm</p></footer>\n',
    glossaryTerms: [
      { term: 'semantic element', vi: 'Phần tử ngữ nghĩa', desc: 'Phần tử HTML thể hiện rõ vai trò của vùng nội dung.' },
      { term: 'landmark', vi: 'Vùng điều hướng nội dung', desc: 'Vùng quan trọng như main hoặc nav giúp công nghệ hỗ trợ di chuyển nhanh.' }
    ]
  },
  {
    id: 'html-30',
    chapterId: 'html-ch05',
    chapterTitle: 'Chương 5: Ngữ nghĩa, accessibility, SEO và media',
    title: 'Phân chia nội dung bằng section và article',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p>Dùng <code>&lt;section&gt;</code> để nhóm nội dung cùng chủ đề, thường có tiêu đề riêng. Dùng <code>&lt;article&gt;</code> cho nội dung độc lập có thể đứng riêng như một bài viết hoặc dự án trong portfolio.</p>' +
      '<p>Phần tử <code>&lt;figure&gt;</code> gom hình minh họa với chú thích <code>&lt;figcaption&gt;</code>, chẳng hạn ảnh sản phẩm trong bài giới thiệu dự án.</p>',
    examples: [{ label: 'Bài viết về dự án tốt nghiệp', code: '<section>\n  <h2>Dự án nổi bật</h2>\n  <article><h3>Trang đặt vé xe</h3><p>Trang giúp hành khách tra cứu chuyến xe.</p></article>\n  <figure><img src="assets/logo.svg" alt="Biểu tượng dự án"><figcaption>Giao diện trang dự án</figcaption></figure>\n</section>' }],
    requirements: [
      'Nhóm nội dung cùng chủ đề trong section có tiêu đề',
      'Đặt bài viết độc lập trong article',
      'Gắn chú thích hình ảnh bằng figure và figcaption'
    ],
    starterCode: '<!-- Nhóm phần giới thiệu dự án tốt nghiệp -->\n',
    tests: [
      { id: 'html-30-t1', label: 'Section có tiêu đề', type: 'dom-nonempty', selector: 'section > h2', minLen: 3, errorMessage: 'Thêm tiêu đề h2 bên trong section để nêu chủ đề của nhóm.' },
      { id: 'html-30-t2', label: 'Có nội dung độc lập trong article', type: 'dom-nonempty', selector: 'section article', minLen: 3, errorMessage: 'Đặt nội dung của một bài viết hoặc dự án trong article.' },
      { id: 'html-30-t3', label: 'Hình minh họa có chú thích', type: 'dom-nonempty', selector: 'figure > figcaption', minLen: 3, errorMessage: 'Thêm figcaption bên trong figure để mô tả hình minh họa.' }
    ],
    hints: [
      'Gợi ý 1: Bọc nhóm nội dung và tiêu đề h2 trong section.',
      'Gợi ý 2: Đặt bài viết trong article; dùng figure bao ảnh và figcaption.'
    ],
    solution: '<section>\n  <h2>Dự án nổi bật</h2>\n  <article><h3>Trang đặt vé xe</h3><p>Trang giúp hành khách tra cứu chuyến xe.</p></article>\n  <figure><img src="assets/logo.svg" alt="Biểu tượng dự án"><figcaption>Giao diện trang dự án</figcaption></figure>\n</section>\n',
    glossaryTerms: [
      { term: 'section', vi: 'Phần nội dung theo chủ đề', desc: 'Phần tử nhóm nội dung liên quan, thường có tiêu đề.' },
      { term: 'article', vi: 'Bài viết độc lập', desc: 'Phần tử chứa nội dung có thể được đọc hoặc phân phối riêng.' },
      { term: 'figcaption', vi: 'Chú thích hình', desc: 'Phần tử cung cấp chú thích cho nội dung trong figure.' }
    ]
  },
  {
    id: 'html-31',
    chapterId: 'html-ch05',
    chapterTitle: 'Chương 5: Ngữ nghĩa, accessibility, SEO và media',
    title: 'Viết alt hữu ích cho hình ảnh',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p>Accessibility (khả năng tiếp cận) giúp nhiều người dùng, kể cả người dùng trình đọc màn hình, hiểu và thao tác được với trang.</p>' +
      '<p>Ảnh truyền tải thông tin cần có <code>alt</code> mô tả ngắn gọn ý nghĩa. Ảnh chỉ trang trí nên dùng <code>alt=""</code> để công nghệ hỗ trợ bỏ qua, thay vì đọc tên tệp vô nghĩa.</p>',
    examples: [{ label: 'Ảnh món ăn trên trang quán cà phê', code: '<img class="mon-chinh" src="assets/logo.svg" alt="Bánh mì trứng và cà phê sữa đá">\n<img class="hoa-tiet" src="assets/logo.svg" alt="">' }],
    requirements: [
      'Mô tả ảnh nội dung bằng alt có chữ',
      'Để alt rỗng cho ảnh chỉ trang trí'
    ],
    starterCode: '<!-- Mô tả ảnh món ăn và bỏ qua ảnh trang trí -->\n',
    tests: [
      { id: 'html-31-t1', label: 'Ảnh nội dung có mô tả thay thế', type: 'dom-attr', selector: 'img.mon-chinh', attr: 'alt', nonEmpty: true, errorMessage: 'Ảnh món ăn cần có alt mô tả điều người dùng nhìn thấy.' },
      { id: 'html-31-t2', label: 'Ảnh trang trí có alt rỗng', type: 'dom-attr', selector: 'img.hoa-tiet', attr: 'alt', valueEquals: '', errorMessage: 'Đặt alt="" cho ảnh chỉ dùng để trang trí.' }
    ],
    hints: [
      'Gợi ý 1: Viết mô tả ngắn cho ảnh món ăn trong thuộc tính alt.',
      'Gợi ý 2: Ảnh trang trí vẫn cần thuộc tính alt, nhưng giá trị để trống.'
    ],
    solution: '<img class="mon-chinh" src="assets/logo.svg" alt="Bánh mì trứng và cà phê sữa đá">\n<img class="hoa-tiet" src="assets/logo.svg" alt="">\n',
    glossaryTerms: [
      { term: 'accessibility', vi: 'Khả năng tiếp cận', desc: 'Thiết kế giúp người dùng với nhu cầu và cách tương tác khác nhau sử dụng được trang.' },
      { term: 'alternative text', vi: 'Văn bản thay thế', desc: 'Mô tả ảnh bằng alt để truyền tải thông tin khi không nhìn thấy ảnh.' }
    ]
  },
  {
    id: 'html-32',
    chapterId: 'html-ch05',
    chapterTitle: 'Chương 5: Ngữ nghĩa, accessibility, SEO và media',
    title: 'Đặt tên dễ hiểu cho điều khiển',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p>Nhãn nhìn thấy được là cách ưu tiên để mô tả ô nhập: liên kết <code>&lt;label for&gt;</code> với <code>id</code> tương ứng giúp người dùng hiểu cần điền gì.</p>' +
      '<p>Với nút chỉ có biểu tượng và không có chữ hiển thị, dùng <code>aria-label</code> để cung cấp tên cho công nghệ hỗ trợ. Không dùng aria-label thay cho nhãn nhìn thấy được khi có thể hiển thị nhãn.</p>',
    examples: [{ label: 'Tìm kiếm việc làm', code: '<form>\n  <label for="tu-khoa">Từ khóa tìm việc</label>\n  <input id="tu-khoa" type="search">\n  <button type="button" aria-label="Xóa từ khóa">×</button>\n</form>' }],
    requirements: [
      'Liên kết nhãn nhìn thấy được với ô tìm kiếm bằng for và id',
      'Đặt aria-label mô tả cho nút chỉ có biểu tượng'
    ],
    starterCode: '<form>\n  <!-- Thêm ô tìm kiếm có nhãn và nút xóa có tên truy cập -->\n</form>\n',
    tests: [
      { id: 'html-32-t1', label: 'Có nhãn liên kết với ô tìm kiếm', type: 'dom-exists', selector: 'form label[for="tu-khoa"]', errorMessage: 'Tạo label có for="tu-khoa" để mô tả ô tìm kiếm.' },
      { id: 'html-32-t2', label: 'Ô tìm kiếm có id tương ứng', type: 'dom-exists', selector: 'form input[id="tu-khoa"]', errorMessage: 'Đặt id="tu-khoa" cho ô nhập để khớp với thuộc tính for.' },
      { id: 'html-32-t3', label: 'Nút biểu tượng có aria-label', type: 'dom-attr', selector: 'form button', attr: 'aria-label', nonEmpty: true, errorMessage: 'Thêm aria-label ngắn gọn mô tả thao tác của nút biểu tượng.' }
    ],
    hints: [
      'Gợi ý 1: Dùng cùng giá trị tu-khoa cho for của label và id của input.',
      'Gợi ý 2: Thêm aria-label="Xóa từ khóa" vào button chỉ có biểu tượng.'
    ],
    solution: '<form>\n  <label for="tu-khoa">Từ khóa tìm việc</label>\n  <input id="tu-khoa" type="search">\n  <button type="button" aria-label="Xóa từ khóa">×</button>\n</form>\n',
    glossaryTerms: [
      { term: 'accessible name', vi: 'Tên truy cập', desc: 'Tên mà công nghệ hỗ trợ dùng để nhận diện một điều khiển.' },
      { term: 'aria-label', vi: 'Nhãn ARIA', desc: 'Thuộc tính cung cấp tên truy cập khi nhãn nhìn thấy được không phù hợp.' }
    ]
  },
  {
    id: 'html-33',
    chapterId: 'html-ch05',
    chapterTitle: 'Chương 5: Ngữ nghĩa, accessibility, SEO và media',
    title: 'Viết mô tả trang và metadata chia sẻ',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p>SEO cơ bản (tối ưu cho công cụ tìm kiếm) bắt đầu từ tiêu đề trang rõ ràng và meta description mô tả đúng nội dung.</p>' +
      '<p>Open Graph là bộ metadata giúp trang có tiêu đề và mô tả dễ hiểu khi được chia sẻ. Các thẻ meta này nằm trong <code>&lt;head&gt;</code> và không thay thế nội dung hữu ích trong trang.</p>',
    examples: [{ label: 'Metadata cho portfolio xin việc', code: '<head>\n  <title>Portfolio - Minh Anh</title>\n  <meta name="description" content="Các dự án web của Minh Anh, ứng viên Frontend Junior.">\n  <meta property="og:title" content="Portfolio của Minh Anh">\n  <meta property="og:description" content="Xem dự án và kỹ năng Frontend của Minh Anh.">\n</head>' }],
    requirements: [
      'Đặt tiêu đề trang trong head',
      'Thêm meta description có nội dung mô tả',
      'Thêm Open Graph title và description'
    ],
    starterCode: '<!doctype html>\n<html lang="vi">\n<head>\n  <meta charset="utf-8">\n  <!-- Bổ sung tiêu đề và mô tả để trang dễ tìm, dễ chia sẻ -->\n</head>\n<body><h1>Portfolio của Minh Anh</h1></body>\n</html>\n',
    tests: [
      { id: 'html-33-t1', label: 'Có tiêu đề trong head', type: 'dom-nonempty', selector: 'head > title', minLen: 5, errorMessage: 'Thêm title có nội dung vào head để đặt tên cho trang.' },
      { id: 'html-33-t2', label: 'Có mô tả trang không rỗng', type: 'dom-attr', selector: 'head > meta[name="description"]', attr: 'content', nonEmpty: true, errorMessage: 'Thêm meta name="description" có content mô tả portfolio.' },
      { id: 'html-33-t3', label: 'Có Open Graph title và description', type: 'dom-attr', selector: 'head > meta[property="og:title"]', attr: 'content', nonEmpty: true, errorMessage: 'Thêm meta property="og:title" có nội dung để chia sẻ trang.' },
      { id: 'html-33-t4', label: 'Open Graph có mô tả chia sẻ', type: 'dom-attr', selector: 'head > meta[property="og:description"]', attr: 'content', nonEmpty: true, errorMessage: 'Thêm meta property="og:description" có nội dung tóm tắt.' }
    ],
    hints: [
      'Gợi ý 1: Đặt title, description và hai thẻ Open Graph bên trong head.',
      'Gợi ý 2: Mỗi meta cần đúng name hoặc property, cùng content mô tả bằng tiếng Việt.'
    ],
    solution: '<!doctype html>\n<html lang="vi">\n<head>\n  <meta charset="utf-8">\n  <title>Portfolio - Minh Anh</title>\n  <meta name="description" content="Các dự án web của Minh Anh, ứng viên Frontend Junior.">\n  <meta property="og:title" content="Portfolio của Minh Anh">\n  <meta property="og:description" content="Xem dự án và kỹ năng Frontend của Minh Anh.">\n</head>\n<body><h1>Portfolio của Minh Anh</h1></body>\n</html>\n',
    glossaryTerms: [
      { term: 'meta description', vi: 'Mô tả trang', desc: 'Metadata ngắn giới thiệu nội dung trang cho công cụ tìm kiếm và người đọc.' },
      { term: 'Open Graph', vi: 'Metadata chia sẻ', desc: 'Các thuộc tính meta giúp định nghĩa cách trang xuất hiện khi được chia sẻ.' }
    ]
  },
  {
    id: 'html-34',
    chapterId: 'html-ch05',
    chapterTitle: 'Chương 5: Ngữ nghĩa, accessibility, SEO và media',
    title: 'Nhúng khung nội dung có giới hạn',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p>Thẻ <code>&lt;iframe&gt;</code> nhúng một trang hoặc media bên ngoài. Luôn đặt <code>title</code> mô tả nội dung để người dùng công nghệ hỗ trợ biết khung đó là gì.</p>' +
      '<p>Thuộc tính boolean <code>sandbox</code> giới hạn khả năng của nội dung nhúng. Chỉ cấp quyền thật sự cần thiết; tránh cấp đồng thời quyền script và cùng nguồn cho nội dung không đáng tin.</p>',
    examples: [{ label: 'Khung demo an toàn trên portfolio', code: '<iframe src="about:blank" title="Khung xem trước dự án" loading="lazy" sandbox=""></iframe>' }],
    requirements: [
      'Tạo iframe có tiêu đề mô tả',
      'Giới hạn iframe bằng thuộc tính sandbox'
    ],
    starterCode: '<!-- Thêm khung xem trước dự án với quyền hạn giới hạn -->\n',
    tests: [
      { id: 'html-34-t1', label: 'Iframe có tiêu đề mô tả', type: 'dom-attr', selector: 'iframe', attr: 'title', nonEmpty: true, errorMessage: 'Thêm title mô tả nội dung của iframe.' },
      { id: 'html-34-t2', label: 'Iframe có thuộc tính sandbox', type: 'dom-attr', selector: 'iframe', attr: 'sandbox', errorMessage: 'Thêm sandbox để giới hạn quyền của nội dung nhúng.' }
    ],
    hints: [
      'Gợi ý 1: Dùng title để nói rõ nội dung người dùng sẽ gặp trong iframe.',
      'Gợi ý 2: Thêm sandbox="" để không cấp quyền bổ sung cho nội dung nhúng.'
    ],
    solution: '<iframe src="about:blank" title="Khung xem trước dự án" loading="lazy" sandbox=""></iframe>\n',
    glossaryTerms: [
      { term: 'iframe', vi: 'Khung nội dung nhúng', desc: 'Phần tử tạo một ngữ cảnh duyệt lồng bên trong trang hiện tại.' },
      { term: 'sandbox', vi: 'Giới hạn quyền nhúng', desc: 'Thuộc tính giới hạn các khả năng mà nội dung trong iframe được phép dùng.' }
    ]
  },
  {
    id: 'html-35',
    chapterId: 'html-ch05',
    chapterTitle: 'Chương 5: Ngữ nghĩa, accessibility, SEO và media',
    title: 'Tổng kết Chương 5: Portfolio dễ hiểu và dễ tiếp cận',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 8,
    isChapterSummary: true,
    theory:
      '<p>Trong bài tổng kết, hãy dựng một phần portfolio có vùng ngữ nghĩa rõ ràng, tiêu đề theo cấp bậc và ảnh được mô tả phù hợp.</p>' +
      '<p>Thêm metadata cơ bản cho trang và một iframe có title cùng sandbox. Đây là bước chuẩn bị trước khi kết hợp toàn bộ kiến thức vào dự án CV cuối khóa.</p>',
    examples: [{ label: 'Khung portfolio tối giản', code: '<header><nav aria-label="Điều hướng portfolio"><a href="#du-an">Dự án</a></nav></header>\n<main><section id="du-an"><h1>Dự án của Minh Anh</h1><article><h2>Trang đặt vé xe</h2></article></section></main>' }],
    requirements: [
      'Tạo cấu trúc semantic có header, nav, main, section, article và footer',
      'Thêm ảnh có alt và nav có aria-label',
      'Đặt meta description cùng Open Graph title trong head',
      'Phân cấp heading và nhúng iframe có title, sandbox'
    ],
    starterCode: '<!-- Hoàn thiện portfolio có ngữ nghĩa, mô tả và metadata -->\n',
    tests: [
      { id: 'html-35-t1', label: 'Có điều hướng trong header', type: 'dom-exists', selector: 'header > nav', errorMessage: 'Tạo header có nav để chứa các liên kết điều hướng.' },
      { id: 'html-35-t2', label: 'Có vùng nội dung chính và section', type: 'dom-exists', selector: 'main > section', errorMessage: 'Đặt nhóm nội dung trong section bên trong main.' },
      { id: 'html-35-t3', label: 'Có nội dung bài viết độc lập', type: 'dom-exists', selector: 'main article', errorMessage: 'Dùng article cho nội dung dự án có thể đứng riêng.' },
      { id: 'html-35-t4', label: 'Có footer', type: 'dom-exists', selector: 'footer', errorMessage: 'Thêm footer cho thông tin cuối portfolio.' },
      { id: 'html-35-t5', label: 'Ảnh có alt mô tả', type: 'dom-attr', selector: 'img', attr: 'alt', nonEmpty: true, errorMessage: 'Ảnh portfolio cần alt mô tả nội dung.' },
      { id: 'html-35-t6', label: 'Nav có tên truy cập', type: 'dom-attr', selector: 'header > nav', attr: 'aria-label', nonEmpty: true, errorMessage: 'Thêm aria-label để đặt tên cho điều hướng.' },
      { id: 'html-35-t7', label: 'Head có meta description', type: 'dom-attr', selector: 'head > meta[name="description"]', attr: 'content', nonEmpty: true, errorMessage: 'Thêm meta description có nội dung trong head.' },
      { id: 'html-35-t8', label: 'Trang có đúng một h1', type: 'dom-count', selector: 'h1', min: 1, max: 1, errorMessage: 'Portfolio cần đúng một h1 làm tiêu đề chính.' },
      { id: 'html-35-t9', label: 'Iframe có title và sandbox', type: 'dom-attr', selector: 'iframe[title][sandbox]', attr: 'title', nonEmpty: true, errorMessage: 'Iframe cần title mô tả và thuộc tính sandbox giới hạn quyền.' },
      { id: 'html-35-t10', label: 'Có metadata Open Graph title', type: 'dom-attr', selector: 'head > meta[property="og:title"]', attr: 'content', nonEmpty: true, errorMessage: 'Thêm Open Graph title có nội dung trong head.' },
      { id: 'html-35-t11', label: 'Có tiêu đề cấp hai bên trong section', type: 'dom-nonempty', selector: 'main > section > h2', minLen: 3, errorMessage: 'Dùng h2 cho tiêu đề của section bên dưới h1.' }
    ],
    hints: [
      'Gợi ý 1: Sắp xếp header/nav, main/section/article và footer; thêm h1 cùng ảnh có alt.',
      'Gợi ý 2: Đặt description và Open Graph trong head; iframe cần title và sandbox.'
    ],
    solution:
      '<!doctype html>\n' +
      '<html lang="vi">\n' +
      '<head>\n' +
      '  <meta charset="utf-8">\n' +
      '  <title>Portfolio - Minh Anh</title>\n' +
      '  <meta name="description" content="Portfolio dự án web của Minh Anh, ứng viên Junior.">\n' +
      '  <meta property="og:title" content="Portfolio của Minh Anh">\n' +
      '</head>\n' +
      '<body>\n' +
      '  <header><nav aria-label="Điều hướng portfolio"><a href="#du-an">Dự án</a></nav></header>\n' +
      '  <main><section id="du-an"><h1>Dự án của Minh Anh</h1><h2>Dự án nổi bật</h2>\n' +
      '    <article><h3>Trang đặt vé xe</h3><p>Trang tra cứu chuyến xe liên tỉnh.</p></article>\n' +
      '    <img src="assets/logo.svg" alt="Biểu tượng portfolio của Minh Anh">\n' +
      '    <iframe src="about:blank" title="Khung xem trước dự án" sandbox=""></iframe>\n' +
      '  </section></main>\n' +
      '  <footer><p>Portfolio của Minh Anh</p></footer>\n' +
      '</body>\n' +
      '</html>\n',
    glossaryTerms: [
      { term: 'semantic HTML', vi: 'HTML ngữ nghĩa', desc: 'Cách chọn phần tử theo vai trò nội dung thay vì chỉ dựa vào cách trình bày.' },
      { term: 'Open Graph metadata', vi: 'Metadata Open Graph', desc: 'Thông tin tiêu đề và mô tả dùng khi chia sẻ liên kết trang.' }
    ],
    englishReading: [
      { phrase: 'Landmark regions', explanation: 'Cụm từ thường gặp trong tài liệu accessibility của MDN để chỉ các vùng như main và navigation.' },
      { phrase: 'Alternative text', explanation: 'Tên tiếng Anh của văn bản thay thế mô tả hình ảnh cho người không nhìn thấy ảnh.' }
    ]
  }
]);
