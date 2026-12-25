/* Bài học Python — Chương 3: Cấu trúc dữ liệu */
(function () {
  var lessons = [
    {
      id: 'py-11',
      chapterId: 'py-ch03',
      chapterTitle: 'Chương 3: Cấu trúc dữ liệu',
      title: 'Danh sách list',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 9,
      isChapterSummary: false,
      theory: '<p>Danh sách <code>list</code> lưu nhiều giá trị theo thứ tự và có thể thay đổi. Chỉ số bắt đầu từ 0, nên phần tử đầu là <code>ds[0]</code>. Dùng <code>append()</code> để thêm phần tử cuối, gán theo chỉ số để sửa phần tử và gọi <code>len()</code> để đếm số phần tử.</p>',
      examples: [
        { label: 'Ví dụ cập nhật thực đơn', code: 'thuc_don = ["phở bò", "bún bò"]\nthuc_don.append("trà đá")\nthuc_don[0] = "phở tái"' }
      ],
      requirements: [
        'Dùng danh sách thuc_don đã cho, thêm “trà đá” bằng append().',
        'Sửa phần tử chỉ số 0 thành “phở tái” và lưu len(thuc_don) vào so_mon.',
        'In danh sách cùng số món.'
      ],
      starterCode: 'thuc_don = ["phở bò", "bún bò"]\n# Thêm món, sửa phần tử đầu và đếm món\n',
      tests: [
        {
          id: 'py-11-t1',
          label: 'Kiểm tra danh sách',
          type: 'py-check',
          code: 'try:\n    return ns.get("thuc_don") == ["phở tái", "bún bò", "trà đá"] and ns.get("so_mon") == len(ns.get("thuc_don"))\nexcept Exception:\n    return False',
          errorMessage: 'Danh sách cần có đúng ba món, phần tử đầu là phở tái và so_mon phải bằng len(thuc_don).'
        },
        {
          id: 'py-11-t2',
          label: 'In thực đơn',
          type: 'py-stdout-includes',
          text: 'phở tái',
          errorMessage: 'Hãy in danh sách thuc_don sau khi cập nhật.'
        }
      ],
      hints: [
        'Gọi thuc_don.append("trà đá") để thêm món vào cuối.',
        'Chỉ số đầu tiên là 0; dùng thuc_don[0] = "phở tái" rồi gọi len().'
      ],
      solution: 'thuc_don = ["phở bò", "bún bò"]\nthuc_don.append("trà đá")\nthuc_don[0] = "phở tái"\nso_mon = len(thuc_don)\nprint(thuc_don)\nprint(f"Số món: {so_mon}")',
      glossaryTerms: [
        { term: 'list', vi: 'Danh sách', desc: 'Tập hợp có thứ tự, có thể thêm, xóa hoặc sửa phần tử.' },
        { term: 'index', vi: 'Chỉ số', desc: 'Vị trí của phần tử trong danh sách, bắt đầu từ 0.' },
        { term: 'len()', vi: 'Hàm đếm độ dài', desc: 'Trả về số phần tử trong danh sách hoặc chuỗi.' }
      ]
    },
    {
      id: 'py-12',
      chapterId: 'py-ch03',
      chapterTitle: 'Chương 3: Cấu trúc dữ liệu',
      title: 'Tuple và unpacking',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 8,
      isChapterSummary: false,
      theory: '<p><code>tuple</code> giống danh sách có thứ tự nhưng không thể sửa sau khi tạo. Tuple thường dùng để gói một nhóm giá trị liên quan. Unpacking gán từng phần tử cho các biến tương ứng trong một lệnh, miễn là số biến khớp với số giá trị.</p>',
      examples: [
        { label: 'Ví dụ thông tin món ăn', code: 'mon_an = ("phở gà", 42000, True)\nten_mon, gia_tien, con_ban = mon_an' }
      ],
      requirements: [
        'Tạo tuple thong_tin_mon gồm tên “phở bò”, giá 45000 và trạng thái còn bán True.',
        'Unpack tuple vào ten_mon, gia_tien, con_ban và in thông tin món.'
      ],
      starterCode: 'thong_tin_mon = ("phở bò", 45000, True)\n# Unpack các giá trị vào từng biến\n',
      tests: [
        {
          id: 'py-12-t1',
          label: 'Kiểm tra tuple và unpacking',
          type: 'py-check',
          code: 'try:\n    return isinstance(ns.get("thong_tin_mon"), tuple) and ns.get("ten_mon") == "phở bò" and ns.get("gia_tien") == 45000 and ns.get("con_ban") is True\nexcept Exception:\n    return False',
          errorMessage: 'thong_tin_mon phải là tuple đúng dữ liệu và ba biến phải nhận đúng giá trị unpack.'
        },
        {
          id: 'py-12-t2',
          label: 'In thông tin món',
          type: 'py-stdout-includes',
          text: 'phở bò',
          errorMessage: 'Hãy in thông tin món sau khi unpack tuple.'
        }
      ],
      hints: [
        'Tuple có thể viết bằng ngoặc tròn: ("phở bò", 45000, True).',
        'Dùng ten_mon, gia_tien, con_ban = thong_tin_mon theo đúng thứ tự.'
      ],
      solution: 'thong_tin_mon = ("phở bò", 45000, True)\nten_mon, gia_tien, con_ban = thong_tin_mon\nprint(f"{ten_mon}: {gia_tien} đồng, còn bán: {con_ban}")',
      glossaryTerms: [
        { term: 'tuple', vi: 'Bộ giá trị bất biến', desc: 'Tập hợp có thứ tự không thể sửa sau khi tạo.' },
        { term: 'unpacking', vi: 'Gán giải nén', desc: 'Tách các phần tử trong tập hợp vào nhiều biến.' }
      ]
    },
    {
      id: 'py-13',
      chapterId: 'py-ch03',
      chapterTitle: 'Chương 3: Cấu trúc dữ liệu',
      title: 'Từ điển dict',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 9,
      isChapterSummary: false,
      theory: '<p>Từ điển <code>dict</code> lưu dữ liệu theo cặp khóa và giá trị. Đọc giá trị bằng khóa, hoặc dùng <code>.get(khoa, mac_dinh)</code> để tránh lỗi khi khóa chưa có. Gán giá trị vào khóa mới để thêm mục; gán vào khóa đã tồn tại để cập nhật mục đó.</p>',
      examples: [
        { label: 'Ví dụ giá món', code: 'gia_mon = {"pho": 42000, "bun_bo": 45000}\ngia_mon["tra_da"] = 5000\ngia_mon["pho"] = 45000' }
      ],
      requirements: [
        'Dùng dict gia_mon đã cho; đọc giá phở vào gia_pho bằng .get().',
        'Cập nhật giá phở thành 45000, thêm khóa tra_da giá 5000 và in từ điển.'
      ],
      starterCode: 'gia_mon = {"pho": 42000, "bun_bo": 45000}\n# Đọc, cập nhật và thêm giá món\n',
      tests: [
        {
          id: 'py-13-t1',
          label: 'Kiểm tra khóa và giá trị',
          type: 'py-check',
          code: 'try:\n    return ns.get("gia_pho") == 42000 and ns.get("gia_mon").get("pho") == 45000 and ns.get("gia_mon").get("tra_da") == 5000 and ns.get("gia_mon").get("mon_khong_co", 0) == 0\nexcept Exception:\n    return False',
          errorMessage: 'Hãy đọc giá ban đầu bằng get(), cập nhật phở và thêm khóa tra_da đúng giá.'
        },
        {
          id: 'py-13-t2',
          label: 'In từ điển giá món',
          type: 'py-stdout-includes',
          text: 'tra_da',
          errorMessage: 'Hãy in gia_mon sau khi thêm khóa tra_da.'
        }
      ],
      hints: [
        'Đọc giá ban đầu bằng gia_pho = gia_mon.get("pho", 0).',
        'Gán gia_mon["pho"] để cập nhật và gia_mon["tra_da"] để thêm khóa mới.'
      ],
      solution: 'gia_mon = {"pho": 42000, "bun_bo": 45000}\ngia_pho = gia_mon.get("pho", 0)\ngia_mon["pho"] = 45000\ngia_mon["tra_da"] = 5000\nprint(gia_mon)',
      glossaryTerms: [
        { term: 'dict', vi: 'Từ điển', desc: 'Cấu trúc lưu các cặp khóa và giá trị.' },
        { term: 'key', vi: 'Khóa', desc: 'Tên dùng để tra cứu một giá trị trong từ điển.' },
        { term: 'value', vi: 'Giá trị', desc: 'Dữ liệu được lưu tương ứng với một khóa.' },
        { term: 'get()', vi: 'Lấy giá trị an toàn', desc: 'Đọc giá trị theo khóa, có thể cung cấp giá trị mặc định.' }
      ]
    },
    {
      id: 'py-14',
      chapterId: 'py-ch03',
      chapterTitle: 'Chương 3: Cấu trúc dữ liệu',
      title: 'Tập hợp set',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 9,
      isChapterSummary: false,
      theory: '<p>Tập hợp <code>set</code> chỉ giữ các phần tử duy nhất và không đảm bảo thứ tự. Tạo set từ danh sách để loại bỏ giá trị trùng lặp. Phép giao <code>&amp;</code> lấy phần tử chung; phép hợp <code>|</code> gom phần tử của cả hai tập hợp mà không lặp lại.</p>',
      examples: [
        { label: 'Ví dụ món được yêu thích', code: 'khach_a = {"phở", "bún bò", "phở"}\nkhach_b = {"phở", "bánh mì"}\nmon_chung = khach_a & khach_b' }
      ],
      requirements: [
        'Tạo hai set mon_khach_a và mon_khach_b từ dữ liệu mẫu; set thứ nhất không còn phần tử trùng.',
        'Tính mon_chung bằng phép giao và tat_ca_mon bằng phép hợp; in các kết quả.'
      ],
      starterCode: 'ds_khach_a = ["phở", "bún bò", "phở"]\nds_khach_b = ["phở", "bánh mì"]\n# Tạo set, giao và hợp\n',
      tests: [
        {
          id: 'py-14-t1',
          label: 'Kiểm tra tập hợp',
          type: 'py-check',
          code: 'try:\n    return ns.get("mon_khach_a") == {"phở", "bún bò"} and ns.get("mon_khach_b") == {"phở", "bánh mì"} and ns.get("mon_chung") == {"phở"} and ns.get("tat_ca_mon") == {"phở", "bún bò", "bánh mì"}\nexcept Exception:\n    return False',
          errorMessage: 'Set phải loại món trùng; mon_chung là phần tử chung và tat_ca_mon là hợp của hai set.'
        },
        {
          id: 'py-14-t2',
          label: 'In số món duy nhất',
          type: 'py-stdout-includes',
          text: 'Số món khách A: 2',
          errorMessage: 'Hãy in len(mon_khach_a) để xác nhận món trùng đã được loại bỏ.'
        }
      ],
      hints: [
        'Dùng set(ds_khach_a) và set(ds_khach_b) để tạo hai tập hợp.',
        'Dùng mon_khach_a & mon_khach_b cho giao, mon_khach_a | mon_khach_b cho hợp.'
      ],
      solution: 'ds_khach_a = ["phở", "bún bò", "phở"]\nds_khach_b = ["phở", "bánh mì"]\nmon_khach_a = set(ds_khach_a)\nmon_khach_b = set(ds_khach_b)\nmon_chung = mon_khach_a & mon_khach_b\ntat_ca_mon = mon_khach_a | mon_khach_b\nprint(f"Số món khách A: {len(mon_khach_a)}")\nprint(mon_chung)\nprint(tat_ca_mon)',
      glossaryTerms: [
        { term: 'set', vi: 'Tập hợp', desc: 'Cấu trúc chỉ chứa phần tử duy nhất, không cam kết thứ tự.' },
        { term: 'intersection', vi: 'Phép giao', desc: 'Tập hợp gồm các phần tử có mặt trong cả hai set.' },
        { term: 'union', vi: 'Phép hợp', desc: 'Tập hợp gồm các phần tử của cả hai set.' }
      ]
    },
    {
      id: 'py-15',
      chapterId: 'py-ch03',
      chapterTitle: 'Chương 3: Cấu trúc dữ liệu',
      title: 'Duyệt dữ liệu với enumerate() và dict.items()',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 10,
      isChapterSummary: false,
      theory: '<p><code>enumerate()</code> duyệt một dãy đồng thời cung cấp chỉ số và giá trị của từng phần tử. Có thể đặt chỉ số bắt đầu khác 0 bằng tham số <code>start</code>. Với từ điển, <code>.items()</code> lần lượt trả về cặp khóa và giá trị, tiện để tổng hợp dữ liệu mà không phải tra từng khóa riêng.</p>',
      examples: [
        { label: 'Ví dụ duyệt món bán', code: 'thuc_don = ["phở", "bún bò"]\nfor vi_tri, mon in enumerate(thuc_don, start=1):\n    print(f"{vi_tri}. {mon}")' }
      ],
      requirements: [
        'Dùng enumerate(thuc_don, start=1) để in các món theo số thứ tự.',
        'Duyệt so_luong_ban.items() để cộng số lượng vào tong_so_ly.',
        'In tổng số ly đã bán.'
      ],
      starterCode: 'thuc_don = ["phở", "bún bò", "bánh mì"]\nso_luong_ban = {"phở": 2, "bún bò": 1, "bánh mì": 3}\n# Duyệt thực đơn và cộng số lượng đã bán\n',
      tests: [
        {
          id: 'py-15-t1',
          label: 'Kiểm tra tổng số lượng',
          type: 'py-check',
          code: 'try:\n    return ns.get("tong_so_ly") == sum(ns.get("so_luong_ban").values()) == 6\nexcept Exception:\n    return False',
          errorMessage: 'tong_so_ly phải bằng tổng các giá trị trong so_luong_ban.'
        },
        {
          id: 'py-15-t2',
          label: 'Dùng enumerate và items',
          type: 'py-code-includes',
          pattern: 'enumerate\\s*\\([\\s\\S]*\\.items\\s*\\(',
          errorMessage: 'Hãy dùng enumerate() cho thực đơn và .items() để duyệt từ điển số lượng.'
        },
        {
          id: 'py-15-t3',
          label: 'In tổng số ly',
          type: 'py-stdout-includes',
          text: 'Tổng số ly: 6',
          errorMessage: 'Hãy in nhãn “Tổng số ly:” cùng biến tong_so_ly.'
        }
      ],
      hints: [
        'Duyệt for vi_tri, mon in enumerate(thuc_don, start=1) và in vi_tri cùng mon.',
        'Khởi tạo tong_so_ly = 0 rồi cộng từng so_ly trong so_luong_ban.items().'
      ],
      solution: 'thuc_don = ["phở", "bún bò", "bánh mì"]\nso_luong_ban = {"phở": 2, "bún bò": 1, "bánh mì": 3}\nfor vi_tri, mon in enumerate(thuc_don, start=1):\n    print(f"{vi_tri}. {mon}")\ntong_so_ly = 0\nfor ten_mon, so_ly in so_luong_ban.items():\n    tong_so_ly += so_ly\nprint(f"Tổng số ly: {tong_so_ly}")',
      glossaryTerms: [
        { term: 'enumerate()', vi: 'Duyệt kèm chỉ số', desc: 'Cung cấp cả vị trí và giá trị trong mỗi lượt lặp.' },
        { term: 'items()', vi: 'Duyệt cặp khóa-giá trị', desc: 'Trả về các cặp khóa và giá trị của từ điển.' },
        { term: 'iteration', vi: 'Lần duyệt', desc: 'Một lượt xử lý phần tử trong vòng lặp.' }
      ]
    },
    {
      id: 'py-16',
      chapterId: 'py-ch03',
      chapterTitle: 'Chương 3: Cấu trúc dữ liệu',
      title: 'Tổng kết Chương 3 — Quản lý menu quán phở',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 15,
      isChapterSummary: true,
      theory: '<p>Bài tổng kết kết hợp danh sách, từ điển, vòng lặp và phép tính để quản lý menu quán phở. Duyệt từng món đã bán, dùng <code>.get()</code> để đếm số lượt, tìm món bán chạy nhất và cộng doanh thu theo giá trong menu. Dữ liệu đầu vào được khai báo sẵn để bài chạy tự động.</p>',
      examples: [
        { label: 'Ví dụ đếm lượt bán', code: 'so_luot_ban = {}\nfor mon in mon_da_ban:\n    so_luot_ban[mon] = so_luot_ban.get(mon, 0) + 1' }
      ],
      requirements: [
        'Dùng menu và mon_da_ban đã cho; tạo dict so_luot_ban đếm số lượt bán từng món.',
        'Tìm món_ban_chay bằng giá trị đếm lớn nhất trong so_luot_ban.',
        'Tính tong_doanh_thu theo giá trong menu và in món bán chạy cùng doanh thu.'
      ],
      starterCode: 'menu = {"phở bò": 45000, "bún chả": 40000, "phở gà": 42000}\nmon_da_ban = ["phở bò", "bún chả", "phở bò", "bún chả", "phở gà", "phở bò"]\n# Đếm lượt bán, tìm món bán chạy và tính doanh thu\n',
      tests: [
        {
          id: 'py-16-t1',
          label: 'Kiểm tra số lượt bán',
          type: 'py-check',
          code: 'try:\n    return ns.get("so_luot_ban") == {"phở bò": 3, "bún chả": 2, "phở gà": 1} and ns.get("mon_ban_chay") == max(ns.get("so_luot_ban"), key=ns.get("so_luot_ban").get)\nexcept Exception:\n    return False',
          errorMessage: 'so_luot_ban phải đếm đúng từng món và mon_ban_chay phải có lượt bán cao nhất.'
        },
        {
          id: 'py-16-t2',
          label: 'Kiểm tra doanh thu',
          type: 'py-check',
          code: 'try:\n    return ns.get("tong_doanh_thu") == sum(ns.get("menu")[mon] for mon in ns.get("mon_da_ban"))\nexcept Exception:\n    return False',
          errorMessage: 'tong_doanh_thu phải cộng giá menu của từng món trong mon_da_ban.'
        },
        {
          id: 'py-16-t3',
          label: 'In món bán chạy',
          type: 'py-stdout-includes',
          text: 'Món bán chạy: phở bò',
          errorMessage: 'Hãy in nhãn “Món bán chạy:” cùng biến mon_ban_chay.'
        },
        {
          id: 'py-16-t4',
          label: 'In tổng doanh thu',
          type: 'py-stdout-includes',
          text: '257000',
          errorMessage: 'Hãy in tong_doanh_thu bằng 257000 đồng.'
        }
      ],
      hints: [
        'Trong vòng lặp, tăng so_luot_ban[mon] bằng so_luot_ban.get(mon, 0) + 1.',
        'Dùng max(so_luot_ban, key=so_luot_ban.get) và cộng menu[mon] qua mon_da_ban.'
      ],
      solution: 'menu = {"phở bò": 45000, "bún chả": 40000, "phở gà": 42000}\nmon_da_ban = ["phở bò", "bún chả", "phở bò", "bún chả", "phở gà", "phở bò"]\nso_luot_ban = {}\nfor mon in mon_da_ban:\n    so_luot_ban[mon] = so_luot_ban.get(mon, 0) + 1\nmon_ban_chay = max(so_luot_ban, key=so_luot_ban.get)\ntong_doanh_thu = sum(menu[mon] for mon in mon_da_ban)\nprint(f"Món bán chạy: {mon_ban_chay}")\nprint(f"Tổng doanh thu: {tong_doanh_thu} đồng")',
      glossaryTerms: [
        { term: 'menu', vi: 'Thực đơn', desc: 'Tập hợp món ăn cùng thông tin như giá bán.' },
        { term: 'frequency', vi: 'Tần suất', desc: 'Số lần một giá trị xuất hiện trong dữ liệu.' },
        { term: 'revenue', vi: 'Doanh thu', desc: 'Tổng tiền thu được từ các món đã bán.' }
      ],
      englishReading: [
        { phrase: 'best-selling item', explanation: 'Mặt hàng có số lượt bán cao nhất.' },
        { phrase: 'total revenue', explanation: 'Tổng doanh thu tính từ giá và số lượng bán.' }
      ]
    }
  ];
  window.MamCode.registerLessons('python', lessons);
})();
