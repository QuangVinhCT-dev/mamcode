/* Khóa JavaScript — Chương 4: Mảng, object và cú pháp ES6+ */
window.MamCode.registerLessons('js', [
  {
    id: 'js-17',
    chapterId: 'js-ch04',
    chapterTitle: 'Chương 4: Mảng, object và cú pháp ES6+',
    title: 'Thao tác mảng món ăn với push và pop',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory: '<p>Mảng (array) lưu nhiều giá trị theo thứ tự. Thuộc tính <code>length</code> cho biết số phần tử; chỉ số bắt đầu từ 0. Dùng <code>push()</code> để thêm cuối mảng và <code>pop()</code> để lấy, đồng thời xóa phần tử cuối.</p>' +
      '<p>Thêm món vào thực đơn rồi lấy món vừa thêm ra.</p>',
    examples: [{ label: 'Thêm và lấy món', code: 'const monAn = ["Phở gà", "Bún bò"];\nmonAn.push("Cơm tấm");\nconst monMoi = monAn.pop();\nconsole.log(monAn.length, monAn[0], monMoi);' }],
    requirements: ['Tạo mảng monAn có ít nhất hai món', 'Dùng push thêm một món rồi pop lấy món cuối', 'In length và phần tử đầu tiên'],
    starterCode: '// Tạo mảng món ăn, thử push và pop\n',
    extraFiles: { html: '<p>Thực đơn hôm nay có nhiều món quen thuộc.</p>' },
    tests: [
      { id: 'js-17-t1', label: 'Mảng có chỉ số và length đúng sau thao tác', type: 'js-check', code: 'try { return monAn.length === 2 && monAn[0] === "Phở gà" && monMoi === "Cơm tấm"; } catch (e) { return false; }', errorMessage: 'Mảng cần giữ hai món ban đầu, chỉ số 0 là Phở gà và pop lấy lại Cơm tấm.' },
      { id: 'js-17-t2', label: 'Mã dùng push và pop', type: 'js-check', code: 'return /\\.push\\s*\\(/.test(code) && /\\.pop\\s*\\(/.test(code);', errorMessage: 'Hãy gọi cả push() để thêm và pop() để lấy món ở cuối mảng.' },
      { id: 'js-17-t3', label: 'Console in thông tin mảng', type: 'console-includes', text: 'Phở gà', errorMessage: 'In length và phần tử đầu tiên của mảng để thấy Phở gà.' }
    ],
    hints: ['Gợi ý 1: Khai báo const monAn = ["Phở gà", "Bún bò"].', 'Gợi ý 2: Gọi monAn.push("Cơm tấm"), lưu monAn.pop() vào monMoi rồi xem monAn.length và monAn[0].'],
    solution: 'const monAn = ["Phở gà", "Bún bò"];\nmonAn.push("Cơm tấm");\nconst monMoi = monAn.pop();\nconsole.log(monAn.length, monAn[0], monMoi);\n',
    glossaryTerms: [
      { term: 'array', vi: 'Mảng', desc: 'Cấu trúc lưu một danh sách giá trị theo thứ tự.' },
      { term: 'index', vi: 'Chỉ số', desc: 'Vị trí của phần tử trong mảng; chỉ số đầu tiên là 0.' },
      { term: 'length', vi: 'Độ dài', desc: 'Thuộc tính cho biết số phần tử trong mảng.' }
    ]
  },
  {
    id: 'js-18',
    chapterId: 'js-ch04',
    chapterTitle: 'Chương 4: Mảng, object và cú pháp ES6+',
    title: 'Tạo object thông tin món uống',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory: '<p>Đối tượng (object) gom dữ liệu theo cặp khóa/giá trị (key/value). Đọc thuộc tính bằng dấu chấm như <code>mon.ten</code> hoặc ngoặc vuông như <code>mon["gia"]</code>; có thể thêm thuộc tính mới hoặc cập nhật giá trị.</p>' +
      '<p>Hãy lưu thông tin một món trà sữa và cập nhật giá bán.</p>',
    examples: [{ label: 'Cập nhật món uống', code: 'const mon = { ten: "Trà sữa", gia: 30000 };\nmon.gia = 35000;\nmon["size"] = "M";\nconsole.log(mon.ten, mon["gia"], mon.size);' }],
    requirements: ['Tạo object mon với tên và giá', 'Đọc thuộc tính bằng cả dấu chấm và ngoặc vuông', 'Cập nhật giá và thêm thuộc tính size'],
    starterCode: '// Tạo object món uống rồi cập nhật giá và size\n',
    extraFiles: { html: '<p>Quán cập nhật giá và kích cỡ đồ uống.</p>' },
    tests: [
      { id: 'js-18-t1', label: 'Object có dữ liệu đã cập nhật', type: 'js-check', code: 'try { return mon.ten === "Trà sữa" && mon.gia === 35000 && mon.size === "M"; } catch (e) { return false; }', errorMessage: 'Object mon cần có tên Trà sữa, giá 35000 và size M.' },
      { id: 'js-18-t2', label: 'Mã dùng hai cách truy cập thuộc tính', type: 'js-check', code: 'return /\\bmon\\.[A-Za-z_$][\\w$]*/.test(code) && /\\bmon\\s*\\[\\s*"[^"]+"\\s*\\]/.test(code);', errorMessage: 'Hãy truy cập thuộc tính object bằng cả mon.ten và mon["gia"].' },
      { id: 'js-18-t3', label: 'Console có tên và giá món', type: 'console-includes', text: '35000', errorMessage: 'In tên và giá món sau khi cập nhật giá thành 35000.' }
    ],
    hints: ['Gợi ý 1: Tạo const mon = { ten: "Trà sữa", gia: 30000 }.', 'Gợi ý 2: Gán mon.gia = 35000, mon["size"] = "M" rồi in các thuộc tính.'],
    solution: 'const mon = { ten: "Trà sữa", gia: 30000 };\nmon.gia = 35000;\nmon["size"] = "M";\nconsole.log(mon.ten, mon["gia"], mon.size);\n',
    glossaryTerms: [
      { term: 'object', vi: 'Đối tượng', desc: 'Cấu trúc lưu dữ liệu theo các thuộc tính có tên.' },
      { term: 'key/value', vi: 'Khóa/giá trị', desc: 'Tên thuộc tính và dữ liệu tương ứng của object.' },
      { term: 'property', vi: 'Thuộc tính', desc: 'Một cặp tên và giá trị bên trong object.' }
    ]
  },
  {
    id: 'js-19',
    chapterId: 'js-ch04',
    chapterTitle: 'Chương 4: Mảng, object và cú pháp ES6+',
    title: 'Chuyển object thành JSON và đọc lại',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory: '<p>JSON là định dạng văn bản thường dùng để trao đổi dữ liệu. <code>JSON.stringify()</code> chuyển object thành chuỗi JSON; <code>JSON.parse()</code> đọc chuỗi JSON để tạo lại dữ liệu JavaScript.</p>' +
      '<p>Hãy chuyển thông tin đơn phở thành JSON rồi parse để kiểm tra lại.</p>',
    examples: [{ label: 'Lưu đơn hàng dạng JSON', code: 'const donHang = { mon: "Phở bò", gia: 55000 };\nconst chuoiJson = JSON.stringify(donHang);\nconst donHangDocLai = JSON.parse(chuoiJson);\nconsole.log(donHangDocLai.mon, donHangDocLai.gia);' }],
    requirements: ['Tạo object donHang có món và giá', 'Dùng JSON.stringify rồi JSON.parse', 'In dữ liệu của object sau khi đọc lại'],
    starterCode: '// Chuyển object đơn hàng sang JSON rồi đọc lại\n',
    extraFiles: { html: '<p>Đơn hàng được chuyển qua định dạng JSON.</p>' },
    tests: [
      { id: 'js-19-t1', label: 'Dữ liệu parse khớp object ban đầu', type: 'js-check', code: 'try { return typeof chuoiJson === "string" && JSON.stringify(donHangDocLai) === JSON.stringify(donHang) && donHangDocLai.gia === 55000; } catch (e) { return false; }', errorMessage: 'JSON parse phải khôi phục đúng object đơn hàng Phở bò giá 55000.' },
      { id: 'js-19-t2', label: 'Mã gọi stringify và parse', type: 'js-check', code: 'return /JSON\\.stringify\\s*\\(/.test(code) && /JSON\\.parse\\s*\\(/.test(code);', errorMessage: 'Hãy dùng cả JSON.stringify() và JSON.parse() trong bài.' },
      { id: 'js-19-t3', label: 'Console in thông tin đã đọc lại', type: 'console-includes', text: 'Phở bò', errorMessage: 'In tên món từ object sau khi JSON.parse đọc lại.' }
    ],
    hints: ['Gợi ý 1: Tạo const donHang = { mon: "Phở bò", gia: 55000 }.', 'Gợi ý 2: Gán JSON.stringify(donHang) cho chuoiJson, rồi parse chuỗi đó vào donHangDocLai.'],
    solution: 'const donHang = { mon: "Phở bò", gia: 55000 };\nconst chuoiJson = JSON.stringify(donHang);\nconst donHangDocLai = JSON.parse(chuoiJson);\nconsole.log(donHangDocLai.mon, donHangDocLai.gia);\n',
    glossaryTerms: [
      { term: 'JSON', vi: 'Định dạng JSON', desc: 'Định dạng văn bản phổ biến để lưu trữ và trao đổi dữ liệu.' },
      { term: 'stringify', vi: 'Chuyển thành chuỗi', desc: 'Tạo chuỗi JSON từ một giá trị JavaScript.' },
      { term: 'parse', vi: 'Phân tích chuỗi', desc: 'Đọc chuỗi JSON và tạo giá trị JavaScript tương ứng.' }
    ]
  },
  {
    id: 'js-20',
    chapterId: 'js-ch04',
    chapterTitle: 'Chương 4: Mảng, object và cú pháp ES6+',
    title: 'Lấy dữ liệu nhanh với destructuring',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory: '<p>Destructuring (phân rã) lấy giá trị từ mảng hoặc thuộc tính từ object vào biến riêng. Với mảng, thứ tự quyết định giá trị; với object, tên biến thường trùng tên thuộc tính.</p>' +
      '<p>Lấy tên và điểm của sinh viên từ hai cấu trúc dữ liệu.</p>',
    examples: [{ label: 'Lấy thông tin sinh viên', code: 'const diem = [8, 9];\nconst [diemToan, diemVan] = diem;\nconst sinhVien = { ten: "Lan", lop: "12A1" };\nconst { ten, lop } = sinhVien;\nconsole.log(ten, lop, diemToan, diemVan);' }],
    requirements: ['Tạo mảng diem có hai điểm và destructure vào hai biến', 'Tạo object sinhVien có ten và lop', 'Destructure thuộc tính object rồi in các giá trị'],
    starterCode: '// Lấy điểm từ mảng và thông tin từ object bằng destructuring\n',
    extraFiles: { html: '<p>Hồ sơ sinh viên gồm lớp và điểm hai môn.</p>' },
    tests: [
      { id: 'js-20-t1', label: 'Destructuring lấy đúng dữ liệu', type: 'js-check', code: 'try { return diemToan === 8 && diemVan === 9 && ten === "Lan" && lop === "12A1"; } catch (e) { return false; }', errorMessage: 'Cần lấy đúng điểm 8, 9 và tên Lan thuộc lớp 12A1.' },
      { id: 'js-20-t2', label: 'Mã có destructuring mảng và object', type: 'js-check', code: 'return /\\bconst\\s*\\[[^\\]]+\\]\\s*=/.test(code) && /\\bconst\\s*\\{[^}]+\\}\\s*=/.test(code);', errorMessage: 'Hãy destructure một mảng bằng [] và một object bằng {}.' },
      { id: 'js-20-t3', label: 'Console in tên sinh viên', type: 'console-includes', text: 'Lan', errorMessage: 'In các biến đã lấy, trong đó có tên sinh viên Lan.' }
    ],
    hints: ['Gợi ý 1: Dùng const [diemToan, diemVan] = diem để lấy hai phần tử theo thứ tự.', 'Gợi ý 2: Dùng const { ten, lop } = sinhVien để lấy hai thuộc tính object.'],
    solution: 'const diem = [8, 9];\nconst [diemToan, diemVan] = diem;\nconst sinhVien = { ten: "Lan", lop: "12A1" };\nconst { ten, lop } = sinhVien;\nconsole.log(ten, lop, diemToan, diemVan);\n',
    glossaryTerms: [
      { term: 'destructuring', vi: 'Phân rã cấu trúc', desc: 'Cú pháp lấy các giá trị từ mảng hoặc thuộc tính object vào biến.' },
      { term: 'array destructuring', vi: 'Phân rã mảng', desc: 'Lấy phần tử mảng theo thứ tự bằng cú pháp ngoặc vuông.' },
      { term: 'object destructuring', vi: 'Phân rã object', desc: 'Lấy thuộc tính object theo tên bằng cú pháp ngoặc nhọn.' }
    ]
  },
  {
    id: 'js-21',
    chapterId: 'js-ch04',
    chapterTitle: 'Chương 4: Mảng, object và cú pháp ES6+',
    title: 'Sao chép và gộp dữ liệu với spread',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 8,
    isChapterSummary: false,
    theory: '<p>Toán tử spread (<code>...</code>) trải phần tử mảng hoặc thuộc tính object vào cấu trúc mới. Có thể dùng để sao chép và gộp dữ liệu mà không sửa trực tiếp cấu trúc ban đầu.</p>' +
      '<p>Gộp hai danh sách món và tạo object hồ sơ có thêm số điện thoại.</p>',
    examples: [{ label: 'Sao chép và gộp dữ liệu', code: 'const monChinh = ["Phở", "Bún bò"];\nconst monThem = ["Chả giò"];\nconst thucDon = [...monChinh, ...monThem];\nconst khach = { ten: "Minh", diem: 10 };\nconst khachCapNhat = { ...khach, diem: 12, sdt: "0900000000" };\nconsole.log(thucDon, khachCapNhat.diem, khach.diem);' }],
    requirements: ['Tạo mảng mới gộp hai mảng bằng spread', 'Tạo object mới sao chép rồi cập nhật/thêm thuộc tính bằng spread', 'Giữ nguyên mảng và object ban đầu'],
    starterCode: '// Dùng spread tạo thực đơn gộp và hồ sơ khách mới\n',
    extraFiles: { html: '<p>Ghép thực đơn và cập nhật hồ sơ khách hàng.</p>' },
    tests: [
      { id: 'js-21-t1', label: 'Bản mới đã gộp, dữ liệu gốc không đổi', type: 'js-check', code: 'try { return JSON.stringify(thucDon) === JSON.stringify(["Phở", "Bún bò", "Chả giò"]) && JSON.stringify(monChinh) === JSON.stringify(["Phở", "Bún bò"]) && khachCapNhat.diem === 12 && khachCapNhat.sdt === "0900000000" && khach.diem === 10 && !("sdt" in khach); } catch (e) { return false; }', errorMessage: 'Kết quả mới phải có đủ món, điểm 12 và số điện thoại; dữ liệu gốc vẫn giữ nguyên.' },
      { id: 'js-21-t2', label: 'Mã dùng spread cho mảng và object', type: 'js-check', code: 'return /\\[[^\\]]*\\.\\.\\./.test(code) && /\\{[^}]*\\.\\.\\./.test(code);', errorMessage: 'Hãy dùng ... trong cả biểu thức tạo mảng mới và object mới.' },
      { id: 'js-21-t3', label: 'Console cho thấy dữ liệu mới', type: 'console-includes', text: '12', errorMessage: 'In thực đơn mới cùng điểm khách sau cập nhật là 12.' }
    ],
    hints: ['Gợi ý 1: Tạo thucDon bằng [...monChinh, ...monThem].', 'Gợi ý 2: Tạo khachCapNhat bằng { ...khach, diem: 12, sdt: "0900000000" } và không gán lại khach.'],
    solution: 'const monChinh = ["Phở", "Bún bò"];\nconst monThem = ["Chả giò"];\nconst thucDon = [...monChinh, ...monThem];\nconst khach = { ten: "Minh", diem: 10 };\nconst khachCapNhat = { ...khach, diem: 12, sdt: "0900000000" };\nconsole.log(thucDon, khachCapNhat.diem, khach.diem);\n',
    glossaryTerms: [
      { term: 'spread syntax', vi: 'Cú pháp spread', desc: 'Cú pháp ... trải các phần tử hoặc thuộc tính vào nơi mới.' },
      { term: 'shallow copy', vi: 'Bản sao nông', desc: 'Bản sao cấu trúc ngoài; các giá trị lồng nhau vẫn có thể được chia sẻ.' },
      { term: 'immutability', vi: 'Tính bất biến', desc: 'Cách làm tránh sửa trực tiếp dữ liệu đầu vào khi tạo kết quả mới.' }
    ]
  },
  {
    id: 'js-22',
    chapterId: 'js-ch04',
    chapterTitle: 'Chương 4: Mảng, object và cú pháp ES6+',
    title: 'Tổng kết Chương 4: Hồ sơ và giỏ hàng mini',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 10,
    isChapterSummary: true,
    theory: '<p>Kết hợp object lồng nhau và destructuring để đọc hồ sơ khách cùng giỏ hàng. Optional chaining (<code>?.</code>) chỉ truy cập thuộc tính tiếp theo khi giá trị trước đó không phải <code>null</code> hoặc <code>undefined</code>.</p>' +
      '<p>Tạo hồ sơ khách mua trà sữa, lấy thông tin bằng destructuring và đọc email an toàn.</p>',
    examples: [{ label: 'Hồ sơ và giỏ hàng', code: 'const hoSo = { khach: { ten: "Mai" }, gioHang: { mon: "Trà sữa", soLuong: 2 }, lienHe: { email: "mai@example.com" } };\nconst { khach, gioHang } = hoSo;\nconst email = hoSo.lienHe?.email ?? "Chưa cập nhật";\nconsole.log(khach.ten, gioHang.mon, gioHang.soLuong, email);' }],
    requirements: ['Tạo object hoSo có object lồng nhau khach, gioHang và lienHe', 'Dùng destructuring lấy khach và gioHang', 'Dùng optional chaining đọc email và in hồ sơ cùng giỏ hàng'],
    starterCode: '// Tạo hồ sơ lồng nhau, destructure và đọc email an toàn\n',
    extraFiles: { html: '<p>Khách Mai đặt hai ly trà sữa.</p>' },
    tests: [
      { id: 'js-22-t1', label: 'Hồ sơ và giỏ hàng có dữ liệu đúng', type: 'js-check', code: 'try { return hoSo.khach.ten === "Mai" && khach.ten === "Mai" && gioHang.mon === "Trà sữa" && gioHang.soLuong === 2 && email === "mai@example.com"; } catch (e) { return false; }', errorMessage: 'Hồ sơ cần có khách Mai, hai ly Trà sữa và email mai@example.com.' },
      { id: 'js-22-t2', label: 'Mã dùng destructuring và optional chaining', type: 'js-check', code: 'return /\\bconst\\s*\\{[^}]*\\}\\s*=/.test(code) && /\\?\\./.test(code);', errorMessage: 'Dùng destructuring để lấy dữ liệu và ?. để truy cập email an toàn.' },
      { id: 'js-22-t3', label: 'Console in thông tin giỏ hàng', type: 'console-includes', text: 'Trà sữa', errorMessage: 'In tên khách và món trong giỏ hàng ra console.' }
    ],
    hints: ['Gợi ý 1: Tạo hoSo có các object khach, gioHang và lienHe lồng bên trong.', 'Gợi ý 2: Viết const { khach, gioHang } = hoSo và dùng hoSo.lienHe?.email.'],
    solution: 'const hoSo = { khach: { ten: "Mai" }, gioHang: { mon: "Trà sữa", soLuong: 2 }, lienHe: { email: "mai@example.com" } };\nconst { khach, gioHang } = hoSo;\nconst email = hoSo.lienHe?.email ?? "Chưa cập nhật";\nconsole.log(khach.ten, gioHang.mon, gioHang.soLuong, email);\n',
    glossaryTerms: [
      { term: 'nested object', vi: 'Object lồng nhau', desc: 'Object có giá trị thuộc tính là một object khác.' },
      { term: 'optional chaining', vi: 'Truy cập tùy chọn', desc: 'Toán tử ?. dừng truy cập an toàn nếu giá trị trước đó là null hoặc undefined.' },
      { term: 'nullish coalescing', vi: 'Toán tử ??', desc: 'Dùng giá trị dự phòng khi biểu thức bên trái là null hoặc undefined.' }
    ],
    englishReading: [
      { phrase: 'Array', explanation: 'Trong tài liệu JavaScript, array là cấu trúc có thứ tự với các phần tử truy cập bằng chỉ số.' },
      { phrase: 'Object', explanation: 'Object biểu diễn tập hợp thuộc tính có tên, mỗi thuộc tính gắn với một giá trị.' },
      { phrase: 'Optional chaining', explanation: 'Cú pháp ?. giúp đọc thuộc tính lồng nhau mà không gây lỗi khi thiếu một nhánh.' }
    ]
  }
]);
