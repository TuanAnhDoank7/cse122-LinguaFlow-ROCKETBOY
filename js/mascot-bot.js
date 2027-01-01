/* =========================================================
   LinguaFlow AI Mascot Chatbot ("Lumi") — js/mascot-bot.js
   - Animated SVG Owl/Wave Mascot for all Student pages
   - Auto-welcomes newly registered users + 4-step beginner tour
   - Proactive "Bạn có cần mình giúp đỡ gì không?" check-in after 25s
   - Smart bilingual Q&A for web navigation, grammar (16 modules),
     vocab lookup, and personalized CEFR study roadmap
   - 100% file:// compatible, per-user isolated chat history
   ========================================================= */

(function () {
  if (window.LinguaFlowMascot) return;

  const MASCOT_SVG = `
    <svg class="lumi-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g class="lumi-antenna">
        <line x1="32" y1="12" x2="32" y2="5" stroke="#FDE68A" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="32" cy="4" r="3" fill="#FBBF24"/>
      </g>
      <path d="M16 20 L21 12 L26 18 Z" fill="#E0F2FE"/>
      <path d="M48 20 L43 12 L38 18 Z" fill="#E0F2FE"/>
      <ellipse cx="32" cy="36" rx="19" ry="20" fill="#FFFFFF"/>
      <ellipse cx="32" cy="44" rx="12" ry="10" fill="#CCFBF1"/>
      <path d="M24 44 Q28 40 32 44 T40 44" stroke="#0D9488" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <ellipse cx="13" cy="38" rx="4.5" ry="9" fill="#E0F2FE" transform="rotate(14 13 38)"/>
      <g class="lumi-wing-r">
        <ellipse cx="51" cy="36" rx="4.5" ry="9" fill="#E0F2FE" transform="rotate(-18 51 36)"/>
      </g>
      <circle cx="24.5" cy="29" r="5.2" fill="#0F172A" class="lumi-eye"/>
      <circle cx="39.5" cy="29" r="5.2" fill="#0F172A" class="lumi-eye"/>
      <circle cx="26" cy="27.4" r="1.7" fill="#FFFFFF"/>
      <circle cx="41" cy="27.4" r="1.7" fill="#FFFFFF"/>
      <path d="M29.5 34 L34.5 34 L32 37.5 Z" fill="#F59E0B"/>
      <circle cx="19.5" cy="33.5" r="2.2" fill="#FDA4AF" opacity="0.7"/>
      <circle cx="44.5" cy="33.5" r="2.2" fill="#FDA4AF" opacity="0.7"/>
    </svg>
  `;

  const GUIDE_STEPS = [
    {
      step: 1,
      title: 'Định vị trình độ CEFR (5–18 phút)',
      desc: 'Làm bài Test đầu vào (có gói 20 câu không cần loa) để biết chính xác mức CEFR, điểm thang 10 và lỗ hổng cần vá trước.',
      cta: 'Mở Test đầu vào',
      href: 'placement-test.html'
    },
    {
      step: 2,
      title: 'Xây gốc 16 Chuyên đề & 3,098 từ vựng',
      desc: 'Vào "Kiến thức nền tảng" học ngữ pháp chuẩn cho người Việt (có bài tập chấm ngay), hoặc học "Flashcard & Game" với Word Match & Word Shooter.',
      cta: 'Mở Kiến thức nền tảng',
      href: 'student-foundations.html'
    },
    {
      step: 3,
      title: 'Luyện Nghe, Đọc & AI Coach mỗi ngày',
      desc: 'Luyện nghe kèm Transcript đối chiếu, luyện Nói IPA & Viết cùng AI Coach, làm Quiz để tích Sao Nỗ Lực và giữ chuỗi Streak.',
      cta: 'Mở Học cùng AI Coach',
      href: 'student-ai-coach.html'
    },
    {
      step: 4,
      title: 'Vá Điểm mù & Trao đổi Cộng đồng',
      desc: 'Kiểm tra kỹ năng yếu màu Đỏ/Cam tại "Bản đồ Điểm mù", hoặc nhắn ẩn danh tới Giảng viên trong "Cộng đồng & Trao đổi".',
      cta: 'Xem Bản đồ Điểm mù',
      href: 'student-blindspot.html'
    }
  ];

  const QUICK_CHIPS = [
    { label: '🧭 Hướng dẫn người mới', query: 'hướng dẫn sử dụng trang web cho người mới' },
    { label: '🎯 Lộ trình của mình', query: 'gợi ý lộ trình học cho trình độ của mình' },
    { label: '📚 Mẹo ngữ pháp CEFR', query: 'giúp mình ngữ pháp nền tảng' },
    { label: '⭐ Kiếm Sao & Streak', query: 'làm sao kiếm sao nỗ lực và giữ streak' },
    { label: '🏫 Nhập mã lớp', query: 'cách nhập mã lớp học' }
  ];

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function buildReply(rawText, user, store) {
    const q = norm(rawText);
    const level = user.level || 'B1';
    const firstName = (user.name || 'bạn').split(' ').slice(-1)[0];

    // 1. Beginner guide
    if (/(huong dan|nguoi moi|bat dau|dung web|su dung|cach dung|lam quen|tour)/.test(q)) {
      return {
        text: `Chào ${firstName}! Để học hiệu quả nhất trên LinguaFlow, bạn chỉ cần đi theo 4 bước:\n1) Làm bài Test định vị CEFR để biết đúng trình độ.\n2) Học 16 Chuyên đề ở "Kiến thức nền tảng" & 3,098 từ vựng ở "Flashcard & Game".\n3) Luyện Nghe + Transcript và Nói/Viết với AI Coach.\n4) Vá lỗ hổng ở "Bản đồ Điểm mù".\n\nBạn cũng có thể bấm tab "🧭 Hướng dẫn người mới" ngay phía trên để mở nhanh từng bước nhé!`,
        cta: { label: '🎯 Làm Test đầu vào ngay', href: 'placement-test.html' }
      };
    }

    // 2. Personalized roadmap
    if (/(lo trinh|trinh do|nen hoc gi|ke hoach|cefr|hom nay hoc gi)/.test(q)) {
      const weak = (store.knowledgeBlindSpots || []).find(b => b.score < 55);
      const weakNote = weak ? `Điểm mù ưu tiên nhất hiện tại là "${weak.skill}" (${weak.score}%).` : 'Các kỹ năng nền tảng của bạn đang khá đều.';
      return {
        text: `Theo hồ sơ của ${firstName}: Trình độ hiện tại là CEFR ${level} • ${user.stars || 0} Sao Nỗ Lực • Chuỗi ${user.streak || 1} ngày 🔥.\n${weakNote}\n\nGợi ý hôm nay (15 phút):\n• 5 phút: Ôn 10 từ vựng mức ${level} ở Flashcard & Word Match.\n• 5 phút: Học 1 bài Ngữ pháp mức ${level} ở Kiến thức nền tảng.\n• 5 phút: Luyện 1 câu phát âm IPA cùng AI Coach.`,
        cta: { label: '🧱 Mở Kiến thức nền tảng', href: 'student-foundations.html' }
      };
    }

    // 3. Stars, streak, leaderboard
    if (/(sao|streak|khien|diem thuong|top|xep hang|gamification)/.test(q)) {
      const gm = (store.systemConfig && store.systemConfig.gamification) || { starsQuiz: 3, starsFoundation: 2, starsSpeaking: 2, streakMinLessonsPerDay: 1 };
      return {
        text: `⭐ Cách tích Sao Nỗ Lực & giữ Streak trên LinguaFlow:\n• Làm Quiz & Kho đề: +${gm.starsQuiz} Sao (chống làm qua loa tối thiểu 10 giây).\n• Hoàn thành bài tập Kiến thức nền tảng: +${gm.starsFoundation} Sao.\n• Luyện Nói AI Coach: +${gm.starsSpeaking} Sao.\n• Học ít nhất ${gm.streakMinLessonsPerDay} bài/ngày để giữ chuỗi Streak (bạn đang có 🛡️ ${user.streakShields || 1} Khiên bảo vệ).`,
        cta: { label: '🏆 Xem Bảng xếp hạng Sao', href: 'student-leaderboard.html' }
      };
    }

    // 4. Class code & free learner mode
    if (/(ma lop|vao lop|tu do|class|giang vien|lop hoc|lop0)/.test(q)) {
      const status = user.classCode
        ? `Hiện bạn đang thuộc lớp ${user.classCode} (mở cả Kho Công khai + Tài liệu lớp).`
        : 'Hiện bạn đang ở chế độ Người học Tự do (mở 100% Kho Công khai, 3,098 từ vựng và 16 chuyên đề nền tảng).';
      return {
        text: `${status}\nĐể nhập hoặc đổi mã lớp (5 lớp hiện hành: LOP01, LOP02, LOP03, LOP04, LOP05 — VD LOP01 của GV. Lê Đình Đức), bạn vào mục "Hồ sơ & Mã lớp" ở góc dưới bên trái Sidebar nhé!`,
        cta: { label: '👤 Mở Hồ sơ & Mã lớp', href: 'profile.html' }
      };
    }

    // 4b. Interactive Reading Lab & Wordbook
    if (/(reading|doc hieu|tra tu|so tu|tu dien|dich)/.test(q)) {
      return {
        text: `📖 Ở mục "Luyện Reading", bạn có thể bấm trực tiếp vào BẤT KỲ từ tiếng Anh nào trong 8 bài đọc học thuật (A1–C1) để tra phiên âm IPA + nghĩa tiếng Việt từ kho 3.098 từ Oxford 3000™ và lưu vào Sổ từ cá nhân!`,
        cta: { label: '📖 Mở Phòng Reading & Tra từ', href: 'student-reading.html' }
      };
    }

    // 4c. OER Resources & 64 Exams/Quizzes
    if (/(tai lieu|nguon|oer|oxford|cambridge|kho de|quiz|64 de)/.test(q)) {
      return {
        text: `📚 LinguaFlow tích hợp 64 đề luyện & Quiz đủ 4 kỹ năng (Listening, Speaking, Reading, Writing) kèm mục "Nguồn tài liệu (OER)" minh bạch học thuật từ Oxford 3000™, Cambridge, British Council và ELLLO.`,
        cta: { label: '📝 Mở Quiz & Kho Đề 4 Kỹ năng', href: 'student-quiz.html' }
      };
    }

    // 5. Games & Flashcard
    if (/(game|tro choi|word shooter|word match|flashcard|tu vung|hoc tu)/.test(q)) {
      return {
        text: `Mục "Flashcard & Game" mở hoàn toàn miễn phí 3,098 từ vựng Oxford 3000™ từ A1–C1! Bạn có thể chọn cấp độ CEFR rồi chuyển nhanh giữa:\n• 🃏 Flashcard 3D (có phát âm)\n• 🧩 Game Word Match (ghép cặp từ–nghĩa)\n• 🚀 Game Word Shooter (bắn từ phản xạ)`,
        cta: { label: '🃏 Mở Flashcard & Game', href: 'student-flashcard.html' }
      };
    }

    // 6. Placement test
    if (/(test dau vao|kiem tra trinh do|ielts|band|thang 10|thi thu)/.test(q)) {
      const hist = (window.LinguaFlowApp.getPlacementHistory && window.LinguaFlowApp.getPlacementHistory(user.id)) || [];
      return {
        text: `Hệ thống có 3 gói Kiểm tra định vị chuẩn nghiêm ngặt (Toàn diện 30 câu có Nghe, Quick Test 20 câu không cần loa, Nền tảng 25 câu). Bạn đã làm ${hist.length} lần và có thể làm lại không giới hạn để cập nhật CEFR & IELTS Band mới nhất!`,
        cta: { label: '🎯 Vào trang Test định vị', href: 'placement-test.html' }
      };
    }

    // 7. Audio / Listening issues
    if (/(loa|am thanh|khong nghe|audio|transcript|nghe)/.test(q)) {
      return {
        text: `🎧 Mẹo cho phần Nghe:\n• LinguaFlow dùng bộ đọc giọng nói tích hợp sẵn của trình duyệt nên chạy mượt ngay cả khi mở file offline.\n• Nếu thiết bị không có loa, ở bài Test định vị bạn có thể chọn gói "Không cần loa" (20 câu / 25 câu) hoặc bấm "Mở kịch bản (Transcript)".\n• Ở mục "Luyện nghe", bạn có thể bật/tắt Transcript song ngữ và bấm từng câu để nghe lại.`,
        cta: { label: '🎧 Mở Trung tâm Luyện nghe', href: 'student-listening.html' }
      };
    }

    // 8. Anonymous chat / feedback
    if (/(an danh|feedback|gop y|nhan tin|thay|co|cong dong)/.test(q)) {
      return {
        text: `Bạn có thể vào mục "Cộng đồng & Trao đổi" → chọn tab "Nhắn / Feedback tới Giảng viên" rồi bật công tắc 🕶️ Chế độ Ẩn danh. Nội dung góp ý sẽ được gửi đầy đủ mà không lộ tên của bạn!`,
        cta: { label: '💬 Mở Cộng đồng & Trao đổi', href: 'student-community.html' }
      };
    }

    // 9. Dark mode / theme
    if (/(nen toi|dark|sang|giao dien|zoom|nho|to)/.test(q)) {
      return {
        text: `Bạn có thể đổi Nền Sáng / Nền Tối bằng nút 🌙 trên góc phải Header hoặc ở cuối thanh Sidebar trái. Nếu thấy chữ trên trình duyệt bị phóng to/thu nhỏ lệch nhau, bấm tổ hợp phím Ctrl + 0 để đưa về chuẩn 100% nhé!`
      };
    }

    // 10. Grammar Q&A (linked to the 16 Modules!)
    if (/(hien tai|present|tiep dien|don)/.test(q)) {
      return {
        text: `📘 Mẹo phân biệt nhanh Hiện tại đơn & Hiện tại tiếp diễn (Chuyên đề 1):\n• Hiện tại đơn (V0/Vs): Thói quen lặp lại, sự thật hiển nhiên, động từ trạng thái (know, need, want, like — KHÔNG chia -ing).\n• Hiện tại tiếp diễn (am/is/are + V-ing): Việc đang diễn ra lúc nói hoặc tạm thời (now, this week, these days).`,
        cta: { label: '🧱 Học Chuyên đề 1 (Unit 1–4)', href: 'student-foundations.html' }
      };
    }
    if (/(qua khu|past|hoan thanh|perfect|since|for)/.test(q)) {
      return {
        text: `📘 Mẹo phân biệt Quá khứ đơn & Hiện tại hoàn thành (Chuyên đề 2):\n• Có mốc quá khứ đã chấm dứt (yesterday, last week, in 2022) → BẮT BUỘC dùng Quá khứ đơn (V2/ed).\n• Kéo dài tới hiện tại hoặc chưa rõ lúc nào → dùng Hiện tại hoàn thành (have/has + V3/ed): "since + mốc" (since 2022) và "for + khoảng" (for 3 years).`,
        cta: { label: '🧱 Học Chuyên đề 2', href: 'student-foundations.html' }
      };
    }
    if (/(dieu kien|if|wish|uoc)/.test(q)) {
      return {
        text: `📘 Tóm gọn Câu điều kiện (Chuyên đề 5):\n• Loại 1 (có thể xảy ra): If + HTĐ, will + V0.\n• Loại 2 (trái hiện tại): If + QKĐ (were), would + V0.\n• Loại 3 (trái quá khứ): If + had + V3, would have + V3.\n⚠️ Không bao giờ đặt "will" hoặc "would" trong mệnh đề If!`,
        cta: { label: '🧱 Học Chuyên đề 5', href: 'student-foundations.html' }
      };
    }
    if (/(although|despite|in spite|nhuong bo|lien tu)/.test(q)) {
      return {
        text: `📘 Phân biệt Although vs. Despite / In spite of (Chuyên đề 14):\n• Although / Even though + Mệnh đề (S + V) — KHÔNG dùng thêm "but" ở vế sau.\n• Despite / In spite of + Cụm danh từ hoặc V-ing — KHÔNG viết "despite of".`,
        cta: { label: '🧱 Học Chuyên đề 14', href: 'student-foundations.html' }
      };
    }
    if (/(gioi tu|at on in|preposition)/.test(q)) {
      return {
        text: `📘 Quy tắc "Chiếc phễu" cho at / on / in (Chuyên đề 15):\n• AT + giờ, mốc ngắn (at 8:00, at night, at noon).\n• ON + ngày cụ thể, thứ, thứ + buổi (on Monday, on Friday evening).\n• IN + tháng, mùa, năm, buổi chung (in May, in 2026, in the morning).\n⚠️ KHÔNG dùng at/on/in trước this, next, last, every!`,
        cta: { label: '🧱 Học Chuyên đề 15', href: 'student-foundations.html' }
      };
    }
    if (/(bi dong|passive|nho va|have something done|quan he|who|which|phrasal|cum dong tu|ngu phap|grammar)/.test(q)) {
      return {
        text: `📚 LinguaFlow đã có trọn bộ 16 Chuyên đề Ngữ pháp cốt lõi (A2–B2) biên soạn riêng cho người Việt: giải thích bản chất dễ hiểu, bảng công thức, 3 bẫy lỗi hay sai và 4–5 câu bài tập chấm điểm tức thì mỗi bài!`,
        cta: { label: '🧱 Mở đủ 16 Chuyên đề ngay', href: 'student-foundations.html' }
      };
    }

    // 11. Quick vocabulary lookup ("nghĩa của từ X" or single English word)
    const vocabMatch = rawText.trim().match(/(?:nghĩa của từ|từ|meaning of|what is|define)\s+([a-zA-Z-]{2,24})/i) ||
      (/^[a-zA-Z-]{2,20}$/.test(rawText.trim()) ? [null, rawText.trim()] : null);
    if (vocabMatch && vocabMatch[1]) {
      const targetWord = vocabMatch[1].toLowerCase();
      const pool = (window.OPEN_VOCABULARY || window.__OPEN_VOCAB_CACHE || []);
      const found = pool.find(v => (v.word || '').toLowerCase() === targetWord) ||
        (store.flashcards || []).find(c => (c.word || '').toLowerCase() === targetWord);
      if (found) {
        const ipa = found.phonetic || found.ipa || '';
        const pos = found.partOfSpeech || found.pos || '';
        const mean = found.meaningVi || found.meaning || '';
        const lvl = found.level || 'CEFR';
        return {
          text: `📖 Từ "${found.word}" ${ipa ? `(${ipa})` : ''} [${pos} • ${lvl}]:\n→ Nghĩa tiếng Việt: ${mean}.\nBạn có thể luyện nhớ từ này bằng Flashcard 3D hoặc Game Word Match nhé!`,
          cta: { label: '🃏 Luyện trong Flashcard & Game', href: 'student-flashcard.html' }
        };
      }
    }

    // 12. Friendly greeting
    if (/^(hi|hello|chao|xin chao|hey|alo|lumi)/.test(q)) {
      return {
        text: `Chào ${firstName}! Mình là Lumi 🦉✨ Bạn đang cần mình hướng dẫn cách dùng trang web, gợi ý lộ trình CEFR ${level}, hay giải đáp câu ngữ pháp / từ vựng nào cứ nhắn mình nhé!`
      };
    }

    // Default helpful fallback
    return {
      text: `Mình đã ghi nhận câu hỏi của ${firstName}! Mình có thể hỗ trợ nhanh nhất các nhóm sau:\n• 🧭 Hướng dẫn dùng trang web cho người mới\n• 🎯 Gợi ý lộ trình học cho trình độ CEFR ${level}\n• 📘 Giải đáp ngữ pháp (thì, điều kiện, bị động, giới từ, although/despite...)\n• ⭐ Cách tích Sao Nỗ Lực, nhập mã lớp, dùng AI Coach hoặc sửa lỗi nghe.\n\nBạn thử chọn nhanh 1 nút gợi ý bên dưới hoặc gõ từ khóa cụ thể hơn nhé!`,
      cta: { label: '🧱 Xem kho 16 Chuyên đề', href: 'student-foundations.html' }
    };
  }

  function init(user, store) {
    if (!user || document.getElementById('lf-lumi-root')) return;
    const userId = user.id || 'guest';
    const firstName = (user.name || 'bạn').split(' ').slice(-1)[0];
    const chatKey = 'lf_lumi_chat_' + userId;
    const welcomeKey = 'lf_lumi_welcomed_' + userId;
    const nudgeSessionKey = 'lf_lumi_nudged_' + userId;

    // Detect newly registered user (created within 24h or never welcomed yet)
    const createdMs = user.createdAt ? new Date(user.createdAt).getTime() : 0;
    const isFreshAccount = createdMs > 0 && (Date.now() - createdMs) < 86400000;
    const neverWelcomed = !localStorage.getItem(welcomeKey);
    const isNewUser = isFreshAccount || neverWelcomed;

    let messages = [];
    try {
      const saved = JSON.parse(localStorage.getItem(chatKey) || '[]');
      if (Array.isArray(saved) && saved.length) messages = saved;
    } catch (_) {}

    if (!messages.length) {
      messages = [{
        role: 'bot',
        text: isNewUser
          ? `Xin chào ${firstName}! Chào mừng bạn đến với LinguaFlow 🎉 Mình là Lumi — trợ lý AI đồng hành cùng bạn. Vì bạn mới bắt đầu, mình đã chuẩn bị sẵn "Hướng dẫn 4 bước cho người mới" rất gọn dễ hiểu. Bạn có muốn xem qua ngay không?`
          : `Chào mừng ${firstName} quay lại LinguaFlow! 🦉✨ Hôm nay bạn cần Lumi hỗ trợ về bài học ngữ pháp, từ vựng CEFR hay cách dùng tính năng nào trên web?`,
        cta: isNewUser ? { label: '🎯 Làm Test đầu vào ngay', href: 'placement-test.html' } : null
      }];
    }

    let isOpen = false;
    let activeTab = 'chat'; // chat | guide
    let nudgeTimer = null;

    const root = document.createElement('div');
    root.id = 'lf-lumi-root';
    root.innerHTML = `
      <!-- Proactive Speech Bubble -->
      <div class="lumi-bubble" id="lumi-bubble" role="status">
        <div class="lumi-bubble-head">
          <span class="lumi-bubble-title">🦉 Lumi • Trợ lý AI LinguaFlow</span>
          <button type="button" class="lumi-bubble-close" id="lumi-bubble-close" aria-label="Đóng gợi ý">✕</button>
        </div>
        <p class="lumi-bubble-text" id="lumi-bubble-text"></p>
        <div class="lumi-bubble-actions" id="lumi-bubble-actions"></div>
      </div>

      <!-- Expandable Chat & Guide Panel -->
      <section class="lumi-panel" id="lumi-panel" aria-label="Trợ lý AI Lumi">
        <header class="lumi-panel-header">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div class="lumi-avatar-sm">${MASCOT_SVG}</div>
            <div style="min-width:0;">
              <strong style="font-size:14.5px;display:block;">Lumi — Trợ lý AI LinguaFlow</strong>
              <small style="font-size:11px;opacity:.9;">Luôn sẵn sàng hướng dẫn &amp; giải đáp 24/7</small>
            </div>
          </div>
          <div class="lumi-header-actions">
            <button type="button" class="lumi-icon-btn" id="lumi-clear" title="Xóa đoạn chat">🗑️</button>
            <button type="button" class="lumi-icon-btn" id="lumi-close" title="Thu gọn">✕</button>
          </div>
        </header>

        <div class="lumi-subtabs" role="tablist">
          <button type="button" class="lumi-subtab active" data-lumi-tab="chat">💬 Hỏi đáp AI</button>
          <button type="button" class="lumi-subtab" data-lumi-tab="guide">🧭 Hướng dẫn người mới</button>
        </div>

        <div class="lumi-body" id="lumi-body"></div>

        <div class="lumi-chips" id="lumi-chips">
          ${QUICK_CHIPS.map(c => `<button type="button" class="lumi-chip" data-lumi-q="${esc(c.query)}">${esc(c.label)}</button>`).join('')}
        </div>

        <form class="lumi-input-row" id="lumi-form">
          <input class="lumi-input" id="lumi-input" placeholder="Hỏi Lumi về web, ngữ pháp, từ vựng..." autocomplete="off" />
          <button type="submit" class="btn btn-primary btn-sm">Gửi</button>
        </form>
      </section>

      <!-- Floating Animated Mascot Button -->
      <button type="button" class="lumi-fab" id="lumi-fab" aria-label="Mở trợ lý AI Lumi" title="Trò chuyện với Lumi AI">
        ${MASCOT_SVG}
        <span class="lumi-status-dot"></span>
      </button>
    `;
    document.body.appendChild(root);

    const fab = document.getElementById('lumi-fab');
    const panel = document.getElementById('lumi-panel');
    const bubble = document.getElementById('lumi-bubble');
    const bubbleText = document.getElementById('lumi-bubble-text');
    const bubbleActions = document.getElementById('lumi-bubble-actions');
    const bodyEl = document.getElementById('lumi-body');
    const chipsEl = document.getElementById('lumi-chips');
    const formEl = document.getElementById('lumi-form');
    const inputEl = document.getElementById('lumi-input');

    function saveMessages() {
      try { localStorage.setItem(chatKey, JSON.stringify(messages.slice(-40))); } catch (_) {}
    }

    function hideBubble() {
      bubble.classList.remove('open');
      fab.classList.remove('is-waving');
    }

    function showBubble(text, actionsHtml) {
      if (isOpen) return;
      bubbleText.textContent = text;
      bubbleActions.innerHTML = actionsHtml;
      bubble.classList.add('open');
      fab.classList.add('is-waving');
      setTimeout(() => fab.classList.remove('is-waving'), 3500);
    }

    function openPanel(tab = 'chat') {
      isOpen = true;
      hideBubble();
      if (nudgeTimer) { clearTimeout(nudgeTimer); nudgeTimer = null; }
      localStorage.setItem(welcomeKey, '1');
      activeTab = tab;
      panel.classList.add('open');
      renderBody();
      if (tab === 'chat') setTimeout(() => inputEl.focus(), 120);
    }

    function closePanel() {
      isOpen = false;
      panel.classList.remove('open');
    }

    function renderBody() {
      root.querySelectorAll('[data-lumi-tab]').forEach(b => b.classList.toggle('active', b.dataset.lumiTab === activeTab));
      chipsEl.style.display = activeTab === 'chat' ? 'flex' : 'none';
      formEl.style.display = activeTab === 'chat' ? 'flex' : 'none';

      if (activeTab === 'guide') {
        bodyEl.innerHTML = `
          <div style="font-size:13px;color:var(--text-secondary);padding:2px 2px 6px;">
            👋 <strong>Lộ trình làm quen LinguaFlow trong 4 bước ngắn gọn</strong> dành cho người mới:
          </div>
          ${GUIDE_STEPS.map(s => `
            <div class="lumi-guide-card">
              <div class="lumi-step-num">${s.step}</div>
              <div style="min-width:0;">
                <strong style="font-size:13.5px;display:block;">${esc(s.title)}</strong>
                <p style="margin:4px 0 8px;font-size:12.5px;color:var(--text-secondary);line-height:1.5;">${esc(s.desc)}</p>
                <a href="${s.href}" class="lumi-msg-cta" style="margin-top:0;">${esc(s.cta)} →</a>
              </div>
            </div>
          `).join('')}
          <button type="button" class="btn btn-primary btn-sm" id="lumi-guide-ask" style="width:100%;margin-top:4px;">💬 Mình còn thắc mắc — Hỏi Lumi ngay</button>
        `;
        const askBtn = document.getElementById('lumi-guide-ask');
        if (askBtn) askBtn.onclick = () => { activeTab = 'chat'; renderBody(); inputEl.focus(); };
        return;
      }

      bodyEl.innerHTML = messages.map(m => `
        <div class="lumi-msg ${m.role}">
          <div>${esc(m.text).replace(/\n/g, '<br/>')}</div>
          ${m.cta ? `<a href="${esc(m.cta.href)}" class="lumi-msg-cta">${esc(m.cta.label)} →</a>` : ''}
        </div>
      `).join('');
      bodyEl.scrollTop = bodyEl.scrollHeight;
    }

    function sendUserQuery(text) {
      const clean = (text || '').trim();
      if (!clean) return;
      activeTab = 'chat';
      messages.push({ role: 'user', text: clean });
      saveMessages();
      renderBody();

      const typing = document.createElement('div');
      typing.className = 'lumi-typing';
      typing.innerHTML = '<span></span><span></span><span></span>';
      bodyEl.appendChild(typing);
      bodyEl.scrollTop = bodyEl.scrollHeight;

      setTimeout(() => {
        typing.remove();
        const freshStore = window.LinguaFlowApp ? window.LinguaFlowApp.getStore() : store;
        const freshUser = window.LinguaFlowApp ? window.LinguaFlowApp.getActiveUser('student') : user;
        const reply = buildReply(clean, freshUser, freshStore);
        messages.push({ role: 'bot', text: reply.text, cta: reply.cta || null });
        saveMessages();
        renderBody();
      }, 420);
    }

    // Event bindings
    fab.addEventListener('click', () => (isOpen ? closePanel() : openPanel(activeTab)));
    document.getElementById('lumi-close').addEventListener('click', closePanel);
    document.getElementById('lumi-bubble-close').addEventListener('click', () => {
      hideBubble();
      localStorage.setItem(welcomeKey, '1');
    });
    document.getElementById('lumi-clear').addEventListener('click', () => {
      messages = [{ role: 'bot', text: `Đã làm mới cuộc trò chuyện! ${firstName} cần Lumi giúp gì tiếp theo nào? 🦉` }];
      saveMessages();
      renderBody();
    });

    root.querySelectorAll('[data-lumi-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.lumiTab;
        renderBody();
      });
    });

    chipsEl.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-lumi-q]');
      if (chip) sendUserQuery(chip.dataset.lumiQ);
    });

    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = inputEl.value;
      inputEl.value = '';
      sendUserQuery(val);
    });

    bubbleActions.addEventListener('click', (e) => {
      const act = e.target.closest('[data-bubble-act]');
      if (!act) return;
      if (act.dataset.bubbleAct === 'guide') openPanel('guide');
      else if (act.dataset.bubbleAct === 'chat') openPanel('chat');
      else hideBubble();
    });

    // 1. New user immediate greeting bubble (after 1.2s)
    if (neverWelcomed) {
      setTimeout(() => {
        showBubble(
          `Chào ${firstName}! Mình là Lumi 🦉 Chào mừng bạn mới đến với LinguaFlow! Bạn có muốn xem hướng dẫn 4 bước sử dụng trang web thật dễ hiểu không?`,
          `<button type="button" class="btn btn-primary btn-sm" data-bubble-act="guide">🧭 Xem hướng dẫn</button>
           <button type="button" class="btn btn-secondary btn-sm" data-bubble-act="chat">💬 Trò chuyện</button>`
        );
        localStorage.setItem(welcomeKey, '1');
      }, 1200);
    }

    // 2. Proactive check-in after 25 seconds if user hasn't opened Lumi yet this session
    if (!sessionStorage.getItem(nudgeSessionKey)) {
      nudgeTimer = setTimeout(() => {
        if (!isOpen) {
          sessionStorage.setItem(nudgeSessionKey, '1');
          showBubble(
            `Bạn có cần mình giúp đỡ gì không? 💬 Hỏi mình về cách dùng trang web, ngữ pháp CEFR hay lộ trình học nhé!`,
            `<button type="button" class="btn btn-primary btn-sm" data-bubble-act="chat">Hỏi Lumi ngay</button>
             <button type="button" class="btn btn-secondary btn-sm" data-bubble-act="guide">Hướng dẫn nhanh</button>`
          );
        }
      }, 25000);
    }
  }

  window.LinguaFlowMascot = { init };
})();
