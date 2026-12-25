/* Khóa JavaScript — Chương 3: Hàm và phạm vi biến */
window.MamCode.registerLessons('js', [
  {
    id: 'js-12',
    chapterId: 'js-ch03',
    chapterTitle: 'Chương 3: Hàm và phạm vi biến',
    title: 'Viết hàm tính tổng và dùng return',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p>Hàm (function) gom các bước xử lý để gọi lại nhiều lần. Câu lệnh <code>return</code> gửi kết quả từ hàm về nơi gọi; nếu không return, giá trị trả về mặc định là undefined.</p>' +
      '<p>Hãy viết hàm <code>tinhTong</code> nhận hai số tiền món và trả về tổng để quán tính hóa đơn.</p>',
    examples: [{ label: 'Cộng tiền món', code: 'function tinhTong(giaMon, phiThem) {\n  return giaMon + phiThem;\n}\nconsole.log(tinhTong(30000, 5000));' }],
    requirements: ['Khai báo hàm tên tinhTong có hai tham số', 'Trả về tổng hai giá trị bằng return', 'Gọi hàm với 30000 và 5000 rồi in kết quả'],
    starterCode: '// Tạo hàm tinhTong để tính tổng tiền món và phụ phí\n',
    extraFiles: { html: '<p>Hàm tính tiền giúp tái sử dụng phép cộng.</p>' },
    tests: [
      { id: 'js-12-t1', label: 'Hàm trả về tổng 35000', type: 'js-check', code: 'try { return typeof tinhTong === "function" && tinhTong(30000, 5000) === 35000; } catch (e) { return false; }', errorMessage: 'Hàm tinhTong cần nhận hai số và return tổng của chúng.' },
      { id: 'js-12-t2', label: 'Console in kết quả gọi hàm', type: 'console-includes', text: '35000', errorMessage: 'Gọi tinhTong(30000, 5000) và in kết quả ra console.' }
    ],
    hints: ['Gợi ý 1: Khai báo function tinhTong(giaMon, phiThem).', 'Gợi ý 2: Trong hàm dùng return giaMon + phiThem, rồi gọi hàm trong console.log.'],
    solution: 'function tinhTong(giaMon, phiThem) {\n  return giaMon + phiThem;\n}\nconsole.log(tinhTong(30000, 5000));\n',
    glossaryTerms: [
      { term: 'function', vi: 'Hàm', desc: 'Khối mã có thể được gọi để thực hiện một nhiệm vụ và có thể nhận dữ liệu đầu vào.' },
      { term: 'return', vi: 'Lệnh return', desc: 'Kết thúc hàm và trả một giá trị về nơi gọi.' }
    ]
  },
  {
    id: 'js-13',
    chapterId: 'js-ch03',
    chapterTitle: 'Chương 3: Hàm và phạm vi biến',
    title: 'Dùng tham số mặc định cho số lượng',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p>Tham số là biến nhận dữ liệu khi gọi hàm. Có thể đặt giá trị mặc định để hàm vẫn hoạt động khi người gọi bỏ qua một tham số.</p>' +
      '<p>Hàm <code>tinhTien</code> nhận đơn giá và số lượng, mặc định một phần nếu khách không truyền số lượng.</p>',
    examples: [{ label: 'Tính tiền một phần mặc định', code: 'function tinhTien(donGia, soLuong = 1) {\n  return donGia * soLuong;\n}\nconsole.log(tinhTien(45000));' }],
    requirements: ['Tạo hàm tinhTien nhận đơn giá và số lượng', 'Đặt số lượng mặc định là 1', 'Trả về thành tiền bằng phép nhân'],
    starterCode: '// Viết hàm tính tiền, mặc định số lượng là một phần\n',
    extraFiles: { html: '<p>Nếu khách không nói số lượng, quán tính một phần.</p>' },
    tests: [
      { id: 'js-13-t1', label: 'Tham số mặc định tạo thành tiền 45000', type: 'js-check', code: 'try { return typeof tinhTien === "function" && tinhTien(45000) === 45000 && tinhTien(45000, 2) === 90000; } catch (e) { return false; }', errorMessage: 'tinhTien cần mặc định soLuong là 1 và nhân đúng khi nhận số lượng.' },
      { id: 'js-13-t2', label: 'Kết quả mặc định được in', type: 'console-includes', text: '45000', errorMessage: 'Gọi tinhTien(45000) để kiểm tra số lượng mặc định.' }
    ],
    hints: ['Gợi ý 1: Khai báo tham số soLuong = 1 trong phần định nghĩa hàm.', 'Gợi ý 2: Trả về donGia * soLuong rồi in tinhTien(45000).'],
    solution: 'function tinhTien(donGia, soLuong = 1) {\n  return donGia * soLuong;\n}\nconsole.log(tinhTien(45000));\n',
    glossaryTerms: [
      { term: 'parameter', vi: 'Tham số', desc: 'Tên biến được khai báo trong định nghĩa hàm để nhận dữ liệu.' },
      { term: 'default parameter', vi: 'Tham số mặc định', desc: 'Giá trị được dùng khi người gọi không truyền đối số tương ứng.' }
    ]
  },
  {
    id: 'js-14',
    chapterId: 'js-ch03',
    chapterTitle: 'Chương 3: Hàm và phạm vi biến',
    title: 'Quan sát phạm vi biến trong hàm',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory:
      '<p>Biến khai báo bằng <code>let</code> hoặc <code>const</code> chỉ dùng được trong phạm vi (scope) gần nhất như khối lệnh hoặc hàm. Biến cục bộ bên trong hàm không làm thay đổi biến cùng tên bên ngoài nếu không gán lại biến ngoài.</p>' +
      '<p>Hãy viết hàm tạo thông báo món ăn với biến <code>tenMon</code> cục bộ, trong khi biến bên ngoài vẫn giữ tên món ban đầu.</p>',
    examples: [{ label: 'Tên món cục bộ trong hàm', code: 'let tenMon = "Phở gà";\nfunction taoThongBao() {\n  const tenMon = "Bún bò";\n  return "Hôm nay có " + tenMon;\n}\nconsole.log(taoThongBao());\nconsole.log(tenMon);' }],
    requirements: ['Khai báo tenMon bên ngoài hàm', 'Dùng biến tenMon cục bộ bên trong hàm để tạo thông báo', 'In thông báo và xác nhận biến bên ngoài không đổi'],
    starterCode: '// Tạo biến tên món bên ngoài và biến cùng tên trong hàm\n',
    extraFiles: { html: '<p>Phạm vi biến giúp giới hạn nơi có thể dùng tên biến.</p>' },
    tests: [
      { id: 'js-14-t1', label: 'Biến bên ngoài vẫn là Phở gà', type: 'js-check', code: 'try { return tenMon === "Phở gà" && taoThongBao() === "Hôm nay có Bún bò"; } catch (e) { return false; }', errorMessage: 'Biến tenMon bên ngoài cần giữ "Phở gà", còn biến trong hàm dùng "Bún bò".' },
      { id: 'js-14-t2', label: 'Console thể hiện cả hai phạm vi', type: 'js-check', code: 'var output = logs.map(function (item) { return item.text; }).join(" "); return output.indexOf("Hôm nay có Bún bò") !== -1 && output.indexOf("Phở gà") !== -1;', errorMessage: 'In thông báo từ hàm và sau đó in biến tenMon bên ngoài.' }
    ],
    hints: ['Gợi ý 1: Khai báo let tenMon = "Phở gà" ở phạm vi bên ngoài.', 'Gợi ý 2: Trong hàm khai báo const tenMon = "Bún bò" rồi return câu thông báo.'],
    solution: 'let tenMon = "Phở gà";\nfunction taoThongBao() {\n  const tenMon = "Bún bò";\n  return "Hôm nay có " + tenMon;\n}\nconsole.log(taoThongBao());\nconsole.log(tenMon);\n',
    glossaryTerms: [
      { term: 'scope', vi: 'Phạm vi biến', desc: 'Vùng mã nơi một biến hoặc tên định danh có thể được truy cập.' },
      { term: 'local variable', vi: 'Biến cục bộ', desc: 'Biến được khai báo trong hàm hoặc khối và chỉ dùng trong phạm vi đó.' },
      { term: 'block scope', vi: 'Phạm vi khối', desc: 'Phạm vi được tạo bởi một cặp ngoặc nhọn với let hoặc const.' }
    ]
  },
  {
    id: 'js-15',
    chapterId: 'js-ch03',
    chapterTitle: 'Chương 3: Hàm và phạm vi biến',
    title: 'Viết hàm mũi tên tính giá sau giảm',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory:
      '<p><strong>Hàm mũi tên (arrow function)</strong> là cú pháp hàm gọn dùng dấu <code>=&gt;</code>. Có thể gán hàm vào biến <code>const</code> và dùng <code>return</code> để trả kết quả.</p>' +
      '<p>Hãy viết hàm <code>tinhGiaSauGiam</code> nhận giá gốc và phần trăm giảm rồi trả về số tiền cần thanh toán.</p>',
    examples: [{ label: 'Giảm 10% cho món ăn', code: 'const tinhGiaSauGiam = (gia, phanTram) => {\n  return gia - gia * phanTram / 100;\n};\nconsole.log(tinhGiaSauGiam(50000, 10));' }],
    requirements: ['Khai báo tinhGiaSauGiam bằng const và cú pháp hàm mũi tên', 'Nhận giá và phần trăm giảm làm tham số', 'Trả về kết quả đúng và in giá sau giảm'],
    starterCode: '// Viết hàm mũi tên tính giá món sau khi giảm phần trăm\n',
    extraFiles: { html: '<p>Giá sau giảm được in ra console.</p>' },
    tests: [
      { id: 'js-15-t1', label: 'Hàm mũi tên trả về 45000', type: 'js-check', code: 'try { return typeof tinhGiaSauGiam === "function" && tinhGiaSauGiam(50000, 10) === 45000; } catch (e) { return false; }', errorMessage: 'Hàm cần trả về giá gốc trừ đi phần trăm giảm.' },
      { id: 'js-15-t2', label: 'Mã có cú pháp arrow function', type: 'js-check', code: 'return code.indexOf("=>") !== -1 && /\\bconst\\s+tinhGiaSauGiam\\b/.test(code);', errorMessage: 'Khai báo const tinhGiaSauGiam bằng cú pháp =>.' },
      { id: 'js-15-t3', label: 'Console in giá sau giảm', type: 'console-includes', text: '45000', errorMessage: 'Gọi hàm với giá 50000 và giảm 10%, rồi in 45000.' }
    ],
    hints: ['Gợi ý 1: Gán một hàm cho const tinhGiaSauGiam = (...).', 'Gợi ý 2: Dùng dấu =>, tính phần giảm rồi return giá gốc trừ phần giảm.'],
    solution: 'const tinhGiaSauGiam = (gia, phanTram) => {\n  const tienGiam = gia * phanTram / 100;\n  return gia - tienGiam;\n};\nconsole.log(tinhGiaSauGiam(50000, 10));\n',
    glossaryTerms: [
      { term: 'arrow function', vi: 'Hàm mũi tên', desc: 'Cú pháp hàm dùng ký hiệu =>, thường gọn và hay dùng trong callback.' },
      { term: 'function expression', vi: 'Biểu thức hàm', desc: 'Một hàm được tạo như giá trị và thường gán cho biến.' }
    ]
  },
  {
    id: 'js-16',
    chapterId: 'js-ch03',
    chapterTitle: 'Chương 3: Hàm và phạm vi biến',
    title: 'Tổng kết Chương 3: Hàm tính hóa đơn quán ăn',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 10,
    isChapterSummary: true,
    theory:
      '<p>Kết hợp function, tham số mặc định, phạm vi biến và arrow function để xây công cụ tính hóa đơn nhỏ. Hàm tính thành tiền cho phép mặc định số lượng một phần; hàm mũi tên tính giảm giá.</p>' +
      '<p>Đơn hàng mẫu gồm hai phần bún bò 45.000 đồng, giảm 10%. Hãy in cả thành tiền ban đầu và số tiền sau giảm.</p>',
    examples: [{ label: 'Tính hóa đơn bằng hai hàm', code: 'function tinhThanhTien(donGia, soLuong = 1) { return donGia * soLuong; }\nconst giamGia = (tong, phanTram) => tong - tong * phanTram / 100;\nconsole.log(giamGia(tinhThanhTien(45000, 2), 10));' }],
    requirements: ['Viết hàm tinhThanhTien có tham số số lượng mặc định', 'Dùng arrow function để tính giá sau giảm', 'In tổng gốc 90000 và tổng sau giảm 81000'],
    starterCode: '// Hoàn thiện hai hàm tính thành tiền và áp dụng giảm giá\n',
    extraFiles: { html: '<p>Hai phần bún bò, mỗi phần 45000 đồng, được giảm 10%.</p>' },
    tests: [
      { id: 'js-16-t1', label: 'Hàm thành tiền hỗ trợ số lượng mặc định', type: 'js-check', code: 'try { return typeof tinhThanhTien === "function" && tinhThanhTien(45000) === 45000 && tinhThanhTien(45000, 2) === 90000; } catch (e) { return false; }', errorMessage: 'tinhThanhTien cần mặc định số lượng là 1 và nhân đúng số lượng được truyền.' },
      { id: 'js-16-t2', label: 'Hàm mũi tên tính giá sau giảm', type: 'js-check', code: 'try { return typeof apDungGiamGia === "function" && apDungGiamGia(90000, 10) === 81000; } catch (e) { return false; }', errorMessage: 'apDungGiamGia cần là hàm mũi tên và trả về 81000 khi giảm 10% của 90000.' },
      { id: 'js-16-t3', label: 'Console có tổng sau giảm 81000', type: 'console-includes', text: '81000', errorMessage: 'In số tiền cuối cùng sau khi giảm 10% từ 90000.' }
    ],
    hints: ['Gợi ý 1: Viết function tinhThanhTien(donGia, soLuong = 1) để tính tổng gốc.', 'Gợi ý 2: Tạo const apDungGiamGia bằng => rồi in kết quả cho đơn hai phần.'],
    solution: 'function tinhThanhTien(donGia, soLuong = 1) {\n  return donGia * soLuong;\n}\nconst apDungGiamGia = (tong, phanTram) => {\n  return tong - tong * phanTram / 100;\n};\nconst tongGoc = tinhThanhTien(45000, 2);\nconst tongSauGiam = apDungGiamGia(tongGoc, 10);\nconsole.log("Tổng gốc: " + tongGoc);\nconsole.log("Sau giảm: " + tongSauGiam);\n',
    glossaryTerms: [
      { term: 'reusable function', vi: 'Hàm tái sử dụng', desc: 'Hàm có thể gọi nhiều lần với các đối số khác nhau.' },
      { term: 'parameter scope', vi: 'Phạm vi tham số', desc: 'Tham số chỉ có ý nghĩa bên trong hàm đã khai báo nó.' }
    ],
    englishReading: [
      { phrase: 'Function declaration', explanation: 'Cụm trong tài liệu JavaScript chỉ cách khai báo hàm bằng từ khóa function.' },
      { phrase: 'Arrow function expressions', explanation: 'Tên gọi trong MDN cho biểu thức hàm dùng dấu mũi tên =>.' }
    ]
  }
]);
