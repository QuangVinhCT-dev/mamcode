/* Bài học Python — Chương 7: Pythonic, JSON và kiểm thử */
(function () {
  var lessons = [
    {
      id: 'py-26',
      chapterId: 'py-ch07',
      chapterTitle: 'Chương 7: Pythonic và kiểm thử',
      title: 'List comprehension',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 9,
      isChapterSummary: false,
      theory: '<p>List comprehension tạo danh sách mới từ một dãy bằng biểu thức ngắn gọn. Có thể biến đổi từng phần tử và thêm điều kiện lọc. Cách viết này phù hợp với thao tác đơn giản, giúp đoạn mã rõ ràng hơn vòng lặp nhiều dòng; không nên nhồi logic phức tạp vào một biểu thức.</p>',
      examples: [
        { label: 'Lọc món dưới 30000 đồng', code: 'gia_mon = [18000, 25000, 42000]\nmon_re = [gia for gia in gia_mon if gia < 30000]' }
      ],
      requirements: [
        'Dùng list comprehension tạo gia_co_thue bằng cách tăng từng giá trong gia_mon thêm 10%; khi so sánh số thực, chấp nhận sai lệch nhỏ hơn 1e-6.',
        'Dùng list comprehension tạo mon_gia_re chỉ gồm giá dưới 30000.',
        'In hai danh sách kết quả.'
      ],
      starterCode: 'gia_mon = [18000, 25000, 42000, 28000]\n# Tạo gia_co_thue và mon_gia_re bằng list comprehension\n',
      tests: [
        {
          id: 'py-26-t1',
          label: 'Kiểm tra biến đổi giá',
          type: 'py-check',
          code: 'try:\n    gia_co_thue = ns.get("gia_co_thue")\n    gia_mong_doi = [19800.0, 27500.0, 46200.0, 30800.0]\n    return isinstance(gia_co_thue, list) and len(gia_co_thue) == len(gia_mong_doi) and all(abs(thuc_te - mong_doi) < 1e-6 for thuc_te, mong_doi in zip(gia_co_thue, gia_mong_doi))\nexcept Exception:\n    return False',
          errorMessage: 'gia_co_thue phải chứa từng giá trong gia_mon sau khi tăng 10%.'
        },
        {
          id: 'py-26-t2',
          label: 'Kiểm tra lọc và cách viết',
          type: 'py-check',
          code: 'try:\n    gia_co_thue = ns.get("gia_co_thue")\n    mon_gia_re = ns.get("mon_gia_re")\n    return mon_gia_re == [18000, 25000, 28000] and " for " in code and " if " in code and str(gia_co_thue) in stdout and str(mon_gia_re) in stdout\nexcept Exception:\n    return False',
          errorMessage: 'mon_gia_re phải chỉ gồm giá dưới 30000; hãy dùng list comprehension và in kết quả.'
        }
      ],
      hints: [
        'Viết [gia * 1.1 for gia in gia_mon] để tạo giá mới.',
        'Thêm điều kiện cuối comprehension: if gia < 30000.'
      ],
      solution: 'gia_mon = [18000, 25000, 42000, 28000]\ngia_co_thue = [round(gia * 1.1, 2) for gia in gia_mon]\nmon_gia_re = [gia for gia in gia_mon if gia < 30000]\nprint(gia_co_thue)\nprint(mon_gia_re)',
      glossaryTerms: [
        { term: 'list comprehension', vi: 'Tạo danh sách rút gọn', desc: 'Cú pháp tạo danh sách từ biểu thức, vòng lặp và điều kiện.' },
        { term: 'filter', vi: 'Lọc', desc: 'Chỉ giữ lại các phần tử thỏa mãn điều kiện.' },
        { term: 'transform', vi: 'Biến đổi', desc: 'Tạo giá trị mới từ từng phần tử đầu vào.' }
      ]
    },
    {
      id: 'py-27',
      chapterId: 'py-ch07',
      chapterTitle: 'Chương 7: Pythonic và kiểm thử',
      title: 'Đọc và ghi dữ liệu JSON',
      type: 'python',
      difficulty: 'trung-binh',
      estimatedMinutes: 10,
      isChapterSummary: false,
      theory: '<p>JSON là định dạng trao đổi dữ liệu phổ biến. Module chuẩn <code>json</code> chuyển dict/list Python thành chuỗi bằng <code>dumps()</code> và chuyển chuỗi về dữ liệu Python bằng <code>loads()</code>. Đặt <code>ensure_ascii=False</code> để chuỗi JSON giữ tiếng Việt dễ đọc.</p>',
      examples: [
        { label: 'Chuyển món ăn sang JSON', code: 'import json\n\nmon = {"ten": "bánh mì", "gia": 25000}\nchuoi_json = json.dumps(mon, ensure_ascii=False)\nmon_doc_lai = json.loads(chuoi_json)' }
      ],
      requirements: [
        'Dùng json.dumps(ds_don_hang, ensure_ascii=False) để tạo chuoi_json.',
        'Dùng json.loads(chuoi_json) để lưu lại thành don_hang_doc_lai.',
        'Đảm bảo dữ liệu sau khi đọc giống dữ liệu gốc và in chuỗi JSON.'
      ],
      starterCode: 'import json\n\nds_don_hang = [{"mon": "phở bò", "so_luong": 2}, {"mon": "trà đá", "so_luong": 1}]\n# Chuyển sang JSON và đọc lại\n',
      tests: [
        {
          id: 'py-27-t1',
          label: 'Kiểm tra vòng chuyển đổi JSON',
          type: 'py-check',
          code: 'try:\n    import json\n    return ns.get("don_hang_doc_lai") == ns.get("ds_don_hang") and json.loads(ns.get("chuoi_json")) == ns.get("ds_don_hang")\nexcept Exception:\n    return False',
          errorMessage: 'chuoi_json phải đọc lại bằng json.loads thành don_hang_doc_lai giống ds_don_hang.'
        },
        {
          id: 'py-27-t2',
          label: 'Giữ tiếng Việt trong JSON',
          type: 'py-check',
          code: 'try:\n    return "phở bò" in ns.get("chuoi_json") and "ensure_ascii=False" in code and "phở bò" in stdout\nexcept Exception:\n    return False',
          errorMessage: 'Hãy dùng json.dumps(..., ensure_ascii=False) để chuỗi JSON giữ nguyên tiếng Việt và in chuỗi đó.'
        }
      ],
      hints: [
        'Gọi json.dumps(ds_don_hang, ensure_ascii=False) để tạo chuỗi.',
        'Gọi json.loads(chuoi_json) để chuyển chuỗi trở lại list/dict.'
      ],
      solution: 'import json\n\nds_don_hang = [{"mon": "phở bò", "so_luong": 2}, {"mon": "trà đá", "so_luong": 1}]\nchuoi_json = json.dumps(ds_don_hang, ensure_ascii=False)\ndon_hang_doc_lai = json.loads(chuoi_json)\nprint(chuoi_json)\nprint(don_hang_doc_lai)',
      glossaryTerms: [
        { term: 'JSON', vi: 'Định dạng trao đổi dữ liệu', desc: 'Cách biểu diễn dữ liệu dạng văn bản, phổ biến khi trao đổi giữa ứng dụng.' },
        { term: 'json.dumps()', vi: 'Mã hóa thành JSON', desc: 'Chuyển dữ liệu Python thành chuỗi JSON.' },
        { term: 'json.loads()', vi: 'Đọc chuỗi JSON', desc: 'Chuyển chuỗi JSON thành dữ liệu Python.' }
      ]
    },
    {
      id: 'py-28',
      chapterId: 'py-ch07',
      chapterTitle: 'Chương 7: Pythonic và kiểm thử',
      title: 'Kiểm thử bằng assert và phong cách PEP 8',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 9,
      isChapterSummary: false,
      theory: '<p><code>assert</code> kiểm tra một điều kiện và báo lỗi nếu kết quả sai, rất hữu ích cho các kiểm thử nhỏ. PEP 8 khuyến nghị tên biến/hàm dễ đọc bằng chữ thường và dấu gạch dưới, thụt lề 4 dấu cách, và cách dòng hợp lý. Mã nhất quán dễ đọc, sửa và kiểm tra hơn.</p>',
      examples: [
        { label: 'Kiểm tra tính tiền', code: 'def tinh_tien(gia, so_luong):\n    return gia * so_luong\n\nassert tinh_tien(20000, 2) == 40000' }
      ],
      requirements: [
        'Khai báo tinh_tien(gia, so_luong) trả về tích của hai số.',
        'Tạo ket_qua_tinh_tien cho đơn mẫu và dùng assert kiểm tra bằng 90000.',
        'In kết quả; dùng tên snake_case và thụt lề 4 dấu cách trong thân hàm.'
      ],
      starterCode: 'def tinh_tien(gia, so_luong):\n    # Tính thành tiền\n    pass\n\n# Tính tiền và kiểm thử bằng assert\n',
      tests: [
        {
          id: 'py-28-t1',
          label: 'Kiểm tra hàm tính tiền',
          type: 'py-check',
          code: 'try:\n    return ns.get("tinh_tien")(45000, 2) == 90000 and ns.get("ket_qua_tinh_tien") == 90000\nexcept Exception:\n    return False',
          errorMessage: 'tinh_tien(gia, so_luong) và ket_qua_tinh_tien phải cho kết quả 90000.'
        },
        {
          id: 'py-28-t2',
          label: 'Xác nhận assert đã chạy',
          type: 'py-check',
          code: 'try:\n    return "assert" in code and "90000" in stdout\nexcept Exception:\n    return False',
          errorMessage: 'Hãy dùng assert để kiểm tra kết quả 90000 trước khi in ket_qua_tinh_tien.'
        }
      ],
      hints: [
        'Thân hàm trả về gia * so_luong; dùng tên hàm/biến chữ thường với dấu gạch dưới.',
        'Viết assert ket_qua_tinh_tien == 90000 để kiểm tra trước khi in.'
      ],
      solution: 'def tinh_tien(gia, so_luong):\n    return gia * so_luong\n\nket_qua_tinh_tien = tinh_tien(45000, 2)\nassert ket_qua_tinh_tien == 90000\nprint(ket_qua_tinh_tien)',
      glossaryTerms: [
        { term: 'assert', vi: 'Khẳng định kiểm thử', desc: 'Kiểm tra điều kiện đúng; ném AssertionError nếu sai.' },
        { term: 'PEP 8', vi: 'Hướng dẫn phong cách Python', desc: 'Quy ước giúp mã Python nhất quán và dễ đọc.' },
        { term: 'snake_case', vi: 'Tên chữ thường phân tách gạch dưới', desc: 'Quy ước đặt tên như tinh_tien hoặc tong_doanh_thu.' }
      ]
    },
    {
      id: 'py-29',
      chapterId: 'py-ch07',
      chapterTitle: 'Chương 7: Pythonic và kiểm thử',
      title: 'Tổng kết Chương 7 — Phân tích đơn hàng JSON',
      type: 'python',
      difficulty: 'trung-binh',
      estimatedMinutes: 15,
      isChapterSummary: true,
      theory: '<p>Kết hợp list of dicts, vòng lặp và hàm để phân tích đơn hàng sau khi đọc JSON. Tính doanh thu từng dòng bằng số lượng nhân đơn giá, rồi cộng thành tổng doanh thu. Trong công việc, <code>requests</code> thường gọi API và <code>pandas</code> hỗ trợ bảng dữ liệu; bài này chỉ dùng Python chuẩn để chạy ổn định trong Pyodide.</p>',
      examples: [
        { label: 'Tính doanh thu một đơn', code: 'don = {"mon": "phở bò", "so_luong": 2, "don_gia": 45000}\ndoanh_thu = don["so_luong"] * don["don_gia"]' }
      ],
      requirements: [
        'Khai báo tinh_doanh_thu(don_hang) cộng so_luong * don_gia của mọi dict.',
        'Khai báo loc_don_theo_mon(don_hang, ten_mon) trả các đơn khớp tên món.',
        'Dùng ds_don_hang mẫu để lưu tong_doanh_thu và don_pho_bo, rồi in tổng.'
      ],
      starterCode: 'ds_don_hang = [\n    {"mon": "phở bò", "so_luong": 2, "don_gia": 45000},\n    {"mon": "trà đá", "so_luong": 3, "don_gia": 5000},\n    {"mon": "phở bò", "so_luong": 1, "don_gia": 45000}\n]\n\ndef tinh_doanh_thu(don_hang):\n    # Cộng doanh thu của từng dòng đơn\n    pass\n\ndef loc_don_theo_mon(don_hang, ten_mon):\n    # Trả các dòng có tên món cần tìm\n    pass\n\n',
      tests: [
        {
          id: 'py-29-t1',
          label: 'Tính tổng doanh thu dữ liệu',
          type: 'py-check',
          code: 'try:\n    return ns.get("tinh_doanh_thu")(ns.get("ds_don_hang")) == 150000 and ns.get("tong_doanh_thu") == 150000\nexcept Exception:\n    return False',
          errorMessage: 'tinh_doanh_thu(ds_don_hang) phải cộng đúng doanh thu từng dòng và tong_doanh_thu phải là 150000.'
        },
        {
          id: 'py-29-t2',
          label: 'Lọc đơn và in báo cáo',
          type: 'py-check',
          code: 'try:\n    return len(ns.get("don_pho_bo")) == 2 and all(don.get("mon") == "phở bò" for don in ns.get("don_pho_bo")) and "150000" in stdout\nexcept Exception:\n    return False',
          errorMessage: 'loc_don_theo_mon(ds_don_hang, "phở bò") phải trả đúng hai dòng và chương trình cần in tổng doanh thu.'
        }
      ],
      hints: [
        'Dùng sum(don["so_luong"] * don["don_gia"] for don in don_hang) để cộng.',
        'Dùng list comprehension với điều kiện don["mon"] == ten_mon để lọc.'
      ],
      solution: 'ds_don_hang = [\n    {"mon": "phở bò", "so_luong": 2, "don_gia": 45000},\n    {"mon": "trà đá", "so_luong": 3, "don_gia": 5000},\n    {"mon": "phở bò", "so_luong": 1, "don_gia": 45000}\n]\n\ndef tinh_doanh_thu(don_hang):\n    return sum(don["so_luong"] * don["don_gia"] for don in don_hang)\n\ndef loc_don_theo_mon(don_hang, ten_mon):\n    return [don for don in don_hang if don["mon"] == ten_mon]\n\ntong_doanh_thu = tinh_doanh_thu(ds_don_hang)\ndon_pho_bo = loc_don_theo_mon(ds_don_hang, "phở bò")\nprint(f"Tổng doanh thu: {tong_doanh_thu} đồng")\nprint(f"Số dòng phở bò: {len(don_pho_bo)}")',
      glossaryTerms: [
        { term: 'list of dicts', vi: 'Danh sách các từ điển', desc: 'Dãy các bản ghi, mỗi bản ghi lưu dữ liệu bằng cặp khóa-giá trị.' },
        { term: 'data analysis', vi: 'Phân tích dữ liệu', desc: 'Tổng hợp và lọc dữ liệu để rút ra thông tin hữu ích.' },
        { term: 'API', vi: 'Giao diện lập trình ứng dụng', desc: 'Cách một chương trình trao đổi dữ liệu với dịch vụ khác.' }
      ],
      englishReading: [
        { phrase: 'order data', explanation: 'Dữ liệu mô tả các đơn hàng.' },
        { phrase: 'total revenue', explanation: 'Tổng doanh thu từ các dòng đơn hàng.' }
      ]
    }
  ];
  window.MamCode.registerLessons('python', lessons);
})();
