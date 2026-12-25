/* Bài học Công cụ nghề nghiệp — Chương 1: Terminal và Git */
(function () {
  var workspaceState = {
    cwd: '/workspace',
    directories: ['/', '/workspace'],
    files: {},
    git: {}
  };
  var lessons = [
    {
      id: 'career-01',
      chapterId: 'career-ch01',
      chapterTitle: 'Chương 1: Terminal và Git',
      title: 'Điều hướng thư mục trong Terminal',
      type: 'cli',
      difficulty: 'co-ban',
      estimatedMinutes: 8,
      isChapterSummary: false,
      theory: '<p>Terminal nhận lệnh văn bản để thao tác với dự án. <code>pwd</code> cho biết thư mục hiện tại, <code>ls</code> liệt kê nội dung, <code>mkdir</code> tạo thư mục và <code>cd</code> di chuyển. Lệnh bài học chạy trong filesystem giả lập, không thay đổi tệp thật trên máy.</p>',
      examples: [
        { label: 'Tạo thư mục portfolio', code: 'pwd\nls\nmkdir portfolio\ncd portfolio\npwd' }
      ],
      requirements: [
        'Chạy pwd để xem thư mục hiện tại và ls để xem nội dung.',
        'Tạo thư mục portfolio bằng mkdir rồi chuyển vào đó bằng cd.'
      ],
      initialState: workspaceState,
      starterCode: '# Gõ từng lệnh Terminal, mỗi dòng một lệnh\n',
      tests: [
        {
          id: 'career-01-t1',
          label: 'Dùng lệnh xem vị trí và nội dung',
          type: 'cli-history-includes',
          command: 'pwd',
          errorMessage: 'Hãy chạy pwd để xem đường dẫn hiện tại.'
        },
        {
          id: 'career-01-t2',
          label: 'Tạo và vào thư mục portfolio',
          type: 'cli-state-check',
          cwdEndsWith: 'portfolio',
          dirsExist: ['/workspace/portfolio'],
          errorMessage: 'Cần tạo thư mục portfolio bằng mkdir và dùng cd để chuyển vào đó.'
        }
      ],
      hints: [
        'Chạy pwd và ls trước để xem bạn đang ở đâu và có gì trong thư mục.',
        'Gõ mkdir portfolio, sau đó cd portfolio.'
      ],
      solution: 'pwd\nls\nmkdir portfolio\ncd portfolio\npwd',
      glossaryTerms: [
        { term: 'terminal', vi: 'Cửa sổ dòng lệnh', desc: 'Giao diện nhập lệnh văn bản để làm việc với máy tính.' },
        { term: 'working directory', vi: 'Thư mục hiện tại', desc: 'Thư mục mà các lệnh đang thao tác.' },
        { term: 'path', vi: 'Đường dẫn', desc: 'Vị trí của tệp hoặc thư mục trong hệ thống.' }
      ]
    },
    {
      id: 'career-02',
      chapterId: 'career-ch01',
      chapterTitle: 'Chương 1: Terminal và Git',
      title: 'Tạo và đọc tệp cơ bản',
      type: 'cli',
      difficulty: 'co-ban',
      estimatedMinutes: 8,
      isChapterSummary: false,
      theory: '<p><code>touch</code> tạo một tệp trống nếu tệp chưa có. Dùng <code>cat</code> để xem nội dung văn bản. Lệnh <code>ls -a</code> liệt kê cả các mục ẩn, thường bắt đầu bằng dấu chấm. Trong dự án thật, hãy kiểm tra kỹ tên và thư mục trước khi thao tác.</p>',
      examples: [
        { label: 'Tạo ghi chú và đọc hướng dẫn', code: 'touch ghi-chu.txt\nls -a\ncat huong-dan.txt' }
      ],
      requirements: [
        'Tạo tệp ghi-chu.txt bằng touch.',
        'Dùng ls -a để xem cả tệp ẩn và cat huong-dan.txt để đọc hướng dẫn có sẵn.'
      ],
      initialState: {
        cwd: workspaceState.cwd,
        directories: workspaceState.directories,
        files: { '/workspace/huong-dan.txt': 'Ghi chú dự án: đọc README trước khi bắt đầu.' },
        git: {}
      },
      starterCode: '# Tạo tệp ghi chú, liệt kê cả mục ẩn, rồi đọc hướng dẫn\n',
      tests: [
        {
          id: 'career-02-t1',
          label: 'Tạo tệp ghi chú',
          type: 'cli-state-check',
          filesExist: ['ghi-chu.txt'],
          errorMessage: 'Hãy dùng touch ghi-chu.txt để tạo tệp trong thư mục hiện tại.'
        },
        {
          id: 'career-02-t2',
          label: 'Dùng lệnh liệt kê ẩn và đọc tệp',
          type: 'cli-history-includes',
          command: 'ls -a',
          errorMessage: 'Hãy chạy ls -a để xem cả các mục ẩn trong thư mục.'
        },
        {
          id: 'career-02-t3',
          label: 'Đọc nội dung hướng dẫn',
          type: 'cli-history-includes',
          command: 'cat huong-dan.txt',
          errorMessage: 'Hãy chạy cat huong-dan.txt để đọc nội dung hướng dẫn.'
        }
      ],
      hints: [
        'Gõ touch ghi-chu.txt để tạo tệp trống.',
        'Chạy ls -a rồi cat huong-dan.txt; cat in nội dung của tệp ra Terminal.'
      ],
      solution: 'touch ghi-chu.txt\nls -a\ncat huong-dan.txt',
      glossaryTerms: [
        { term: 'hidden file', vi: 'Tệp ẩn', desc: 'Tệp thường có tên bắt đầu bằng dấu chấm và bị ẩn khỏi ls thông thường.' },
        { term: 'touch', vi: 'Tạo tệp', desc: 'Lệnh tạo tệp trống nếu tệp chưa tồn tại.' },
        { term: 'cat', vi: 'Đọc tệp', desc: 'Lệnh hiển thị nội dung của tệp văn bản.' }
      ]
    },
    {
      id: 'career-03',
      chapterId: 'career-ch01',
      chapterTitle: 'Chương 1: Terminal và Git',
      title: 'Khởi tạo Git và xem trạng thái',
      type: 'cli',
      difficulty: 'co-ban',
      estimatedMinutes: 9,
      isChapterSummary: false,
      theory: '<p><code>git init</code> biến thư mục dự án thành kho Git. <em>Working directory</em> là các tệp đang làm việc; <em>staging area</em> là vùng chọn thay đổi chuẩn bị lưu vào commit. <code>git status</code> cho biết nhánh hiện tại và thay đổi đang chờ. Git giả lập trong bài không truy cập kho thật.</p>',
      examples: [
        { label: 'Khởi tạo kho dự án', code: 'git init\ngit status' }
      ],
      requirements: [
        'Chạy git init trong thư mục dự án để khởi tạo kho Git.',
        'Chạy git status và quan sát trạng thái nhánh, working directory, staging area.'
      ],
      initialState: workspaceState,
      starterCode: '# Khởi tạo kho và xem trạng thái\n',
      tests: [
        {
          id: 'career-03-t1',
          label: 'Khởi tạo kho Git',
          type: 'cli-state-check',
          gitInitialized: true,
          currentBranch: 'main',
          errorMessage: 'Kho Git chưa được khởi tạo bằng git init.'
        },
        {
          id: 'career-03-t2',
          label: 'Kiểm tra trạng thái kho',
          type: 'cli-history-includes',
          command: 'git status',
          errorMessage: 'Hãy chạy git status sau khi khởi tạo kho.'
        }
      ],
      hints: [
        'Chạy git init một lần trong thư mục gốc của dự án.',
        'Sau đó gõ git status để đọc trạng thái working directory và staging area.'
      ],
      solution: 'git init\ngit status',
      glossaryTerms: [
        { term: 'repository', vi: 'Kho Git', desc: 'Thư mục được Git theo dõi lịch sử thay đổi.' },
        { term: 'working directory', vi: 'Thư mục làm việc', desc: 'Nơi bạn chỉnh sửa trực tiếp các tệp của dự án.' },
        { term: 'staging area', vi: 'Vùng chuẩn bị', desc: 'Nơi chọn các thay đổi sẽ được đưa vào commit tiếp theo.' }
      ]
    },
    {
      id: 'career-04',
      chapterId: 'career-ch01',
      chapterTitle: 'Chương 1: Terminal và Git',
      title: 'Lưu mốc code với git add và git commit',
      type: 'cli',
      difficulty: 'co-ban',
      estimatedMinutes: 10,
      isChapterSummary: false,
      theory: '<p><code>git add</code> chọn tệp từ working directory vào staging area. <code>git commit -m "..."</code> lưu một mốc có thông điệp mô tả. Commit nhỏ, rõ nghĩa giúp xem lại lịch sử và phối hợp nhóm dễ hơn. Sau commit, staging area được làm trống cho thay đổi tiếp theo.</p>',
      examples: [
        { label: 'Lưu README vào lịch sử', code: 'git init\ngit add README.md\ngit commit -m "Tạo README dự án"' }
      ],
      requirements: [
        'Khởi tạo Git nếu cần và dùng git add README.md để đưa README vào staging area.',
        'Tạo commit bằng git commit -m "Tạo README dự án" với thông điệp mô tả.'
      ],
      initialState: {
        cwd: workspaceState.cwd,
        directories: workspaceState.directories,
        files: { '/workspace/README.md': '# Hồ sơ dự án của tôi' },
        git: {}
      },
      starterCode: '# Thêm README vào staging area rồi commit\n',
      tests: [
        {
          id: 'career-04-t1',
          label: 'Đưa README vào staging area',
          type: 'cli-history-includes',
          command: 'git add README.md',
          errorMessage: 'Hãy chọn README.md bằng git add README.md trước khi commit.'
        },
        {
          id: 'career-04-t2',
          label: 'Tạo commit có thông điệp',
          type: 'cli-state-check',
          gitInitialized: true,
          minCommits: 1,
          errorMessage: 'Cần có ít nhất một commit; dùng git commit -m "..." sau khi stage README.md.'
        }
      ],
      hints: [
        'Chạy git init nếu kho chưa được khởi tạo, rồi git add README.md.',
        'Thông điệp commit phải nằm trong dấu nháy: git commit -m "Tạo README dự án".'
      ],
      solution: 'git init\ngit add README.md\ngit commit -m "Tạo README dự án"',
      glossaryTerms: [
        { term: 'git add', vi: 'Chọn thay đổi', desc: 'Đưa tệp hoặc thay đổi vào staging area.' },
        { term: 'commit', vi: 'Mốc lưu', desc: 'Bản ghi các thay đổi đã chọn trong lịch sử Git.' },
        { term: 'commit message', vi: 'Thông điệp commit', desc: 'Mô tả ngắn gọn thay đổi được lưu.' }
      ]
    },
    {
      id: 'career-05',
      chapterId: 'career-ch01',
      chapterTitle: 'Chương 1: Terminal và Git',
      title: 'Tạo nhánh tính năng và xem lịch sử',
      type: 'cli',
      difficulty: 'trung-binh',
      estimatedMinutes: 10,
      isChapterSummary: false,
      theory: '<p>Nhánh cho phép phát triển tính năng tách biệt với nhánh chính. <code>git branch</code> liệt kê nhánh; <code>git checkout -b</code> hoặc <code>git switch -c</code> tạo nhánh và chuyển sang đó. Dùng <code>git log</code> để xem các commit đã lưu.</p>',
      examples: [
        { label: 'Tạo nhánh đăng nhập', code: 'git init\ngit add README.md\ngit commit -m "Tạo dự án"\ngit branch\ngit switch -c feature/login\ngit log' }
      ],
      requirements: [
        'Khởi tạo Git, stage README.md và tạo ít nhất một commit để có lịch sử ban đầu.',
        'Liệt kê nhánh, tạo và chuyển sang feature/login bằng git checkout -b hoặc git switch -c; xem git log.'
      ],
      initialState: {
        cwd: workspaceState.cwd,
        directories: workspaceState.directories,
        files: { '/workspace/README.md': '# Dự án demo' },
        git: {}
      },
      starterCode: '# Tạo một commit, sau đó tạo nhánh feature/login và xem log\n',
      tests: [
        {
          id: 'career-05-t1',
          label: 'Tạo nhánh tính năng',
          type: 'cli-state-check',
          currentBranch: 'feature/login',
          minCommits: 1,
          errorMessage: 'Hãy tạo commit ban đầu và chuyển sang nhánh feature/login.'
        },
        {
          id: 'career-05-t2',
          label: 'Dùng lệnh branch và xem lịch sử',
          type: 'cli-history-includes',
          command: 'git branch',
          errorMessage: 'Hãy dùng git branch để xem danh sách nhánh.'
        },
        {
          id: 'career-05-t3',
          label: 'Xem lịch sử commit',
          type: 'cli-history-includes',
          command: 'git log',
          errorMessage: 'Hãy dùng git log để đọc lịch sử commit.'
        }
      ],
      hints: [
        'Tạo commit đầu tiên trước để nhánh mới có mốc code ban đầu.',
        'Tạo nhánh bằng git checkout -b feature/login hoặc git switch -c feature/login.'
      ],
      solution: 'git init\ngit add README.md\ngit commit -m "Tạo dự án"\ngit branch\ngit checkout -b feature/login\ngit log',
      glossaryTerms: [
        { term: 'branch', vi: 'Nhánh', desc: 'Dòng phát triển riêng để làm tính năng mà không ảnh hưởng nhánh chính.' },
        { term: 'feature branch', vi: 'Nhánh tính năng', desc: 'Nhánh được tạo riêng để phát triển một chức năng.' },
        { term: 'git log', vi: 'Lịch sử commit', desc: 'Lệnh xem các mốc thay đổi đã được lưu.' }
      ]
    },
    {
      id: 'career-06',
      chapterId: 'career-ch01',
      chapterTitle: 'Chương 1: Terminal và Git',
      title: 'Tổng kết Chương 1 — Kết nối remote và đồng bộ code',
      type: 'cli',
      difficulty: 'trung-binh',
      estimatedMinutes: 12,
      isChapterSummary: true,
      theory: '<p>Remote repository là kho Git trên dịch vụ như GitHub. <code>git remote add origin</code> đặt tên và địa chỉ kho đó. Sau khi có commit, <code>git push</code> gửi nhánh lên remote; <code>git pull</code> lấy thay đổi mới về. Bài học dùng địa chỉ giả lập, không kết nối Internet hay thay đổi GitHub thật.</p>',
      examples: [
        { label: 'Kết nối kho portfolio', code: 'git init\ngit add README.md\ngit commit -m "Hoàn thiện hồ sơ"\ngit remote add origin https://github.com/ban/portfolio.git\ngit push\ngit pull' }
      ],
      requirements: [
        'Khởi tạo Git, commit README.md và thêm remote tên origin bằng git remote add origin <url>.',
        'Chạy git push và git pull để mô phỏng đồng bộ hai chiều với remote.'
      ],
      initialState: {
        cwd: workspaceState.cwd,
        directories: workspaceState.directories,
        files: { '/workspace/README.md': '# Portfolio Junior' },
        git: {}
      },
      starterCode: '# Tạo commit, kết nối origin rồi push và pull\n',
      tests: [
        {
          id: 'career-06-t1',
          label: 'Kết nối remote origin',
          type: 'cli-state-check',
          hasRemote: 'origin',
          minCommits: 1,
          errorMessage: 'Cần tạo ít nhất một commit và thêm remote bằng git remote add origin <url>.'
        },
        {
          id: 'career-06-t2',
          label: 'Đẩy và kéo thay đổi',
          type: 'cli-state-check',
          pushed: true,
          pulled: true,
          errorMessage: 'Hãy chạy cả git push và git pull sau khi kết nối remote origin.'
        }
      ],
      hints: [
        'Sau commit, chạy git remote add origin https://github.com/ten-ban/portfolio.git.',
        'Mô phỏng đồng bộ bằng cách chạy git push rồi git pull.'
      ],
      solution: 'git init\ngit add README.md\ngit commit -m "Hoàn thiện hồ sơ"\ngit remote add origin https://github.com/ban/portfolio.git\ngit push\ngit pull',
      glossaryTerms: [
        { term: 'remote repository', vi: 'Kho từ xa', desc: 'Bản kho Git ở một máy chủ dùng để chia sẻ và đồng bộ code.' },
        { term: 'origin', vi: 'Tên remote mặc định', desc: 'Tên thường dùng cho kho Git từ xa chính.' },
        { term: 'git push', vi: 'Đẩy code', desc: 'Gửi commit từ máy làm việc lên remote.' },
        { term: 'git pull', vi: 'Kéo code', desc: 'Lấy và tích hợp thay đổi mới từ remote.' }
      ],
      englishReading: [
        { phrase: 'remote repository', explanation: 'Kho mã nguồn được lưu trên máy chủ từ xa.' },
        { phrase: 'push and pull', explanation: 'Gửi thay đổi lên remote và lấy thay đổi từ remote về.' }
      ]
    }
  ];
  window.MamCode.registerLessons('career', lessons);
})();
