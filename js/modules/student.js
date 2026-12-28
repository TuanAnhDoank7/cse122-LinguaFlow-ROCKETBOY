/* =========================================================
   LinguaFlow Student & Guest Module — js/modules/student.js
   Pure Vanilla JS — uses LinguaFlowAPI HOFs:
   - .find()   : Login / Account lookup
   - .reduce() : Placement Test & Quiz scoring
   - .filter() : Filter lessons, foundationalLessons, flashcards by CEFR
   - .map()    : Render cards, options, leaderboard rows
   - .sort()   : Leaderboard ranking by stars descending
   ========================================================= */

(function () {
  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function speakText(text) {
    if (!('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.95;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  /**
   * Đăng nhập bằng email & mật khẩu sử dụng .find() trên danh sách users từ API.
   */
  async function loginByEmail(email, password) {
    const users = await window.LinguaFlowAPI.get('users');
    const cleanEmail = String(email || '').trim().toLowerCase();
    const matched = window.LinguaFlowAPI.findRecord(
      users,
      (u) => String(u.email).toLowerCase() === cleanEmail && String(u.password) === String(password)
    );
    if (!matched) return { ok: false, message: 'Sai email hoặc mật khẩu.' };
    if (matched.status === 'pending') {
      return { ok: false, message: '⏳ Tài khoản Giảng viên của bạn đang chờ Quản trị viên phê duyệt. Vui lòng quay lại sau khi Admin duyệt.' };
    }
    if (matched.status === 'locked' || matched.status === 'disabled') {
      return { ok: false, message: 'Tài khoản này đang bị Quản trị viên khóa.' };
    }
    window.LinguaFlowMain.setSession(matched);
    return { ok: true, user: matched };
  }

  /**
   * Đăng ký tài khoản mới (kiểm tra trùng email bằng .find(), lưu bằng POST /users).
   */
  async function registerAccount({ name, email, password, classId = null, level = 'A1-A2' }) {
    const users = await window.LinguaFlowAPI.get('users');
    const cleanEmail = String(email || '').trim().toLowerCase();
    const exists = window.LinguaFlowAPI.findRecord(users, (u) => String(u.email).toLowerCase() === cleanEmail);
    if (exists) return { ok: false, message: 'Email này đã được đăng ký trước đó!' };

    const created = await window.LinguaFlowAPI.post('users', {
      id: 'sv-new-' + Date.now(),
      name: String(name || '').trim(),
      email: cleanEmail,
      password: String(password || '123'),
      role: 'student',
      classId: classId || null,
      classCode: classId ? classId.toUpperCase() : null,
      isIndependent: !classId,
      level,
      stars: 0,
      weeklyStars: 0,
      streak: 1,
      status: 'active',
      createdAt: new Date().toISOString()
    });
    window.LinguaFlowMain.setSession(created);
    return { ok: true, user: created };
  }

  /**
   * Chấm điểm Test đầu vào bằng .reduce() và xếp loại CEFR quy đổi TOEIC / IELTS.
   */
  function scorePlacementTest(questions, userAnswers, learningConfig) {
    const correctCount = window.LinguaFlowAPI.reduceMetrics(
      questions,
      (sum, q, idx) => sum + (userAnswers[idx] === q.answer ? 1 : 0),
      0
    );
    const total = questions.length || 1;
    const scorePct = Math.round((correctCount / total) * 100);
    const cefrInfo = window.LinguaFlowMain.classifyCEFR(scorePct, learningConfig);
    return { correctCount, total, scorePct, cefrInfo };
  }

  /**
   * Lọc danh sách bài học / Cẩm nang mất gốc theo cấp độ CEFR bằng .filter().
   */
  function filterByCefr(items, level) {
    if (!level || level === 'ALL') return items || [];
    return window.LinguaFlowAPI.filterRecords(items, (it) => String(it.level).toUpperCase() === String(level).toUpperCase());
  }

  /**
   * Sắp xếp Bảng xếp hạng học viên theo tổng Sao giảm dần bằng .filter() + .sort().
   */
  function getLeaderboard(users, limit = 15) {
    const students = window.LinguaFlowAPI.filterRecords(users, (u) => u.role === 'student');
    const ranked = window.LinguaFlowAPI.sortRecords(students, (a, b) => (b.stars || 0) - (a.stars || 0));
    return ranked.slice(0, limit);
  }

  /**
   * Trực quan hóa Flashcard lật thẻ 3D từ mảng flashcards (lọc CEFR, lật thẻ, đọc IPA bằng Web Speech API).
   */
  function mountFlashcardDeck(container, flashcards) {
    if (!container) return;
    let activeLevel = 'ALL';
    let idx = 0;
    let flipped = false;

    function getPool() {
      return filterByCefr(flashcards, activeLevel);
    }

    function render() {
      const pool = getPool();
      if (idx >= pool.length) idx = 0;
      const card = pool[idx];
      const levels = ['ALL', 'A1-A2', 'B1', 'B2', 'C1'];

      container.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
          <div class="cefr-pills" data-fc-levels>
            ${window.LinguaFlowAPI.mapRecords(levels, (lv) => `
              <button type="button" class="cefr-pill ${activeLevel === lv ? 'active' : ''}" data-lv="${lv}">${lv === 'ALL' ? 'Tất cả (' + flashcards.length + ')' : lv}</button>
            `).join('')}
          </div>
          <span class="badge badge-teal">Thẻ ${pool.length ? idx + 1 : 0} / ${pool.length}</span>
        </div>
        ${card ? `
          <div class="flashcard-scene" style="margin-bottom:14px;">
            <div class="flashcard-3d ${flipped ? 'flipped' : ''}" id="mod-fc-card" tabindex="0" role="button" aria-label="Bấm để lật thẻ">
              <div class="flashcard-face card" style="background:var(--bg-surface-2);">
                <span class="badge badge-indigo" style="margin-bottom:10px;">${esc(card.level)} • ${esc(card.partOfSpeech || '')}</span>
                <div style="font-size:32px;font-weight:800;font-family:var(--font-display);">${esc(card.word)}</div>
                <div class="mono" style="margin-top:6px;color:var(--brand-teal);font-size:15px;">${esc(card.phonetic || card.ipa || '')}</div>
                <div style="margin-top:14px;font-size:12.5px;color:var(--text-muted);">Bấm vào thẻ hoặc nút "Lật thẻ" để xem nghĩa &amp; ví dụ</div>
              </div>
              <div class="flashcard-face flashcard-back card" style="background:var(--bg-surface-2);">
                <span class="badge badge-teal" style="margin-bottom:10px;">Nghĩa tiếng Việt</span>
                <div style="font-size:22px;font-weight:800;color:var(--brand-teal);">${esc(card.meaningVi || card.meaning || '')}</div>
                <p style="margin-top:12px;font-size:14px;font-weight:600;">"${esc(card.example || '')}"</p>
                ${card.exampleVi ? `<p style="margin-top:4px;font-size:13px;color:var(--text-muted);">${esc(card.exampleVi)}</p>` : ''}
              </div>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" id="mod-fc-prev">← Thẻ trước</button>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary btn-sm" id="mod-fc-speak">🔊 Nghe phát âm</button>
              <button type="button" class="btn btn-primary btn-sm" id="mod-fc-flip">🔄 Lật thẻ</button>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="mod-fc-next">Thẻ tiếp →</button>
          </div>
        ` : '<div class="state-empty">Không có thẻ từ vựng nào ở cấp độ này.</div>'}
      `;

      container.querySelectorAll('[data-lv]').forEach((b) => {
        b.onclick = () => { activeLevel = b.dataset.lv; idx = 0; flipped = false; render(); };
      });
      const cardEl = container.querySelector('#mod-fc-card');
      if (cardEl) cardEl.onclick = () => { flipped = !flipped; render(); };
      const flipBtn = container.querySelector('#mod-fc-flip');
      if (flipBtn) flipBtn.onclick = () => { flipped = !flipped; render(); };
      const spkBtn = container.querySelector('#mod-fc-speak');
      if (spkBtn && card) spkBtn.onclick = () => speakText(card.word);
      const prevBtn = container.querySelector('#mod-fc-prev');
      if (prevBtn) prevBtn.onclick = () => { idx = (idx - 1 + pool.length) % pool.length; flipped = false; render(); };
      const nextBtn = container.querySelector('#mod-fc-next');
      if (nextBtn) nextBtn.onclick = () => { idx = (idx + 1) % pool.length; flipped = false; render(); };
    }

    render();
  }

  /**
   * Trực quan hóa Mini-quiz Cẩm nang mất gốc (chọn đáp án -> chấm ngay -> hiện giải thích tiếng Việt).
   */
  function mountFoundationalMiniQuiz(container, lesson, onComplete) {
    if (!container || !lesson) return;
    const exercises = lesson.exercises || [];
    const picked = {};

    container.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${window.LinguaFlowAPI.mapRecords(exercises, (ex, i) => `
          <div class="card" style="padding:14px;background:var(--bg-surface-2);" data-mq-idx="${i}">
            <div style="font-weight:700;font-size:14px;margin-bottom:8px;">Câu ${i + 1}: ${esc(ex.question)}</div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${window.LinguaFlowAPI.mapRecords(ex.options || [], (opt, oi) => `
                <button type="button" class="btn btn-secondary btn-sm" style="justify-content:flex-start;text-align:left;" data-mq-q="${i}" data-mq-opt="${esc(opt)}">
                  ${String.fromCharCode(65 + oi)}. ${esc(opt)}
                </button>
              `).join('')}
            </div>
            <div id="mq-exp-${i}" style="display:none;margin-top:8px;padding:9px 12px;border-radius:10px;background:var(--bg-surface);border-left:4px solid var(--brand-teal);font-size:13px;"></div>
          </div>
        `).join('')}
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="mq-submit">✓ Nộp Mini-Quiz &amp; Xem giải thích</button>
          <span id="mq-score" style="font-weight:800;color:var(--brand-teal);"></span>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-mq-q]').forEach((btn) => {
      btn.onclick = () => {
        const qi = Number(btn.dataset.mqQ);
        picked[qi] = btn.dataset.mqOpt;
        container.querySelectorAll(`[data-mq-q="${qi}"]`).forEach((b) => {
          b.style.borderColor = b === btn ? 'var(--brand-teal)' : '';
          b.style.background = b === btn ? 'rgba(13,148,136,.14)' : '';
        });
      };
    });

    const submitBtn = container.querySelector('#mq-submit');
    if (submitBtn) {
      submitBtn.onclick = () => {
        const right = window.LinguaFlowAPI.reduceMetrics(exercises, (acc, ex, i) => {
          const ok = (picked[i] || '').trim().toLowerCase() === String(ex.answer).trim().toLowerCase();
          const exp = container.querySelector(`#mq-exp-${i}`);
          if (exp) {
            exp.style.display = 'block';
            exp.style.borderLeftColor = ok ? 'var(--progress-green)' : 'var(--alert-coral)';
            exp.innerHTML = `<strong style="color:${ok ? 'var(--progress-green)' : 'var(--alert-coral)'};">${ok ? '✅ Chính xác!' : '❌ Chưa đúng'} — Đáp án: ${esc(ex.answer)}</strong><br/>💡 ${esc(ex.explanation)}`;
          }
          return acc + (ok ? 1 : 0);
        }, 0);
        const pct = Math.round((right / Math.max(1, exercises.length)) * 100);
        container.querySelector('#mq-score').textContent = `Kết quả: ${right}/${exercises.length} câu (${pct}%)`;
        if (typeof onComplete === 'function') onComplete({ right, total: exercises.length, pct });
      };
    }
  }

  window.LinguaFlowStudent = {
    loginByEmail,
    registerAccount,
    scorePlacementTest,
    filterByCefr,
    getLeaderboard,
    mountFlashcardDeck,
    mountFoundationalMiniQuiz
  };
})();
