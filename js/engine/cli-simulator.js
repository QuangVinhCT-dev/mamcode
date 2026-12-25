/* Terminal và Git giả lập trong bộ nhớ cho bài Công cụ nghề nghiệp */
(function () {
  var MC = window.MamCode;

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function normalizePath(path, cwd) {
    var input = String(path || '.').replace(/\\/g, '/');
    var parts, stack = [], i;
    if (input.charAt(0) !== '/') input = (cwd || '/') + '/' + input;
    parts = input.split('/');
    for (i = 0; i < parts.length; i += 1) {
      if (!parts[i] || parts[i] === '.') continue;
      if (parts[i] === '..') {
        if (stack.length) stack.pop();
      } else {
        stack.push(parts[i]);
      }
    }
    return '/' + stack.join('/');
  }

  function parentPath(path) { var index = path.lastIndexOf('/'); return index <= 0 ? '/' : path.slice(0, index); }
  function baseName(path) { return path.slice(path.lastIndexOf('/') + 1); }
  function contains(list, value) { return list.indexOf(value) !== -1; }
  function addUnique(list, value) { if (!contains(list, value)) list.push(value); }

  function makeGitState(initialGit) {
    var git = {
      initialized: false, stagedFiles: [], trackedFiles: [], commits: [], branches: [],
      branchHeads: {}, currentBranch: '', remotes: {}, pushed: false, pulled: false
    };
    var key;
    if (initialGit) {
      for (key in initialGit) {
        if (Object.prototype.hasOwnProperty.call(initialGit, key) &&
            Object.prototype.hasOwnProperty.call(git, key)) git[key] = clone(initialGit[key]);
      }
    }
    return git;
  }

  function createSession(initialState) {
    var input = initialState || {};
    var state = {
      cwd: normalizePath(input.cwd || '/workspace', '/'),
      directories: ['/'],
      files: {},
      git: makeGitState(input.git)
    };
    var i, path, keys;
    addUnique(state.directories, '/workspace');
    if (input.directories && input.directories.length) {
      for (i = 0; i < input.directories.length; i += 1) {
        addUnique(state.directories, normalizePath(input.directories[i], state.cwd));
      }
    }
    addUnique(state.directories, state.cwd);
    if (input.files) {
      keys = Object.keys(input.files);
      for (i = 0; i < keys.length; i += 1) {
        path = normalizePath(keys[i], state.cwd);
        state.files[path] = String(input.files[keys[i]]);
      }
    }
    return { state: state, history: [] };
  }

  function pathExistsAsDirectory(state, path) { return contains(state.directories, path); }

  function listDirectory(state, path, showHidden) {
    var names = [], i, filePaths = Object.keys(state.files), child;
    for (i = 0; i < state.directories.length; i += 1) {
      if (state.directories[i] !== path && parentPath(state.directories[i]) === path) {
        child = baseName(state.directories[i]);
        if (showHidden || child.charAt(0) !== '.') addUnique(names, child + '/');
      }
    }
    for (i = 0; i < filePaths.length; i += 1) {
      if (parentPath(filePaths[i]) === path) {
        child = baseName(filePaths[i]);
        if (showHidden || child.charAt(0) !== '.') addUnique(names, child);
      }
    }
    names.sort();
    if (showHidden) names.unshift('..', '.');
    return names;
  }

  function gitError(session) { return session.state.git.initialized ? '' : 'fatal: not a git repository (hoặc thư mục cha): .git'; }

  function gitAdd(session, state, args) {
    var git = state.git, targets = args, files = Object.keys(state.files), i, path;
    if (gitError(session)) return { error: gitError(session) };
    if (!targets.length) return { error: 'Hãy chỉ định tệp cần thêm, ví dụ: git add README.md' };
    if (targets.length === 1 && targets[0] === '.') {
      for (i = 0; i < files.length; i += 1) {
        if (files[i] === state.cwd || files[i].indexOf(state.cwd + '/') === 0) {
          addUnique(git.stagedFiles, files[i]);
          addUnique(git.trackedFiles, files[i]);
        }
      }
      if (!git.stagedFiles.length) return { error: 'Không có tệp nào để thêm vào staging area.' };
      return { output: 'Đã thêm các tệp trong thư mục hiện tại vào staging area.' };
    }
    for (i = 0; i < targets.length; i += 1) {
      path = normalizePath(targets[i], state.cwd);
      if (!Object.prototype.hasOwnProperty.call(state.files, path)) {
        return { error: "fatal: pathspec '" + targets[i] + "' không khớp tệp nào." };
      }
      addUnique(git.stagedFiles, path);
      addUnique(git.trackedFiles, path);
    }
    return { output: 'Đã thêm vào staging area: ' + targets.join(', ') };
  }

  function runGit(session, args, raw) {
    var state = session.state, git = state.git, action = args[0] || '';
    var name, commitMatch, message, remote, files, i, lines;
    if (action === 'init') {
      if (!git.initialized) {
        git.initialized = true;
        git.branches = ['main'];
        git.branchHeads = { main: 0 };
        git.currentBranch = 'main';
        addUnique(state.directories, normalizePath('.git', state.cwd));
      }
      return { output: 'Đã khởi tạo kho Git trong ' + state.cwd + '/.git' };
    }
    if (action === 'status') {
      if (gitError(session)) return { error: gitError(session) };
      lines = ['On branch ' + git.currentBranch];
      if (git.stagedFiles.length) {
        lines.push('', 'Changes to be committed:');
        for (i = 0; i < git.stagedFiles.length; i += 1) {
          lines.push('  new file: ' + git.stagedFiles[i].slice(state.cwd.length + 1));
        }
      } else {
        lines.push('', 'Không có thay đổi nào trong staging area.');
      }
      files = Object.keys(state.files);
      for (i = 0; i < files.length; i += 1) {
        if (files[i].indexOf(state.cwd + '/') === 0 && !contains(git.trackedFiles, files[i])) {
          lines.push('Untracked file: ' + files[i].slice(state.cwd.length + 1));
        }
      }
      return { output: lines.join('\n') };
    }
    if (action === 'add') return gitAdd(session, state, args.slice(1));
    if (action === 'commit') {
      if (gitError(session)) return { error: gitError(session) };
      commitMatch = raw.match(/^git\s+commit\s+-m\s+(?:"([^"]*)"|'([^']*)')\s*$/);
      if (!commitMatch) return { error: 'Cú pháp: git commit -m "mô tả thay đổi"' };
      message = commitMatch[1] !== undefined ? commitMatch[1] : commitMatch[2];
      if (!message) return { error: 'Thông điệp commit không được để trống.' };
      if (!git.stagedFiles.length) return { error: 'Không có tệp trong staging area để commit.' };
      files = git.stagedFiles.slice();
      git.commits.push({
        hash: ('0000' + (git.commits.length + 1)).slice(-4),
        message: message,
        branch: git.currentBranch,
        files: files
      });
      git.branchHeads[git.currentBranch] = git.commits.length;
      git.stagedFiles = [];
      return { output: '[' + git.currentBranch + ' ' + git.commits[git.commits.length - 1].hash + '] ' + message };
    }
    if (action === 'branch') {
      if (gitError(session)) return { error: gitError(session) };
      name = args[1];
      if (!name) {
        return {
          output: git.branches.map(function (branch) {
            return (branch === git.currentBranch ? '* ' : '  ') + branch;
          }).join('\n')
        };
      }
      if (contains(git.branches, name)) return { error: "fatal: nhánh '" + name + "' đã tồn tại." };
      git.branches.push(name);
      git.branchHeads[name] = git.branchHeads[git.currentBranch] || 0;
      return { output: "Đã tạo nhánh '" + name + "'." };
    }
    if (action === 'checkout' || action === 'switch') {
      if (gitError(session)) return { error: gitError(session) };
      if ((args[1] === '-b' || (action === 'switch' && args[1] === '-c')) && args[2]) {
        name = args[2];
        if (contains(git.branches, name)) return { error: "fatal: nhánh '" + name + "' đã tồn tại." };
        git.branches.push(name);
        git.branchHeads[name] = git.branchHeads[git.currentBranch] || 0;
        git.currentBranch = name;
        return { output: "Đã chuyển sang nhánh mới '" + name + "'." };
      }
      name = args[1];
      if (!contains(git.branches, name)) return { error: "error: không tìm thấy nhánh '" + (name || '') + "'." };
      git.currentBranch = name;
      return { output: "Đã chuyển sang nhánh '" + name + "'." };
    }
    if (action === 'log') {
      if (gitError(session)) return { error: gitError(session) };
      if (!git.commits.length) return { error: 'fatal: chưa có commit nào.' };
      return {
        output: git.commits.slice().reverse().map(function (commit) {
          return 'commit ' + commit.hash + ' (' + commit.branch + ')\n    ' + commit.message;
        }).join('\n\n')
      };
    }
    if (action === 'remote') {
      if (gitError(session)) return { error: gitError(session) };
      if (args[1] !== 'add' || !args[2] || !args[3]) {
        return { error: 'Cú pháp: git remote add origin <url>' };
      }
      if (git.remotes[args[2]]) return { error: "error: remote '" + args[2] + "' đã tồn tại." };
      git.remotes[args[2]] = args[3];
      return { output: "Đã thêm remote '" + args[2] + "'." };
    }
    if (action === 'push' || action === 'pull') {
      if (gitError(session)) return { error: gitError(session) };
      remote = args[1] || 'origin';
      if (!git.remotes[remote]) return { error: "fatal: remote '" + remote + "' chưa được cấu hình." };
      if (action === 'push') {
        if (!git.commits.length) return { error: 'error: cần có ít nhất một commit trước khi push.' };
        git.pushed = true;
        return { output: "Đã push nhánh '" + git.currentBranch + "' lên " + remote + '.' };
      }
      git.pulled = true;
      return { output: "Đã pull thay đổi từ " + remote + ' vào nhánh ' + git.currentBranch + '.' };
    }
    return { error: "git: lệnh con chưa được hỗ trợ: " + action };
  }

  function execute(session, command) {
    var state = session.state, raw = command.trim(), args = raw.split(/\s+/), action = args[0];
    var target, path, i, showHidden, targets, lines;
    if (action === 'pwd' && args.length === 1) return { output: state.cwd };
    if (action === 'ls') {
      showHidden = args[1] === '-a';
      target = args[showHidden ? 2 : 1] || '.';
      path = normalizePath(target, state.cwd);
      if (!pathExistsAsDirectory(state, path)) return { error: "ls: không tìm thấy thư mục '" + target + "'." };
      return { output: listDirectory(state, path, showHidden).join('  ') };
    }
    if (action === 'cd') {
      target = args[1] || '/workspace';
      path = normalizePath(target, state.cwd);
      if (!pathExistsAsDirectory(state, path)) return { error: "cd: không tìm thấy thư mục '" + target + "'." };
      state.cwd = path;
      return { output: '' };
    }
    if (action === 'mkdir') {
      targets = args.slice(1);
      if (targets[0] === '-p') targets.shift();
      if (!targets.length) return { error: 'Cú pháp: mkdir <tên_thư_mục>' };
      for (i = 0; i < targets.length; i += 1) {
        path = normalizePath(targets[i], state.cwd);
        if (pathExistsAsDirectory(state, path)) return { error: "mkdir: thư mục '" + targets[i] + "' đã tồn tại." };
        if (!pathExistsAsDirectory(state, parentPath(path))) {
          return { error: "mkdir: thư mục cha của '" + targets[i] + "' không tồn tại." };
        }
        state.directories.push(path);
      }
      return { output: 'Đã tạo thư mục: ' + targets.join(', ') };
    }
    if (action === 'touch') {
      targets = args.slice(1);
      if (!targets.length) return { error: 'Cú pháp: touch <tên_tệp>' };
      for (i = 0; i < targets.length; i += 1) {
        path = normalizePath(targets[i], state.cwd);
        if (!pathExistsAsDirectory(state, parentPath(path))) {
          return { error: "touch: thư mục cha của '" + targets[i] + "' không tồn tại." };
        }
        if (!Object.prototype.hasOwnProperty.call(state.files, path)) state.files[path] = '';
      }
      return { output: 'Đã tạo/cập nhật thời gian tệp: ' + targets.join(', ') };
    }
    if (action === 'cat') {
      targets = args.slice(1);
      if (!targets.length) return { error: 'Cú pháp: cat <tên_tệp>' };
      lines = [];
      for (i = 0; i < targets.length; i += 1) {
        path = normalizePath(targets[i], state.cwd);
        if (!Object.prototype.hasOwnProperty.call(state.files, path)) {
          return { error: "cat: không tìm thấy tệp '" + targets[i] + "'." };
        }
        lines.push(state.files[path]);
      }
      return { output: lines.join('\n') };
    }
    if (action === 'clear') return { output: '' };
    if (action === 'help') {
      return {
        output: 'Lệnh: pwd, ls [-a], cd, mkdir, touch, cat, clear, help\n' +
          'Git: git init, status, add, commit -m, branch, checkout -b, switch -c, log, remote add, push, pull'
      };
    }
    if (action === 'git') return runGit(session, args.slice(1), raw);
    return { error: "Lệnh chưa được hỗ trợ: '" + raw + "'. Gõ help để xem danh sách lệnh." };
  }

  function runCommand(session, rawCommand) {
    var command = String(rawCommand == null ? '' : rawCommand).trim();
    var result;
    if (!session || !session.state) {
      return { output: '', error: 'Phiên terminal không hợp lệ.', state: null };
    }
    if (!command) return { output: '', error: null, state: session.state };
    session.history.push(command);
    result = execute(session, command);
    return {
      output: result.output || '',
      error: result.error || null,
      state: session.state
    };
  }

  function asArray(value) { return Array.isArray(value) ? value : (value == null ? [] : [value]); }

  function checkState(state, check) {
    var git = state.git, i, path, anyRemote = Object.keys(git.remotes).length > 0, checks = [], suffix;
    if (check.cwdEndsWith !== undefined) {
      suffix = normalizePath(check.cwdEndsWith, '/').replace(/\/$/, '');
      checks.push(state.cwd === suffix || state.cwd.slice(-suffix.length) === suffix);
    }
    asArray(check.dirsExist).forEach(function (dir) {
      checks.push(pathExistsAsDirectory(state, normalizePath(dir, state.cwd)));
    });
    asArray(check.filesExist).forEach(function (file) {
      checks.push(Object.prototype.hasOwnProperty.call(state.files, normalizePath(file, state.cwd)));
    });
    if (check.gitInitialized !== undefined) checks.push(git.initialized === Boolean(check.gitInitialized));
    if (check.hasStagedFile !== undefined) {
      if (typeof check.hasStagedFile === 'string') {
        path = normalizePath(check.hasStagedFile, state.cwd);
        checks.push(contains(git.stagedFiles, path));
      } else {
        checks.push(Boolean(git.stagedFiles.length) === Boolean(check.hasStagedFile));
      }
    }
    if (check.minCommits !== undefined) checks.push(git.commits.length >= check.minCommits);
    if (check.currentBranch !== undefined) checks.push(git.currentBranch === check.currentBranch);
    if (check.hasRemote !== undefined) {
      checks.push(typeof check.hasRemote === 'string'
        ? Boolean(git.remotes[check.hasRemote])
        : anyRemote === Boolean(check.hasRemote));
    }
    if (check.pushed !== undefined) checks.push(git.pushed === Boolean(check.pushed));
    if (check.pulled !== undefined) checks.push(git.pulled === Boolean(check.pulled));
    for (i = 0; i < checks.length; i += 1) {
      if (!checks[i]) return false;
    }
    return true;
  }

  function grade(lesson, code) {
    var session = createSession(lesson.initialState), commands = String(code || '').split(/\r\n|\r|\n/);
    var i, command, tests = lesson.tests || [], results = [], passed;
    for (i = 0; i < commands.length; i += 1) {
      command = commands[i].trim();
      if (!command || command.charAt(0) === '#') continue;
      runCommand(session, command);
    }
    for (i = 0; i < tests.length; i += 1) {
      var test = tests[i];
      passed = false;
      if (test.type === 'cli-history-includes') {
        if (test.command !== undefined) {
          passed = contains(session.history, String(test.command).trim());
        }
        if (!passed && test.pattern) {
          try {
            passed = session.history.some(function (entry) {
              return new RegExp(test.pattern).test(entry);
            });
          } catch (err) {
            passed = false;
          }
        }
      } else if (test.type === 'cli-state-check') {
        passed = checkState(session.state, test);
      }
      results.push({
        id: test.id,
        label: test.label || test.id || 'Kiểm tra CLI',
        passed: passed,
        errorMessage: passed ? '' : (test.errorMessage || 'Trạng thái terminal chưa đáp ứng yêu cầu.')
      });
    }
    return {
      passed: results.length > 0 && results.every(function (item) { return item.passed; }),
      results: results,
      state: session.state,
      history: session.history
    };
  }

  MC.cliSimulator = {
    createSession: createSession,
    runCommand: runCommand,
    grade: grade
  };
})();
