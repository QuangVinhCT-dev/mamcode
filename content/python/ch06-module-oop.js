/* Bài học Python — Chương 6: Module và OOP */
(function () {
  var lessons = [
    {
      id: 'py-23',
      chapterId: 'py-ch06',
      chapterTitle: 'Chương 6: Module và OOP',
      title: 'Dùng module chuẩn Python',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 9,
      isChapterSummary: false,
      theory: '<p>Module chuẩn đi kèm Python cung cấp các hàm đã được kiểm thử. <code>math</code> có phép làm tròn lên <code>ceil()</code>; <code>statistics</code> tính trung bình bằng <code>mean()</code>. Dùng <code>import</code> rồi gọi hàm qua tên module để mã dễ đọc và không cần cài thêm thư viện.</p>',
      examples: [
        { label: 'Tính điểm trung bình', code: 'import statistics\n\ndiem = [8, 9, 7]\ndiem_trung_binh = statistics.mean(diem)' }
      ],
      requirements: [
        'Dùng module statistics để khai báo tinh_trung_binh(ds_diem), trả về điểm trung bình.',
        'Dùng module math để khai báo lam_tron_len(so), trả về số nguyên làm tròn lên.',
        'Tính diem_tb và so_khay_can cho dữ liệu mẫu rồi in.'
      ],
      starterCode: 'import math\nimport statistics\n\nds_diem = [8, 9, 10, 7]\nso_ly_can_phuc_vu = 13\n\ndef tinh_trung_binh(ds_diem):\n    # Dùng statistics.mean\n    pass\n\ndef lam_tron_len(so):\n    # Dùng math.ceil\n    pass\n\n',
      tests: [
        {
          id: 'py-23-t1',
          label: 'Kiểm tra tính trung bình',
          type: 'py-check',
          code: 'try:\n    return ns.get("tinh_trung_binh")(ns.get("ds_diem")) == 8.5 and ns.get("diem_tb") == 8.5\nexcept Exception:\n    return False',
          errorMessage: 'tinh_trung_binh(ds_diem) phải dùng statistics để trả về 8.5 và lưu vào diem_tb.'
        },
        {
          id: 'py-23-t2',
          label: 'Làm tròn số lượng cần phục vụ',
          type: 'py-check',
          code: 'try:\n    return ns.get("lam_tron_len")(2.1) == 3 and ns.get("so_khay_can") == 13 and "13" in stdout\nexcept Exception:\n    return False',
          errorMessage: 'lam_tron_len(so) phải làm tròn lên bằng math.ceil; so_khay_can phải là 13 và được in ra.'
        }
      ],
      hints: [
        'Gọi statistics.mean(ds_diem) để lấy trung bình cộng.',
        'Gọi math.ceil(so) để làm tròn lên số nguyên gần nhất.'
      ],
      solution: 'import math\nimport statistics\n\nds_diem = [8, 9, 10, 7]\nso_ly_can_phuc_vu = 13\n\ndef tinh_trung_binh(ds_diem):\n    return statistics.mean(ds_diem)\n\ndef lam_tron_len(so):\n    return math.ceil(so)\n\ndiem_tb = tinh_trung_binh(ds_diem)\nso_khay_can = lam_tron_len(so_ly_can_phuc_vu)\nprint(f"Điểm trung bình: {diem_tb}")\nprint(f"Số khay cần: {so_khay_can}")',
      glossaryTerms: [
        { term: 'module', vi: 'Mô-đun', desc: 'Tệp hoặc gói cung cấp các hàm và dữ liệu có thể tái sử dụng.' },
        { term: 'standard library', vi: 'Thư viện chuẩn', desc: 'Các module Python tích hợp sẵn, không cần cài đặt riêng.' },
        { term: 'statistics.mean()', vi: 'Trung bình cộng', desc: 'Hàm tính giá trị trung bình của một dãy số.' },
        { term: 'math.ceil()', vi: 'Làm tròn lên', desc: 'Hàm trả về số nguyên nhỏ nhất không thấp hơn giá trị đã cho.' }
      ]
    },
    {
      id: 'py-24',
      chapterId: 'py-ch06',
      chapterTitle: 'Chương 6: Module và OOP',
      title: 'Lớp, đối tượng và phương thức',
      type: 'python',
      difficulty: 'trung-binh',
      estimatedMinutes: 11,
      isChapterSummary: false,
      theory: '<p>Lớp mô tả một kiểu đối tượng; mỗi đối tượng có dữ liệu và hành vi. Phương thức <code>__init__</code> khởi tạo thuộc tính, còn <code>self</code> đại diện cho đối tượng đang được thao tác. Gọi phương thức qua đối tượng để thực hiện hành vi gắn với dữ liệu đó.</p>',
      examples: [
        { label: 'Lớp món ăn', code: 'class MonAn:\n    def __init__(self, ten, gia):\n        self.ten = ten\n        self.gia = gia\n\n    def gioi_thieu(self):\n        return f"{self.ten}: {self.gia} đồng"' }
      ],
      requirements: [
        'Tạo lớp MonAn có __init__(self, ten, gia) lưu hai thuộc tính ten và gia.',
        'Thêm phương thức gioi_thieu(self) trả về tên món và giá.',
        'Tạo mon_pho từ dữ liệu mẫu và lưu lời giới thiệu vào loi_gioi_thieu.'
      ],
      starterCode: 'class MonAn:\n    def __init__(self, ten, gia):\n        # Lưu thuộc tính vào self\n        pass\n\n    def gioi_thieu(self):\n        # Trả về tên và giá món\n        pass\n\nmon_pho = MonAn("phở bò", 45000)\n# Gọi phương thức và in kết quả\n',
      tests: [
        {
          id: 'py-24-t1',
          label: 'Kiểm tra thuộc tính đối tượng',
          type: 'py-check',
          code: 'try:\n    mon = ns.get("mon_pho")\n    return isinstance(mon, ns.get("MonAn")) and mon.ten == "phở bò" and mon.gia == 45000\nexcept Exception:\n    return False',
          errorMessage: 'mon_pho phải là đối tượng MonAn có thuộc tính ten="phở bò" và gia=45000.'
        },
        {
          id: 'py-24-t2',
          label: 'Kiểm tra phương thức',
          type: 'py-check',
          code: 'try:\n    mon = ns.get("mon_pho")\n    return mon.gioi_thieu() == "phở bò: 45000 đồng" and ns.get("loi_gioi_thieu") == mon.gioi_thieu() and "phở bò" in stdout\nexcept Exception:\n    return False',
          errorMessage: 'gioi_thieu() phải trả chuỗi "phở bò: 45000 đồng", lưu vào loi_gioi_thieu và được in.'
        }
      ],
      hints: [
        'Trong __init__, gán self.ten = ten và self.gia = gia.',
        'Trong gioi_thieu, tạo chuỗi từ self.ten và self.gia rồi return.'
      ],
      solution: 'class MonAn:\n    def __init__(self, ten, gia):\n        self.ten = ten\n        self.gia = gia\n\n    def gioi_thieu(self):\n        return f"{self.ten}: {self.gia} đồng"\n\nmon_pho = MonAn("phở bò", 45000)\nloi_gioi_thieu = mon_pho.gioi_thieu()\nprint(loi_gioi_thieu)',
      glossaryTerms: [
        { term: 'class', vi: 'Lớp', desc: 'Khuôn mẫu định nghĩa dữ liệu và hành vi của đối tượng.' },
        { term: 'object', vi: 'Đối tượng', desc: 'Một thực thể được tạo từ lớp.' },
        { term: 'self', vi: 'Đối tượng hiện tại', desc: 'Tham chiếu tới đối tượng đang gọi phương thức.' },
        { term: '__init__', vi: 'Hàm khởi tạo', desc: 'Phương thức được gọi khi tạo một đối tượng mới.' }
      ]
    },
    {
      id: 'py-25',
      chapterId: 'py-ch06',
      chapterTitle: 'Chương 6: Module và OOP',
      title: 'Tổng kết Chương 6 — Kế thừa nhân viên quán',
      type: 'python',
      difficulty: 'trung-binh',
      estimatedMinutes: 14,
      isChapterSummary: true,
      theory: '<p>Kế thừa cho phép lớp con dùng dữ liệu và phương thức của lớp cha. Gọi <code>super().__init__(...)</code> để tái sử dụng phần khởi tạo chung, sau đó bổ sung thuộc tính riêng. Ví dụ nhân viên thời vụ có thể tính lương theo giờ, còn nhân viên cơ bản dùng lương tháng.</p>',
      examples: [
        { label: 'Kế thừa thông tin nhân viên', code: 'class NhanVienPartTime(NhanVien):\n    def __init__(self, ten, luong_gio):\n        super().__init__(ten)\n        self.luong_gio = luong_gio' }
      ],
      requirements: [
        'Tạo lớp NhanVien với __init__(self, ten) và phuong_thuc tinh_luong() trả về luong_thang.',
        'Tạo NhanVienPartTime kế thừa NhanVien, gọi super() để lưu ten, lưu luong_gio và ghi đè tinh_luong(so_gio) trả lương theo giờ.',
        'Tạo nhan_vien mẫu, lưu luong_thang và luong_thoi_vu rồi in.'
      ],
      starterCode: 'class NhanVien:\n    def __init__(self, ten, luong_thang):\n        # Lưu tên và lương tháng\n        pass\n\n    def tinh_luong(self):\n        pass\n\nclass NhanVienPartTime(NhanVien):\n    def __init__(self, ten, luong_gio):\n        # Dùng super() và lưu lương giờ\n        pass\n\n    def tinh_luong(self, so_gio):\n        pass\n\n# Tạo nhân viên và tính lương\n',
      tests: [
        {
          id: 'py-25-t1',
          label: 'Kiểm tra kế thừa và khởi tạo',
          type: 'py-check',
          code: 'try:\n    nv = ns.get("nhan_vien")\n    return isinstance(nv, ns.get("NhanVienPartTime")) and isinstance(nv, ns.get("NhanVien")) and nv.ten == "Mai"\nexcept Exception:\n    return False',
          errorMessage: 'NhanVienPartTime phải kế thừa NhanVien, gọi super() và nhan_vien phải có tên Mai.'
        },
        {
          id: 'py-25-t2',
          label: 'Kiểm tra cách tính lương',
          type: 'py-check',
          code: 'try:\n    return ns.get("luong_thang") == 8000000 and ns.get("luong_thoi_vu") == 600000 and ns.get("nhan_vien").tinh_luong(60) == 600000 and "600000" in stdout\nexcept Exception:\n    return False',
          errorMessage: 'NhanVien.tinh_luong() và NhanVienPartTime.tinh_luong(so_gio) phải cho đúng 8000000 và 600000 đồng.'
        }
      ],
      hints: [
        'Trong lớp con, gọi super().__init__(ten) trước khi gán self.luong_gio.',
        'Ghi đè tinh_luong(self, so_gio) để trả về self.luong_gio * so_gio.'
      ],
      solution: 'class NhanVien:\n    def __init__(self, ten, luong_thang):\n        self.ten = ten\n        self.luong_thang = luong_thang\n\n    def tinh_luong(self):\n        return self.luong_thang\n\nclass NhanVienPartTime(NhanVien):\n    def __init__(self, ten, luong_gio):\n        super().__init__(ten, 0)\n        self.luong_gio = luong_gio\n\n    def tinh_luong(self, so_gio):\n        return self.luong_gio * so_gio\n\nnhan_vien = NhanVienPartTime("Mai", 10000)\nluong_thang = NhanVien("An", 8000000).tinh_luong()\nluong_thoi_vu = nhan_vien.tinh_luong(60)\nprint(f"Lương tháng: {luong_thang} đồng")\nprint(f"Lương thời vụ: {luong_thoi_vu} đồng")',
      glossaryTerms: [
        { term: 'inheritance', vi: 'Kế thừa', desc: 'Cơ chế để lớp con nhận và mở rộng hành vi của lớp cha.' },
        { term: 'super()', vi: 'Gọi lớp cha', desc: 'Truy cập phương thức của lớp cha từ lớp con.' },
        { term: 'override', vi: 'Ghi đè phương thức', desc: 'Định nghĩa lại phương thức kế thừa trong lớp con.' }
      ],
      englishReading: [
        { phrase: 'base class', explanation: 'Lớp cha cung cấp hành vi dùng chung.' },
        { phrase: 'part-time employee', explanation: 'Nhân viên làm việc bán thời gian.' }
      ]
    }
  ];
  window.MamCode.registerLessons('python', lessons);
})();
