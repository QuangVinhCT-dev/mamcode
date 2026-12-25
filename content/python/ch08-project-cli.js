/* Bài học Python — Chương 8: Dự án CLI */
(function () {
  var lessons = [
    {
      id: 'py-30',
      chapterId: 'py-ch08',
      chapterTitle: 'Chương 8: Dự án cuối khóa',
      title: 'Dự án cuối khóa — Quản lý chi tiêu dòng lệnh',
      type: 'python',
      difficulty: 'trung-binh',
      estimatedMinutes: 20,
      isChapterSummary: false,
      isFinalProject: true,
      theory: '<p>Xây dựng chương trình quản lý chi tiêu bằng các hàm nhỏ, dễ kiểm thử: thêm khoản chi, tính tổng, lọc danh mục, lưu/đọc JSON và in báo cáo tiếng Việt. Dữ liệu mẫu có sẵn nên chương trình tự chạy, không dùng <code>input()</code>. Tệp <code>mamcode_chi_tieu.json</code> nằm trong MEMFS của Pyodide và được ghi đè mỗi lượt.</p>',
      examples: [
        { label: 'Một khoản chi', code: 'khoan_chi = {"danh_muc": "ăn uống", "so_tien": 45000, "ghi_chu": "bữa trưa"}' }
      ],
      requirements: [
        'Viết them_khoan_chi(ds, danh_muc, so_tien, ghi_chu), tinh_tong_chi(ds) và loc_theo_danh_muc(ds, danh_muc).',
        'Viết luu_chi_tieu(ds) ghi đè mamcode_chi_tieu.json với json.dumps(..., ensure_ascii=False), và doc_chi_tieu() đọc lại JSON.',
        'Viết in_bao_cao(ds) in báo cáo tiếng Việt; dùng ds_chi_tieu mẫu, lưu tong_chi và chi_an_uong, rồi lưu/đọc file.'
      ],
      starterCode: 'import json\n\nds_chi_tieu = [\n    {"danh_muc": "ăn uống", "so_tien": 45000, "ghi_chu": "bữa trưa"},\n    {"danh_muc": "đi lại", "so_tien": 15000, "ghi_chu": "xe buýt"}\n]\n\ndef them_khoan_chi(ds, danh_muc, so_tien, ghi_chu):\n    # Thêm dict khoản chi vào ds\n    pass\n\ndef tinh_tong_chi(ds):\n    pass\n\ndef loc_theo_danh_muc(ds, danh_muc):\n    pass\n\ndef luu_chi_tieu(ds):\n    # Ghi đè mamcode_chi_tieu.json\n    pass\n\ndef doc_chi_tieu():\n    pass\n\ndef in_bao_cao(ds):\n    # In báo cáo gọn bằng tiếng Việt\n    pass\n\n      # Hoàn thiện chương trình bằng dữ liệu mẫu\n',
      tests: [
        {
          id: 'py-30-t1',
          label: 'Kiểm tra thêm, tính tổng và lọc',
          type: 'py-check',
          code: 'try:\n    ds = ns.get("ds_chi_tieu")\n    ds_moi = ns.get("them_khoan_chi")(list(ds), "học tập", 20000, "vở")\n    return ns.get("tong_chi") == 60000 and len(ns.get("chi_an_uong")) == 1 and ns.get("tinh_tong_chi")(ds) == 60000 and ds_moi[-1] == {"danh_muc": "học tập", "so_tien": 20000, "ghi_chu": "vở"}\nexcept Exception:\n    return False',
          errorMessage: 'them_khoan_chi, tinh_tong_chi và loc_theo_danh_muc phải hoạt động đúng với ds_chi_tieu mẫu; tong_chi ban đầu là 60000.'
        },
        {
          id: 'py-30-t2',
          label: 'Kiểm tra lưu và đọc JSON',
          type: 'py-check',
          code: 'try:\n    import json\n    with open("mamcode_chi_tieu.json", "r", encoding="utf-8") as tep:\n        noi_dung = tep.read()\n    return json.loads(noi_dung) == ns.get("ds_chi_tieu") and ns.get("chi_tieu_doc_lai") == ns.get("ds_chi_tieu") and "ensure_ascii=False" in code\nexcept Exception:\n    return False',
          errorMessage: 'luu_chi_tieu phải ghi đè mamcode_chi_tieu.json bằng JSON UTF-8; doc_chi_tieu phải đọc lại đúng danh sách.'
        },
        {
          id: 'py-30-t3',
          label: 'Kiểm tra báo cáo tiếng Việt',
          type: 'py-check',
          code: 'try:\n    return callable(ns.get("in_bao_cao")) and "Tổng chi tiêu" in stdout and "ăn uống" in stdout and "input(" not in code\nexcept Exception:\n    return False',
          errorMessage: 'in_bao_cao(ds) phải in tổng chi tiêu và danh mục bằng tiếng Việt; không dùng input().'
        }
      ],
      hints: [
        'Tạo dict gồm danh_muc, so_tien, ghi_chu; dùng sum() để tính tổng và list comprehension để lọc.',
        'Mở mamcode_chi_tieu.json với chế độ "w", encoding UTF-8; sau đó dùng json.loads để đọc lại.'
      ],
      solution: 'import json\n\nds_chi_tieu = [\n    {"danh_muc": "ăn uống", "so_tien": 45000, "ghi_chu": "bữa trưa"},\n    {"danh_muc": "đi lại", "so_tien": 15000, "ghi_chu": "xe buýt"}\n]\n\ndef them_khoan_chi(ds, danh_muc, so_tien, ghi_chu):\n    ds.append({"danh_muc": danh_muc, "so_tien": so_tien, "ghi_chu": ghi_chu})\n    return ds\n\ndef tinh_tong_chi(ds):\n    return sum(khoan["so_tien"] for khoan in ds)\n\ndef loc_theo_danh_muc(ds, danh_muc):\n    return [khoan for khoan in ds if khoan["danh_muc"] == danh_muc]\n\ndef luu_chi_tieu(ds):\n    with open("mamcode_chi_tieu.json", "w", encoding="utf-8") as tep:\n        tep.write(json.dumps(ds, ensure_ascii=False))\n\ndef doc_chi_tieu():\n    with open("mamcode_chi_tieu.json", "r", encoding="utf-8") as tep:\n        return json.loads(tep.read())\n\ndef in_bao_cao(ds):\n    print("=== Báo cáo chi tiêu ===")\n    print(f"Tổng chi tiêu: {tinh_tong_chi(ds)} đồng")\n    for danh_muc in sorted(set(khoan["danh_muc"] for khoan in ds)):\n        tong_danh_muc = tinh_tong_chi(loc_theo_danh_muc(ds, danh_muc))\n        print(f"- {danh_muc}: {tong_danh_muc} đồng")\n\n# Chạy thử các chức năng với dữ liệu mẫu\ntong_chi = tinh_tong_chi(ds_chi_tieu)\nchi_an_uong = loc_theo_danh_muc(ds_chi_tieu, "ăn uống")\nluu_chi_tieu(ds_chi_tieu)\nchi_tieu_doc_lai = doc_chi_tieu()\nin_bao_cao(chi_tieu_doc_lai)',
      glossaryTerms: [
        { term: 'expense', vi: 'Khoản chi', desc: 'Số tiền đã sử dụng cho một mục đích hoặc danh mục.' },
        { term: 'CLI', vi: 'Giao diện dòng lệnh', desc: 'Cách tương tác với chương trình qua văn bản trong terminal.' },
        { term: 'JSON', vi: 'Định dạng dữ liệu JSON', desc: 'Định dạng văn bản để lưu và trao đổi dữ liệu có cấu trúc.' },
        { term: 'report', vi: 'Báo cáo', desc: 'Bản tóm tắt các khoản chi theo tổng số và danh mục.' }
      ]
    }
  ];
  window.MamCode.registerLessons('python', lessons);
})();
