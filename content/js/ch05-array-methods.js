/* Khóa JavaScript — Chương 5: Các phương thức xử lý mảng */
window.MamCode.registerLessons('js', [
  {
    id: 'js-23',
    chapterId: 'js-ch05',
    chapterTitle: 'Chương 5: Các phương thức xử lý mảng',
    title: 'Biến đổi giá món với map',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory: '<p>Phương thức <code>map()</code> gọi một hàm cho từng phần tử rồi trả về mảng mới có cùng số phần tử. Mảng ban đầu không bị thay đổi khi callback chỉ tính giá trị mới.</p>' +
      '<p>Tạo bảng giá mới bằng cách cộng 5.000 đồng vào mỗi món.</p>',
    examples: [{ label: 'Tăng giá đồng loạt', code: 'const giaGoc = [20000, 30000, 40000];\nconst giaMoi = giaGoc.map(gia => gia + 5000);\nconsole.log(giaMoi);' }],
    requirements: ['Tạo mảng giaGoc có ba giá món', 'Dùng map tạo mảng mới tăng mỗi giá 5000', 'In mảng mới và giữ nguyên mảng cũ'],
    starterCode: '// Dùng map tạo bảng giá mới, mỗi món tăng 5000 đồng\n',
    extraFiles: { html: '<p>Quán cập nhật giá món trong thực đơn.</p>' },
    tests: [
      { id: 'js-23-t1', label: 'Map tính đúng và không sửa mảng gốc', type: 'js-check', code: 'try { return JSON.stringify(giaMoi) === JSON.stringify([25000, 35000, 45000]) && JSON.stringify(giaGoc) === JSON.stringify([20000, 30000, 40000]); } catch (e) { return false; }', errorMessage: 'Mảng mới phải là [25000, 35000, 45000] và giaGoc vẫn giữ các giá ban đầu.' },
      { id: 'js-23-t2', label: 'Mã gọi map', type: 'js-check', code: 'return /\\.map\\s*\\(/.test(code);', errorMessage: 'Hãy dùng phương thức .map() để biến đổi từng giá món.' },
      { id: 'js-23-t3', label: 'Console in giá mới', type: 'console-includes', text: '25000', errorMessage: 'In mảng giaMoi để thấy giá món đầu tiên là 25000.' }
    ],
    hints: ['Gợi ý 1: Khai báo const giaGoc = [20000, 30000, 40000].', 'Gợi ý 2: Dùng giaGoc.map(gia => gia + 5000) và lưu kết quả vào giaMoi.'],
    solution: 'const giaGoc = [20000, 30000, 40000];\nconst giaMoi = giaGoc.map(gia => gia + 5000);\nconsole.log(giaMoi);\n',
    glossaryTerms: [
      { term: 'map()', vi: 'Phương thức map', desc: 'Tạo mảng mới bằng cách biến đổi từng phần tử của mảng ban đầu.' },
      { term: 'callback', vi: 'Hàm callback', desc: 'Hàm được truyền vào và được gọi bởi một hàm hoặc phương thức khác.' },
      { term: 'transformation', vi: 'Phép biến đổi', desc: 'Quá trình chuyển dữ liệu đầu vào thành dữ liệu có dạng hoặc giá trị mới.' }
    ]
  },
  {
    id: 'js-24',
    chapterId: 'js-ch05',
    chapterTitle: 'Chương 5: Các phương thức xử lý mảng',
    title: 'Lọc đơn hàng với filter',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory: '<p><code>filter()</code> tạo mảng mới chỉ gồm những phần tử làm điều kiện trong callback trả về đúng. Mảng gốc vẫn giữ nguyên, rất hữu ích khi lọc danh sách theo trạng thái hoặc giá trị.</p>' +
      '<p>Lọc các đơn đã thanh toán trong danh sách của quán phở.</p>',
    examples: [{ label: 'Lọc đơn đã thanh toán', code: 'const donHang = [{ ma: 1, daThanhToan: true }, { ma: 2, daThanhToan: false }];\nconst donDaThanhToan = donHang.filter(don => don.daThanhToan);\nconsole.log(donDaThanhToan.length);' }],
    requirements: ['Tạo danh sách donHang có đơn đã và chưa thanh toán', 'Dùng filter tạo danh sách đơn đã thanh toán', 'In số đơn lọc được và giữ nguyên danh sách ban đầu'],
    starterCode: '// Lọc các đơn đã thanh toán bằng filter\n',
    extraFiles: { html: '<p>Theo dõi trạng thái các đơn hàng quán phở.</p>' },
    tests: [
      { id: 'js-24-t1', label: 'Chỉ giữ đơn đã thanh toán', type: 'js-check', code: 'try { return donDaThanhToan.length === 2 && donDaThanhToan.every(function (don) { return don.daThanhToan === true; }) && donHang.length === 3; } catch (e) { return false; }', errorMessage: 'Danh sách lọc cần có đúng hai đơn đã thanh toán và donHang gốc vẫn đủ ba đơn.' },
      { id: 'js-24-t2', label: 'Mã gọi filter', type: 'js-check', code: 'return /\\.filter\\s*\\(/.test(code);', errorMessage: 'Hãy dùng phương thức .filter() với điều kiện daThanhToan.' },
      { id: 'js-24-t3', label: 'Console in số đơn phù hợp', type: 'console-includes', text: '2', errorMessage: 'In độ dài danh sách đơn đã thanh toán, kết quả mẫu là 2.' }
    ],
    hints: ['Gợi ý 1: Tạo ba object đơn hàng, mỗi object có thuộc tính daThanhToan.', 'Gợi ý 2: Dùng donHang.filter(don => don.daThanhToan) để tạo danh sách mới.'],
    solution: 'const donHang = [\n  { ma: 101, daThanhToan: true },\n  { ma: 102, daThanhToan: false },\n  { ma: 103, daThanhToan: true }\n];\nconst donDaThanhToan = donHang.filter(don => don.daThanhToan);\nconsole.log(donDaThanhToan.length);\n',
    glossaryTerms: [
      { term: 'filter()', vi: 'Phương thức filter', desc: 'Tạo mảng mới gồm các phần tử vượt qua điều kiện lọc.' },
      { term: 'predicate', vi: 'Điều kiện lọc', desc: 'Hàm trả về true hoặc false để quyết định giữ phần tử.' },
      { term: 'boolean', vi: 'Giá trị luận lý', desc: 'Giá trị true hoặc false thường được dùng làm kết quả điều kiện.' }
    ]
  },
  {
    id: 'js-25',
    chapterId: 'js-ch05',
    chapterTitle: 'Chương 5: Các phương thức xử lý mảng',
    title: 'Tính tổng doanh thu với reduce',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory: '<p><code>reduce()</code> lần lượt gộp các phần tử thành một kết quả duy nhất, chẳng hạn tổng tiền. Callback nhận giá trị tích lũy và phần tử hiện tại; nên truyền giá trị khởi đầu để phép tính rõ ràng.</p>' +
      '<p>Tính doanh thu từ các đơn hàng trong ngày.</p>',
    examples: [{ label: 'Cộng doanh thu đơn hàng', code: 'const doanhThu = [45000, 60000, 35000];\nconst tongDoanhThu = doanhThu.reduce((tong, tien) => tong + tien, 0);\nconsole.log(tongDoanhThu);' }],
    requirements: ['Tạo mảng doanhThu có ba khoản tiền', 'Dùng reduce cộng các phần tử với giá trị khởi đầu 0', 'In tổng doanh thu'],
    starterCode: '// Tính tổng các khoản doanh thu bằng reduce\n',
    extraFiles: { html: '<p>Quán cần tính tổng tiền các đơn trong ngày.</p>' },
    tests: [
      { id: 'js-25-t1', label: 'Reduce cộng đúng doanh thu', type: 'js-check', code: 'try { return tongDoanhThu === 140000 && JSON.stringify(doanhThu) === JSON.stringify([45000, 60000, 35000]); } catch (e) { return false; }', errorMessage: 'Tổng doanh thu phải là 140000 và mảng đầu vào cần được giữ nguyên.' },
      { id: 'js-25-t2', label: 'Mã gọi reduce', type: 'js-check', code: 'return /\\.reduce\\s*\\(/.test(code);', errorMessage: 'Hãy dùng phương thức .reduce() để cộng các khoản doanh thu.' },
      { id: 'js-25-t3', label: 'Console in tổng doanh thu', type: 'console-includes', text: '140000', errorMessage: 'In tổng doanh thu 140000 ra console.' }
    ],
    hints: ['Gợi ý 1: Tạo mảng doanhThu gồm 45000, 60000 và 35000.', 'Gợi ý 2: Dùng reduce((tong, tien) => tong + tien, 0) để cộng từ 0.'],
    solution: 'const doanhThu = [45000, 60000, 35000];\nconst tongDoanhThu = doanhThu.reduce((tong, tien) => tong + tien, 0);\nconsole.log(tongDoanhThu);\n',
    glossaryTerms: [
      { term: 'reduce()', vi: 'Phương thức reduce', desc: 'Gộp các phần tử của mảng thành một giá trị tích lũy.' },
      { term: 'accumulator', vi: 'Giá trị tích lũy', desc: 'Giá trị được callback cập nhật qua từng phần tử.' },
      { term: 'initial value', vi: 'Giá trị khởi đầu', desc: 'Giá trị tích lũy ban đầu được truyền cho reduce.' }
    ]
  },
  {
    id: 'js-26',
    chapterId: 'js-ch05',
    chapterTitle: 'Chương 5: Các phương thức xử lý mảng',
    title: 'Tìm món và kiểm tra danh sách',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 8,
    isChapterSummary: false,
    theory: '<p><code>find()</code> trả về phần tử đầu tiên thỏa điều kiện. <code>some()</code> kiểm tra có ít nhất một phần tử phù hợp; <code>every()</code> kiểm tra tất cả phần tử có phù hợp hay không.</p>' +
      '<p>Tìm món còn bán và kiểm tra danh sách món của quán.</p>',
    examples: [{ label: 'Tìm và kiểm tra món', code: 'const monAn = [{ ten: "Phở gà", conBan: true }, { ten: "Bún bò", conBan: false }];\nconst monConBan = monAn.find(mon => mon.conBan);\nconst coMonHet = monAn.some(mon => !mon.conBan);\nconst tatCaConBan = monAn.every(mon => mon.conBan);\nconsole.log(monConBan.ten, coMonHet, tatCaConBan);' }],
    requirements: ['Tạo danh sách có món còn bán và món tạm hết', 'Dùng find tìm món đầu tiên còn bán', 'Dùng some và every để kiểm tra trạng thái danh sách'],
    starterCode: '// Tìm món còn bán và kiểm tra trạng thái danh sách\n',
    extraFiles: { html: '<p>Kiểm tra tình trạng món trong thực đơn.</p>' },
    tests: [
      { id: 'js-26-t1', label: 'Find, some và every trả kết quả đúng', type: 'js-check', code: 'try { return monConBan.ten === "Phở gà" && coMonHet === true && tatCaConBan === false; } catch (e) { return false; }', errorMessage: 'find cần tìm Phở gà, some phải đúng vì có món hết, every phải sai.' },
      { id: 'js-26-t2', label: 'Mã gọi đủ find, some và every', type: 'js-check', code: 'return /\\.find\\s*\\(/.test(code) && /\\.some\\s*\\(/.test(code) && /\\.every\\s*\\(/.test(code);', errorMessage: 'Hãy dùng đủ .find(), .some() và .every() để kiểm tra danh sách.' },
      { id: 'js-26-t3', label: 'Console in món tìm được', type: 'console-includes', text: 'Phở gà', errorMessage: 'In tên món mà find() tìm thấy.' }
    ],
    hints: ['Gợi ý 1: Tạo hai object món có thuộc tính ten và conBan true/false.', 'Gợi ý 2: Gọi find(mon => mon.conBan), some(mon => !mon.conBan) và every(mon => mon.conBan).'],
    solution: 'const monAn = [\n  { ten: "Phở gà", conBan: true },\n  { ten: "Bún bò", conBan: false }\n];\nconst monConBan = monAn.find(mon => mon.conBan);\nconst coMonHet = monAn.some(mon => !mon.conBan);\nconst tatCaConBan = monAn.every(mon => mon.conBan);\nconsole.log(monConBan.ten, coMonHet, tatCaConBan);\n',
    glossaryTerms: [
      { term: 'find()', vi: 'Phương thức find', desc: 'Trả về phần tử đầu tiên thỏa điều kiện hoặc undefined nếu không tìm thấy.' },
      { term: 'some()', vi: 'Phương thức some', desc: 'Trả về true nếu có ít nhất một phần tử thỏa điều kiện.' },
      { term: 'every()', vi: 'Phương thức every', desc: 'Trả về true nếu mọi phần tử đều thỏa điều kiện.' }
    ]
  },
  {
    id: 'js-27',
    chapterId: 'js-ch05',
    chapterTitle: 'Chương 5: Các phương thức xử lý mảng',
    title: 'Tổng kết Chương 5: Thống kê đơn hàng',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 10,
    isChapterSummary: true,
    theory: '<p>Kết hợp <code>filter()</code>, <code>map()</code> và <code>reduce()</code> để xử lý dữ liệu theo từng bước: chọn đơn đã thanh toán, lấy giá trị đơn rồi cộng thành doanh thu.</p>' +
      '<p>Hãy thống kê doanh thu đã thanh toán của quán phở và giữ nguyên danh sách ban đầu.</p>',
    examples: [{ label: 'Tổng hợp doanh thu đã trả', code: 'const donHang = [{ mon: "Phở", tong: 50000, daThanhToan: true }, { mon: "Bún", tong: 40000, daThanhToan: false }, { mon: "Cơm", tong: 70000, daThanhToan: true }];\nconst tongDaThu = donHang.filter(don => don.daThanhToan).map(don => don.tong).reduce((tong, tien) => tong + tien, 0);\nconsole.log(tongDaThu);' }],
    requirements: ['Tạo danh sách đơn hàng gồm đơn đã và chưa thanh toán', 'Dùng filter rồi map rồi reduce để tính tổng đơn đã thanh toán', 'In doanh thu và không sửa danh sách ban đầu'],
    starterCode: '// Lọc đơn đã thanh toán, lấy tổng tiền và cộng doanh thu\n',
    extraFiles: { html: '<p>Thống kê tiền đã thu từ các đơn hàng trong ngày.</p>' },
    tests: [
      { id: 'js-27-t1', label: 'Tổng doanh thu đã thanh toán đúng', type: 'js-check', code: 'try { return tongDaThu === 120000 && donHang.length === 3 && donHang[1].daThanhToan === false; } catch (e) { return false; }', errorMessage: 'Chỉ cộng đơn đã thanh toán để được 120000; giữ nguyên đủ ba đơn ban đầu.' },
      { id: 'js-27-t2', label: 'Mã dùng đúng chuỗi filter, map, reduce', type: 'js-check', code: 'var loc = code.search(/\\.filter\\s*\\(/); var doi = code.search(/\\.map\\s*\\(/); var cong = code.search(/\\.reduce\\s*\\(/); return loc !== -1 && doi > loc && cong > doi;', errorMessage: 'Hãy nối filter() → map() → reduce() theo đúng thứ tự để tính doanh thu.' },
      { id: 'js-27-t3', label: 'Console in doanh thu đã thu', type: 'console-includes', text: '120000', errorMessage: 'In tổng doanh thu đã thanh toán là 120000.' }
    ],
    hints: ['Gợi ý 1: Tạo ba đơn hàng có tong và daThanhToan; hai đơn đã thanh toán có tổng 120000.', 'Gợi ý 2: Nối filter(don => don.daThanhToan), map(don => don.tong), rồi reduce((tong, tien) => tong + tien, 0).'],
    solution: 'const donHang = [\n  { mon: "Phở", tong: 50000, daThanhToan: true },\n  { mon: "Bún", tong: 40000, daThanhToan: false },\n  { mon: "Cơm", tong: 70000, daThanhToan: true }\n];\nconst tongDaThu = donHang\n  .filter(don => don.daThanhToan)\n  .map(don => don.tong)\n  .reduce((tong, tien) => tong + tien, 0);\nconsole.log(tongDaThu);\n',
    glossaryTerms: [
      { term: 'filter-map-reduce', vi: 'Chuỗi lọc-biến đổi-tổng hợp', desc: 'Quy trình lọc phần tử, biến đổi dữ liệu cần thiết rồi gộp thành kết quả.' },
      { term: 'data pipeline', vi: 'Luồng xử lý dữ liệu', desc: 'Các bước xử lý dữ liệu được nối tiếp theo thứ tự.' },
      { term: 'paid order', vi: 'Đơn đã thanh toán', desc: 'Đơn hàng có trạng thái thanh toán hoàn tất.' }
    ],
    englishReading: [
      { phrase: 'Array methods', explanation: 'Các phương thức mảng như map, filter và reduce xử lý danh sách theo những cách khác nhau.' },
      { phrase: 'Filter an array', explanation: 'Lọc mảng nghĩa là tạo danh sách con dựa trên một điều kiện.' },
      { phrase: 'Reduce an array', explanation: 'Reduce gộp phần tử thành một kết quả như tổng doanh thu.' }
    ]
  }
]);
