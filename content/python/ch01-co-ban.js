/* Bài học Python — Chương 1: Cơ bản */
(function () {
  var lessons = [
    {
      id: 'py-01',
      chapterId: 'py-ch01',
      chapterTitle: 'Chương 1: Làm quen với Python',
      title: 'In dòng chữ đầu tiên bằng print()',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 5,
      isChapterSummary: false,
      theory: '<p>Hàm <code>print()</code> hiển thị chữ hoặc giá trị ra đầu ra chương trình. Đặt văn bản trong dấu nháy đơn hoặc dấu nháy kép. Mỗi lần gọi <code>print()</code> mặc định kết thúc bằng một dòng mới. Python phân biệt chữ hoa và chữ thường, vì vậy hãy viết đúng tên hàm.</p>',
      examples: [
        { label: 'Ví dụ tiếng Việt', code: 'print("Xin chào, MầmCode!")' }
      ],
      requirements: [
        'Dùng hàm print() để hiển thị lời chào.',
        'Đầu ra có nội dung “Xin chào, MầmCode!”.'
      ],
      starterCode: '# Viết lời chào của bạn bên dưới\n',
      tests: [
        {
          id: 'py-01-t1',
          label: 'In lời chào',
          type: 'py-stdout-includes',
          text: 'Xin chào, MầmCode!',
          errorMessage: 'Hãy dùng print() để in đúng lời chào “Xin chào, MầmCode!”.'
        },
        {
          id: 'py-01-t2',
          label: 'Dùng hàm print()',
          type: 'py-code-includes',
          text: 'print(',
          errorMessage: 'Hãy dùng hàm print() để hiển thị lời chào.'
        }
      ],
      hints: [
        'Hàm print() nhận nội dung cần hiển thị ở bên trong cặp ngoặc đơn.',
        'Đặt lời chào trong dấu nháy, ví dụ: print("Nội dung").'
      ],
      solution: 'print("Xin chào, MầmCode!")',
      glossaryTerms: [
        { term: 'print()', vi: 'Hàm in', desc: 'Hiển thị văn bản hoặc giá trị ra đầu ra.' },
        { term: 'string', vi: 'Chuỗi', desc: 'Dữ liệu văn bản được đặt trong dấu nháy.' }
      ]
    },
    {
      id: 'py-02',
      chapterId: 'py-ch01',
      chapterTitle: 'Chương 1: Làm quen với Python',
      title: 'Biến và phép tính cơ bản',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 7,
      isChapterSummary: false,
      theory: '<p>Biến là tên dùng để lưu một giá trị. Dùng dấu <code>=</code> để gán giá trị cho biến, rồi có thể dùng biến trong phép tính. Toán tử <code>+</code> cộng các số. Kết hợp biến với <code>print()</code> giúp hiển thị kết quả tính toán.</p>',
      examples: [
        { label: 'Ví dụ tiếng Việt', code: 'so_a = 7\nso_b = 8\ntong = so_a + so_b\nprint("Tổng:", tong)' }
      ],
      requirements: [
        'Tạo hai biến theo yêu cầu và lưu phép cộng của chúng vào biến tong.',
        'Dùng print() để hiển thị “Tổng: 15”.'
      ],
      starterCode: '# Tạo hai biến và tính tổng\n',
      tests: [
        {
          id: 'py-02-t1',
          label: 'Kiểm tra biến và phép tính',
          type: 'py-check',
          code: 'return ns.get("so_thu_nhat") == 7 and ns.get("so_thu_hai") == 8 and ns.get("tong") == 15',
          errorMessage: 'Hãy gán đúng hai biến và lưu kết quả phép cộng vào biến tong.'
        },
        {
          id: 'py-02-t2',
          label: 'In tổng ra đầu ra',
          type: 'py-stdout-includes',
          text: 'Tổng: 15',
          errorMessage: 'Hãy dùng print() để hiển thị nhãn “Tổng:” cùng kết quả 15.'
        }
      ],
      hints: [
        'Gán lần lượt 7 và 8 cho hai biến theo đúng tên trong yêu cầu.',
        'Cộng hai biến bằng dấu +, gán vào tong rồi in tong cùng nhãn “Tổng:”.'
      ],
      solution: 'so_thu_nhat = 7\nso_thu_hai = 8\ntong = so_thu_nhat + so_thu_hai\nprint("Tổng:", tong)',
      glossaryTerms: [
        { term: 'variable', vi: 'Biến', desc: 'Tên tham chiếu đến một giá trị trong chương trình.' },
        { term: 'assignment', vi: 'Phép gán', desc: 'Dùng dấu bằng để gán giá trị cho biến.' },
        { term: 'addition', vi: 'Phép cộng', desc: 'Toán tử + dùng để cộng các giá trị số.' }
      ]
    },
    {
      id: 'py-03',
      chapterId: 'py-ch01',
      chapterTitle: 'Chương 1: Làm quen với Python',
      title: 'Kiểu dữ liệu và ép kiểu',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 8,
      isChapterSummary: false,
      theory: '<p>Python có các kiểu dữ liệu cơ bản như số nguyên <code>int</code>, số thực <code>float</code>, chuỗi <code>str</code> và logic <code>bool</code>. Hàm <code>type()</code> cho biết kiểu của một giá trị. Dùng <code>int()</code>, <code>float()</code> hoặc <code>str()</code> để chuyển đổi dữ liệu phù hợp trước khi tính toán hoặc hiển thị.</p>',
      examples: [
        { label: 'Ví dụ ở quán trà sữa', code: 'so_ly = 2\ngia = 25.5\nprint(type(so_ly).__name__, type(gia).__name__)' }
      ],
      requirements: [
        'Dùng đúng tên biến so_luong, gia_tien, ten_mon, con_hang và tạo các giá trị int, float, str, bool tương ứng.',
        'Tạo gia_chu bằng str(gia_tien), đổi so_luong_chu sang số nguyên trong so_luong_moi và in tên các kiểu bằng type().'
      ],
      starterCode: 'so_luong = 3\ngia_tien = 2.5\nten_mon = "trà sữa"\ncon_hang = True\n# Tạo gia_chu và so_luong_moi, sau đó in kiểu dữ liệu\n',
      tests: [
        {
          id: 'py-03-t1',
          label: 'Kiểm tra kiểu và ép kiểu',
          type: 'py-check',
          code: 'try:\n    return type(ns.get("so_luong")).__name__ == "int" and type(ns.get("gia_tien")).__name__ == "float" and type(ns.get("ten_mon")).__name__ == "str" and type(ns.get("con_hang")).__name__ == "bool" and ns.get("gia_chu") == "2.5" and ns.get("so_luong_moi") == 3\nexcept Exception:\n    return False',
          errorMessage: 'Kiểm tra lại kiểu của bốn biến và phép đổi gia_tien, so_luong sang kiểu cần thiết.'
        },
        {
          id: 'py-03-t2',
          label: 'In tên kiểu dữ liệu',
          type: 'py-stdout-includes',
          text: 'int float str bool',
          errorMessage: 'Hãy dùng type() để in tên kiểu của bốn biến theo đúng thứ tự.'
        }
      ],
      hints: [
        'Dùng type(ten_bien).__name__ để lấy tên kiểu dưới dạng chữ.',
        'Chuyển giá tiền bằng str(gia_tien) và chuyển chuỗi số bằng int("3").'
      ],
      solution: 'so_luong = 3\ngia_tien = 2.5\nten_mon = "trà sữa"\ncon_hang = True\ngia_chu = str(gia_tien)\nso_luong_chu = "3"\nso_luong_moi = int(so_luong_chu)\nprint(type(so_luong).__name__, type(gia_tien).__name__, type(ten_mon).__name__, type(con_hang).__name__)',
      glossaryTerms: [
        { term: 'int', vi: 'Số nguyên', desc: 'Kiểu dữ liệu biểu diễn số không có phần thập phân.' },
        { term: 'float', vi: 'Số thực', desc: 'Kiểu dữ liệu biểu diễn số có phần thập phân.' },
        { term: 'type()', vi: 'Hàm xem kiểu', desc: 'Trả về kiểu dữ liệu của một giá trị.' },
        { term: 'type conversion', vi: 'Ép kiểu', desc: 'Chuyển giá trị sang một kiểu dữ liệu khác.' }
      ]
    },
    {
      id: 'py-04',
      chapterId: 'py-ch01',
      chapterTitle: 'Chương 1: Làm quen với Python',
      title: 'Làm việc với chuỗi',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 9,
      isChapterSummary: false,
      theory: '<p>Chuỗi lưu trữ văn bản. F-string đặt biến trong dấu ngoặc nhọn để ghép nội dung dễ đọc. <code>.strip()</code> bỏ khoảng trắng ở hai đầu, <code>.lower()</code> đổi chữ thành chữ thường và <code>.split()</code> tách chuỗi thành danh sách từ. Slicing như <code>chuoi[:3]</code> lấy một phần chuỗi.</p>',
      examples: [
        { label: 'Ví dụ gọi món', code: 'ten_mon = "  PHỞ BÒ  "\nten_sach = ten_mon.strip().lower()\nprint(f"Món: {ten_sach}")' }
      ],
      requirements: [
        'Dùng ten_mon, ten_sach, ten_thuong, cac_tu và ba_ky_tu để làm sạch, đổi chữ thường, tách từ và cắt ba ký tự đầu.',
        'Tạo nhan_mon bằng f-string rồi in nhãn cùng danh sách từ và phần chuỗi đã cắt.'
      ],
      starterCode: 'ten_mon = "  PHỞ BÒ TÁI  "\n# Làm sạch tên món và thao tác với chuỗi\n',
      tests: [
        {
          id: 'py-04-t1',
          label: 'Kiểm tra thao tác chuỗi',
          type: 'py-check',
          code: 'try:\n    return ns.get("ten_sach") == "PHỞ BÒ TÁI" and ns.get("ten_thuong") == "phở bò tái" and ns.get("cac_tu") == ["phở", "bò", "tái"] and ns.get("ba_ky_tu") == "phở"\nexcept Exception:\n    return False',
          errorMessage: 'Hãy dùng strip(), lower(), split() và slicing để tạo đúng các biến chuỗi.'
        },
        {
          id: 'py-04-t2',
          label: 'In nhãn bằng f-string',
          type: 'py-stdout-includes',
          text: 'Món: phở bò tái',
          errorMessage: 'Hãy tạo nhan_mon bằng f-string và in tên món đã chuyển chữ thường.'
        }
      ],
      hints: [
        'Gọi strip() trước, sau đó gọi lower() trên chuỗi đã làm sạch.',
        'Dùng ten_thuong.split() và ten_thuong[:3]; f-string có dạng f"Món: {ten_thuong}".'
      ],
      solution: 'ten_mon = "  PHỞ BÒ TÁI  "\nten_sach = ten_mon.strip()\nten_thuong = ten_sach.lower()\ncac_tu = ten_thuong.split()\nba_ky_tu = ten_thuong[:3]\nnhan_mon = f"Món: {ten_thuong}"\nprint(nhan_mon)\nprint(cac_tu)\nprint(ba_ky_tu)',
      glossaryTerms: [
        { term: 'f-string', vi: 'Chuỗi định dạng', desc: 'Cách chèn giá trị biến trực tiếp vào chuỗi bằng dấu ngoặc nhọn.' },
        { term: 'strip()', vi: 'Xóa khoảng trắng rìa', desc: 'Loại bỏ khoảng trắng ở đầu và cuối chuỗi.' },
        { term: 'split()', vi: 'Tách chuỗi', desc: 'Tách chuỗi thành danh sách theo dấu phân cách.' },
        { term: 'slicing', vi: 'Cắt chuỗi', desc: 'Lấy một phần chuỗi bằng chỉ số bắt đầu và kết thúc.' }
      ]
    },
    {
      id: 'py-05',
      chapterId: 'py-ch01',
      chapterTitle: 'Chương 1: Làm quen với Python',
      title: 'Tổng kết Chương 1 — Thẻ giới thiệu và tiền cà phê',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 12,
      isChapterSummary: true,
      theory: '<p>Bài tổng kết kết hợp biến, phép tính, chuỗi và đầu ra. Dùng các biến đã cho để tạo lời giới thiệu bằng f-string, nhân số ly với giá mỗi ly để tính hóa đơn, rồi định dạng số tiền dễ đọc. Đặt dữ liệu mẫu trong biến để chương trình có thể chạy tự động.</p>',
      examples: [
        { label: 'Ví dụ tính tiền cà phê', code: 'so_ly = 2\ngia_moi_ly = 35000\ntong_tien = so_ly * gia_moi_ly\nprint(f"Thành tiền: {tong_tien:,} đ")' }
      ],
      requirements: [
        'Dùng ten_khach, tuoi, so_ly và gia_moi_ly theo dữ liệu mẫu; tính tong_tien bằng phép nhân số ly với giá mỗi ly.',
        'Tạo loi_gioi_thieu bằng f-string và in lời giới thiệu có tên khách.',
        'In tong_tien theo dạng có dấu chấm phân cách hàng nghìn và thêm “đ”.'
      ],
      starterCode: 'ten_khach = "An"\ntuoi = 20\nso_ly = 2\ngia_moi_ly = 35000\n# Tạo lời giới thiệu và tính hóa đơn cà phê\n',
      tests: [
        {
          id: 'py-05-t1',
          label: 'Kiểm tra dữ liệu và hóa đơn',
          type: 'py-check',
          code: 'try:\n    return ns.get("ten_khach") == "An" and ns.get("tuoi") == 20 and ns.get("so_ly") == 2 and ns.get("gia_moi_ly") == 35000 and ns.get("tong_tien") == ns.get("so_ly") * ns.get("gia_moi_ly")\nexcept Exception:\n    return False',
          errorMessage: 'Hãy giữ đúng dữ liệu mẫu và tính tong_tien bằng so_ly nhân gia_moi_ly.'
        },
        {
          id: 'py-05-t2',
          label: 'In thẻ giới thiệu',
          type: 'py-stdout-includes',
          text: 'Mình là An',
          errorMessage: 'Hãy dùng f-string để in lời giới thiệu có tên An.'
        },
        {
          id: 'py-05-t3',
          label: 'In tiền cà phê',
          type: 'py-stdout-includes',
          text: '70.000 đ',
          errorMessage: 'Hãy in tong_tien với dấu chấm phân cách hàng nghìn và ký hiệu đồng.'
        }
      ],
      hints: [
        'Dùng f"Mình là {ten_khach}, {tuoi} tuổi." để tạo câu giới thiệu.',
        'Định dạng số bằng f"{tong_tien:,}" rồi thay dấu phẩy bằng dấu chấm.'
      ],
      solution: 'ten_khach = "An"\ntuoi = 20\nso_ly = 2\ngia_moi_ly = 35000\ntong_tien = so_ly * gia_moi_ly\nloi_gioi_thieu = f"Mình là {ten_khach}, {tuoi} tuổi."\nprint(loi_gioi_thieu)\ntien_hien_thi = f"{tong_tien:,}".replace(",", ".")\nprint(f"Thành tiền: {tien_hien_thi} đ")',
      glossaryTerms: [
        { term: 'f-string', vi: 'Chuỗi định dạng', desc: 'Chèn giá trị biến vào chuỗi để tạo nội dung động.' },
        { term: 'expression', vi: 'Biểu thức', desc: 'Phần mã tính ra một giá trị, ví dụ so_ly * gia_moi_ly.' },
        { term: 'formatting', vi: 'Định dạng', desc: 'Trình bày giá trị theo dạng dễ đọc.' }
      ],
      englishReading: [
        { phrase: 'total price', explanation: 'Tổng số tiền cần thanh toán cho đơn hàng.' },
        { phrase: 'format a number', explanation: 'Trình bày một số theo quy tắc dễ đọc.' }
      ]
    }
  ];
  window.MamCode.registerLessons('python', lessons);
})();
