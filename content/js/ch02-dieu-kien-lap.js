/* Khóa JavaScript — Chương 2: Điều kiện và vòng lặp */
window.MamCode.registerLessons('js', [
  {
    id: 'js-07',
    chapterId: 'js-ch02',
    chapterTitle: 'Chương 2: Điều kiện và vòng lặp',
    title: 'Rẽ nhánh đơn hàng bằng if và else',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p><code>if</code> chạy một nhánh khi điều kiện đúng; <code>else if</code> kiểm tra thêm trường hợp; <code>else</code> xử lý các trường hợp còn lại.</p>' +
      '<p>Quán ăn miễn phí giao hàng cho đơn từ 100.000 đồng. Hãy kiểm tra tổng tiền và in thông báo phù hợp.</p>',
    examples: [{ label: 'Kiểm tra phí giao hàng', code: 'const tongTien = 120000;\nif (tongTien >= 100000) {\n  console.log("Miễn phí giao hàng");\n} else {\n  console.log("Phí giao hàng 15000 đồng");\n}' }],
    requirements: ['Dùng if/else để kiểm tra tổng đơn', 'Đơn từ 100000 đồng được miễn phí giao hàng'],
    starterCode: '// Kiểm tra đơn hàng 120000 đồng bằng if và else\n',
    extraFiles: { html: '<p>Ưu đãi giao hàng áp dụng theo giá trị đơn.</p>' },
    tests: [
      { id: 'js-07-t1', label: 'Đơn đủ điều kiện được miễn phí ship', type: 'console-includes', text: 'Miễn phí giao hàng', errorMessage: 'Với đơn 120000 đồng, hãy in thông báo miễn phí giao hàng.' },
      { id: 'js-07-t2', label: 'Mã dùng cấu trúc if và else', type: 'js-check', code: 'return /\\bif\\s*\\(/.test(code) && /\\belse\\b/.test(code);', errorMessage: 'Dùng if để kiểm tra điều kiện và else cho trường hợp còn lại.' }
    ],
    hints: ['Gợi ý 1: So sánh tongTien với ngưỡng 100000.', 'Gợi ý 2: In thông báo miễn phí trong if và thông báo có phí trong else.'],
    solution: 'const tongTien = 120000;\nif (tongTien >= 100000) {\n  console.log("Miễn phí giao hàng");\n} else {\n  console.log("Phí giao hàng 15000 đồng");\n}\n',
    glossaryTerms: [
      { term: 'conditional statement', vi: 'Câu lệnh điều kiện', desc: 'Câu lệnh chọn nhánh chạy dựa trên kết quả điều kiện.' },
      { term: 'if...else', vi: 'Cấu trúc if...else', desc: 'Cấu trúc rẽ nhánh cho trường hợp điều kiện đúng và sai.' }
    ]
  },
  {
    id: 'js-08',
    chapterId: 'js-ch02',
    chapterTitle: 'Chương 2: Điều kiện và vòng lặp',
    title: 'Kết hợp so sánh chặt và toán tử logic',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory:
      '<p>Dùng <code>===</code> để so sánh cả giá trị lẫn kiểu dữ liệu. Toán tử <code>&amp;&amp;</code> yêu cầu cả hai điều kiện đúng; <code>||</code> chấp nhận một trong hai; <code>!</code> đảo ngược điều kiện.</p>' +
      '<p>Khách được giảm giá nếu là thành viên và hóa đơn từ 80.000 đồng, hoặc có mã ưu đãi hợp lệ.</p>',
    examples: [{ label: 'Kiểm tra ưu đãi thành viên', code: 'const laThanhVien = true;\nconst tongTien = 90000;\nconst coMa = false;\nif ((laThanhVien && tongTien >= 80000) || coMa) console.log("Được giảm giá");' }],
    requirements: ['Dùng === để so sánh chính xác', 'Kết hợp && và || trong điều kiện ưu đãi', 'In thông báo khi khách được giảm giá'],
    starterCode: '// Xét ưu đãi thành viên hoặc mã giảm giá hợp lệ\n',
    extraFiles: { html: '<p>Ưu đãi dành cho thành viên và khách có mã.</p>' },
    tests: [
      { id: 'js-08-t1', label: 'Khách đủ điều kiện được giảm giá', type: 'console-includes', text: 'Được giảm giá', errorMessage: 'Thành viên có hóa đơn từ 80000 đồng phải được giảm giá.' },
      { id: 'js-08-t2', label: 'Có đủ toán tử so sánh và logic', type: 'js-check', code: 'return code.indexOf("===") !== -1 && code.indexOf("&&") !== -1 && code.indexOf("||") !== -1;', errorMessage: 'Dùng ===, && và || để biểu diễn đúng điều kiện ưu đãi.' }
    ],
    hints: ['Gợi ý 1: Nhóm điều kiện thành viên và giá trị đơn bằng &&.', 'Gợi ý 2: Dùng || để cho phép mã ưu đãi hợp lệ cũng nhận giảm giá.'],
    solution: 'const laThanhVien = true;\nconst tongTien = 90000;\nconst coMa = false;\nif ((laThanhVien === true && tongTien >= 80000) || coMa === true) {\n  console.log("Được giảm giá");\n}\n',
    glossaryTerms: [
      { term: 'strict equality', vi: 'So sánh bằng chặt', desc: 'So sánh không chuyển kiểu ngầm, yêu cầu kiểu và giá trị cùng bằng nhau.' },
      { term: 'logical operator', vi: 'Toán tử logic', desc: 'Toán tử như &&, || và ! dùng để kết hợp hoặc đảo điều kiện.' }
    ]
  },
  {
    id: 'js-09',
    chapterId: 'js-ch02',
    chapterTitle: 'Chương 2: Điều kiện và vòng lặp',
    title: 'Chọn thông tin món với switch',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p><code>switch</code> chọn nhánh theo giá trị của một biểu thức. Mỗi nhánh <code>case</code> thường kết thúc bằng <code>break</code> để không chạy tiếp các nhánh dưới.</p>' +
      '<p>Hãy dùng mã món để in loại đồ uống tương ứng, đồng thời có nhánh mặc định cho mã không tồn tại.</p>',
    examples: [{ label: 'Tra loại thức uống', code: 'const maMon = "TS";\nswitch (maMon) {\n  case "TS": console.log("Trà sữa"); break;\n  default: console.log("Chưa có món này");\n}' }],
    requirements: ['Dùng switch và ít nhất một case', 'Mã TS in ra Trà sữa', 'Có default cho mã khác'],
    starterCode: '// Tra tên món theo mã TS bằng switch\n',
    extraFiles: { html: '<p>Mã món đang chọn là TS.</p>' },
    tests: [
      { id: 'js-09-t1', label: 'Mã TS cho kết quả Trà sữa', type: 'console-includes', text: 'Trà sữa', errorMessage: 'Thêm case "TS" để in tên món Trà sữa.' },
      { id: 'js-09-t2', label: 'Mã có switch, case và default', type: 'js-check', code: 'return /\\bswitch\\s*\\(/.test(code) && /\\bcase\\b/.test(code) && /\\bdefault\\b/.test(code);', errorMessage: 'Tạo switch có case cho mã TS và default cho mã chưa biết.' }
    ],
    hints: ['Gợi ý 1: Dùng switch(maMon) rồi thêm case "TS".', 'Gợi ý 2: Kết thúc case bằng break và bổ sung default.'],
    solution: 'const maMon = "TS";\nswitch (maMon) {\n  case "TS":\n    console.log("Trà sữa");\n    break;\n  default:\n    console.log("Chưa có món này");\n}\n',
    glossaryTerms: [
      { term: 'switch statement', vi: 'Câu lệnh switch', desc: 'Cấu trúc chọn một nhánh trong nhiều trường hợp dựa theo giá trị.' },
      { term: 'break', vi: 'Lệnh break', desc: 'Lệnh thoát khỏi switch hoặc vòng lặp hiện tại.' }
    ]
  },
  {
    id: 'js-10',
    chapterId: 'js-ch02',
    chapterTitle: 'Chương 2: Điều kiện và vòng lặp',
    title: 'Dùng for, while, continue và break',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 8,
    isChapterSummary: false,
    theory:
      '<p>Vòng lặp <code>for</code> phù hợp khi biết số lượt lặp; <code>while</code> tiếp tục khi điều kiện còn đúng. <code>continue</code> bỏ qua lượt hiện tại, còn <code>break</code> kết thúc vòng lặp.</p>' +
      '<p>Hãy duyệt lịch ngày 1 đến 7, nghỉ ngày 3 và dừng sau ngày 5. Sau đó dùng while đếm số món đang chờ.</p>',
    examples: [{ label: 'Duyệt ngày và đếm món chờ', code: 'for (let ngay = 1; ngay <= 7; ngay += 1) {\n  if (ngay === 3) continue;\n  if (ngay > 5) break;\n  console.log("Ngày " + ngay);\n}\nlet soMon = 2;\nwhile (soMon > 0) {\n  console.log("Món chờ: " + soMon);\n  soMon -= 1;\n}' }],
    requirements: ['Dùng for để lặp qua ngày trong tuần', 'Bỏ qua ngày 3 bằng continue và dừng sau ngày 5 bằng break', 'Dùng while đếm hai món đang chờ'],
    starterCode: '// Duyệt ngày bằng for và đếm món đang chờ bằng while\n',
    extraFiles: { html: '<p>Lịch bán hàng của quán được in trong console.</p>' },
    tests: [
      { id: 'js-10-t1', label: 'Ngày 1 và ngày 5 được in', type: 'console-includes', text: 'Ngày 5', errorMessage: 'Vòng lặp cần tiếp tục đến ngày 5 trước khi dừng.' },
      { id: 'js-10-t2', label: 'Ngày 3 được bỏ qua và ngày 6 không in', type: 'js-check', code: 'var texts = logs.map(function (item) { return item.text; }).join(" "); return texts.indexOf("Ngày 1") !== -1 && texts.indexOf("Ngày 3") === -1 && texts.indexOf("Ngày 6") === -1 && code.indexOf("continue") !== -1 && code.indexOf("break") !== -1;', errorMessage: 'Bỏ qua ngày 3 bằng continue và dùng break để không in ngày 6.' },
      { id: 'js-10-t3', label: 'While đếm số món đang chờ', type: 'js-check', code: 'var texts = logs.map(function (item) { return item.text; }).join(" "); return /\\bwhile\\s*\\(/.test(code) && texts.indexOf("Món chờ: 2") !== -1 && texts.indexOf("Món chờ: 1") !== -1;', errorMessage: 'Dùng vòng while để in số món chờ từ 2 xuống 1.' }
    ],
    hints: ['Gợi ý 1: Tăng biến ngay từ 1 đến 7 trong vòng for.', 'Gợi ý 2: Sau vòng for, đặt soMon = 2 rồi dùng while(soMon > 0) và giảm soMon mỗi lượt.'],
    solution: 'for (let ngay = 1; ngay <= 7; ngay += 1) {\n  if (ngay === 3) continue;\n  if (ngay > 5) break;\n  console.log("Ngày " + ngay);\n}\nlet soMon = 2;\nwhile (soMon > 0) {\n  console.log("Món chờ: " + soMon);\n  soMon -= 1;\n}\n',
    glossaryTerms: [
      { term: 'loop', vi: 'Vòng lặp', desc: 'Cấu trúc chạy lặp lại một đoạn mã theo điều kiện.' },
      { term: 'continue', vi: 'Lệnh continue', desc: 'Bỏ phần còn lại của lượt hiện tại và chuyển sang lượt lặp kế.' },
      { term: 'while loop', vi: 'Vòng lặp while', desc: 'Vòng lặp tiếp tục chạy khi điều kiện kiểm tra còn đúng.' }
    ]
  },
  {
    id: 'js-11',
    chapterId: 'js-ch02',
    chapterTitle: 'Chương 2: Điều kiện và vòng lặp',
    title: 'Tổng kết Chương 2: Tính tiền đơn hàng',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 9,
    isChapterSummary: true,
    theory:
      '<p>Gộp điều kiện, toán tử so sánh và vòng lặp để tính hóa đơn quán ăn. Mỗi món có số lượng và đơn giá; chương trình tính tổng, áp dụng giảm giá theo ngưỡng rồi in kết quả.</p>' +
      '<p>Đơn hàng mẫu gồm hai phần phở 45.000 đồng và một trà đá 5.000 đồng. Đơn từ 90.000 đồng được giảm 10%.</p>',
    examples: [{ label: 'Tính tổng và áp dụng ưu đãi', code: 'let tong = 2 * 45000 + 1 * 5000;\nif (tong >= 90000) tong *= 0.9;\nconsole.log("Thanh toán: " + tong + " đồng");' }],
    requirements: ['Tính tổng đơn bằng toán tử số học', 'Dùng if/else để áp dụng giảm 10% từ 90000 đồng', 'In số tiền thanh toán chính xác là 85500 đồng'],
    starterCode: '// Tính hóa đơn hai phần phở và một trà đá, áp dụng ưu đãi nếu đủ ngưỡng\n',
    extraFiles: { html: '<p>Phở: 45000 đồng; trà đá: 5000 đồng.</p>' },
    tests: [
      { id: 'js-11-t1', label: 'Tổng thanh toán sau giảm giá là 85500', type: 'console-includes', text: '85500', errorMessage: 'Tổng trước giảm là 95000; giảm 10% thì còn 85500 đồng.' },
      { id: 'js-11-t2', label: 'Mã xử lý điều kiện giảm giá', type: 'js-check', code: 'return /\\bif\\s*\\(/.test(code) && /\\belse\\b/.test(code) && code.indexOf("0.9") !== -1;', errorMessage: 'Dùng if/else kiểm tra ngưỡng 90000 và nhân tổng với 0.9 khi đạt.' }
    ],
    hints: ['Gợi ý 1: Tính 2 * 45000 + 1 * 5000 trước khi kiểm tra điều kiện.', 'Gợi ý 2: Khi tổng >= 90000, nhân tổng với 0.9 rồi in kết quả.'],
    solution: 'let tong = 2 * 45000 + 1 * 5000;\nif (tong >= 90000) {\n  tong *= 0.9;\n} else {\n  console.log("Chưa đủ điều kiện giảm giá");\n}\nconsole.log("Thanh toán: " + tong + " đồng");\n',
    glossaryTerms: [
      { term: 'discount', vi: 'Giảm giá', desc: 'Khoản tiền được trừ khỏi giá gốc theo một điều kiện hoặc tỷ lệ.' },
      { term: 'control flow', vi: 'Luồng điều khiển', desc: 'Thứ tự các câu lệnh được thực hiện trong chương trình.' }
    ],
    englishReading: [
      { phrase: 'Conditional branching', explanation: 'Cụm thường gặp trong tài liệu JavaScript, nói về việc chọn nhánh bằng điều kiện.' },
      { phrase: 'Loop control statements', explanation: 'Các câu lệnh như break và continue điều khiển vòng lặp.' }
    ]
  }
]);
