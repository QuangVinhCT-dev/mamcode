/* Khóa CSS — Chương 4: Flexbox */
window.MamCode.registerLessons('css', [
  {
    id: 'css-16',
    chapterId: 'css-ch04',
    chapterTitle: 'Chương 4: Flexbox',
    title: 'Tạo hàng phần tử với Flexbox',
    type: 'css',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p>Flexbox là mô hình bố cục một chiều. Đặt <code>display: flex</code> trên phần tử cha để sắp xếp các phần tử con theo trục chính; <code>flex-direction</code> chọn hàng hoặc cột.</p>' +
      '<p>Khung có sẵn: <code>.danh-sach-nut</code> chứa hai liên kết. Hãy xếp chúng thành một hàng từ trái sang phải.</p>',
    examples: [{ label: 'Hàng liên kết nhanh', code: '.danh-sach-nut { display: flex; flex-direction: row; }' }],
    requirements: ['Bật Flexbox cho .danh-sach-nut', 'Đặt hướng phần tử theo hàng ngang'],
    starterCode: '/* Xếp hai liên kết thành một hàng bằng Flexbox */\n',
    extraFiles: { html: '<nav class="danh-sach-nut"><a href="#mon">Thực đơn</a><a href="#dat-ban">Đặt bàn</a></nav>' },
    tests: [
      { id: 'css-16-t1', label: 'Thanh liên kết dùng Flexbox', type: 'css-prop', selector: '.danh-sach-nut', prop: 'display', expected: 'flex', errorMessage: 'Đặt display: flex cho .danh-sach-nut.' },
      { id: 'css-16-t2', label: 'Liên kết xếp theo hàng', type: 'css-prop', selector: '.danh-sach-nut', prop: 'flex-direction', expected: 'row', errorMessage: 'Đặt flex-direction: row để xếp liên kết theo hàng ngang.' }
    ],
    hints: ['Gợi ý 1: Flexbox được bật trên phần tử cha, không phải từng liên kết.', 'Gợi ý 2: Dùng display: flex và flex-direction: row cho .danh-sach-nut.'],
    solution: '.danh-sach-nut {\n  display: flex;\n  flex-direction: row;\n}\n',
    glossaryTerms: [
      { term: 'Flexbox', vi: 'Bố cục hộp linh hoạt', desc: 'Mô hình CSS sắp xếp và căn chỉnh các phần tử con theo một trục.' },
      { term: 'flex-direction', vi: 'Hướng trục Flexbox', desc: 'Thuộc tính chọn hướng xếp phần tử con theo hàng hoặc cột.' }
    ]
  },
  {
    id: 'css-17',
    chapterId: 'css-ch04',
    chapterTitle: 'Chương 4: Flexbox',
    title: 'Phân bố khoảng trống bằng justify-content',
    type: 'css',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p><code>justify-content</code> phân bố khoảng trống dọc theo trục chính của Flexbox. Giá trị <code>space-between</code> đặt phần tử đầu và cuối ở hai đầu, chia đều khoảng giữa chúng.</p>' +
      '<p>Khung có sẵn: <code>.thanh-thuc-don</code> chứa tên quán, liên kết món và nút đặt bàn. Hãy dàn các mục ra hai phía.</p>',
    examples: [{ label: 'Thanh điều hướng quán ăn', code: '.thanh-thuc-don { display: flex; justify-content: space-between; }' }],
    requirements: ['Bật Flexbox cho thanh thực đơn', 'Phân bố các mục với khoảng trống space-between'],
    starterCode: '/* Dàn đều tên quán, liên kết món và nút đặt bàn */\n',
    extraFiles: { html: '<nav class="thanh-thuc-don"><strong>Bếp Nhà</strong><a href="#mon">Món ăn</a><a href="#dat-ban">Đặt bàn</a></nav>' },
    tests: [
      { id: 'css-17-t1', label: 'Thanh thực đơn dùng Flexbox', type: 'css-prop', selector: '.thanh-thuc-don', prop: 'display', expected: 'flex', errorMessage: 'Bật Flexbox trên .thanh-thuc-don.' },
      { id: 'css-17-t2', label: 'Khoảng trống phân bố hai đầu', type: 'css-prop', selector: '.thanh-thuc-don', prop: 'justify-content', expected: 'space-between', errorMessage: 'Dùng justify-content: space-between để tách các mục.' }
    ],
    hints: ['Gợi ý 1: Chọn phần tử cha .thanh-thuc-don.', 'Gợi ý 2: Đặt display: flex và justify-content: space-between.'],
    solution: '.thanh-thuc-don {\n  display: flex;\n  justify-content: space-between;\n}\n',
    glossaryTerms: [
      { term: 'main axis', vi: 'Trục chính', desc: 'Trục theo hướng flex-direction mà các phần tử con được sắp xếp.' },
      { term: 'justify-content', vi: 'Căn chỉnh trục chính', desc: 'Thuộc tính phân bố phần tử và khoảng trống theo trục chính.' }
    ]
  },
  {
    id: 'css-18',
    chapterId: 'css-ch04',
    chapterTitle: 'Chương 4: Flexbox',
    title: 'Căn giữa theo trục phụ với align-items',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p><code>align-items</code> căn các phần tử con theo trục phụ, vuông góc với trục chính. Với hướng hàng mặc định, <code>center</code> căn giữa theo chiều dọc.</p>' +
      '<p>Khung có sẵn: <code>.thanh-tim-kiem</code> cao 72px, gồm nhãn và nút. Hãy căn hai phần tử vào giữa theo chiều dọc.</p>',
    examples: [{ label: 'Căn nút tìm món', code: '.thanh-tim-kiem { display: flex; align-items: center; }' }],
    requirements: ['Bật Flexbox cho thanh tìm kiếm', 'Căn các phần tử giữa theo trục phụ'],
    starterCode: '/* Căn nhãn và nút vào giữa thanh tìm kiếm */\n',
    extraFiles: { html: '<div class="thanh-tim-kiem" style="height: 72px;"><label for="mon">Tìm món</label><button id="mon">Tìm</button></div>' },
    tests: [
      { id: 'css-18-t1', label: 'Thanh tìm kiếm dùng Flexbox', type: 'css-prop', selector: '.thanh-tim-kiem', prop: 'display', expected: 'flex', errorMessage: 'Đặt display: flex cho .thanh-tim-kiem.' },
      { id: 'css-18-t2', label: 'Các mục căn giữa theo trục phụ', type: 'css-prop', selector: '.thanh-tim-kiem', prop: 'align-items', expected: 'center', errorMessage: 'Đặt align-items: center để căn giữa theo chiều dọc.' }
    ],
    hints: ['Gợi ý 1: Thuộc tính align-items nằm trên phần tử cha dùng Flexbox.', 'Gợi ý 2: Dùng display: flex cùng align-items: center.'],
    solution: '.thanh-tim-kiem {\n  display: flex;\n  align-items: center;\n}\n',
    glossaryTerms: [
      { term: 'cross axis', vi: 'Trục phụ', desc: 'Trục vuông góc với trục chính của bố cục Flexbox.' },
      { term: 'align-items', vi: 'Căn chỉnh trục phụ', desc: 'Thuộc tính căn các phần tử con theo trục phụ.' }
    ]
  },
  {
    id: 'css-19',
    chapterId: 'css-ch04',
    chapterTitle: 'Chương 4: Flexbox',
    title: 'Cho phần tử xuống dòng với flex-wrap và gap',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory:
      '<p>Mặc định các mục Flexbox cố gắng nằm trên một hàng. <code>flex-wrap: wrap</code> cho phép chúng xuống dòng khi thiếu chỗ; <code>gap</code> tạo khoảng cách đều giữa các mục.</p>' +
      '<p>Khung có sẵn: <code>.hang-mon</code> rộng 340px chứa các thẻ món rộng 150px. Hãy để thẻ tự xuống dòng và cách nhau 12px.</p>',
    examples: [{ label: 'Các thẻ món tự xuống dòng', code: '.hang-mon { display: flex; flex-wrap: wrap; gap: 12px; }' }],
    requirements: ['Bật Flexbox và cho các thẻ được xuống dòng', 'Tạo khoảng cách 12px giữa các thẻ'],
    starterCode: '/* Sắp xếp các thẻ món linh hoạt trong vùng hẹp */\n',
    extraFiles: { html: '<div class="hang-mon" style="width: 340px;"><article class="mon">Bánh mì</article><article class="mon">Bún bò</article><article class="mon">Cơm tấm</article></div>' },
    tests: [
      { id: 'css-19-t1', label: 'Danh sách được phép xuống dòng', type: 'css-prop', selector: '.hang-mon', prop: 'flex-wrap', expected: 'wrap', errorMessage: 'Đặt flex-wrap: wrap để thẻ món xuống dòng khi cần.' },
      { id: 'css-19-t2', label: 'Khoảng cách hàng là 12px', type: 'css-prop', selector: '.hang-mon', prop: 'row-gap', expected: '12px', errorMessage: 'Đặt gap 12px để tạo khoảng cách giữa các hàng thẻ.' }
    ],
    hints: ['Gợi ý 1: flex-wrap điều khiển việc các mục có được xuống hàng hay không.', 'Gợi ý 2: Dùng gap: 12px trên .hang-mon.'],
    solution: '.hang-mon {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.mon {\n  width: 150px;\n}\n',
    glossaryTerms: [
      { term: 'flex-wrap', vi: 'Cho phép Flexbox xuống dòng', desc: 'Thuộc tính quyết định các mục có được chuyển sang hàng tiếp theo không.' },
      { term: 'gap', vi: 'Khoảng cách giữa mục', desc: 'Thuộc tính tạo khoảng trống giữa các hàng hoặc cột trong bố cục.' }
    ]
  },
  {
    id: 'css-20',
    chapterId: 'css-ch04',
    chapterTitle: 'Chương 4: Flexbox',
    title: 'Tổng kết Chương 4: Dãy món ngon quán cà phê',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 9,
    isChapterSummary: true,
    theory:
      '<p>Hãy trình bày các món bán chạy thành một dãy thẻ linh hoạt. Dùng Flexbox để xếp hàng, phân bố khoảng trống, căn nội dung và cho thẻ tự xuống dòng trên khung hẹp.</p>' +
      '<p>Khung HTML có sẵn: <code>.danh-sach-mon</code> chứa ba <code>article.mon-ca-phe</code>. Có thể chọn từng class để định dạng khoảng cách và nội dung thẻ.</p>',
    examples: [{ label: 'Dãy thẻ đồ uống', code: '.danh-sach-mon { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; }' }],
    requirements: ['Dùng Flexbox và cho dãy món tự xuống dòng', 'Tạo khoảng cách 16px giữa các thẻ', 'Phân bố các thẻ hợp lý theo chiều ngang'],
    starterCode: '/* Hoàn thiện dãy thẻ món cho menu quán cà phê */\n',
    extraFiles: { html: '<section class="danh-sach-mon"><article class="mon-ca-phe"><h2>Cà phê sữa</h2><p>Đậm vị rang xay.</p></article><article class="mon-ca-phe"><h2>Trà đào</h2><p>Vị đào dịu mát.</p></article><article class="mon-ca-phe"><h2>Bạc xỉu</h2><p>Sữa thơm, cà phê nhẹ.</p></article></section>' },
    tests: [
      { id: 'css-20-t1', label: 'Dãy món sử dụng Flexbox', type: 'css-prop', selector: '.danh-sach-mon', prop: 'display', expected: 'flex', errorMessage: 'Đặt display: flex cho .danh-sach-mon.' },
      { id: 'css-20-t2', label: 'Dãy món có thể xuống dòng', type: 'css-prop', selector: '.danh-sach-mon', prop: 'flex-wrap', expected: 'wrap', errorMessage: 'Đặt flex-wrap: wrap để thẻ thích ứng khi thiếu chỗ.' },
      { id: 'css-20-t3', label: 'Khoảng cách giữa thẻ là 16px', type: 'css-prop', selector: '.danh-sach-mon', prop: 'column-gap', expected: '16px', errorMessage: 'Đặt gap: 16px cho dãy món.' },
      { id: 'css-20-t4', label: 'Thẻ được phân bố hai đầu', type: 'css-prop', selector: '.danh-sach-mon', prop: 'justify-content', expected: 'space-between', errorMessage: 'Dùng justify-content: space-between để phân bố thẻ.' }
    ],
    hints: ['Gợi ý 1: Bật display: flex và flex-wrap: wrap trên .danh-sach-mon.', 'Gợi ý 2: Kết hợp gap: 16px và justify-content: space-between.'],
    solution: '.danh-sach-mon {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  gap: 16px;\n}\n.mon-ca-phe {\n  flex: 1 1 180px;\n}\n',
    glossaryTerms: [
      { term: 'flex container', vi: 'Vùng chứa Flexbox', desc: 'Phần tử cha có display: flex và điều khiển bố cục các con trực tiếp.' },
      { term: 'flex item', vi: 'Mục Flexbox', desc: 'Phần tử con trực tiếp bên trong flex container.' }
    ],
    englishReading: [
      { phrase: 'A one-dimensional layout method', explanation: 'Cụm mô tả Flexbox trong tài liệu MDN: bố cục theo một chiều tại một thời điểm.' },
      { phrase: 'Alignment along the main axis', explanation: 'Cách tài liệu nói về căn chỉnh phần tử theo trục chính bằng justify-content.' }
    ]
  }
]);
