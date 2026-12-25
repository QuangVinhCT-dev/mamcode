/* Bài học Python — Chương 4: Hàm */
(function () {
  var lessons = [
    {
      id: 'py-17',
      chapterId: 'py-ch04',
      chapterTitle: 'Chương 4: Hàm',
      title: 'Khai báo hàm và giá trị mặc định',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 9,
      isChapterSummary: false,
      theory: '<p>Dùng <code>def</code> để khai báo hàm và <code>return</code> để trả kết quả cho nơi gọi. Tham số mặc định giúp hàm có thể được gọi mà không cần truyền mọi giá trị. Khai báo tham số bắt buộc trước tham số mặc định để lời gọi rõ ràng và hợp lệ.</p>',
      examples: [
        { label: 'Tính tiền tô phở', code: 'def tinh_tien(gia, so_to=1):\n    return gia * so_to\n\nprint(tinh_tien(45000, 2))' }
      ],
      requirements: [
        'Khai báo hàm tinh_tien(gia, so_luong=1), trả về gia nhân so_luong.',
        'Dùng dữ liệu mẫu gọi hàm với và không có đối số so_luong; lưu kết quả vào tien_hai_ly và tien_mot_ly.',
        'In hai kết quả.'
      ],
      starterCode: 'def tinh_tien(gia, so_luong=1):\n    # Trả về thành tiền\n    pass\n\ntien_hai_ly = tinh_tien(45000, 2)\ntien_mot_ly = tinh_tien(45000)\nprint(tien_hai_ly, tien_mot_ly)\n',
      tests: [
        {
          id: 'py-17-t1',
          label: 'Tính tiền với tham số',
          type: 'py-check',
          code: 'try:\n    return callable(ns.get("tinh_tien")) and ns.get("tinh_tien")(45000, 2) == 90000 and ns.get("tinh_tien")(45000) == 45000\nexcept Exception:\n    return False',
          errorMessage: 'Hàm tinh_tien(gia, so_luong=1) phải trả đúng kết quả cả khi dùng và bỏ qua tham số mặc định.'
        },
        {
          id: 'py-17-t2',
          label: 'Lưu kết quả gọi hàm',
          type: 'py-check',
          code: 'try:\n    return ns.get("tien_hai_ly") == 90000 and ns.get("tien_mot_ly") == 45000 and "90000" in stdout\nexcept Exception:\n    return False',
          errorMessage: 'Hãy lưu kết quả vào tien_hai_ly, tien_mot_ly và in các giá trị.'
        }
      ],
      hints: [
        'Viết def tinh_tien(gia, so_luong=1): rồi thụt lề dòng return.',
        'Tham số so_luong có giá trị mặc định là 1 nên tinh_tien(45000) trả về 45000.'
      ],
      solution: 'def tinh_tien(gia, so_luong=1):\n    return gia * so_luong\n\ntien_hai_ly = tinh_tien(45000, 2)\ntien_mot_ly = tinh_tien(45000)\nprint(tien_hai_ly, tien_mot_ly)',
      glossaryTerms: [
        { term: 'def', vi: 'Khai báo hàm', desc: 'Từ khóa bắt đầu định nghĩa một hàm Python.' },
        { term: 'return', vi: 'Trả về', desc: 'Kết thúc hàm và gửi kết quả về nơi gọi.' },
        { term: 'default parameter', vi: 'Tham số mặc định', desc: 'Tham số được gán giá trị dùng khi lời gọi bỏ qua nó.' }
      ]
    },
    {
      id: 'py-18',
      chapterId: 'py-ch04',
      chapterTitle: 'Chương 4: Hàm',
      title: '*args, **kwargs và lambda',
      type: 'python',
      difficulty: 'trung-binh',
      estimatedMinutes: 11,
      isChapterSummary: false,
      theory: '<p><code>*args</code> gom nhiều đối số vị trí thành tuple; <code>**kwargs</code> gom đối số có tên thành dict. Hàm ngắn <code>lambda</code> phù hợp làm khóa sắp xếp, chẳng hạn chọn giá món trong danh sách dict. Đây là công cụ linh hoạt, nhưng nên đặt tên hàm bình thường khi logic dài.</p>',
      examples: [
        { label: 'Sắp xếp món theo giá', code: 'mon = [{"ten": "cà phê", "gia": 25000}, {"ten": "trà", "gia": 18000}]\nmon_re_den_dat = sorted(mon, key=lambda item: item["gia"])' }
      ],
      requirements: [
        'Khai báo tinh_tong(*args) trả về tổng các số nhận được.',
        'Khai báo tao_thong_tin(**kwargs) trả về dict các thông tin được truyền vào.',
        'Dùng sorted(ds_mon, key=lambda mon: mon["gia"]) và lưu vào mon_tu_re; in kết quả.'
      ],
      starterCode: 'ds_mon = [{"ten": "cà phê", "gia": 25000}, {"ten": "trà", "gia": 18000}, {"ten": "bạc xỉu", "gia": 30000}]\n\ndef tinh_tong(*args):\n    # Tính tổng các đối số\n    pass\n\ndef tao_thong_tin(**kwargs):\n    # Trả về các thông tin dưới dạng dict\n    pass\n\n# Sắp xếp ds_mon theo giá tăng dần\n',
      tests: [
        {
          id: 'py-18-t1',
          label: 'Kiểm tra args và kwargs',
          type: 'py-check',
          code: 'try:\n    return ns.get("tinh_tong")(2, 3, 5) == 10 and ns.get("tao_thong_tin")(ten="An", ca=2) == {"ten": "An", "ca": 2}\nexcept Exception:\n    return False',
          errorMessage: 'tinh_tong(*args) phải cộng nhiều số; tao_thong_tin(**kwargs) phải trả dict đúng các khóa và giá trị.'
        },
        {
          id: 'py-18-t2',
          label: 'Sắp xếp món và dùng lambda',
          type: 'py-check',
          code: 'try:\n    return [mon["ten"] for mon in ns.get("mon_tu_re")] == ["trà", "cà phê", "bạc xỉu"] and "lambda" in code\nexcept Exception:\n    return False',
          errorMessage: 'mon_tu_re phải được sắp xếp tăng dần theo giá bằng lambda trong sorted().'
        }
      ],
      hints: [
        'Trong tinh_tong, dùng sum(args); trong tao_thong_tin, kwargs đã là một dict.',
        'Dùng sorted(ds_mon, key=lambda mon: mon["gia"]) để sắp xếp theo giá.'
      ],
      solution: 'ds_mon = [{"ten": "cà phê", "gia": 25000}, {"ten": "trà", "gia": 18000}, {"ten": "bạc xỉu", "gia": 30000}]\n\ndef tinh_tong(*args):\n    return sum(args)\n\ndef tao_thong_tin(**kwargs):\n    return kwargs\n\nmon_tu_re = sorted(ds_mon, key=lambda mon: mon["gia"])\nprint(tinh_tong(2, 3, 5))\nprint(tao_thong_tin(ten="An", ca=2))\nprint(mon_tu_re)',
      glossaryTerms: [
        { term: '*args', vi: 'Đối số vị trí linh hoạt', desc: 'Gom nhiều đối số vị trí thành một tuple.' },
        { term: '**kwargs', vi: 'Đối số có tên linh hoạt', desc: 'Gom các đối số có tên thành một dict.' },
        { term: 'lambda', vi: 'Hàm ẩn danh', desc: 'Hàm ngắn không tên, thường dùng trong một biểu thức.' }
      ]
    },
    {
      id: 'py-19',
      chapterId: 'py-ch04',
      chapterTitle: 'Chương 4: Hàm',
      title: 'Tổng kết Chương 4 — Tính tiền đơn hàng quán cà phê',
      type: 'python',
      difficulty: 'trung-binh',
      estimatedMinutes: 14,
      isChapterSummary: true,
      theory: '<p>Kết hợp hàm, tham số mặc định và list để tính hóa đơn quán cà phê. Hàm tính thành tiền cho từng món, sau đó hàm tổng hợp áp dụng giảm giá nhưng không để số tiền âm. Dữ liệu mẫu được khai báo sẵn để chương trình chạy được trong môi trường chấm tự động.</p>',
      examples: [
        { label: 'Ví dụ tính tiền món', code: 'def tinh_tien_mon(gia, so_luong=1):\n    return gia * so_luong' }
      ],
      requirements: [
        'Khai báo tinh_tien_mon(gia, so_luong=1) trả về thành tiền một món.',
        'Khai báo tinh_tien_don_hang(ds_mon, giam_gia=0), tính tổng từ các dict ten/gia/so_luong rồi trừ giảm giá, tối thiểu là 0.',
        'Dùng ds_mon mẫu để lưu tong_hoa_don và in số tiền.'
      ],
      starterCode: 'ds_mon = [{"ten": "cà phê sữa", "gia": 30000, "so_luong": 2}, {"ten": "bánh mì", "gia": 20000, "so_luong": 1}]\n\ndef tinh_tien_mon(gia, so_luong=1):\n    # Trả về thành tiền món\n    pass\n\ndef tinh_tien_don_hang(ds_mon, giam_gia=0):\n    # Cộng tiền món và trừ giảm giá\n    pass\n\n# Tính đơn hàng với giảm giá 5000\n',
      tests: [
        {
          id: 'py-19-t1',
          label: 'Kiểm tra các hàm tính tiền',
          type: 'py-check',
          code: 'try:\n    return ns.get("tinh_tien_mon")(30000, 2) == 60000 and ns.get("tinh_tien_mon")(20000) == 20000 and ns.get("tinh_tien_don_hang")(ns.get("ds_mon"), 5000) == 75000\nexcept Exception:\n    return False',
          errorMessage: 'Hai hàm tinh_tien_mon và tinh_tien_don_hang phải tính đúng số lượng, giá món và giảm giá.'
        },
        {
          id: 'py-19-t2',
          label: 'Không để hóa đơn âm',
          type: 'py-check',
          code: 'try:\n    return ns.get("tinh_tien_don_hang")(ns.get("ds_mon"), 999999) == 0 and ns.get("tong_hoa_don") == 75000 and "75000" in stdout\nexcept Exception:\n    return False',
          errorMessage: 'tong_hoa_don phải là 75000; giảm giá lớn hơn hóa đơn phải cho kết quả 0 và cần in tổng tiền.'
        }
      ],
      hints: [
        'Duyệt từng mon trong ds_mon và gọi tinh_tien_mon(mon["gia"], mon["so_luong"]).',
        'Dùng max(tong - giam_gia, 0) để hóa đơn không bao giờ âm.'
      ],
      solution: 'ds_mon = [{"ten": "cà phê sữa", "gia": 30000, "so_luong": 2}, {"ten": "bánh mì", "gia": 20000, "so_luong": 1}]\n\ndef tinh_tien_mon(gia, so_luong=1):\n    return gia * so_luong\n\ndef tinh_tien_don_hang(ds_mon, giam_gia=0):\n    tong = sum(tinh_tien_mon(mon["gia"], mon["so_luong"]) for mon in ds_mon)\n    return max(tong - giam_gia, 0)\n\ntong_hoa_don = tinh_tien_don_hang(ds_mon, 5000)\nprint(f"Tổng hóa đơn: {tong_hoa_don} đồng")',
      glossaryTerms: [
        { term: 'function', vi: 'Hàm', desc: 'Khối lệnh có thể gọi lại để thực hiện một nhiệm vụ.' },
        { term: 'default argument', vi: 'Đối số mặc định', desc: 'Giá trị được dùng nếu người gọi không truyền đối số đó.' },
        { term: 'invoice', vi: 'Hóa đơn', desc: 'Bảng tổng hợp các khoản cần thanh toán.' }
      ],
      englishReading: [
        { phrase: 'order total', explanation: 'Tổng số tiền của đơn hàng.' },
        { phrase: 'discount amount', explanation: 'Số tiền được giảm khỏi hóa đơn.' }
      ]
    }
  ];
  window.MamCode.registerLessons('python', lessons);
})();
