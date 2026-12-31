/* =========================================================
   LinguaFlow Anti-Cheat & Exam Integrity Monitor — js/anticheat.js
   Author: SV3 Lê Thiên An (Admin Security) + SV1/SV2 Integration
   Detects 4 suspicious behaviors during exams/quizzes:
   1. tab_switch    : Thoát trang / chuyển tab khi đang làm bài
   2. fast_accuracy : Chọn đúng quá nhiều câu trong thời gian cực ngắn
   3. fast_typing   : Tốc độ gõ phím quá nhanh, đều bất thường (>110 WPM)
   4. copy_paste    : Hành động Copy / Paste nội dung vào bài làm
   Severity levels: low (Nhẹ) | medium (Trung bình) | high (Nghiêm trọng)
   Automatically links alerts to the class Teacher & Admin dashboard.
   ========================================================= */

(function () {
  const STORAGE_KEY = 'lf_anticheat_logs_v1';

  const CLASS_TEACHER_MAP = {
    LOP01: { teacherId: 'gv-01', teacherName: 'GV. Lê Đình Đức' },
    LOP02: { teacherId: 'gv-02', teacherName: 'GV. Nguyễn Hoàng Minh' },
    LOP03: { teacherId: 'gv-03', teacherName: 'GV. Lê Phương Thảo' },
    LOP04: { teacherId: 'gv-04', teacherName: 'GV. Phạm Đức Thành' },
    LOP05: { teacherId: 'gv-05', teacherName: 'GV. Đặng Ngọc Hân' }
  };

  const TYPE_META = {
    tab_switch: { label: 'Thoát trang / Chuyển tab', icon: '🪟' },
    fast_accuracy: { label: 'Chọn đúng quá nhanh', icon: '⚡' },
    fast_typing: { label: 'Tốc độ gõ bất thường', icon: '⌨️' },
    copy_paste: { label: 'Hành động Copy / Paste', icon: '📋' }
  };

  const SEVERITY_META = {
    low: { label: 'Mức 1 • Nhẹ', badge: 'badge-muted', color: '#64748B' },
    medium: { label: 'Mức 2 • Trung bình', badge: 'badge-gold', color: '#F59E0B' },
    high: { label: 'Mức 3 • Nghiêm trọng', badge: 'badge-coral', color: '#F43F5E' }
  };

  const DEFAULT_LOGS = [
    {
      id: 'ac-001',
      studentId: 'sv-004',
      studentName: 'Phạm Hữu Cường',
      studentEmail: 'cuong.pham004@sv.linguaflow.edu.vn',
      classCode: 'LOP01',
      teacherId: 'gv-01',
      teacherName: 'GV. Lê Đình Đức',
      type: 'fast_accuracy',
      severity: 'high',
      examTitle: 'Quiz Đọc 1: Biển báo & Từ vựng Cốt lõi (A1-A2)',
      detail: 'Chọn đúng 9/10 câu (90%) chỉ trong 14 giây (trung bình 1.4 giây/câu).',
      status: 'notified_teacher',
      createdAt: '2026-12-31T13:45:00.000Z'
    },
    {
      id: 'ac-002',
      studentId: 'sv-002',
      studentName: 'Lý Hoàng Quang',
      studentEmail: 'quang.ly002@sv.linguaflow.edu.vn',
      classCode: 'LOP01',
      teacherId: 'gv-01',
      teacherName: 'GV. Lê Đình Đức',
      type: 'copy_paste',
      severity: 'medium',
      examTitle: 'Đề 1 Writing: Viết Email Mời Bạn Ôn Tiếng Anh',
      detail: 'Phát hiện hành động dán (Paste) 112 từ trực tiếp vào khung soạn thảo Writing.',
      status: 'notified_teacher',
      createdAt: '2026-12-31T14:02:00.000Z'
    },
    {
      id: 'ac-003',
      studentId: 'sv-005',
      studentName: 'Lê Minh Khánh',
      studentEmail: 'khanh.le005@sv.linguaflow.edu.vn',
      classCode: 'LOP01',
      teacherId: 'gv-01',
      teacherName: 'GV. Lê Đình Đức',
      type: 'tab_switch',
      severity: 'low',
      examTitle: 'Đề 1 Listening: Đăng ký Thẻ Thư viện',
      detail: 'Rời khỏi tab làm bài 1 lần trong khi đồng hồ bài thi đang chạy.',
      status: 'new',
      createdAt: '2026-12-31T14:15:00.000Z'
    },
    {
      id: 'ac-004',
      studentId: 'sv-055',
      studentName: 'Trần Ngọc Minh',
      studentEmail: 'minh.tran055@sv.linguaflow.edu.vn',
      classCode: 'LOP02',
      teacherId: 'gv-02',
      teacherName: 'GV. Nguyễn Hoàng Minh',
      type: 'fast_typing',
      severity: 'medium',
      examTitle: 'Đề 3 Writing: Email Xin Phép Nghỉ Học (B1)',
      detail: 'Tốc độ nhập văn bản đạt 148 WPM liên tục không có khoảng dừng tự nhiên.',
      status: 'notified_teacher',
      createdAt: '2026-12-31T12:20:00.000Z'
    },
    {
      id: 'ac-005',
      studentId: 'sv-110',
      studentName: 'Nguyễn Gia Bảo',
      studentEmail: 'bao.nguyen110@sv.linguaflow.edu.vn',
      classCode: 'LOP03',
      teacherId: 'gv-03',
      teacherName: 'GV. Lê Phương Thảo',
      type: 'tab_switch',
      severity: 'high',
      examTitle: 'Quiz Viết 3: Lỗi Dịch Từ Tiếng Việt (B1)',
      detail: 'Thoát trang / chuyển cửa sổ 4 lần liên tiếp trong vòng 2 phút làm bài.',
      status: 'notified_teacher',
      createdAt: '2026-12-31T11:10:00.000Z'
    },
    {
      id: 'ac-006',
      studentId: 'sv-160',
      studentName: 'Vũ Thùy Trang',
      studentEmail: 'trang.vu160@sv.linguaflow.edu.vn',
      classCode: 'LOP04',
      teacherId: 'gv-04',
      teacherName: 'GV. Phạm Đức Thành',
      type: 'copy_paste',
      severity: 'high',
      examTitle: 'Đề 5 Writing: Cover Letter Frontend Intern (B2)',
      detail: 'Phát hiện 2 lần Copy/Paste đoạn dài (>160 từ) kết hợp chuyển tab.',
      status: 'resolved',
      createdAt: '2026-12-30T19:40:00.000Z'
    }
  ];

  function getLogs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {}
    const seed = JSON.parse(JSON.stringify(DEFAULT_LOGS));
    saveLogs(seed);
    return seed;
  }

  function saveLogs(logs) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
    } catch (_) {}
  }

  function resolveTeacher(classCode) {
    const code = String(classCode || '').toUpperCase();
    if (CLASS_TEACHER_MAP[code]) return CLASS_TEACHER_MAP[code];
    return { teacherId: 'gv-01', teacherName: 'Chưa gắn lớp (Kho Tự do)' };
  }

  function recordEvent({ user, type, severity, examTitle, detail }) {
    const u = user || (window.LinguaFlowApp && window.LinguaFlowApp.getActiveUser('student')) || {};
    const cls = u.classCode || 'Tự do';
    const teacher = resolveTeacher(cls);
    const autoNotify = severity === 'high' || severity === 'medium';

    const entry = {
      id: 'ac-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      studentId: u.id || 'sv-guest',
      studentName: u.name || 'Học viên',
      studentEmail: u.email || 'student@linguaflow.edu.vn',
      classCode: cls,
      teacherId: teacher.teacherId,
      teacherName: teacher.teacherName,
      type: TYPE_META[type] ? type : 'tab_switch',
      severity: SEVERITY_META[severity] ? severity : 'medium',
      examTitle: examTitle || 'Bài luyện tập LinguaFlow',
      detail: detail || 'Phát hiện hành vi bất thường trong lúc làm bài.',
      status: autoNotify ? 'notified_teacher' : 'new',
      createdAt: new Date().toISOString()
    };

    const logs = getLogs();
    logs.unshift(entry);
    saveLogs(logs);

    if (window.LinguaFlowAPI && typeof window.LinguaFlowAPI.post === 'function') {
      window.LinguaFlowAPI.post('antiCheatLogs', entry).catch(() => {});
    }

    window.dispatchEvent(new CustomEvent('lf:anticheat-logged', { detail: entry }));
    return entry;
  }

  function updateLogStatus(id, nextStatus) {
    const logs = getLogs();
    const target = logs.find(l => String(l.id) === String(id));
    if (!target) return null;
    target.status = nextStatus;
    saveLogs(logs);
    if (window.LinguaFlowAPI && typeof window.LinguaFlowAPI.patch === 'function') {
      window.LinguaFlowAPI.patch('antiCheatLogs', id, { status: nextStatus }).catch(() => {});
    }
    return target;
  }

  /**
   * Gắn bộ giám sát thời gian thực cho màn hình đang làm bài (Quiz / Listening / Reading / Speaking / Writing).
   * Trả về hàm cleanup() để gỡ listener khi rời bài làm.
   */
  function startExamMonitor({ user, examTitle, textareaEl }) {
    let tabSwitchCount = 0;
    let pasteCount = 0;
    let fastTypingWarned = false;
    let windowStart = 0;
    let charsInWindow = 0;

    function notifyStudent(msg, level) {
      if (window.LinguaFlowApp && typeof window.LinguaFlowApp.toast === 'function') {
        window.LinguaFlowApp.toast(msg, level === 'high' ? 'error' : 'warning');
      }
    }

    // 1. Phát hiện thoát trang / chuyển tab khi đang làm bài
    const onVisibility = () => {
      if (!document.hidden) return;
      tabSwitchCount += 1;
      const severity = tabSwitchCount >= 3 ? 'high' : (tabSwitchCount === 2 ? 'medium' : 'low');
      recordEvent({
        user,
        type: 'tab_switch',
        severity,
        examTitle,
        detail: `Học viên rời tab làm bài lần thứ ${tabSwitchCount} khi đồng hồ vẫn đang chạy.`
      });
      notifyStudent(`⚠️ Cảnh báo mức ${severity === 'high' ? '3 (Nghiêm trọng)' : severity === 'medium' ? '2 (Trung bình)' : '1 (Nhẹ)'}: Đã ghi nhận thoát trang lần ${tabSwitchCount} và báo về hệ thống!`, severity);
    };
    document.addEventListener('visibilitychange', onVisibility);

    // 2 & 3. Phát hiện Copy/Paste & Tốc độ gõ phím quá nhanh/mượt bất thường
    let onPaste = null;
    let onCopy = null;
    let onInput = null;
    let prevLen = textareaEl ? textareaEl.value.length : 0;

    if (textareaEl) {
      onPaste = (e) => {
        pasteCount += 1;
        const pasted = (e.clipboardData && e.clipboardData.getData('text')) || '';
        const wordCount = pasted.trim() ? pasted.trim().split(/\s+/).length : 0;
        const severity = (pasteCount >= 2 || wordCount >= 40) ? 'high' : 'medium';
        recordEvent({
          user,
          type: 'copy_paste',
          severity,
          examTitle,
          detail: `Phát hiện dán (Paste) ${wordCount || 'một đoạn'} từ vào khung làm bài (lần ${pasteCount}).`
        });
        notifyStudent(`⚠️ Đã ghi nhận hành động Paste (${wordCount} từ) — Cảnh báo đã gửi tới Admin & Giảng viên!`, severity);
      };

      onCopy = () => {
        recordEvent({
          user,
          type: 'copy_paste',
          severity: 'low',
          examTitle,
          detail: 'Phát hiện thao tác Copy nội dung trong lúc làm bài.'
        });
      };

      onInput = () => {
        const now = Date.now();
        const curLen = textareaEl.value.length;
        const delta = curLen - prevLen;
        prevLen = curLen;
        if (delta <= 0) return;

        if (!windowStart || now - windowStart > 6000) {
          windowStart = now;
          charsInWindow = delta;
        } else {
          charsInWindow += delta;
        }

        const elapsedMin = Math.max(0.05, (now - windowStart) / 60000);
        const estWpm = Math.round((charsInWindow / 5) / elapsedMin);
        if (!fastTypingWarned && charsInWindow >= 90 && estWpm >= 115) {
          fastTypingWarned = true;
          const severity = estWpm >= 150 ? 'high' : 'medium';
          recordEvent({
            user,
            type: 'fast_typing',
            severity,
            examTitle,
            detail: `Tốc độ nhập đạt ~${estWpm} WPM liên tục quá nhanh và mượt bất thường.`
          });
          notifyStudent(`⚠️ Phát hiện tốc độ gõ bất thường (~${estWpm} WPM). Đã ghi nhật ký giám sát!`, severity);
        }
      };

      textareaEl.addEventListener('paste', onPaste);
      textareaEl.addEventListener('copy', onCopy);
      textareaEl.addEventListener('input', onInput);
    }

    return function cleanup() {
      document.removeEventListener('visibilitychange', onVisibility);
      if (textareaEl) {
        if (onPaste) textareaEl.removeEventListener('paste', onPaste);
        if (onCopy) textareaEl.removeEventListener('copy', onCopy);
        if (onInput) textareaEl.removeEventListener('input', onInput);
      }
    };
  }

  /**
   * 4. Kiểm tra chọn đúng quá nhiều câu chỉ trong thời gian ngắn khi nộp bài trắc nghiệm.
   */
  function checkFastAccuracy({ user, examTitle, correct, total, elapsedSec }) {
    if (!total || total < 4) return null;
    const pct = Math.round((correct / total) * 100);
    const secPerQ = elapsedSec / total;
    if (pct >= 80 && secPerQ < 2.5) {
      const severity = (pct >= 90 && secPerQ < 1.8) ? 'high' : 'medium';
      const entry = recordEvent({
        user,
        type: 'fast_accuracy',
        severity,
        examTitle,
        detail: `Chọn đúng ${correct}/${total} câu (${pct}%) chỉ trong ${elapsedSec} giây (~${secPerQ.toFixed(1)}s/câu).`
      });
      if (window.LinguaFlowApp && typeof window.LinguaFlowApp.toast === 'function') {
        window.LinguaFlowApp.toast(`⚠️ Cảnh báo Anti-Cheat: Hoàn thành đúng ${pct}% chỉ trong ${elapsedSec}s — Đã báo Giảng viên & Admin!`, 'error');
      }
      return entry;
    }
    return null;
  }

  window.LinguaFlowAntiCheat = {
    TYPE_META,
    SEVERITY_META,
    CLASS_TEACHER_MAP,
    DEFAULT_LOGS,
    getLogs,
    saveLogs,
    recordEvent,
    updateLogStatus,
    startExamMonitor,
    checkFastAccuracy
  };
})();
