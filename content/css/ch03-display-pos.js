/* Khóa CSS — Chương 3: Display và position */
window.MamCode.registerLessons('css', [
  {
    id: 'css-12',
    chapterId: 'css-ch03',
    chapterTitle: 'Chương 3: Display và position',
    title: 'Điều khiển cách hiển thị phần tử',
    type: 'css',
    difficulty: 'co-ban',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory:
      '<p><code>display</code> quyết định phần tử tham gia bố cục thế nào: <code>block</code> chiếm dòng riêng, <code>inline</code> nằm cùng dòng, <code>inline-block</code> nằm cùng dòng nhưng nhận kích thước, còn <code>none</code> ẩn phần tử khỏi bố cục.</p>' +
      '<p>Khung HTML có sẵn các class <code>.nhan-inline</code>, <code>.nut-block</code>, <code>.nut-inline-block</code> và <code>.ghi-chu-an</code>.</p>',
    examples: [{ label: 'Chuyển liên kết thành nút', code: '.nut-block { display: block; }\n.nut-inline-block { display: inline-block; }\n.ghi-chu-an { display: none; }' }],
    requirements: ['Giữ nhãn ở dạng inline', 'Chuyển liên kết thành block và nút thành inline-block', 'Ẩn ghi chú bằng display none'],
    starterCode: '/* Thử các kiểu hiển thị cho nhãn, liên kết, nút và ghi chú */\n',
    extraFiles: { html: '<p><span class="nhan-inline">Còn chỗ</span> <a class="nut-block" href="#dang-ky">Đăng ký</a> <button class="nut-inline-block">Xem lịch</button></p><p class="ghi-chu-an">Thông tin nội bộ</p>' },
    tests: [
      { id: 'css-12-t1', label: 'Nhãn nằm cùng dòng', type: 'css-prop', selector: '.nhan-inline', prop: 'display', expected: 'inline', errorMessage: 'Đặt display: inline cho nhãn trạng thái.' },
      { id: 'css-12-t2', label: 'Liên kết chiếm dòng riêng', type: 'css-prop', selector: '.nut-block', prop: 'display', expected: 'block', errorMessage: 'Đặt display: block cho liên kết đăng ký.' },
      { id: 'css-12-t3', label: 'Nút vẫn nằm cùng dòng', type: 'css-prop', selector: '.nut-inline-block', prop: 'display', expected: 'inline-block', errorMessage: 'Đặt display: inline-block cho nút xem lịch.' },
      { id: 'css-12-t4', label: 'Ghi chú được ẩn', type: 'css-prop', selector: '.ghi-chu-an', prop: 'display', expected: 'none', errorMessage: 'Dùng display: none để ẩn ghi chú khỏi bố cục.' }
    ],
    hints: ['Gợi ý 1: Viết selector riêng cho từng class có sẵn.', 'Gợi ý 2: Gán lần lượt inline, block, inline-block và none cho display.'],
    solution: '.nhan-inline {\n  display: inline;\n}\n.nut-block {\n  display: block;\n}\n.nut-inline-block {\n  display: inline-block;\n}\n.ghi-chu-an {\n  display: none;\n}\n',
    glossaryTerms: [
      { term: 'display', vi: 'Kiểu hiển thị', desc: 'Thuộc tính điều khiển phần tử tham gia bố cục như thế nào.' },
      { term: 'inline-block', vi: 'Khối nội tuyến', desc: 'Kiểu nằm cùng dòng như inline nhưng vẫn nhận width, height và các kích thước hộp.' }
    ]
  },
  {
    id: 'css-13',
    chapterId: 'css-ch03',
    chapterTitle: 'Chương 3: Display và position',
    title: 'Định vị phần tử tương đối và tuyệt đối',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory:
      '<p><code>position: relative</code> giữ phần tử trong luồng bình thường và tạo mốc định vị cho con. Phần tử <code>position: absolute</code> được đặt theo mốc gần nhất đã định vị.</p>' +
      '<p>Khung HTML có sẵn: <code>.the-san-pham</code> chứa <code>.nhan-moi</code>. Đặt nhãn ở góc trên bên phải của thẻ sản phẩm.</p>',
    examples: [{ label: 'Nhãn mới trên thẻ sản phẩm', code: '.the-san-pham { position: relative; }\n.nhan-moi { position: absolute; top: 12px; right: 12px; }' }],
    requirements: ['Tạo mốc tương đối cho thẻ sản phẩm', 'Đặt nhãn ở vị trí tuyệt đối cách mép trên 12px'],
    starterCode: '/* Đặt nhãn mới ở góc trên của thẻ sản phẩm */\n',
    extraFiles: { html: '<article class="the-san-pham"><h2>Bình giữ nhiệt</h2><span class="nhan-moi">Mới</span></article>' },
    tests: [
      { id: 'css-13-t1', label: 'Thẻ sản phẩm làm mốc relative', type: 'css-prop', selector: '.the-san-pham', prop: 'position', expected: 'relative', errorMessage: 'Đặt position: relative cho thẻ sản phẩm làm mốc.' },
      { id: 'css-13-t2', label: 'Nhãn được định vị absolute', type: 'css-prop', selector: '.nhan-moi', prop: 'position', expected: 'absolute', errorMessage: 'Đặt position: absolute cho nhãn mới.' },
      { id: 'css-13-t3', label: 'Nhãn cách mép trên 12px', type: 'css-prop', selector: '.nhan-moi', prop: 'top', expected: '12px', errorMessage: 'Đặt top: 12px cho nhãn mới.' }
    ],
    hints: ['Gợi ý 1: Phần tử cha cần position: relative.', 'Gợi ý 2: Đặt position: absolute và top: 12px cho .nhan-moi.'],
    solution: '.the-san-pham {\n  position: relative;\n}\n.nhan-moi {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n}\n',
    glossaryTerms: [
      { term: 'relative positioning', vi: 'Định vị tương đối', desc: 'Cách định vị giữ chỗ trong luồng và có thể làm mốc cho con absolute.' },
      { term: 'absolute positioning', vi: 'Định vị tuyệt đối', desc: 'Cách đặt phần tử theo hộp chứa gần nhất có position khác static.' }
    ]
  },
  {
    id: 'css-14',
    chapterId: 'css-ch03',
    chapterTitle: 'Chương 3: Display và position',
    title: 'Ghim thông báo và cắt phần tràn',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory:
      '<p><code>position: fixed</code> ghim phần tử theo khung nhìn khi cuộn trang. <code>z-index</code> quyết định thứ tự lớp giữa các phần tử được định vị.</p>' +
      '<p>Thuộc tính <code>overflow</code> kiểm soát nội dung vượt khỏi hộp. Khung HTML có sẵn .thong-bao cố định và .khung-anh để cắt ảnh tràn.</p>',
    examples: [{ label: 'Thông báo ưu đãi luôn nhìn thấy', code: '.thong-bao { position: fixed; z-index: 1000; }\n.khung-anh { overflow: hidden; }' }],
    requirements: ['Ghim thông báo theo màn hình bằng fixed', 'Đặt thông báo lên lớp cao bằng z-index', 'Cắt nội dung vượt khung ảnh'],
    starterCode: '/* Ghim thông báo ưu đãi và kiểm soát ảnh vượt khung */\n',
    extraFiles: { html: '<aside class="thong-bao">Ưu đãi đến hết hôm nay</aside><div class="khung-anh"><img src="assets/logo.svg" alt="Logo quán"></div>' },
    tests: [
      { id: 'css-14-t1', label: 'Thông báo được ghim', type: 'css-prop', selector: '.thong-bao', prop: 'position', expected: 'fixed', errorMessage: 'Đặt position: fixed để thông báo luôn theo khung nhìn.' },
      { id: 'css-14-t2', label: 'Thông báo có lớp ưu tiên 1000', type: 'css-prop', selector: '.thong-bao', prop: 'z-index', expected: '1000', errorMessage: 'Đặt z-index: 1000 để thông báo nằm trên nội dung thường.' },
      { id: 'css-14-t3', label: 'Khung ảnh cắt phần tràn', type: 'css-prop', selector: '.khung-anh', prop: 'overflow', expected: 'hidden', errorMessage: 'Dùng overflow: hidden cho khung ảnh.' }
    ],
    hints: ['Gợi ý 1: Dùng position: fixed và z-index: 1000 cho .thong-bao.', 'Gợi ý 2: Đặt overflow: hidden cho .khung-anh.'],
    solution: '.thong-bao {\n  position: fixed;\n  z-index: 1000;\n  bottom: 0;\n}\n.khung-anh {\n  overflow: hidden;\n}\n',
    glossaryTerms: [
      { term: 'fixed positioning', vi: 'Định vị cố định', desc: 'Cách ghim phần tử theo khung nhìn thay vì vị trí trong tài liệu.' },
      { term: 'overflow', vi: 'Phần nội dung tràn', desc: 'Thuộc tính xác định cách xử lý nội dung vượt khỏi kích thước hộp.' },
      { term: 'stacking order', vi: 'Thứ tự xếp lớp', desc: 'Thứ tự phần tử chồng lên nhau, có thể điều chỉnh bằng z-index.' }
    ]
  },
  {
    id: 'css-15',
    chapterId: 'css-ch03',
    chapterTitle: 'Chương 3: Display và position',
    title: 'Tổng kết Chương 3: Thẻ sản phẩm nổi bật',
    type: 'css',
    difficulty: 'trung-binh',
    estimatedMinutes: 9,
    isChapterSummary: true,
    theory:
      '<p>Bài tổng kết kết hợp display, position và overflow để làm thẻ sản phẩm dễ nhận biết. Khung HTML có sẵn .the-san-pham, nhãn .nhan-giam, .khung-anh và .thong-bao.</p>' +
      '<p>Đặt thẻ làm mốc relative, nhãn giảm giá absolute, thông báo fixed có z-index cao, đồng thời cắt ảnh vượt khung.</p>',
    examples: [{ label: 'Thẻ sản phẩm có nhãn giảm giá', code: '.the-san-pham { position: relative; }\n.nhan-giam { display: inline-block; position: absolute; z-index: 5; }\n.khung-anh { overflow: hidden; }\n.thong-bao { position: fixed; z-index: 1000; }' }],
    requirements: ['Đặt thẻ sản phẩm làm mốc relative và nhãn absolute', 'Hiển thị nhãn dạng inline-block có z-index', 'Cắt ảnh tràn và ghim thông báo fixed lên trên'],
    starterCode: '/* Hoàn thiện bố cục thẻ sản phẩm nổi bật */\n',
    extraFiles: { html: '<article class="the-san-pham"><span class="nhan-giam">Giảm giá</span><h2>Túi vải đi chợ</h2><div class="khung-anh"><img src="assets/logo.svg" alt="Hình sản phẩm"></div></article><aside class="thong-bao">Miễn phí giao hàng</aside>' },
    tests: [
      { id: 'css-15-t1', label: 'Thẻ là mốc tương đối', type: 'css-prop', selector: '.the-san-pham', prop: 'position', expected: 'relative', errorMessage: 'Đặt position: relative cho .the-san-pham.' },
      { id: 'css-15-t2', label: 'Nhãn giảm giá nằm tuyệt đối', type: 'css-prop', selector: '.nhan-giam', prop: 'position', expected: 'absolute', errorMessage: 'Đặt position: absolute cho .nhan-giam.' },
      { id: 'css-15-t3', label: 'Ảnh được giới hạn trong khung', type: 'css-prop', selector: '.khung-anh', prop: 'overflow', expected: 'hidden', errorMessage: 'Đặt overflow: hidden cho .khung-anh.' },
      { id: 'css-15-t4', label: 'Thông báo nằm trên lớp 1000', type: 'css-prop', selector: '.thong-bao', prop: 'z-index', expected: '1000', errorMessage: 'Ghim thông báo lên trên bằng z-index: 1000.' }
    ],
    hints: ['Gợi ý 1: Tạo position: relative cho card rồi position: absolute cho nhãn.', 'Gợi ý 2: Dùng overflow: hidden cho ảnh và fixed cùng z-index cao cho thông báo.'],
    solution: '.the-san-pham {\n  position: relative;\n}\n.nhan-giam {\n  display: inline-block;\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  z-index: 5;\n}\n.khung-anh {\n  overflow: hidden;\n}\n.thong-bao {\n  position: fixed;\n  bottom: 0;\n  z-index: 1000;\n}\n',
    glossaryTerms: [
      { term: 'position context', vi: 'Ngữ cảnh định vị', desc: 'Phần tử được định vị làm mốc cho các phần tử absolute bên trong.' },
      { term: 'z-index', vi: 'Thứ tự lớp', desc: 'Giá trị điều chỉnh lớp trước sau của phần tử được định vị.' }
    ],
    englishReading: [
      { phrase: 'Containing block', explanation: 'Cụm từ MDN dùng cho hộp tham chiếu vị trí của phần tử absolute.' },
      { phrase: 'Stacking context', explanation: 'Ngữ cảnh xếp lớp quyết định cách các phần tử được vẽ chồng lên nhau.' }
    ]
  }
]);
