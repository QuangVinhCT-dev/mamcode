/* Khóa JavaScript — Chương 1: Biến, kiểu dữ liệu và toán tử */
window.MamCode.registerLessons('js', [
  {
    id: 'js-01',
    chapterId: 'js-ch01',
    chapterTitle: 'Chương 1: Biến, kiểu dữ liệu và toán tử',
    title: 'In lời chào đầu tiên bằng console.log',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p><code>console.log()</code> ghi thông tin vào bảng điều khiển (console) của trình duyệt. Lập trình viên thường dùng nó để xem kết quả và tìm lỗi khi phát triển.</p>' +
      '<p>Hãy in lời chào dành cho khách ghé quán phở. Kết quả xuất hiện trong bảng Console của khung chạy bài.</p>',
    examples: [{ label: 'Chào khách', code: 'console.log("Chào mừng bạn đến Phở Nhà!");' }],
    requirements: ['Gọi console.log để in lời chào', 'Thông báo có tên quán Phở Nhà'],
    starterCode: '// In lời chào quán Phở Nhà bằng console.log\n',
    extraFiles: { html: '<p>Quán Phở Nhà xin kính chào quý khách.</p>' },
    tests: [
      { id: 'js-01-t1', label: 'Console có lời chào quán', type: 'console-includes', text: 'Chào mừng bạn đến Phở Nhà', errorMessage: 'Hãy dùng console.log để in lời chào có tên quán Phở Nhà.' }
    ],
    hints: ['Gợi ý 1: Gọi console.log(...) để ghi một dòng ra console.', 'Gợi ý 2: Thử in chuỗi "Chào mừng bạn đến Phở Nhà!".'],
    solution: 'console.log("Chào mừng bạn đến Phở Nhà!");\n',
    glossaryTerms: [
      { term: 'console', vi: 'Bảng điều khiển', desc: 'Nơi trình duyệt hiển thị log, cảnh báo và lỗi trong lúc chạy mã.' },
      { term: 'console.log()', vi: 'Lệnh ghi log', desc: 'Phương thức thường dùng để in giá trị ra bảng điều khiển.' }
    ]
  },
  {
    id: 'js-02',
    chapterId: 'js-ch01',
    chapterTitle: 'Chương 1: Biến, kiểu dữ liệu và toán tử',
    title: 'Lưu tên món bằng let',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p><code>let</code> khai báo biến có thể được gán lại sau đó. Tên biến nên mô tả dữ liệu và dùng kiểu camelCase để dễ đọc.</p>' +
      '<p>Hãy tạo biến <code>tenMon</code> cho món trà sữa đang bán rồi in tên món ra console.</p>',
    examples: [{ label: 'Món bán chạy', code: 'let tenMon = "Trà sữa trân châu";\nconsole.log(tenMon);' }],
    requirements: ['Khai báo tenMon bằng let', 'Gán tên món Trà sữa trân châu và in ra console'],
    starterCode: '// Lưu tên món đang bán vào biến tenMon\n',
    extraFiles: { html: '<p>Hôm nay quán có món mới.</p>' },
    tests: [
      { id: 'js-02-t1', label: 'Mã có khai báo let tenMon', type: 'js-check', code: 'return /\\blet\\s+tenMon\\b/.test(code) && /\\blet\\s+tenMon\\s*=/.test(code);', errorMessage: 'Khai báo biến tenMon bằng let và gán giá trị cho biến.' },
      { id: 'js-02-t2', label: 'Console hiển thị tên món', type: 'console-includes', text: 'Trà sữa trân châu', errorMessage: 'Hãy in biến tenMon ra console để thấy tên món.' }
    ],
    hints: ['Gợi ý 1: Viết let tenMon = ... để khai báo biến.', 'Gợi ý 2: Gọi console.log(tenMon) sau khi gán tên món.'],
    solution: 'let tenMon = "Trà sữa trân châu";\nconsole.log(tenMon);\n',
    glossaryTerms: [
      { term: 'variable', vi: 'Biến', desc: 'Tên đại diện cho một giá trị có thể được dùng trong chương trình.' },
      { term: 'let', vi: 'Từ khóa let', desc: 'Từ khóa khai báo biến có thể nhận giá trị mới.' }
    ]
  },
  {
    id: 'js-03',
    chapterId: 'js-ch01',
    chapterTitle: 'Chương 1: Biến, kiểu dữ liệu và toán tử',
    title: 'Phân biệt const và kiểu dữ liệu',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p>Dùng <code>const</code> khi không định gán lại biến. JavaScript có kiểu chuỗi (string), số (number) và luận lý (boolean); toán tử <code>typeof</code> giúp xem kiểu của một giá trị.</p>' +
      '<p>Hãy lưu tên món, giá tiền và trạng thái còn bán trong ba biến, sau đó in các kiểu dữ liệu.</p>',
    examples: [{ label: 'Thông tin món ăn', code: 'const tenMon = "Bánh mì";\nconst giaTien = 25000;\nconst conBan = true;\nconsole.log(typeof tenMon, typeof giaTien, typeof conBan);' }],
    requirements: ['Dùng const cho tên món, giá và trạng thái còn bán', 'Tạo đủ string, number và boolean', 'Dùng typeof để in kiểu dữ liệu'],
    starterCode: '// Khai báo thông tin món ăn bằng const và xem kiểu dữ liệu\n',
    extraFiles: { html: '<p>Thông tin món ăn được ghi ở console.</p>' },
    tests: [
      { id: 'js-03-t1', label: 'Có đủ ba kiểu dữ liệu', type: 'console-includes', text: 'string number boolean', errorMessage: 'In typeof của chuỗi, số và boolean theo thứ tự để thấy đủ ba kiểu.' },
      { id: 'js-03-t2', label: 'Dùng typeof trong mã', type: 'js-check', code: 'return code.indexOf("typeof") !== -1 && /\\bconst\\b/.test(code);', errorMessage: 'Dùng const khai báo giá trị ổn định và typeof để xem kiểu.' }
    ],
    hints: ['Gợi ý 1: Tạo ba const cho chuỗi tên món, số tiền và true/false.', 'Gợi ý 2: In typeof từng biến bằng console.log(typeof tenMon, typeof giaTien, typeof conBan).'],
    solution: 'const tenMon = "Bánh mì";\nconst giaTien = 25000;\nconst conBan = true;\nconsole.log(typeof tenMon, typeof giaTien, typeof conBan);\n',
    glossaryTerms: [
      { term: 'const', vi: 'Từ khóa const', desc: 'Khai báo binding không thể gán lại sang giá trị khác.' },
      { term: 'typeof', vi: 'Toán tử typeof', desc: 'Trả về chuỗi mô tả kiểu dữ liệu của một giá trị.' },
      { term: 'boolean', vi: 'Kiểu luận lý', desc: 'Kiểu dữ liệu chỉ có hai giá trị true hoặc false.' }
    ]
  },
  {
    id: 'js-04',
    chapterId: 'js-ch01',
    chapterTitle: 'Chương 1: Biến, kiểu dữ liệu và toán tử',
    title: 'Tính hóa đơn bằng toán tử số học',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p>Toán tử số học như <code>+</code> và <code>*</code> giúp tính tiền. Dấu <code>+</code> cũng nối chuỗi; template literal dùng dấu huyền để chèn biểu thức qua <code>${...}</code>.</p>' +
      '<p>Hãy tính tiền hai ly trà đào giá 25.000 đồng mỗi ly rồi in hóa đơn bằng một câu dễ đọc.</p>',
    examples: [{ label: 'Tính tiền hai ly', code: 'const giaLy = 25000;\nconst soLy = 2;\nconst tongTien = giaLy * soLy;\nconsole.log(`Tổng hóa đơn: ${tongTien} đồng`);' }],
    requirements: ['Tính tổng tiền bằng phép nhân', 'In kết quả 50000 bằng console.log', 'Dùng template literal để tạo câu hóa đơn'],
    starterCode: '// Tính hóa đơn hai ly trà đào và in bằng template literal\n',
    extraFiles: { html: '<p>Khách gọi hai ly trà đào.</p>' },
    tests: [
      { id: 'js-04-t1', label: 'In tổng hóa đơn 50000 đồng', type: 'console-includes', text: 'Tổng hóa đơn: 50000 đồng', errorMessage: 'Hai ly giá 25000 đồng cần có tổng hóa đơn 50000 đồng.' },
      { id: 'js-04-t2', label: 'Mã sử dụng template literal', type: 'js-check', code: 'return code.indexOf("`") !== -1 && code.indexOf("${") !== -1;', errorMessage: 'Tạo câu hóa đơn bằng template literal với dấu huyền và ${...}.' }
    ],
    hints: ['Gợi ý 1: Nhân giá một ly với số ly để tính tổng.', 'Gợi ý 2: Chèn biến tổng vào câu bằng `Tổng hóa đơn: ${tongTien} đồng`.'],
    solution: 'const giaLy = 25000;\nconst soLy = 2;\nconst tongTien = giaLy * soLy;\nconsole.log(`Tổng hóa đơn: ${tongTien} đồng`);\n',
    glossaryTerms: [
      { term: 'arithmetic operator', vi: 'Toán tử số học', desc: 'Ký hiệu thực hiện phép tính như cộng, trừ, nhân hoặc chia.' },
      { term: 'template literal', vi: 'Chuỗi mẫu', desc: 'Cú pháp chuỗi dùng dấu huyền và có thể chèn biểu thức với ${}.' }
    ]
  },
  {
    id: 'js-05',
    chapterId: 'js-ch01',
    chapterTitle: 'Chương 1: Biến, kiểu dữ liệu và toán tử',
    title: 'Chuyển kiểu với Number và String',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p>Dữ liệu nhập từ biểu mẫu thường là chuỗi. Dùng <code>Number()</code> để chuyển chuỗi số thành number trước khi tính; dùng <code>String()</code> để chuyển số thành chuỗi khi cần ghép văn bản.</p>' +
      '<p>Hãy chuyển số lượng khách "3" thành số, tính giá ba phần phở 40.000 đồng, rồi tạo dòng thông báo.</p>',
    examples: [{ label: 'Tính tiền ba phần phở', code: 'const soLuong = Number("3");\nconst tongTien = soLuong * 40000;\nconsole.log(String(tongTien) + " đồng");' }],
    requirements: ['Dùng Number để đổi số lượng chuỗi thành số', 'Tính tổng tiền 120000', 'Dùng String để tạo nội dung thông báo'],
    starterCode: '// Chuyển số lượng khách sang number rồi tính tiền phở\n',
    extraFiles: { html: '<p>Số lượng khách được lấy từ một chuỗi giả lập.</p>' },
    tests: [
      { id: 'js-05-t1', label: 'Tổng tiền là 120000 đồng', type: 'console-includes', text: '120000 đồng', errorMessage: 'Chuyển "3" thành số rồi nhân với 40000 để được 120000 đồng.' },
      { id: 'js-05-t2', label: 'Có dùng Number và String', type: 'js-check', code: 'return code.indexOf("Number(") !== -1 && code.indexOf("String(") !== -1;', errorMessage: 'Dùng Number(...) để chuyển đầu vào và String(...) để chuyển kết quả.' }
    ],
    hints: ['Gợi ý 1: Bọc chuỗi "3" bằng Number(...) trước khi nhân.', 'Gợi ý 2: Chuyển tổng tiền sang chuỗi bằng String(...) rồi nối " đồng".'],
    solution: 'const soLuong = Number("3");\nconst tongTien = soLuong * 40000;\nconsole.log(String(tongTien) + " đồng");\n',
    glossaryTerms: [
      { term: 'type conversion', vi: 'Chuyển đổi kiểu', desc: 'Quá trình chuyển một giá trị sang kiểu dữ liệu khác.' },
      { term: 'Number()', vi: 'Hàm Number', desc: 'Chuyển một giá trị phù hợp thành kiểu số.' },
      { term: 'String()', vi: 'Hàm String', desc: 'Chuyển một giá trị thành chuỗi.' }
    ]
  },
  {
    id: 'js-06',
    chapterId: 'js-ch01',
    chapterTitle: 'Chương 1: Biến, kiểu dữ liệu và toán tử',
    title: 'Tổng kết Chương 1: Hóa đơn trà sữa',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 8,
    isChapterSummary: true,
    theory:
      '<p>Kết hợp biến, kiểu dữ liệu, phép nhân, chuyển kiểu và console để tính hóa đơn cho quán trà sữa. Dữ liệu số lượng ban đầu được mô phỏng bằng chuỗi như khi nhận từ một ô nhập.</p>' +
      '<p>Hãy tính ba ly giá 30.000 đồng, dùng template literal để in tổng tiền và kiểu dữ liệu của kết quả.</p>',
    examples: [{ label: 'Hóa đơn ba ly', code: 'const soLuong = Number("3");\nconst tongTien = soLuong * 30000;\nconsole.log(`Tổng tiền: ${String(tongTien)} đồng`);\nconsole.log(typeof tongTien);' }],
    requirements: ['Chuyển số lượng chuỗi thành number và tính tổng', 'In tổng 90000 đồng bằng template literal', 'In kiểu dữ liệu của tổng tiền'],
    starterCode: '// Hoàn thành hóa đơn ba ly trà sữa\n',
    extraFiles: { html: '<p>Trà sữa truyền thống: 30000 đồng một ly.</p>' },
    tests: [
      { id: 'js-06-t1', label: 'Hóa đơn có tổng 90000 đồng', type: 'console-includes', text: 'Tổng tiền: 90000 đồng', errorMessage: 'Ba ly trà sữa giá 30000 đồng cần tổng tiền 90000 đồng.' },
      { id: 'js-06-t2', label: 'Kiểu tổng tiền là number', type: 'console-includes', text: 'number', errorMessage: 'In typeof của tổng tiền; kết quả cần là number.' },
      { id: 'js-06-t3', label: 'Có dùng template literal', type: 'js-check', code: 'return code.indexOf("`") !== -1 && code.indexOf("${") !== -1;', errorMessage: 'Dùng template literal để chèn tổng tiền vào nội dung hóa đơn.' }
    ],
    hints: ['Gợi ý 1: Dùng Number("3") rồi nhân với giá 30000.', 'Gợi ý 2: In câu hóa đơn bằng template literal và in thêm typeof tongTien.'],
    solution: 'const soLuong = Number("3");\nconst tongTien = soLuong * 30000;\nconsole.log(`Tổng tiền: ${String(tongTien)} đồng`);\nconsole.log(typeof tongTien);\n',
    glossaryTerms: [
      { term: 'expression', vi: 'Biểu thức', desc: 'Đoạn mã được tính toán để tạo ra một giá trị.' },
      { term: 'concatenation', vi: 'Phép nối chuỗi', desc: 'Ghép nhiều chuỗi hoặc giá trị thành một chuỗi mới.' }
    ],
    englishReading: [
      { phrase: 'Template literals', explanation: 'Tên trong tài liệu MDN cho chuỗi dùng dấu huyền và hỗ trợ chèn biểu thức.' },
      { phrase: 'Primitive values', explanation: 'Các giá trị nguyên thủy cơ bản như string, number và boolean.' }
    ]
  }
]);
