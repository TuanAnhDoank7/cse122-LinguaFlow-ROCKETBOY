/* =========================================================
   LinguaFlow Core Runtime — js/app.js
   Author: SV1 Đoàn Văn Tuấn Anh
   Handles: Theme (Light/Dark), Auth Session, Apple Reveal,
   Store (db.json + localStorage), Effort Stars Anti-Cheat,
   and Unified Sidebar/Topbar Shell.
   ========================================================= */

(function () {
  const CFG = window.LINGUAFLOW_CONFIG || {
    DEMO_MODE: true,
    STORAGE_KEYS: { THEME: 'lf_theme', SESSION: 'lf_session', DATA: 'lf_store_v1' },
    ROLE_HOME: { student: 'student-dashboard.html', teacher: 'teacher-dashboard.html', admin: 'admin-dashboard.html' }
  };

  const DEFAULT_DB = {
    meta: { project: 'LinguaFlow', curriculum: 'CEFR (A1–C1) • Oxford 3000™ & Cambridge English', classCode: 'LF-67TTNT1' },
    users: [
      { id: 'u-sv1', name: 'Đoàn Văn Tuấn Anh', email: 'student@linguaflow.edu.vn', password: '123', role: 'student', classCode: 'LF-67TTNT1', level: 'B1', stars: 216, weeklyStars: 51, streak: 12, streakShields: 2, status: 'active', lastActive: 'Hôm nay' },
      { id: 'u-sv2', name: 'Nguyễn Minh Thư', email: 'minhthu@linguaflow.edu.vn', password: '123', role: 'student', classCode: 'LF-67TTNT1', level: 'B2', stars: 284, weeklyStars: 62, streak: 19, streakShields: 3, status: 'active', lastActive: 'Hôm nay' },
      { id: 'u-sv3', name: 'Lê Hoàng Nam', email: 'hoangnam@linguaflow.edu.vn', password: '123', role: 'student', classCode: null, level: 'B1', stars: 241, weeklyStars: 58, streak: 15, streakShields: 1, status: 'active', lastActive: 'Hôm qua' },
      { id: 'u-gv1', name: 'GV. Trần Thị Bích', email: 'teacher@linguaflow.edu.vn', password: '123', role: 'teacher', classCode: 'LF-67TTNT1', level: 'C2', stars: 0, weeklyStars: 0, streak: 18, status: 'active', lastActive: 'Hôm nay' },
      { id: 'u-ad1', name: 'Quản trị viên Hệ thống', email: 'admin@linguaflow.edu.vn', password: '123', role: 'admin', classCode: 'ALL', level: 'C2', stars: 0, weeklyStars: 0, streak: 0, status: 'active', lastActive: 'Hôm nay' }
    ],
    topics: [
      { id: 't1', title: 'Công việc & Phỏng vấn IT', level: 'B1', source: 'Oxford 3000™', wordCount: 24, progress: 88 },
      { id: 't2', title: 'Giao tiếp Sân bay & Du lịch', level: 'A2', source: 'Oxford 3000™', wordCount: 20, progress: 75 },
      { id: 't3', title: 'Thuyết trình Học thuật', level: 'B2', source: 'Cambridge English', wordCount: 18, progress: 52 },
      { id: 't4', title: 'Công nghệ & Trí tuệ nhân tạo', level: 'B2', source: 'Oxford 3000™', wordCount: 22, progress: 64 }
    ],
    flashcards: [
      { id: 'fc1', topicId: 't1', word: 'accomplish', ipa: '/əˈkʌmplɪʃ/', pos: 'verb', meaning: 'hoàn thành, đạt được mục tiêu', example: 'We accomplished the sprint goals ahead of schedule.', level: 'B1', source: 'Oxford 3000™' },
      { id: 'fc2', topicId: 't1', word: 'collaborate', ipa: '/kəˈlæbəreɪt/', pos: 'verb', meaning: 'cộng tác, phối hợp nhóm', example: 'Frontend and backend teams collaborate daily.', level: 'B2', source: 'Oxford 3000™' },
      { id: 'fc3', topicId: 't1', word: 'architecture', ipa: '/ˈɑːrkɪtektʃər/', pos: 'noun', meaning: 'kiến trúc hệ thống', example: 'I walked through the project architecture with confidence.', level: 'B2', source: 'Oxford 3000™' },
      { id: 'fc4', topicId: 't2', word: 'itinerary', ipa: '/aɪˈtɪnəreri/', pos: 'noun', meaning: 'lịch trình chuyến đi', example: 'Please check your flight itinerary before boarding.', level: 'B1', source: 'Cambridge English' },
      { id: 'fc5', topicId: 't2', word: 'boarding pass', ipa: '/ˈbɔːrdɪŋ pæs/', pos: 'noun', meaning: 'thẻ lên máy bay', example: 'May I see your passport and boarding pass, please?', level: 'A2', source: 'Oxford 3000™' }
    ],
    listeningLessons: [
      {
        id: 'ls1',
        title: 'Bài 3: Đoạn hội thoại ở Sân bay — Nghe nối âm',
        level: 'B1',
        source: 'Cambridge English Listening',
        duration: '02:15',
        transcript: [
          { time: '00:00', speaker: 'Staff', en: 'Good morning! May I see your passport and ticket, please?', vi: 'Chào buổi sáng! Tôi có thể xem hộ chiếu và vé của bạn được không?' },
          { time: '00:08', speaker: 'Traveler', en: 'Sure, here they are. Would it be possible to get a window seat?', vi: 'Chắc chắn rồi, đây ạ. Tôi có thể chọn ghế cạnh cửa sổ không?' },
          { time: '00:16', speaker: 'Staff', en: 'Let me check it out for you. Yes, seat 14A is available.', vi: 'Để tôi kiểm tra giúp bạn. Vâng, ghế 14A vẫn còn trống.' },
          { time: '00:25', speaker: 'Traveler', en: 'That sounds great. Which gate does my flight depart from?', vi: 'Tuyệt quá. Chuyến bay của tôi khởi hành ở cổng nào vậy?' }
        ],
        blanks: [
          { id: 'b1', before: 'May I see your ', answer: 'passport', after: ' and ticket, please?' },
          { id: 'b2', before: 'Would it be possible to get a ', answer: 'window', after: ' seat?' },
          { id: 'b3', before: 'Which ', answer: 'gate', after: ' does my flight depart from?' }
        ]
      }
    ],
    speakingPrompts: [
      {
        id: 'sp1', topic: 'Phỏng vấn IT', level: 'B1',
        sentence: 'I walked through the project architecture with confidence.',
        words: [
          { w: 'I', ipa: '/aɪ/', ok: true },
          { w: 'walked', ipa: '/wɔːkt/', ok: true },
          { w: 'through', ipa: '/θruː/', ok: false, tip: 'Lỗi âm /θ/: Đặt đầu lưỡi nhẹ giữa hai hàm răng rồi thổi luồng hơi.' },
          { w: 'the', ipa: '/ðə/', ok: true },
          { w: 'project', ipa: '/ˈprɒdʒekt/', ok: true },
          { w: 'architecture', ipa: '/ˈɑːrkɪtektʃər/', ok: true },
          { w: 'with', ipa: '/wɪð/', ok: true },
          { w: 'confidence.', ipa: '/ˈkɒnfɪdəns/', ok: true }
        ]
      },
      {
        id: 'sp2', topic: 'Thuyết trình học thuật', level: 'B2',
        sentence: 'Our solution significantly improves student engagement.',
        words: [
          { w: 'Our', ipa: '/ˈaʊər/', ok: true },
          { w: 'solution', ipa: '/səˈluːʃn/', ok: true },
          { w: 'significantly', ipa: '/sɪɡˈnɪfɪkəntli/', ok: false, tip: 'Nhấn trọng âm vào âm tiết thứ 2: sig-NI-fi-cantly.' },
          { w: 'improves', ipa: '/ɪmˈpruːvz/', ok: true },
          { w: 'student', ipa: '/ˈstjuːdnt/', ok: true },
          { w: 'engagement.', ipa: '/ɪnˈɡeɪdʒmənt/', ok: true }
        ]
      }
    ],
    knowledgeBlindSpots: [
      { id: 'bs1', skill: 'Nghe nối âm – Bài 3', score: 42, status: 'weak', detail: 'Sai 7/12 câu nối âm phụ âm–nguyên âm trong Quiz gần nhất', targetUrl: 'student-listening.html', cta: 'Luyện Nghe + Transcript (3 phút)' },
      { id: 'bs2', skill: 'Trọng âm 3 âm tiết (-tion / -sion)', score: 48, status: 'weak', detail: 'Dễ nhầm trọng âm từ dài khi nói', targetUrl: 'student-speaking-ai.html', cta: 'Mở AI Speaking Coach' },
      { id: 'bs3', skill: 'Thì Hiện tại hoàn thành (since / for)', score: 58, status: 'improving', detail: 'Còn nhầm mốc thời gian và khoảng thời gian', targetUrl: 'student-quiz.html', cta: 'Làm Mini-Quiz 3 phút' },
      { id: 'bs4', skill: 'Từ vựng Công việc (Oxford 3000 B1)', score: 88, status: 'mastered', detail: '142 / 160 từ đã thuộc vững', targetUrl: 'student-flashcard.html', cta: 'Ôn Flashcard & Word Shooter' }
    ],
    chatbotInsights: [
      { id: 'ci1', priority: 'high', tag: 'Kỹ năng Nghe • Bài 3', title: '12 SV vướng phần Nghe nối âm (Bài 3)', ratio: '46% cả lớp', suggestion: 'Nên đăng thêm audio tốc độ chậm 0.75x kèm bảng quy tắc nối âm phụ âm–nguyên âm.', count: 12 },
      { id: 'ci2', priority: 'medium', tag: 'Ngữ pháp B1', title: '8 SV hay nhầm Thì Hiện tại hoàn thành & Quá khứ đơn', ratio: '31% cả lớp', suggestion: 'Tạo Mini-Quiz 5 câu đối chiếu since/for và mốc thời gian xác định.', count: 8 },
      { id: 'ci3', priority: 'low', tag: 'Phát âm (IPA)', title: '6 SV ngại phát âm âm /θ/ và /ð/ trước lớp', ratio: '23% cả lớp', suggestion: 'Giao bài luyện tập riêng trên AI Speaking Coach (không chấm điểm công khai).', count: 6 }
    ],
    quizzes: [
      {
        id: 'q1',
        title: 'Quiz Unit 3 — Từ vựng Oxford 3000 & Ngữ pháp B1',
        minSeconds: 15,
        questions: [
          { q: 'I have lived in Hanoi ___ 2022.', options: ['for', 'since', 'during', 'from'], answer: 1 },
          { q: "Which word means 'hoàn thành mục tiêu' (Oxford 3000 B1)?", options: ['accomplish', 'hesitate', 'postpone', 'abandon'], answer: 0 },
          { q: 'May I see your ___ and boarding pass, please?', options: ['salary', 'passport', 'receipt', 'agenda'], answer: 1 },
          { q: "Choose the correct stress for 'architecture':", options: ['ar-CHI-tec-ture', 'AR-chi-tec-ture', 'ar-chi-TEC-ture', 'ar-chi-tec-TURE'], answer: 1 },
          { q: 'She ___ her presentation before the meeting started.', options: ['finishes', 'has finished', 'had finished', 'finishing'], answer: 2 }
        ]
      }
    ],
    submissions: [
      { id: 'sub1', student: 'Đoàn Văn Tuấn Anh', classCode: 'LF-67TTNT1', type: 'Speaking', title: 'Giới thiệu dự án Web CSE122 (90s)', submittedAt: '19/12/2026 20:15', status: 'pending', aiHint: "Phát âm rõ 88%, cần sửa âm /θ/ trong 'through'." },
      { id: 'sub2', student: 'Nguyễn Minh Thư', classCode: 'LF-67TTNT1', type: 'Writing', title: 'Email xin thực tập Frontend (180 từ)', submittedAt: '19/12/2026 19:40', status: 'graded', score: 9.2, aiHint: 'Cấu trúc trang trọng chuẩn Cambridge B2.' }
    ],
    bestScores: {}
  };

  function getStore() {
    try {
      const raw = localStorage.getItem(CFG.STORAGE_KEYS.DATA);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    localStorage.setItem(CFG.STORAGE_KEYS.DATA, JSON.stringify(DEFAULT_DB));
    return JSON.parse(JSON.stringify(DEFAULT_DB));
  }

  function saveStore(data) {
    localStorage.setItem(CFG.STORAGE_KEYS.DATA, JSON.stringify(data));
  }

  /* Theme */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(CFG.STORAGE_KEYS.THEME, theme);
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.textContent = theme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối');
    });
  }

  function initTheme() {
    const saved = localStorage.getItem(CFG.STORAGE_KEYS.THEME) || 'light';
    applyTheme(saved);
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-theme-toggle]');
      if (!btn) return;
      const cur = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
  }

  /* Session */
  function getSession() {
    try {
      const raw = localStorage.getItem(CFG.STORAGE_KEYS.SESSION);
      return raw ? JSON.parse(raw) : null;
    } catch (_) { return null; }
  }

  function setSession(user) {
    localStorage.setItem(CFG.STORAGE_KEYS.SESSION, JSON.stringify(user));
  }

  function logout(isRoot) {
    localStorage.removeItem(CFG.STORAGE_KEYS.SESSION);
    location.href = isRoot ? 'pages/login.html' : 'login.html';
  }

  /* Toast */
  function toast(msg, type = 'teal') {
    let wrap = document.querySelector('.toast-container');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-container';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = 'toast ' + (type === 'gold' ? 'gold' : type === 'error' ? 'error' : '');
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 260);
    }, 3400);
  }

  /* Effort Stars Anti-Cheat Engine */
  function awardEffortStars(activityId, newScorePct, elapsedSeconds, minSeconds = 10) {
    if (elapsedSeconds < minSeconds) {
      return { awarded: 0, reason: `Chưa đủ thời gian tối thiểu (${minSeconds}s) để chống làm bài qua loa.` };
    }
    const store = getStore();
    store.bestScores = store.bestScores || {};
    const prev = store.bestScores[activityId];
    let awarded = 0;
    let reason = '';

    if (prev === undefined) {
      if (newScorePct >= 80) { awarded = 2; reason = 'Lần đầu xuất sắc (≥ 80%)!'; }
      else if (newScorePct >= 50) { awarded = 1; reason = 'Hoàn thành đạt chuẩn (≥ 50%)!'; }
      else { awarded = 0; reason = 'Cần đạt tối thiểu 50% để nhận Sao Nỗ Lực.'; }
    } else if (newScorePct > prev) {
      const diff = newScorePct - prev;
      if (diff >= 25 || newScorePct === 100) { awarded = 3; reason = `Bứt phá ngoạn mục (+${diff}% so với kỷ lục ${prev}%)!`; }
      else if (diff >= 10) { awarded = 2; reason = `Tiến bộ vững vàng (+${diff}% so với ${prev}%)!`; }
      else { awarded = 1; reason = `Cải thiện thành tích (${prev}% → ${newScorePct}%)!`; }
    } else {
      awarded = 0;
      reason = `Điểm hiện tại (${newScorePct}%) chưa vượt kỷ lục cũ (${prev}%). Cố gắng lần sau nhé!`;
    }

    if (prev === undefined || newScorePct > prev) store.bestScores[activityId] = newScorePct;

    const session = getSession();
    if (awarded > 0) {
      const u = store.users.find(x => x.id === (session?.id || 'u-sv1'));
      if (u) {
        u.stars = (u.stars || 0) + awarded;
        u.weeklyStars = (u.weeklyStars || 0) + awarded;
        if (session && session.id === u.id) setSession(u);
      }
    }
    saveStore(store);
    return { awarded, reason };
  }

  /* Speech Synthesis Helper */
  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }

  /* Apple Scroll Reveal */
  function initReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('revealed');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach(el => io.observe(el));
  }

  /* Unified LinguaFlow Wave Logo SVG */
  const LOGO_SVG = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12.5C6.2 10.2 8.8 10.2 11 12.5C13.2 14.8 15.8 14.8 18 12.5L20 10.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M4 17C6.2 14.7 8.8 14.7 11 17C13.2 19.3 15.8 19.3 18 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.72"/>
      <circle cx="19" cy="6.5" r="2.2" fill="#FBBF24"/>
    </svg>`;

  const MENUS = {
    student: [
      { label: 'Tổng quan & 8 Trạm', href: 'student-dashboard.html', icon: '🏠' },
      { label: 'Luyện Flashcard & Game', href: 'student-flashcard.html', icon: '🃏' },
      { label: 'Game Word Shooter', href: 'student-word-shooter.html', icon: '🚀', pill: 'GAME' },
      { label: 'Luyện Nghe + Transcript', href: 'student-listening.html', icon: '🎧', pill: 'NEW', ai: true },
      { label: 'Nghe Thụ động Video', href: 'student-passive-video.html', icon: '🎬' },
      { label: 'Luyện Reading (Chatbot 😊)', href: 'student-reading.html', icon: '📖' },
      { label: 'Luyện Nói AI Coach', href: 'student-speaking-ai.html', icon: '🎙️', pill: 'AI', ai: true },
      { label: 'Bản đồ Điểm mù', href: 'student-blindspot.html', icon: '🧭', pill: 'AI', ai: true },
      { label: 'Chatbot Ẩn danh', href: 'student-chatbot.html', icon: '🤖', pill: 'AI', ai: true },
      { label: 'Làm Quiz & Đề Thi', href: 'student-quiz.html', icon: '📝' },
      { label: 'Kho Đề 4 Kỹ Năng (AI)', href: 'student-mock-exams.html', icon: '📄' },
      { label: 'AI Chấm Bài Chi Tiết', href: 'student-ai-grading.html', icon: '✨' },
      { label: 'Nộp Bài Nói/Viết', href: 'student-submission.html', icon: '🎤' },
      { label: 'Đua Top Sao', href: 'student-leaderboard.html', icon: '🏆', pill: 'TOP' },
      { label: 'Chat Bạn học & GV', href: 'student-chat.html', icon: '💬', pill: 'CHAT' },
      { label: 'Feedback tới Giảng viên', href: 'student-feedback.html', icon: '📩' }
    ],
    teacher: [
      { label: 'Tổng quan lớp & Daily Tasks', href: 'teacher-dashboard.html', icon: '📊' },
      { label: 'Insight AI Chatbot', href: 'teacher-insight.html', icon: '🤖', pill: 'NEW', ai: true },
      { label: 'Ngân hàng Từ & Đề thi', href: 'teacher-vocab.html', icon: '📚' },
      { label: 'Dựng Bài Nghe & Quiz', href: 'teacher-build-audio.html', icon: '🎧' },
      { label: 'Upload Đề & Giao Bài', href: 'teacher-upload-exam.html', icon: '📤' },
      { label: 'Chấm Bài & Nhận xét', href: 'teacher-grading.html', icon: '✅', pill: '12' },
      { label: 'Bản đồ điểm mù kiến thức', href: 'teacher-blindspot.html', icon: '🧭', pill: 'AI', ai: true },
      { label: 'Hồ sơ Tiến độ Lớp', href: 'teacher-class-roster.html', icon: '👥' },
      { label: 'Chat SV & Đồng nghiệp', href: 'teacher-chat.html', icon: '💬', pill: 'CHAT' },
      { label: 'Feedback SV & Báo Admin', href: 'teacher-feedback.html', icon: '📩', pill: '3' }
    ],
    admin: [
      { label: 'Dashboard Quản trị', href: 'admin-dashboard.html', icon: '🛡️' },
      { label: 'Quản lý Tài khoản', href: 'admin-users.html', icon: '👥' },
      { label: 'Cấu hình Chương trình', href: 'admin-config.html', icon: '⚙️' },
      { label: 'Xử lý Feedback & Báo cáo', href: 'admin-feedback.html', icon: '📩', pill: '3' },
      { label: 'Trung tâm Thông báo', href: 'notifications.html', icon: '🔔' }
    ]
  };

  function renderRightPanel(role, user, store) {
    const students = store.users.filter(u => u.role === 'student').sort((a, b) => (b.weeklyStars || 0) - (a.weeklyStars || 0)).slice(0, 3);
    const initials = user.name.split(' ').slice(-2).map(w => w[0]).join('').toUpperCase();
    const roleSub = role === 'teacher' ? 'Giảng viên Bộ môn Anh' : role === 'admin' ? 'Quản trị Hệ thống' : `Sinh viên • ${user.classCode || 'Tự do'}`;
    const goalCur = role === 'student' ? Math.min(15, user.weeklyStars || 12) : 15;
    return `
      <div class="card" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:38px;height:38px;border-radius:50%;background:var(--flow-gradient);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13px;">${initials}</div>
            <div><strong style="font-size:13.5px;display:block;">${user.name}</strong><small style="color:var(--text-muted);font-size:11.5px;">${roleSub}</small></div>
          </div>
          <a href="notifications.html" class="theme-toggle" style="width:32px;height:32px;font-size:14px;" title="Thông báo">🔔</a>
        </div>
        <div style="padding:12px;border-radius:12px;background:var(--effort-gold-bg);border:1px solid rgba(245,158,11,.25);">
          <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-bottom:6px;">
            <span>Mục tiêu Sao Tuần</span><span style="color:var(--effort-gold-text);">${goalCur} / 15 ⭐</span>
          </div>
          <div class="progress" style="height:6px;background:rgba(245,158,11,.2);"><div class="progress-bar" style="width:${Math.round((goalCur/15)*100)}%;background:var(--effort-gold);"></div></div>
          <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-top:8px;color:var(--text-secondary);">
            <span>Tiến bộ: <strong style="color:var(--progress-green);">+25%</strong></span>
            <span>🛡️ ${user.streakShields || 2} Khiên</span>
          </div>
        </div>
      </div>
      <div class="card" style="padding:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <strong style="font-size:13.5px;">🏆 Đua Top Vinh Danh</strong>
          <a href="student-leaderboard.html" style="font-size:12px;color:var(--brand-teal);font-weight:600;">Tất cả</a>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${students.map((s, idx) => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border-radius:10px;background:var(--bg-surface-2);font-size:12.5px;">
              <div><strong>#${idx + 1} ${s.name}</strong><div style="font-size:11px;color:var(--text-muted);">${s.classCode || 'Tự do'} • ${s.level}</div></div>
              <strong style="color:var(--effort-gold-text);">${s.weeklyStars} ⭐</strong>
            </div>
          `).join('')}
        </div>
      </div>
      <a href="${role === 'teacher' ? 'teacher-upload-exam.html' : 'student-quiz.html'}" class="btn btn-lg" style="background:#0A2540;color:#fff;width:100%;border-radius:999px;font-size:13.5px;">
        ⚡ ${role === 'teacher' ? 'Giao bài mới ngay' : 'Làm Quiz +3 Sao ngay'}
      </a>
    `;
  }

  function renderShell({ role = 'student', active = '', pageTitle = '' }) {
    const store = getStore();
    const session = getSession();
    const fallbackUser = store.users.find(u => u.role === role) || store.users[0];
    const user = (session && session.role === role) ? (store.users.find(u => u.id === session.id) || session) : fallbackUser;
    const curTheme = localStorage.getItem(CFG.STORAGE_KEYS.THEME) || 'light';

    const sidebarEl = document.getElementById('app-sidebar');
    const topbarEl = document.getElementById('app-topbar');
    if (sidebarEl) {
      const roleLabel = role === 'student'
        ? `SINH VIÊN • ${user.classCode || 'TỰ DO'}`
        : role === 'teacher' ? 'GIẢNG VIÊN • GV. TRẦN THỊ B' : 'QUẢN TRỊ HỆ THỐNG';
      const items = MENUS[role] || MENUS.student;

      sidebarEl.innerHTML = `
        <a class="brand" href="../index.html">
          <span class="brand-mark">${LOGO_SVG}</span>
          <span class="brand-text"><strong>Lingua<span>Flow</span></strong><small>ENGLISH LEARNING</small></span>
        </a>
        <div class="role-chip"><span>${roleLabel}</span><span class="role-dot"></span></div>
        <div class="sidebar-label">Điều hướng chính</div>
        <nav class="sidebar-nav" aria-label="Điều hướng chính">
          ${items.map(it => `
            <a class="nav-item ${active === it.href ? 'active' : ''}" href="${it.href}">
              <span class="nav-item-left"><span>${it.icon}</span><span>${it.label}</span></span>
              ${it.pill ? `<span class="nav-pill ${it.ai ? 'ai' : ''}">${it.pill}</span>` : ''}
            </a>
          `).join('')}
        </nav>
        <div class="sidebar-footer">
          <div class="theme-segmented" role="group" aria-label="Chọn giao diện">
            <button type="button" class="theme-seg-btn ${curTheme === 'light' ? 'active' : ''}" data-set-theme="light">☀️ Nền Sáng</button>
            <button type="button" class="theme-seg-btn ${curTheme === 'dark' ? 'active' : ''}" data-set-theme="dark">🌙 Nền Tối</button>
          </div>
          <a class="nav-item ${active === 'profile.html' ? 'active' : ''}" href="profile.html"><span class="nav-item-left"><span>👤</span><span>Hồ sơ cá nhân</span></span></a>
          <a class="nav-item ${active === 'settings.html' ? 'active' : ''}" href="settings.html"><span class="nav-item-left"><span>⚙️</span><span>Cài đặt &amp; Thông báo</span></span></a>
          <a class="nav-item" href="login.html" id="btn-logout" style="color:var(--alert-coral);"><span class="nav-item-left"><span>🚪</span><span>Đăng xuất</span></span></a>
        </div>
      `;
      sidebarEl.querySelectorAll('[data-set-theme]').forEach(btn => {
        btn.addEventListener('click', () => {
          applyTheme(btn.dataset.setTheme);
          sidebarEl.querySelectorAll('[data-set-theme]').forEach(b => b.classList.toggle('active', b === btn));
        });
      });
      sidebarEl.querySelector('#btn-logout')?.addEventListener('click', (e) => {
        e.preventDefault();
        logout(false);
      });
    }

    if (topbarEl) {
      const starBadge = role === 'student'
        ? `<a href="student-leaderboard.html" class="badge badge-gold">⭐ <span id="topbar-stars">${user.stars || 0}</span> Sao Nỗ Lực</a>`
        : `<span class="badge badge-teal">${CFG.CURRICULUM}</span>`;
      topbarEl.innerHTML = `
        <div class="topbar-left">
          <button class="mobile-menu-btn" id="btn-mobile-menu" aria-label="Mở menu">☰</button>
          <div>
            <strong style="font-family:var(--font-display);font-size:16px;">${pageTitle}</strong>
          </div>
        </div>
        <div class="topbar-right">
          ${starBadge}
          <a href="notifications.html" class="theme-toggle" aria-label="Thông báo">🔔</a>
          <button class="theme-toggle" data-theme-toggle aria-label="Đổi giao diện Sáng/Tối">🌙</button>
          <a href="profile.html" class="badge badge-muted hide-sm">${user.name}</a>
        </div>
      `;
    }

    const rightPanelEl = document.getElementById('app-right-panel');
    if (rightPanelEl) {
      rightPanelEl.innerHTML = renderRightPanel(role, user, store);
    }

    // Mobile drawer wiring
    let overlay = document.querySelector('.sidebar-overlay');
    if (!overlay && sidebarEl) {
      overlay = document.createElement('div');
      overlay.className = 'sidebar-overlay';
      document.body.appendChild(overlay);
    }
    const openBtn = document.getElementById('btn-mobile-menu');
    const toggleDrawer = (open) => {
      sidebarEl?.classList.toggle('open', open);
      overlay?.classList.toggle('open', open);
    };
    openBtn?.addEventListener('click', () => toggleDrawer(true));
    overlay?.addEventListener('click', () => toggleDrawer(false));

    applyTheme(curTheme);
    return { store, user };
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initReveal();
  });

  window.LinguaFlowApp = {
    CFG,
    LOGO_SVG,
    getStore,
    saveStore,
    getSession,
    setSession,
    logout,
    toast,
    speak,
    awardEffortStars,
    renderShell
  };
})();
