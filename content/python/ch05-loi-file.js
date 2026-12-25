/* Bài học Python — Chương 5: Lỗi và tệp */
(function () {
  var lessons = [
    {
      id: 'py-20',
      chapterId: 'py-ch05',
      chapterTitle: 'Chương 5: Lỗi và tệp',
      title: 'Xử lý ngoại lệ an toàn',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 9,
      isChapterSummary: false,
      theory: '<p><code>try</code> bao quanh thao tác có thể lỗi; <code>except</code> xử lý loại ngoại lệ dự kiến. Khối <code>else</code> chỉ chạy khi không có lỗi, còn <code>finally</code> luôn chạy. Bắt đúng loại lỗi giúp chương trình thông báo rõ ràng thay vì che giấu vấn đề khác.</p>',
      examples: [
        { label: 'Tra giá món an toàn', code: 'def lay_gia(menu, ten_mon):\n    try:\n        gia = menu[ten_mon]\n    except KeyError:\n        return None\n    else:\n        return gia' }
      ],
      requirements: [
        'Khai báo lay_gia_mon(menu, ten_mon) dùng try/except KeyError/else; trả về None nếu không có món.',
        'Dùng menu mẫu để lưu gia_pho và gia_mon_khong_co.',
        'In kết quả tra cứu.'
      ],
      starterCode: 'menu = {"phở bò": 45000, "bún chả": 40000}\n\ndef lay_gia_mon(menu, ten_mon):\n    # Tra khóa an toàn, trả None nếu thiếu\n    pass\n\ngia_pho = lay_gia_mon(menu, "phở bò")\ngia_mon_khong_co = lay_gia_mon(menu, "chè")\nprint(gia_pho, gia_mon_khong_co)\n',
      tests: [
        {
          id: 'py-20-t1',
          label: 'Tra cứu có và không có món',
          type: 'py-check',
          code: 'try:\n    return callable(ns.get("lay_gia_mon")) and ns.get("lay_gia_mon")(ns.get("menu"), "phở bò") == 45000 and ns.get("lay_gia_mon")(ns.get("menu"), "món lạ") is None\nexcept Exception:\n    return False',
          errorMessage: 'lay_gia_mon(menu, ten_mon) phải trả giá món có trong menu và trả None khi thiếu khóa.'
        },
        {
          id: 'py-20-t2',
          label: 'Lưu và in kết quả an toàn',
          type: 'py-check',
          code: 'try:\n    return ns.get("gia_pho") == 45000 and ns.get("gia_mon_khong_co") is None and "45000" in stdout\nexcept Exception:\n    return False',
          errorMessage: 'Hãy lưu giá vào gia_pho và gia_mon_khong_co rồi in kết quả mà không làm chương trình lỗi.'
        }
      ],
      hints: [
        'Đặt lệnh menu[ten_mon] trong try và chỉ bắt KeyError.',
        'Dùng else để return gia khi tra cứu thành công; nhánh except trả None.'
      ],
      solution: 'menu = {"phở bò": 45000, "bún chả": 40000}\n\ndef lay_gia_mon(menu, ten_mon):\n    try:\n        gia = menu[ten_mon]\n    except KeyError:\n        return None\n    else:\n        return gia\n\ngia_pho = lay_gia_mon(menu, "phở bò")\ngia_mon_khong_co = lay_gia_mon(menu, "chè")\nprint(gia_pho, gia_mon_khong_co)',
      glossaryTerms: [
        { term: 'exception', vi: 'Ngoại lệ', desc: 'Tình huống lỗi xảy ra khi chương trình đang chạy.' },
        { term: 'try', vi: 'Thử thực hiện', desc: 'Khối chứa các lệnh có thể phát sinh ngoại lệ.' },
        { term: 'except', vi: 'Bắt ngoại lệ', desc: 'Khối xử lý ngoại lệ được chỉ định.' },
        { term: 'else', vi: 'Nhánh không lỗi', desc: 'Khối chạy khi phần try hoàn tất mà không có lỗi.' }
      ]
    },
    {
      id: 'py-21',
      chapterId: 'py-ch05',
      chapterTitle: 'Chương 5: Lỗi và tệp',
      title: 'Đọc và ghi tệp văn bản với with',
      type: 'python',
      difficulty: 'trung-binh',
      estimatedMinutes: 11,
      isChapterSummary: false,
      theory: '<p><code>with open(...)</code> tự đóng tệp sau khi dùng, kể cả khi có lỗi. Chế độ <code>"w"</code> tạo mới hoặc ghi đè tệp; <code>"r"</code> đọc nội dung. Chỉ định <code>encoding="utf-8"</code> để văn bản tiếng Việt được lưu đúng. Trong bài, tệp nằm trên MEMFS của Pyodide, không ghi lên máy thật.</p>',
      examples: [
        { label: 'Ghi và đọc ghi chú', code: 'with open("ghi_chu.txt", "w", encoding="utf-8") as tep:\n    tep.write("Phở gà: 42000")\nwith open("ghi_chu.txt", "r", encoding="utf-8") as tep:\n    noi_dung = tep.read()' }
      ],
      requirements: [
        'Khai báo ghi_menu(menu) ghi tên và giá món vào mamcode_ch05_menu.txt bằng with open(..., "w", encoding="utf-8").',
        'Khai báo doc_menu() đọc đúng tệp bằng chế độ "r" và trả nội dung.',
        'Ghi ds_menu mẫu vào file, lưu nội dung đọc được vào noi_dung_menu và in nội dung.'
      ],
      starterCode: 'ds_menu = ["phở bò:45000", "trà đá:5000"]\n\ndef ghi_menu(menu):\n    # Ghi đè mamcode_ch05_menu.txt\n    pass\n\ndef doc_menu():\n    # Đọc mamcode_ch05_menu.txt\n    pass\n\n# Ghi, đọc lại và in nội dung\n',
      tests: [
        {
          id: 'py-21-t1',
          label: 'Kiểm tra nội dung tệp MEMFS',
          type: 'py-check',
          code: 'try:\n    with open("mamcode_ch05_menu.txt", "r", encoding="utf-8") as tep:\n        noi_dung = tep.read()\n    return "phở bò:45000" in noi_dung and "trà đá:5000" in noi_dung and ns.get("noi_dung_menu") == noi_dung\nexcept Exception:\n    return False',
          errorMessage: 'Tệp mamcode_ch05_menu.txt phải được ghi và đọc lại, có đủ hai món tiếng Việt trong ds_menu.'
        },
        {
          id: 'py-21-t2',
          label: 'Kiểm tra hàm đọc ghi',
          type: 'py-check',
          code: 'try:\n    return callable(ns.get("ghi_menu")) and callable(ns.get("doc_menu")) and ns.get("doc_menu")() == ns.get("noi_dung_menu")\nexcept Exception:\n    return False',
          errorMessage: 'ghi_menu(menu) và doc_menu() phải làm việc với mamcode_ch05_menu.txt và trả đúng nội dung.'
        }
      ],
      hints: [
        'Mở file bằng with open("mamcode_ch05_menu.txt", "w", encoding="utf-8") as tep rồi ghi từng dòng.',
        'Dùng chế độ "r" và tep.read() để đọc toàn bộ nội dung tệp.'
      ],
      solution: 'ds_menu = ["phở bò:45000", "trà đá:5000"]\n\ndef ghi_menu(menu):\n    with open("mamcode_ch05_menu.txt", "w", encoding="utf-8") as tep:\n        tep.write("\\n".join(menu))\n\ndef doc_menu():\n    with open("mamcode_ch05_menu.txt", "r", encoding="utf-8") as tep:\n        return tep.read()\n\nghi_menu(ds_menu)\nnoi_dung_menu = doc_menu()\nprint(noi_dung_menu)',
      glossaryTerms: [
        { term: 'file', vi: 'Tệp', desc: 'Nơi lưu dữ liệu để có thể đọc lại sau đó.' },
        { term: 'with', vi: 'Ngữ cảnh quản lý', desc: 'Tự thu dọn tài nguyên như đóng tệp khi thoát khối.' },
        { term: 'encoding', vi: 'Bảng mã', desc: 'Quy tắc mã hóa ký tự khi đọc hoặc ghi văn bản.' },
        { term: 'MEMFS', vi: 'Hệ thống tệp bộ nhớ', desc: 'Filesystem ảo trong bộ nhớ mà Pyodide cung cấp.' }
      ]
    },
    {
      id: 'py-22',
      chapterId: 'py-ch05',
      chapterTitle: 'Chương 5: Lỗi và tệp',
      title: 'Tổng kết Chương 5 — Nhật ký bán hàng an toàn',
      type: 'python',
      difficulty: 'trung-binh',
      estimatedMinutes: 14,
      isChapterSummary: true,
      theory: '<p>Ghi nhật ký bán hàng ra tệp bằng chế độ ghi đè sạch, sau đó đọc lại từng dòng để kiểm tra. Khi tệp chưa tồn tại, Python phát sinh <code>FileNotFoundError</code>; bắt riêng ngoại lệ này để trả danh sách rỗng và giúp lần chạy đầu vẫn an toàn. Tệp bài học nằm trong filesystem ảo.</p>',
      examples: [
        { label: 'Đọc nhật ký có dự phòng', code: 'try:\n    with open("ban_hang.txt", "r", encoding="utf-8") as tep:\n        dong = tep.readlines()\nexcept FileNotFoundError:\n    dong = []' }
      ],
      requirements: [
        'Khai báo ghi_nhat_ky(ds_ban) ghi đè dữ liệu vào mamcode_ch05_log.txt bằng UTF-8.',
        'Khai báo doc_nhat_ky(ten_file="mamcode_ch05_log.txt") đọc danh sách dòng; bắt FileNotFoundError và trả [].',
        'Ghi ds_ban mẫu, lưu ket_qua_doc và ket_qua_file_khong_co; in số dòng đã đọc.'
      ],
      starterCode: 'ds_ban = ["phở bò:2", "trà đá:3"]\n\ndef ghi_nhat_ky(ds_ban):\n    # Ghi đè mamcode_ch05_log.txt\n    pass\n\ndef doc_nhat_ky(ten_file="mamcode_ch05_log.txt"):\n    # Đọc file; trả [] nếu chưa có\n    pass\n\n# Ghi, đọc và thử tên file không tồn tại\n',
      tests: [
        {
          id: 'py-22-t1',
          label: 'Kiểm tra nhật ký đã ghi',
          type: 'py-check',
          code: 'try:\n    with open("mamcode_ch05_log.txt", "r", encoding="utf-8") as tep:\n        noi_dung = tep.read()\n    return ns.get("ket_qua_doc") == ["phở bò:2", "trà đá:3"] and "phở bò:2" in noi_dung and "trà đá:3" in noi_dung\nexcept Exception:\n    return False',
          errorMessage: 'mamcode_ch05_log.txt phải có dữ liệu ds_ban; ket_qua_doc phải đọc lại đúng hai dòng.'
        },
        {
          id: 'py-22-t2',
          label: 'Bắt lỗi thiếu tệp',
          type: 'py-check',
          code: 'try:\n    return ns.get("ket_qua_file_khong_co") == [] and ns.get("doc_nhat_ky")("mamcode_ch05_file_khong_co.txt") == []\nexcept Exception:\n    return False',
          errorMessage: 'doc_nhat_ky(ten_file) phải bắt FileNotFoundError và trả danh sách rỗng khi tệp chưa tồn tại.'
        }
      ],
      hints: [
        'Ghi từng dòng bằng with open("mamcode_ch05_log.txt", "w", encoding="utf-8").',
        'Trong doc_nhat_ky, bắt FileNotFoundError và return []; phần đọc thành công dùng readlines().'
      ],
      solution: 'ds_ban = ["phở bò:2", "trà đá:3"]\n\ndef ghi_nhat_ky(ds_ban):\n    with open("mamcode_ch05_log.txt", "w", encoding="utf-8") as tep:\n        tep.write("\\n".join(ds_ban))\n\ndef doc_nhat_ky(ten_file="mamcode_ch05_log.txt"):\n    try:\n        with open(ten_file, "r", encoding="utf-8") as tep:\n            return tep.read().splitlines()\n    except FileNotFoundError:\n        return []\n\nghi_nhat_ky(ds_ban)\nket_qua_doc = doc_nhat_ky()\nket_qua_file_khong_co = doc_nhat_ky("mamcode_ch05_file_khong_co.txt")\nprint(f"Số dòng nhật ký: {len(ket_qua_doc)}")',
      glossaryTerms: [
        { term: 'FileNotFoundError', vi: 'Lỗi không tìm thấy tệp', desc: 'Ngoại lệ phát sinh khi mở một tệp không tồn tại.' },
        { term: 'readlines()', vi: 'Đọc thành danh sách dòng', desc: 'Đọc các dòng trong tệp và trả về một danh sách.' },
        { term: 'sales log', vi: 'Nhật ký bán hàng', desc: 'Các dòng ghi lại sản phẩm hoặc giao dịch đã bán.' }
      ],
      englishReading: [
        { phrase: 'sales log', explanation: 'Nhật ký lưu thông tin bán hàng.' },
        { phrase: 'missing file', explanation: 'Tệp chưa tồn tại tại vị trí cần đọc.' }
      ]
    }
  ];
  window.MamCode.registerLessons('python', lessons);
})();
