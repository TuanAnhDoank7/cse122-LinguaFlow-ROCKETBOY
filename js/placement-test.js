/* =========================================================
   LinguaFlow Placement Test Engine — js/placement-test.js
   Strict Psychometric Evaluator (CEFR Pre-A1–C2, Scale 10,
   IELTS Band 0.0–9.0) integrated with lf_store_v2 per userId.
   Works 100% offline via file:// (Web Speech API + fallback).
   ========================================================= */

(function () {
  const DATA = window.LINGUAFLOW_PLACEMENT_DATA;
  if (!DATA) return;

  const {
    ALL_EXAMS,
    CEFR_PROFILES,
    SKILL_LABELS,
    QUESTION_WEIGHTS,
    QUESTION_CEFR_ORDER,
    CEFR_GRADE_ORDER
  } = DATA;

  function clamp(val, min, max) { return Math.max(min, Math.min(max, val)); }
  function round1(val) { return Math.round(val * 10) / 10; }

  function mapScore10ToBandAndCefr(score10) {
    if (score10 >= 9.8) return { band: 9.0, cefr: 'C2' };
    if (score10 >= 9.5) return { band: 8.5, cefr: 'C2' };
    if (score10 >= 9.0) return { band: 8.0, cefr: 'C1' };
    if (score10 >= 8.4) return { band: 7.5, cefr: 'C1' };
    if (score10 >= 7.8) return { band: 7.0, cefr: 'C1' };
    if (score10 >= 7.2) return { band: 6.5, cefr: 'B2' };
    if (score10 >= 6.6) return { band: 6.0, cefr: 'B2' };
    if (score10 >= 6.0) return { band: 5.5, cefr: 'B1' };
    if (score10 >= 5.4) return { band: 5.0, cefr: 'B1' };
    if (score10 >= 4.8) return { band: 4.5, cefr: 'A2' };
    if (score10 >= 4.2) return { band: 4.0, cefr: 'A2' };
    if (score10 >= 3.6) return { band: 3.5, cefr: 'A1' };
    if (score10 >= 3.1) return { band: 3.0, cefr: 'A1' };
    if (score10 >= 2.6) return { band: 2.5, cefr: 'Pre-A1' };
    if (score10 >= 2.0) return { band: 2.0, cefr: 'Pre-A1' };
    if (score10 >= 1.3) return { band: 1.5, cefr: 'Pre-A1' };
    if (score10 >= 0.5) return { band: 1.0, cefr: 'Pre-A1' };
    return { band: 0.0, cefr: 'Pre-A1' };
  }

  function getAcademicRank(score10) {
    if (score10 >= 9.0) return 'Xuất sắc';
    if (score10 >= 8.0) return 'Giỏi';
    if (score10 >= 6.5) return 'Khá';
    if (score10 >= 5.0) return 'Trung bình';
    if (score10 >= 3.5) return 'Yếu — Hổng kiến thức';
    return 'Kém — Mất gốc nghiêm trọng';
  }

  function getSkillStatus(acc) {
    if (acc >= 85) return { status: 'excellent', statusLabel: 'Vững chắc', color: '#10b981' };
    if (acc >= 70) return { status: 'solid', statusLabel: 'Đạt chuẩn', color: '#0d9488' };
    if (acc >= 50) return { status: 'average', statusLabel: 'Trung bình', color: '#d97706' };
    if (acc >= 30) return { status: 'weak', statusLabel: 'Yếu', color: '#ea580c' };
    return { status: 'critical', statusLabel: 'Báo động / Mất gốc', color: '#f43f5e' };
  }

  function capCefr(current, maxAllowed) {
    return CEFR_GRADE_ORDER.indexOf(current) > CEFR_GRADE_ORDER.indexOf(maxAllowed) ? maxAllowed : current;
  }

  function evaluateExamStrictly(exam, answers, timeSpentSeconds, transcriptUsedIds) {
    const transcriptSet = new Set(transcriptUsedIds || []);
    let totalWeight = 0, earnedWeight = 0, expectedGuessWeight = 0, correctCount = 0, answeredCount = 0;

    const skillMap = {
      grammar: { correct: 0, total: 0, weightEarned: 0, weightTotal: 0 },
      vocabulary: { correct: 0, total: 0, weightEarned: 0, weightTotal: 0 },
      reading: { correct: 0, total: 0, weightEarned: 0, weightTotal: 0 },
      listening: { correct: 0, total: 0, weightEarned: 0, weightTotal: 0 }
    };
    const cefrMap = {
      A1: { correct: 0, total: 0 },
      A2: { correct: 0, total: 0 },
      B1: { correct: 0, total: 0 },
      B2: { correct: 0, total: 0 },
      C1: { correct: 0, total: 0 },
      C2: { correct: 0, total: 0 }
    };

    for (const q of exam.questions) {
      const w = QUESTION_WEIGHTS[q.cefrLevel];
      totalWeight += w;
      skillMap[q.skill].total += 1;
      skillMap[q.skill].weightTotal += w;
      cefrMap[q.cefrLevel].total += 1;

      const ua = answers[q.id];
      if (ua) {
        answeredCount += 1;
        expectedGuessWeight += w / Math.max(2, q.options.length);
      }
      if (ua === q.correctOptionId) {
        correctCount += 1;
        const factor = (q.skill === 'listening' && transcriptSet.has(q.id)) ? 0.6 : 1.0;
        earnedWeight += w * factor;
        skillMap[q.skill].correct += 1;
        skillMap[q.skill].weightEarned += w * factor;
        cefrMap[q.cefrLevel].correct += 1;
      }
    }

    const totalQuestions = exam.questions.length;
    const unansweredCount = totalQuestions - answeredCount;
    const rawAccuracyPercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const avgSecondsPerQuestion = answeredCount > 0 ? round1(timeSpentSeconds / answeredCount) : 0;

    let scoreOutOf10 = 0;
    const integrityFlags = [];

    if (correctCount === 0 || totalWeight === 0) {
      scoreOutOf10 = 0.0;
    } else if (earnedWeight <= expectedGuessWeight) {
      scoreOutOf10 = round1(clamp((earnedWeight / totalWeight) * 8.5, 0.2, 2.2));
      if (answeredCount >= 8) {
        integrityFlags.push({
          severity: 'penalty',
          title: 'Kết quả nằm trong vùng xác suất đoán ngẫu nhiên',
          detail: `Với ${correctCount}/${totalQuestions} câu đúng (${rawAccuracyPercent}%), kết quả không vượt quá mức chọn ngẫu nhiên (≈25%). Hệ thống áp dụng hiệu chỉnh nghiêm ngặt để không nâng khống điểm.`
        });
      }
    } else {
      const netRatio = (earnedWeight - expectedGuessWeight) / Math.max(0.001, totalWeight - expectedGuessWeight);
      scoreOutOf10 = round1(clamp(2.2 + netRatio * 7.8, 0.0, 10.0));
    }

    if (answeredCount >= 10 && avgSecondsPerQuestion > 0 && avgSecondsPerQuestion < 3.5 && rawAccuracyPercent < 55) {
      scoreOutOf10 = round1(Math.min(scoreOutOf10 * 0.85, 3.5));
      integrityFlags.push({
        severity: 'penalty',
        title: 'Phát hiện tốc độ làm bài quá nhanh bất thường',
        detail: `Thời gian trung bình chỉ ${avgSecondsPerQuestion} giây/câu kèm độ chính xác thấp (${rawAccuracyPercent}%). Điểm bị áp dụng hệ số kiểm soát tính trung thực.`
      });
    }

    if (unansweredCount > 0) {
      integrityFlags.push({
        severity: 'warning',
        title: `Còn ${unansweredCount} câu bỏ trống (tính 0 điểm)`,
        detail: 'Mọi câu chưa trả lời đều được chấm 0 điểm để phản ánh đúng năng lực xử lý thực tế.'
      });
    }

    const transcriptUsedCount = exam.questions.filter(q => q.skill === 'listening' && transcriptSet.has(q.id)).length;
    if (transcriptUsedCount > 0) {
      integrityFlags.push({
        severity: 'info',
        title: `Đã mở hỗ trợ kịch bản (Transcript) ở ${transcriptUsedCount} câu Nghe`,
        detail: 'Mỗi câu đúng có mở Transcript được tính 60% trọng số nghe để đảm bảo công bằng.'
      });
    }

    let { band: ieltsBand, cefr: cefrGrade } = mapScore10ToBandAndCefr(scoreOutOf10);

    const fTotal = cefrMap.A1.total + cefrMap.A2.total;
    const fCorrect = cefrMap.A1.correct + cefrMap.A2.correct;
    const fAcc = fTotal > 0 ? (fCorrect / fTotal) * 100 : 100;
    if (fTotal >= 4 && fAcc < 60 && scoreOutOf10 > 4.6) {
      scoreOutOf10 = Math.min(scoreOutOf10, 4.6);
      ieltsBand = Math.min(ieltsBand, 4.0);
      cefrGrade = capCefr(cefrGrade, 'A2');
      integrityFlags.push({
        severity: 'penalty',
        title: 'Kích hoạt Cổng Kiểm Soát Nền Tảng (A1–A2)',
        detail: `Bạn chỉ đạt ${Math.round(fAcc)}% (${fCorrect}/${fTotal} câu) ở nhóm câu nền tảng A1–A2. Hệ thống giữ trần ở mức A2 / Band 4.0 để ưu tiên củng cố gốc.`
      });
    }

    const cTotal = fTotal + cefrMap.B1.total;
    const cCorrect = fCorrect + cefrMap.B1.correct;
    const cAcc = cTotal > 0 ? (cCorrect / cTotal) * 100 : 100;
    if (cTotal >= 8 && cAcc < 65 && ieltsBand > 5.5) {
      scoreOutOf10 = Math.min(scoreOutOf10, 6.2);
      ieltsBand = Math.min(ieltsBand, 5.5);
      cefrGrade = capCefr(cefrGrade, 'B1');
      integrityFlags.push({
        severity: 'warning',
        title: 'Giới hạn trần do chưa vững khối kiến thức cốt lõi (A1–B1)',
        detail: `Độ chính xác nhóm câu A1–B1 đạt ${Math.round(cAcc)}% (${cCorrect}/${cTotal}), chưa đủ điều kiện xếp hạng B2+ (cần ≥ 65%).`
      });
    }

    const skillMetrics = exam.skills.filter(s => skillMap[s].total > 0).map(skill => {
      const b = skillMap[skill];
      const acc = Math.round((b.correct / b.total) * 100);
      const st = getSkillStatus(acc);
      return {
        skill,
        label: SKILL_LABELS[skill],
        correct: b.correct,
        total: b.total,
        accuracyPercent: acc,
        scoreOutOf10: round1((b.weightEarned / b.weightTotal) * 10),
        status: st.status,
        statusLabel: st.statusLabel,
        color: st.color
      };
    });

    const criticalSkill = skillMetrics.find(s => s.total >= 4 && s.accuracyPercent < 25);
    if (criticalSkill && ieltsBand > 5.5) {
      ieltsBand = 5.5;
      cefrGrade = capCefr(cefrGrade, 'B1');
      scoreOutOf10 = Math.min(scoreOutOf10, 6.3);
      integrityFlags.push({
        severity: 'penalty',
        title: `Điểm liệt kỹ năng: ${criticalSkill.label}`,
        detail: `Kỹ năng ${criticalSkill.label} chỉ đạt ${criticalSkill.accuracyPercent}% (${criticalSkill.correct}/${criticalSkill.total}). Hệ thống giới hạn trần ở Band 5.5.`
      });
    }

    if (ieltsBand > exam.maxCertifiableBand) {
      ieltsBand = exam.maxCertifiableBand;
      cefrGrade = capCefr(cefrGrade, exam.maxCertifiableCefr);
      integrityFlags.push({
        severity: 'info',
        title: `Đạt trần đánh giá của bài ${exam.shortTitle} (${exam.maxCertifiableCefr} / Band ${exam.maxCertifiableBand.toFixed(1)})`,
        detail: 'Bạn đã vượt qua xuất sắc bài kiểm tra nền tảng này. Hãy làm Bài Toàn Diện 30 Câu để định vị dải B2–C2.'
      });
    }

    const cefrTierMetrics = QUESTION_CEFR_ORDER.filter(l => cefrMap[l].total > 0).map(level => ({
      level,
      correct: cefrMap[level].correct,
      total: cefrMap[level].total,
      accuracyPercent: Math.round((cefrMap[level].correct / cefrMap[level].total) * 100)
    }));

    const sortedSkills = [...skillMetrics].sort((a, b) => b.accuracyPercent - a.accuracyPercent);
    const strengths = [], criticalGaps = [];
    for (const s of sortedSkills) {
      if (s.accuracyPercent >= 75) strengths.push(`${s.label}: đạt ${s.accuracyPercent}% (${s.correct}/${s.total} câu — ${s.scoreOutOf10.toFixed(1)}/10).`);
      else if (s.accuracyPercent < 55) criticalGaps.push(`${s.label}: mới đạt ${s.accuracyPercent}% (${s.correct}/${s.total} câu — ${s.statusLabel}).`);
    }
    const cliff = cefrTierMetrics.find(t => t.accuracyPercent < 50);
    if (cliff) criticalGaps.push(`Ngưỡng gãy kiến thức bắt đầu rõ từ bậc CEFR ${cliff.level} (chỉ đạt ${cliff.accuracyPercent}% — ${cliff.correct}/${cliff.total} câu).`);
    if (strengths.length === 0) {
      strengths.push(
        correctCount === 0
          ? 'Chưa ghi nhận điểm mạnh rõ rệt — cần xây dựng lại toàn bộ nền tảng từ bước 1.'
          : `Kỹ năng tương đối tốt nhất là ${sortedSkills[0].label} (${sortedSkills[0].accuracyPercent}%), nhưng vẫn cần củng cố.`
      );
    }
    if (criticalGaps.length === 0) {
      criticalGaps.push('Không phát hiện lỗ hổng nghiêm trọng — tập trung rà soát câu khó bậc C1–C2.');
    }

    return {
      id: 'eval-' + Date.now(),
      examId: exam.id,
      examTitle: exam.title,
      shortTitle: exam.shortTitle,
      completedAt: new Date().toISOString(),
      timeSpentSeconds,
      avgSecondsPerQuestion,
      correctCount,
      answeredCount,
      unansweredCount,
      totalQuestions,
      rawAccuracyPercent,
      scoreOutOf10,
      ieltsBand,
      cefrGrade,
      academicRank: getAcademicRank(scoreOutOf10),
      isRemedialZone: scoreOutOf10 <= 4.5 || ieltsBand <= 4.0,
      skillMetrics,
      cefrTierMetrics,
      integrityFlags,
      transcriptUsedCount,
      strengths,
      criticalGaps,
      answers: { ...answers },
      transcriptUsedIds: [...transcriptSet]
    };
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  function initPlacementModule(options = {}) {
    const root = document.getElementById('lf-placement-root');
    const modalRoot = document.getElementById('lf-placement-modals');
    if (!root || !modalRoot) return;

    const App = window.LinguaFlowApp;
    const activeUser = App.getActiveUser('student');
    const userId = activeUser.id;
    const isOnboarding = Boolean(options.isOnboarding);

    const state = {
      stage: 'hub', // hub | exam | report
      exam: ALL_EXAMS[0],
      currentIndex: 0,
      answers: {},
      flagged: new Set(),
      transcriptUsed: new Set(),
      showTranscript: false,
      audioAccent: 'en-GB',
      audioRate: 0.95,
      isPlayingAudio: false,
      audioError: false,
      elapsedSeconds: 0,
      timerHandle: null,
      result: null,
      reviewTab: 'all',
      history: App.getPlacementHistory(userId)
    };

    const speechSupported = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance !== 'undefined';

    function stopAudio() {
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
      state.isPlayingAudio = false;
    }

    function stopTimer() {
      if (state.timerHandle) {
        clearInterval(state.timerHandle);
        state.timerHandle = null;
      }
    }

    function refreshHistory() {
      state.history = App.getPlacementHistory(userId);
    }

    function closeModal() {
      modalRoot.innerHTML = '';
    }

    function handleSkipOnboarding() {
      stopAudio();
      stopTimer();
      App.markPlacementSkipped(userId);
      App.toast('Đã lưu trạng thái làm sau. Bạn có thể làm bài test bất cứ lúc nào ngay trên Dashboard!', 'teal');
      location.href = 'student-dashboard.html';
    }

    function startExam(examId) {
      stopAudio();
      stopTimer();
      state.exam = ALL_EXAMS.find(e => e.id === examId) || ALL_EXAMS[0];
      state.currentIndex = 0;
      state.answers = {};
      state.flagged = new Set();
      state.transcriptUsed = new Set();
      state.showTranscript = false;
      state.audioError = false;
      state.elapsedSeconds = 0;
      state.result = null;
      state.stage = 'exam';
      state.timerHandle = setInterval(() => {
        state.elapsedSeconds += 1;
        const rem = Math.max(0, state.exam.durationMinutes * 60 - state.elapsedSeconds);
        const el = document.getElementById('lf-pt-countdown');
        if (el) {
          el.textContent = 'Còn lại: ' + fmtClock(rem);
          if (rem <= 120) el.style.color = 'var(--alert-coral)';
        }
        if (rem <= 0) finalizeSubmit();
      }, 1000);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function finalizeSubmit() {
      stopAudio();
      stopTimer();
      closeModal();
      const res = evaluateExamStrictly(
        state.exam,
        state.answers,
        state.elapsedSeconds,
        Array.from(state.transcriptUsed)
      );
      App.savePlacementAttempt(userId, res);
      refreshHistory();
      state.result = res;
      state.reviewTab = 'all';
      state.stage = 'report';
      App.toast(`🎉 Đã cập nhật trình độ CEFR ${res.cefrGrade} (${res.scoreOutOf10.toFixed(1)}/10 • Band ${res.ieltsBand.toFixed(1)}) vào hồ sơ của bạn!`, 'gold');
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openReportByItem(item) {
      if (!item) return;
      stopAudio();
      stopTimer();
      state.exam = ALL_EXAMS.find(e => e.id === item.examId) || ALL_EXAMS[0];
      state.result = item;
      state.reviewTab = 'all';
      state.stage = 'report';
      closeModal();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderToolbar() {
      return `
        <div class="lf-pt-toolbar lf-pt-no-print">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="badge badge-teal">🎯 Khảo thí Định vị CEFR (Pre-A1 – C2)</span>
            <span style="font-size:13px;color:var(--text-muted);">Tài khoản: <strong style="color:var(--text-primary);">${esc(activeUser.name)}</strong></span>
          </div>
          <div class="lf-pt-toolbar-actions">
            ${state.stage !== 'hub' ? '<button class="btn btn-secondary btn-sm" id="lf-pt-btn-hub" type="button">← Danh sách bài thi</button>' : ''}
            <button class="btn btn-secondary btn-sm" id="lf-pt-btn-rules" type="button">🛡️ Quy chuẩn chấm điểm</button>
            <button class="btn btn-secondary btn-sm" id="lf-pt-btn-history" type="button">🕘 Lịch sử của tôi <span class="badge badge-teal" style="margin-left:4px;">${state.history.length}</span></button>
            ${isOnboarding ? '<button class="btn btn-secondary btn-sm" id="lf-pt-btn-skip-top" type="button">Bỏ qua tạm thời / Làm sau →</button>' : '<a href="student-dashboard.html" class="btn btn-secondary btn-sm">Về Dashboard</a>'}
          </div>
        </div>
      `;
    }

    function renderHub() {
      const latest = state.history[0];
      const latestProfile = latest ? CEFR_PROFILES[latest.cefrGrade] : null;
      return `
        <div class="lf-pt-stack-lg">
          ${renderToolbar()}

          <section class="lf-pt-hero">
            <div class="lf-pt-hero-badge">✓ Đánh giá chuẩn nghiêm ngặt LinguaFlow • Không nâng khống điểm</div>
            <h1 class="lf-pt-hero-title">Đo chính xác trình độ tiếng Anh thực tế từ 0.0 đến 10.0</h1>
            <p class="lf-pt-hero-sub">Hệ thống khảo thí định vị 3 gói đề chuẩn hóa từ <strong>20 đến 30 câu hỏi</strong>, áp dụng <strong>khử xác suất đoán mò</strong> và <strong>cổng kiểm soát nền tảng A1–A2</strong>. Kết quả tự động đồng bộ lên hồ sơ và lộ trình học tập của bạn.</p>
            <div class="lf-pt-pillars">
              <div class="lf-pt-pillar"><strong>Thang điểm kép 0.0–10.0</strong><span>Song song thang điểm 10, IELTS Band 0.0–9.0 và CEFR Pre-A1–C2.</span></div>
              <div class="lf-pt-pillar"><strong>Chống đoán mò ngẫu nhiên</strong><span>Đúng ≤ 25% hoặc bấm nhanh bất thường bị hiệu chỉnh về vùng 0.0–2.5.</span></div>
              <div class="lf-pt-pillar"><strong>Cổng kiểm soát nền tảng</strong><span>Sai quá 40% câu A1–A2 bị giữ trần ở mức A2 để ưu tiên củng cố gốc.</span></div>
              <div class="lf-pt-pillar"><strong>Lưu lịch sử theo tài khoản</strong><span>Làm lại không giới hạn và đối chiếu tiến bộ sau từng giai đoạn.</span></div>
            </div>
          </section>

          ${isOnboarding ? `
          <section class="lf-pt-skip-bar">
            <div>
              <strong style="font-size:14.5px;display:block;">Chưa có thời gian làm bài định vị ngay lúc này?</strong>
              <span style="font-size:13px;color:var(--text-muted);">Bạn có thể vào thẳng Dashboard để trải nghiệm trước và quay lại làm bài kiểm tra đầu vào bất cứ lúc nào.</span>
            </div>
            <button type="button" class="btn btn-secondary" id="lf-pt-btn-skip-main">Bỏ qua tạm thời / Làm sau →</button>
          </section>` : ''}

          ${latest && latestProfile ? `
          <section class="lf-pt-card lf-pt-latest">
            <div style="display:flex;align-items:center;gap:14px;">
              <div class="lf-pt-latest-score">${latest.scoreOutOf10.toFixed(1)}</div>
              <div>
                <div style="font-size:11.5px;font-weight:800;color:var(--brand-teal);text-transform:uppercase;">Kết quả khảo thí gần nhất của bạn</div>
                <div style="font-size:15.5px;font-weight:800;margin-top:2px;">${latest.scoreOutOf10.toFixed(1)}/10 • IELTS Band ${latest.ieltsBand.toFixed(1)} • CEFR ${latest.cefrGrade} (${esc(latestProfile.vietnameseLabel)})</div>
                <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">${esc(latest.examTitle)} • Đúng ${latest.correctCount}/${latest.totalQuestions} câu • ${new Date(latest.completedAt).toLocaleString('vi-VN')}</div>
              </div>
            </div>
            <button class="btn btn-primary" id="lf-pt-btn-open-latest" type="button">Xem lại báo cáo đầy đủ →</button>
          </section>` : ''}

          ${!speechSupported ? `
          <div class="lf-pt-audio-warn">
            <span>⚠️ Trình duyệt hiện tại không hỗ trợ phát giọng nói (Web Speech API). Bạn có thể chọn ngay 2 gói <strong>Không cần loa</strong> bên dưới hoặc dùng kịch bản dự phòng.</span>
            <button type="button" class="btn btn-secondary btn-sm" data-start-exam="standard-20">Chuyển sang Quick Test 20 câu →</button>
          </div>` : ''}

          <section>
            <h2 style="margin:0 0 6px;font-family:var(--font-display);font-size:20px;font-weight:800;">Chọn gói bài kiểm tra định vị trình độ</h2>
            <p style="margin:0 0 16px;font-size:13.5px;color:var(--text-muted);">Tất cả đề thi đều có đồng hồ đếm ngược, phân tầng độ khó A1–C2 và giải thích chi tiết từng câu.</p>
            <div class="lf-pt-grid-3">
              ${ALL_EXAMS.map(exam => `
                <div class="lf-pt-card lf-pt-exam-card ${exam.recommended ? 'is-recommended' : ''}">
                  <div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                      <span class="lf-pt-tag ${exam.recommended ? 'lf-pt-tag-teal' : 'lf-pt-tag-muted'}">${esc(exam.badge)}</span>
                      <span style="font-size:12px;font-weight:700;color:var(--text-secondary);">⏱ ${exam.durationMinutes} phút</span>
                    </div>
                    <h3 style="margin:14px 0 8px;font-family:var(--font-display);font-size:16.5px;font-weight:800;line-height:1.35;">${esc(exam.title)}</h3>
                    <p style="margin:0;font-size:13px;color:var(--text-secondary);line-height:1.58;">${esc(exam.subtitle)}</p>
                    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:14px;">
                      ${exam.skills.map(s => `<span class="lf-pt-tag lf-pt-tag-${s}">${esc(SKILL_LABELS[s])}</span>`).join('')}
                    </div>
                  </div>
                  <div style="margin-top:20px;padding-top:14px;border-top:1px solid var(--border-subtle);">
                    <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted);margin-bottom:10px;">
                      <strong style="color:var(--text-primary);">${exam.questions.length} câu hỏi chuẩn hóa</strong>
                      <span>${exam.skills.includes('listening') ? '🎧 Có phần Nghe' : '🔇 Không cần loa'}</span>
                    </div>
                    <button class="btn ${exam.recommended ? 'btn-primary' : 'btn-secondary'}" style="width:100%;" data-start-exam="${exam.id}" type="button">▶ Bắt đầu làm bài ngay</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        </div>
      `;
    }

    function renderExam() {
      const q = state.exam.questions[state.currentIndex];
      const total = state.exam.questions.length;
      const answeredCount = state.exam.questions.filter(x => Boolean(state.answers[x.id])).length;
      const rem = Math.max(0, state.exam.durationMinutes * 60 - state.elapsedSeconds);
      const hasPassage = Boolean(q.passageText);
      const isFlagged = state.flagged.has(q.id);
      const transcriptShown = state.showTranscript || state.transcriptUsed.has(q.id);

      return `
        <div class="lf-pt-stack-md">
          <div class="lf-pt-exam-topbar">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <button class="btn btn-secondary btn-sm" id="lf-pt-exit-exam" type="button">← Thoát</button>
                <div>
                  <div style="font-size:14.5px;font-weight:800;">${esc(state.exam.title)}</div>
                  <div style="font-size:12px;color:var(--text-muted);">Câu ${state.currentIndex + 1}/${total} • Đã chọn <strong style="color:var(--text-primary);">${answeredCount}</strong>/${total}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <div id="lf-pt-countdown" style="padding:7px 12px;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-surface-2);font-size:12.5px;font-weight:800;color:${rem <= 120 ? 'var(--alert-coral)' : 'var(--text-primary)'};">Còn lại: ${fmtClock(rem)}</div>
                <button class="btn btn-primary btn-sm" id="lf-pt-request-submit" type="button">✓ Nộp bài</button>
              </div>
            </div>
            <div class="lf-pt-progress-track"><div class="lf-pt-progress-fill" style="width:${Math.round((answeredCount / total) * 100)}%"></div></div>
            <div class="lf-pt-qpills">
              ${state.exam.questions.map((item, idx) => `
                <button type="button" data-jump="${idx}" class="lf-pt-qpill ${idx === state.currentIndex ? 'is-current' : (state.answers[item.id] ? 'is-answered' : '')}">
                  ${item.number}${state.flagged.has(item.id) ? '<span class="lf-pt-flag-dot"></span>' : ''}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="${hasPassage ? 'lf-pt-grid-12' : ''}" style="${hasPassage ? '' : 'max-width:820px;margin:0 auto;'}">
            ${hasPassage ? `
            <article class="lf-pt-card lf-pt-col-6 lf-pt-passage">
              <span class="lf-pt-tag lf-pt-tag-reading">📖 Văn bản đọc hiểu</span>
              ${q.passageTitle ? `<h2 style="margin:10px 0 14px;font-family:var(--font-display);font-size:18px;font-weight:800;">${esc(q.passageTitle)}</h2>` : ''}
              <div class="lf-pt-serif lf-pt-passage-text">${q.passageText.split('\n\n').map(p => `<p>${esc(p)}</p>`).join('')}</div>
            </article>` : ''}

            <section class="lf-pt-card ${hasPassage ? 'lf-pt-col-6' : ''}">
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
                <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                  <span class="lf-pt-tag lf-pt-tag-teal">Câu ${q.number}</span>
                  <span class="lf-pt-tag lf-pt-tag-${q.skill}">${esc(SKILL_LABELS[q.skill])}</span>
                  <span class="lf-pt-tag lf-pt-tag-muted">${esc(q.subSkill)}</span>
                </div>
                <button class="btn btn-secondary btn-sm" id="lf-pt-flag" type="button" style="${isFlagged ? 'background:var(--effort-gold-bg);border-color:var(--effort-gold);color:var(--effort-gold-text);' : ''}">
                  ⚑ ${isFlagged ? 'Đã đánh dấu' : 'Xem lại sau'}
                </button>
              </div>

              ${q.skill === 'listening' && q.audioScript ? `
              <div class="lf-pt-audio-box">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
                  <div>
                    <div style="font-size:11px;font-weight:800;color:var(--brand-teal);text-transform:uppercase;">🎧 Phần Nghe Hiểu (Web Speech Audio)</div>
                    <div style="font-size:13.5px;font-weight:700;">${esc(q.audioContext || 'Nghe đoạn âm thanh và chọn đáp án')}</div>
                  </div>
                  <div style="display:flex;gap:6px;">
                    <button type="button" data-accent="en-GB" class="btn btn-sm ${state.audioAccent === 'en-GB' ? 'btn-primary' : 'btn-secondary'}">Giọng Anh (UK)</button>
                    <button type="button" data-accent="en-US" class="btn btn-sm ${state.audioAccent === 'en-US' ? 'btn-primary' : 'btn-secondary'}">Giọng Mỹ (US)</button>
                  </div>
                </div>
                <div class="lf-pt-audio-controls">
                  ${state.isPlayingAudio
                    ? '<button type="button" id="lf-pt-stop-audio" class="btn btn-sm" style="background:var(--alert-coral);color:#fff;">■ Dừng phát</button>'
                    : '<button type="button" id="lf-pt-play-audio" class="btn btn-primary btn-sm">🔊 Phát đoạn nghe</button>'}
                  <div style="margin-left:auto;display:flex;align-items:center;gap:6px;font-size:12px;">
                    <span style="color:var(--text-muted);">Tốc độ:</span>
                    ${[0.85, 0.95, 1.15].map((r, i) => `<button type="button" data-rate="${r}" class="btn btn-sm ${state.audioRate === r ? 'btn-primary' : 'btn-secondary'}">${['0.85x', '1.0x', '1.15x'][i]}</button>`).join('')}
                  </div>
                </div>

                ${(!speechSupported || state.audioError) ? `
                <div class="lf-pt-audio-warn">
                  <span>⚠️ Thiết bị/trình duyệt chưa phát được âm thanh. Bạn có thể mở kịch bản dự phòng hoặc chuyển nhanh sang gói thi không cần loa:</span>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <button type="button" class="btn btn-secondary btn-sm" data-switch-no-audio="standard-20">Quick Test 20 câu</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-switch-no-audio="foundation-25">Nền Tảng 25 câu</button>
                  </div>
                </div>` : ''}

                <div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:12px;">
                  <span style="color:var(--text-muted);">Nghe kỹ 1–2 lần trước khi chọn đáp án.</span>
                  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                    <button type="button" id="lf-pt-toggle-transcript" style="background:none;border:none;color:var(--brand-teal);font-weight:700;font-size:12px;cursor:pointer;">
                      ${transcriptShown ? 'Ẩn kịch bản (Transcript)' : 'Không có loa? Mở kịch bản (tính 60% điểm nghe)'}
                    </button>
                    <button type="button" data-switch-no-audio="standard-20" style="background:none;border:none;color:var(--text-muted);font-weight:600;font-size:12px;cursor:pointer;text-decoration:underline;">
                      Đổi sang gói Không cần loa
                    </button>
                  </div>
                </div>

                ${transcriptShown ? `
                  <div style="margin-top:10px;padding:8px 12px;border-radius:8px;background:var(--effort-gold-bg);color:var(--effort-gold-text);font-size:11.5px;font-weight:600;">⚠ Đã ghi nhận mở Transcript cho câu này (hệ số điểm nghe: 60%).</div>
                  <div class="lf-pt-serif" style="margin-top:8px;padding:12px 14px;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border-subtle);font-size:14px;line-height:1.65;">"${esc(q.audioScript)}"</div>
                ` : ''}
              </div>` : ''}

              <h3 style="margin:18px 0 16px;font-size:16.5px;font-weight:700;line-height:1.55;">${esc(q.prompt)}</h3>

              <div style="display:flex;flex-direction:column;gap:10px;">
                ${q.options.map(opt => `
                  <button type="button" data-opt="${opt.id}" class="lf-pt-option ${state.answers[q.id] === opt.id ? 'is-selected' : ''}">
                    <span class="lf-pt-option-letter">${opt.id}</span>
                    <span style="padding-top:2px;font-size:14px;">${esc(opt.text)}</span>
                  </button>
                `).join('')}
              </div>

              <div style="margin-top:22px;padding-top:16px;border-top:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:12px;">
                <button class="btn btn-secondary" id="lf-pt-prev" type="button" ${state.currentIndex === 0 ? 'disabled' : ''}>← Câu trước</button>
                ${state.currentIndex < total - 1
                  ? '<button class="btn btn-primary" id="lf-pt-next" type="button">Câu tiếp theo →</button>'
                  : '<button class="btn btn-gold" id="lf-pt-finish" type="button">✓ Hoàn thành &amp; Chấm điểm</button>'}
              </div>
            </section>
          </div>
        </div>
      `;
    }

    function renderReport() {
      const r = state.result;
      const profile = CEFR_PROFILES[r.cefrGrade];
      const radius = 48, circ = 2 * Math.PI * radius;
      const dashOffset = circ * (1 - clamp(r.ieltsBand / 9, 0, 1));

      const filtered = state.exam.questions.filter(q => {
        const ok = r.answers[q.id] === q.correctOptionId;
        if (state.reviewTab === 'wrong') return !ok;
        if (state.reviewTab === 'correct') return ok;
        return true;
      });

      return `
        <div class="lf-pt-stack-lg">
          ${renderToolbar()}

          <section class="lf-pt-card" style="padding:0;overflow:hidden;">
            <div class="lf-pt-hero ${r.isRemedialZone ? 'is-remedial' : ''}" style="border-radius:0;box-shadow:none;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:22px;">
                <div style="flex:1;min-width:260px;">
                  <div class="lf-pt-hero-badge">✓ Báo Cáo Khảo Thí Nghiêm Ngặt • ${esc(r.examTitle)}</div>
                  <h1 class="lf-pt-hero-title">CEFR ${profile.cefr} — ${esc(profile.vietnameseLabel)}</h1>
                  <div style="margin-top:6px;font-size:14px;font-weight:700;color:#fde68a;">Xếp loại học lực: ${esc(r.academicRank)}</div>
                  <p class="lf-pt-hero-sub" style="font-size:14px;">${esc(profile.strictAssessment)}</p>
                  <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:8px;">
                    <span class="lf-pt-tag" style="background:rgba(255,255,255,0.16);color:#fff;">✓ Đúng ${r.correctCount}/${r.totalQuestions} câu (${r.rawAccuracyPercent}%)</span>
                    <span class="lf-pt-tag" style="background:rgba(255,255,255,0.16);color:#fff;">⏱ Thời gian: ${fmtClock(r.timeSpentSeconds)} (TB ${r.avgSecondsPerQuestion}s/câu)</span>
                    ${r.unansweredCount > 0 ? `<span class="lf-pt-tag" style="background:rgba(244,63,94,0.35);color:#ffe4e6;">Bỏ trống: ${r.unansweredCount} câu</span>` : ''}
                  </div>
                </div>

                <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;">
                  <div class="lf-pt-score-box">
                    <div style="font-size:11px;font-weight:700;color:rgba(255,255,255,0.85);text-transform:uppercase;">Thang điểm 10</div>
                    <div style="margin-top:4px;"><span style="font-size:36px;font-weight:900;font-family:var(--font-display);">${r.scoreOutOf10.toFixed(1)}</span><span style="font-size:14px;opacity:.8;">/10</span></div>
                    <div style="margin-top:6px;font-size:10.5px;font-weight:700;background:rgba(255,255,255,0.16);padding:3px 9px;border-radius:999px;display:inline-block;">Đã trừ đoán mò</div>
                  </div>

                  <div class="lf-pt-score-box" style="display:flex;align-items:center;gap:14px;text-align:left;">
                    <div style="position:relative;width:106px;height:106px;">
                      <svg width="106" height="106" viewBox="0 0 120 120" style="transform:rotate(-90deg);">
                        <circle cx="60" cy="60" r="${radius}" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="10" />
                        <circle cx="60" cy="60" r="${radius}" fill="none" stroke="${profile.accentColor}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}" />
                      </svg>
                      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;">
                        <span style="font-size:10px;opacity:.85;font-weight:700;">IELTS BAND</span>
                        <span style="font-size:26px;font-weight:900;font-family:var(--font-display);">${r.ieltsBand.toFixed(1)}</span>
                      </div>
                    </div>
                    <div style="font-size:12px;">
                      <div style="opacity:.8;">Dải CEFR</div>
                      <div style="font-weight:800;">${profile.cefr} (${profile.ieltsBandRange})</div>
                      <div style="margin-top:8px;opacity:.8;">Trạng thái</div>
                      <div style="margin-top:3px;display:inline-block;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:800;background:${r.isRemedialZone ? '#f43f5e' : '#10b981'};">
                        ${r.isRemedialZone ? 'Cần học lại gốc' : 'Đủ nền tảng'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="lf-pt-no-print" style="padding:14px 22px;background:var(--bg-surface-2);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
              <span style="font-size:12.5px;color:var(--text-muted);">Ngày đánh giá: <strong style="color:var(--text-primary);">${new Date(r.completedAt).toLocaleString('vi-VN')}</strong></span>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <button class="btn btn-secondary btn-sm" id="lf-pt-print" type="button">🖨 In / Lưu PDF</button>
                <button class="btn btn-secondary btn-sm" id="lf-pt-retake" type="button">↻ Thi lại bài này</button>
                <button class="btn btn-secondary btn-sm" id="lf-pt-back-hub" type="button">Chọn bài khác</button>
                <a href="student-dashboard.html" class="btn btn-primary btn-sm">Vào Dashboard Học tập →</a>
              </div>
            </div>
          </section>

          ${r.isRemedialZone ? `
          <section class="lf-pt-remedial-alert">
            <div style="font-size:15.5px;font-weight:800;">⚠ Cảnh báo định hướng (Vùng điểm yếu 0.0 – 4.0): ${esc(profile.verdictHeadline)}</div>
            <p style="margin:8px 0 0;font-size:13.5px;color:var(--text-primary);"><strong>Điều KHÔNG nên làm lúc này:</strong> ${esc(profile.doNotDoYet)}</p>
          </section>` : ''}

          ${r.integrityFlags.length > 0 ? `
          <section class="lf-pt-card">
            <h2 style="margin:0 0 14px;font-family:var(--font-display);font-size:16px;font-weight:800;">🛡 Ghi nhận kiểm định tính nghiêm ngặt (Strict Audit Log)</h2>
            <div class="lf-pt-stack-md">
              ${r.integrityFlags.map(f => `
                <div class="lf-pt-audit-flag ${f.severity}">
                  <strong>${esc(f.title)}</strong>
                  <div style="margin-top:4px;color:var(--text-secondary);">${esc(f.detail)}</div>
                </div>
              `).join('')}
            </div>
          </section>` : ''}

          <div class="lf-pt-grid-12">
            <section class="lf-pt-card lf-pt-col-7">
              <h2 style="margin:0 0 4px;font-family:var(--font-display);font-size:16px;font-weight:800;">Đánh giá chi tiết từng kỹ năng</h2>
              <p style="margin:0 0 16px;font-size:12.5px;color:var(--text-muted);">Điểm quy đổi theo thang 10.0 dựa trên trọng số độ khó từng câu.</p>
              <div class="lf-pt-stack-md">
                ${r.skillMetrics.map(m => `
                  <div style="padding:14px;border-radius:12px;background:var(--bg-surface-2);border:1px solid var(--border-subtle);">
                    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center;">
                      <strong style="font-size:14px;">${esc(m.label)}</strong>
                      <div style="display:flex;align-items:center;gap:8px;font-size:12px;">
                        <strong>${m.scoreOutOf10.toFixed(1)}/10 (${m.correct}/${m.total} — ${m.accuracyPercent}%)</strong>
                        <span class="lf-pt-tag" style="background:${m.color}20;color:${m.color};border-color:${m.color}44;">${esc(m.statusLabel)}</span>
                      </div>
                    </div>
                    <div class="lf-pt-bar-bg"><div class="lf-pt-bar-val" style="width:${Math.max(3, m.accuracyPercent)}%;background:${m.color};"></div></div>
                  </div>
                `).join('')}
              </div>
            </section>

            <section class="lf-pt-card lf-pt-col-5" style="display:flex;flex-direction:column;justify-content:space-between;gap:18px;">
              <div>
                <h2 style="margin:0 0 4px;font-family:var(--font-display);font-size:16px;font-weight:800;">Biểu đồ ngưỡng gãy kiến thức (A1 → C2)</h2>
                <p style="margin:0 0 16px;font-size:12.5px;color:var(--text-muted);">Phát hiện chính xác bậc kiến thức bắt đầu bị đứt gãy.</p>
                <div class="lf-pt-tier-grid">
                  ${r.cefrTierMetrics.map(t => {
                    const cls = t.accuracyPercent >= 65 ? 'pass' : (t.accuracyPercent < 40 ? 'fail' : 'mid');
                    const col = t.accuracyPercent >= 65 ? 'var(--progress-green)' : (t.accuracyPercent < 40 ? 'var(--alert-coral)' : 'var(--effort-gold-text)');
                    return `<div class="lf-pt-tier-card ${cls}">
                      <div style="font-size:12px;font-weight:800;">${t.level}</div>
                      <div style="font-size:20px;font-weight:900;color:${col};margin:2px 0;">${t.accuracyPercent}%</div>
                      <div style="font-size:11px;color:var(--text-secondary);">${t.correct}/${t.total} câu</div>
                    </div>`;
                  }).join('')}
                </div>
              </div>
              <div style="border-top:1px solid var(--border-subtle);padding-top:14px;font-size:12.5px;">
                <div style="font-weight:800;color:var(--progress-green);text-transform:uppercase;">Điểm mạnh xác nhận</div>
                <ul style="margin:6px 0 12px;padding-left:18px;color:var(--text-secondary);">${r.strengths.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
                <div style="font-weight:800;color:var(--alert-coral);text-transform:uppercase;">Lỗ hổng ưu tiên khắc phục</div>
                <ul style="margin:6px 0 0;padding-left:18px;color:var(--text-secondary);">${r.criticalGaps.map(g => `<li>${esc(g)}</li>`).join('')}</ul>
              </div>
            </section>
          </div>

          <section class="lf-pt-card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
              <h2 style="margin:0;font-family:var(--font-display);font-size:16px;font-weight:800;">🧭 Định hướng học tập cá nhân hóa cho trình độ ${profile.cefr} (${esc(profile.vietnameseLabel)})</h2>
              <span class="lf-pt-tag lf-pt-tag-muted">Mục tiêu tiếp theo từ Band ${r.ieltsBand.toFixed(1)}</span>
            </div>
            ${!r.isRemedialZone ? `<div style="margin-top:12px;padding:12px 14px;border-radius:12px;background:var(--effort-gold-bg);border:1px solid rgba(245,158,11,0.35);font-size:13px;color:var(--text-primary);"><strong>Lưu ý tránh sai lầm:</strong> ${esc(profile.doNotDoYet)}</div>` : ''}
            <div class="lf-pt-grid-2" style="margin-top:16px;">
              ${profile.orientationPhases.map(p => `
                <div style="padding:16px;border-radius:14px;background:var(--bg-surface-2);border:1px solid var(--border-subtle);">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <strong style="font-size:14px;">${esc(p.phase)}</strong>
                    <span class="lf-pt-tag lf-pt-tag-listening">${esc(p.duration)}</span>
                  </div>
                  <div style="margin-top:6px;font-size:12.5px;font-weight:700;color:var(--brand-teal);">Mục tiêu: ${esc(p.goal)}</div>
                  <ul style="margin:10px 0 0;padding-left:18px;font-size:13px;color:var(--text-secondary);line-height:1.6;">
                    ${p.concreteTasks.map(t => `<li>${esc(t)}</li>`).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>
          </section>

          <section class="lf-pt-card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
              <div>
                <h2 style="margin:0;font-family:var(--font-display);font-size:16px;font-weight:800;">Kiểm tra chi tiết từng câu hỏi &amp; Hướng dẫn sửa lỗi</h2>
                <p style="margin:4px 0 0;font-size:12.5px;color:var(--text-muted);">Toàn bộ ${state.exam.questions.length} câu kèm giải thích và hướng khắc phục.</p>
              </div>
              <div class="lf-pt-no-print" style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" data-rtab="all" class="btn btn-sm ${state.reviewTab === 'all' ? 'btn-primary' : 'btn-secondary'}">Tất cả (${state.exam.questions.length})</button>
                <button type="button" data-rtab="wrong" class="btn btn-sm ${state.reviewTab === 'wrong' ? 'btn-primary' : 'btn-secondary'}">Câu sai (${r.totalQuestions - r.correctCount})</button>
                <button type="button" data-rtab="correct" class="btn btn-sm ${state.reviewTab === 'correct' ? 'btn-primary' : 'btn-secondary'}">Câu đúng (${r.correctCount})</button>
              </div>
            </div>

            <div class="lf-pt-stack-md" style="margin-top:18px;">
              ${filtered.length === 0 ? '<div style="text-align:center;padding:28px;color:var(--text-muted);border:1px dashed var(--border-subtle);border-radius:12px;">Không có câu hỏi nào trong mục lọc này.</div>' : filtered.map(q => {
                const ua = r.answers[q.id];
                const ok = ua === q.correctOptionId;
                const uOpt = q.options.find(o => o.id === ua);
                const cOpt = q.options.find(o => o.id === q.correctOptionId);
                return `
                  <div class="lf-pt-review-card ${ok ? 'ok' : 'bad'}">
                    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
                      <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                        <strong>${ok ? '✓' : '✗'} Câu ${q.number}</strong>
                        <span class="lf-pt-tag lf-pt-tag-${q.skill}">${esc(SKILL_LABELS[q.skill])}</span>
                        <span class="lf-pt-tag lf-pt-tag-muted">${q.cefrLevel} • ${esc(q.subSkill)}</span>
                      </div>
                      <strong style="font-size:12px;color:${ok ? 'var(--progress-green)' : 'var(--alert-coral)'};">${ok ? 'Chính xác' : (uOpt ? 'Sai' : 'Bỏ trống (0 điểm)')}</strong>
                    </div>
                    <p style="margin:10px 0;font-size:14px;font-weight:600;">${esc(q.prompt)}</p>
                    <div class="lf-pt-grid-2" style="gap:10px;font-size:12.5px;">
                      <div style="padding:10px 12px;border-radius:10px;background:${ok ? 'var(--progress-green-bg)' : 'var(--alert-coral-bg)'};color:${ok ? 'var(--progress-green)' : 'var(--alert-coral)'};">
                        <strong>Bạn chọn:</strong> ${uOpt ? esc(uOpt.id + '. ' + uOpt.text) : 'Không trả lời'}
                      </div>
                      ${!ok && cOpt ? `<div style="padding:10px 12px;border-radius:10px;background:var(--progress-green-bg);color:var(--progress-green);"><strong>Đáp án chuẩn:</strong> ${esc(cOpt.id + '. ' + cOpt.text)}</div>` : ''}
                    </div>
                    <div style="margin-top:10px;padding:12px 14px;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border-subtle);font-size:12.5px;line-height:1.6;color:var(--text-secondary);">
                      <div>${esc(q.explanation)}</div>
                      <div style="margin-top:8px;display:inline-block;padding:4px 10px;border-radius:8px;background:var(--effort-gold-bg);color:var(--effort-gold-text);font-weight:700;">💡 Hướng khắc phục: ${esc(q.remediationTip)}</div>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </section>
        </div>
      `;
    }

    function openRulesModal() {
      modalRoot.innerHTML = `
        <div class="lf-pt-overlay" id="lf-pt-modal-bg" role="dialog" aria-modal="true">
          <div class="lf-pt-modal">
            <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;border-bottom:1px solid var(--border-subtle);">
              <strong style="font-size:16px;">🛡 Quy chuẩn chấm điểm nghiêm ngặt của LinguaFlow</strong>
              <button class="btn btn-secondary btn-sm" id="lf-pt-close-modal" type="button">✕</button>
            </div>
            <div style="margin-top:14px;font-size:13.5px;line-height:1.65;color:var(--text-secondary);display:flex;flex-direction:column;gap:12px;">
              <div><strong style="color:var(--text-primary);">1. Chấm theo trọng số CEFR (A1 → C2):</strong> Câu khó mang trọng số cao hơn (A1: 1.0 → C2: 3.5), quy đổi đồng thời sang Thang 10 (0.0–10.0), IELTS Band (0.0–9.0) và CEFR (Pre-A1–C2).</div>
              <div><strong style="color:var(--text-primary);">2. Khử xác suất đoán mò:</strong> Chọn bừa 4 đáp án có xác suất đúng 25%. Làm đúng ≤ 25% bị nén chặt về vùng yếu 0.0–2.2/10 (Band 0.0–2.0), không nâng khống điểm.</div>
              <div><strong style="color:var(--text-primary);">3. Cổng kiểm soát nền tảng (A1–A2):</strong> Sai quá 40% câu nền tảng A1–A2 sẽ bị giữ trần tối đa A2 / Band 4.0. Kỹ năng chính dưới 25% (điểm liệt) bị giữ trần Band 5.5.</div>
              <div><strong style="color:var(--text-primary);">4. Kiểm soát bài nghe &amp; tốc độ:</strong> Mở Transcript câu Nghe chỉ tính 60% trọng số; bấm nhanh bất thường (&lt; 3.5s/câu kèm độ chính xác thấp) bị áp dụng hệ số phạt.</div>
            </div>
            <div style="margin-top:20px;text-align:right;"><button class="btn btn-primary btn-sm" id="lf-pt-ok-modal" type="button">Đã hiểu</button></div>
          </div>
        </div>`;
      document.getElementById('lf-pt-close-modal').onclick = closeModal;
      document.getElementById('lf-pt-ok-modal').onclick = closeModal;
      document.getElementById('lf-pt-modal-bg').onclick = (e) => { if (e.target.id === 'lf-pt-modal-bg') closeModal(); };
    }

    function openSubmitConfirmModal() {
      const total = state.exam.questions.length;
      const answered = state.exam.questions.filter(q => Boolean(state.answers[q.id])).length;
      modalRoot.innerHTML = `
        <div class="lf-pt-overlay" id="lf-pt-modal-bg" role="dialog" aria-modal="true">
          <div class="lf-pt-modal" style="max-width:440px;">
            <h3 style="margin:0;font-family:var(--font-display);font-size:17px;font-weight:800;">Xác nhận nộp bài khảo thí?</h3>
            <p style="margin:10px 0 0;font-size:14px;color:var(--text-secondary);">
              Bạn đã hoàn thành <strong style="color:var(--text-primary);">${answered}/${total} câu</strong>.
              ${answered < total ? `Còn ${total - answered} câu chưa trả lời sẽ bị tính 0 điểm theo quy chuẩn nghiêm ngặt.` : 'Tất cả câu hỏi đã được trả lời.'}
            </p>
            <div style="margin-top:20px;display:flex;justify-content:flex-end;gap:10px;">
              <button class="btn btn-secondary btn-sm" id="lf-pt-cancel-sub" type="button">Kiểm tra lại</button>
              <button class="btn btn-primary btn-sm" id="lf-pt-confirm-sub" type="button">Nộp bài &amp; Chấm ngay</button>
            </div>
          </div>
        </div>`;
      document.getElementById('lf-pt-cancel-sub').onclick = closeModal;
      document.getElementById('lf-pt-confirm-sub').onclick = finalizeSubmit;
      document.getElementById('lf-pt-modal-bg').onclick = (e) => { if (e.target.id === 'lf-pt-modal-bg') closeModal(); };
    }

    function openHistoryDrawer() {
      refreshHistory();
      modalRoot.innerHTML = `
        <div class="lf-pt-drawer-wrap" id="lf-pt-drawer-bg">
          <div class="lf-pt-drawer">
            <div style="padding:16px 20px;border-bottom:1px solid var(--border-subtle);display:flex;justify-content:space-between;align-items:center;">
              <div>
                <strong style="font-size:15px;display:block;">Lịch sử khảo thí (${state.history.length})</strong>
                <small style="color:var(--text-muted);font-size:11.5px;">Tài khoản: ${esc(activeUser.name)}</small>
              </div>
              <div style="display:flex;gap:6px;">
                ${state.history.length ? '<button class="btn btn-secondary btn-sm" id="lf-pt-clear-hist" type="button" style="color:var(--alert-coral);">Xóa lịch sử</button>' : ''}
                <button class="btn btn-secondary btn-sm" id="lf-pt-close-hist" type="button">✕</button>
              </div>
            </div>
            <div style="flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px;">
              ${state.history.length === 0
                ? '<div style="text-align:center;padding:48px 16px;color:var(--text-muted);font-size:13px;">Bạn chưa có lịch sử làm bài định vị nào.</div>'
                : state.history.map((item, idx) => `
                  <button type="button" data-hist="${idx}" class="lf-pt-hist-item">
                    <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
                      <strong style="font-size:13px;">${esc(item.examTitle)}</strong>
                      <span class="lf-pt-tag lf-pt-tag-teal">${item.cefrGrade}</span>
                    </div>
                    <div style="margin-top:8px;font-size:12.5px;color:var(--text-secondary);display:flex;justify-content:space-between;">
                      <strong style="color:var(--text-primary);">${item.scoreOutOf10.toFixed(1)}/10 • Band ${item.ieltsBand.toFixed(1)}</strong>
                      <span>${item.correctCount}/${item.totalQuestions} câu</span>
                    </div>
                    <div style="margin-top:4px;font-size:11.5px;color:var(--text-muted);">${new Date(item.completedAt).toLocaleString('vi-VN')}</div>
                  </button>`).join('')}
            </div>
          </div>
        </div>`;
      document.getElementById('lf-pt-close-hist').onclick = closeModal;
      const clr = document.getElementById('lf-pt-clear-hist');
      if (clr) {
        clr.onclick = () => {
          App.clearPlacementHistory(userId);
          refreshHistory();
          closeModal();
          if (state.stage === 'hub') render();
          App.toast('Đã xóa lịch sử khảo thí của tài khoản hiện tại.');
        };
      }
      document.getElementById('lf-pt-drawer-bg').onclick = (e) => { if (e.target.id === 'lf-pt-drawer-bg') closeModal(); };
      modalRoot.querySelectorAll('[data-hist]').forEach(btn => {
        btn.onclick = () => openReportByItem(state.history[Number(btn.dataset.hist)]);
      });
    }

    function bindEvents() {
      const btnHub = document.getElementById('lf-pt-btn-hub');
      if (btnHub) btnHub.onclick = () => { stopAudio(); stopTimer(); state.stage = 'hub'; render(); };
      const btnRules = document.getElementById('lf-pt-btn-rules');
      if (btnRules) btnRules.onclick = openRulesModal;
      const btnHist = document.getElementById('lf-pt-btn-history');
      if (btnHist) btnHist.onclick = openHistoryDrawer;
      const btnSkipTop = document.getElementById('lf-pt-btn-skip-top');
      if (btnSkipTop) btnSkipTop.onclick = handleSkipOnboarding;
      const btnSkipMain = document.getElementById('lf-pt-btn-skip-main');
      if (btnSkipMain) btnSkipMain.onclick = handleSkipOnboarding;

      root.querySelectorAll('[data-start-exam]').forEach(b => {
        b.onclick = () => startExam(b.dataset.startExam);
      });
      const openLatest = document.getElementById('lf-pt-btn-open-latest');
      if (openLatest) openLatest.onclick = () => openReportByItem(state.history[0]);

      if (state.stage === 'exam') {
        const q = state.exam.questions[state.currentIndex];
        document.getElementById('lf-pt-exit-exam').onclick = () => { stopAudio(); stopTimer(); state.stage = 'hub'; render(); };
        document.getElementById('lf-pt-request-submit').onclick = openSubmitConfirmModal;
        document.getElementById('lf-pt-flag').onclick = () => {
          if (state.flagged.has(q.id)) state.flagged.delete(q.id);
          else state.flagged.add(q.id);
          render();
        };
        root.querySelectorAll('[data-jump]').forEach(b => {
          b.onclick = () => { stopAudio(); state.currentIndex = Number(b.dataset.jump); state.showTranscript = false; render(); };
        });
        root.querySelectorAll('[data-opt]').forEach(b => {
          b.onclick = () => { state.answers[q.id] = b.dataset.opt; render(); };
        });
        const prev = document.getElementById('lf-pt-prev');
        if (prev) prev.onclick = () => { if (state.currentIndex > 0) { stopAudio(); state.currentIndex--; state.showTranscript = false; render(); } };
        const next = document.getElementById('lf-pt-next');
        if (next) next.onclick = () => { if (state.currentIndex < state.exam.questions.length - 1) { stopAudio(); state.currentIndex++; state.showTranscript = false; render(); } };
        const fin = document.getElementById('lf-pt-finish');
        if (fin) fin.onclick = openSubmitConfirmModal;

        root.querySelectorAll('[data-switch-no-audio]').forEach(b => {
          b.onclick = () => startExam(b.dataset.switchNoAudio);
        });

        const playBtn = document.getElementById('lf-pt-play-audio');
        if (playBtn) {
          playBtn.onclick = () => {
            if (!speechSupported) {
              state.audioError = true;
              render();
              return;
            }
            try {
              window.speechSynthesis.cancel();
              const u = new SpeechSynthesisUtterance(q.audioScript);
              u.lang = state.audioAccent;
              u.rate = state.audioRate;
              const voices = window.speechSynthesis.getVoices() || [];
              const v = voices.find(x => x.lang.toLowerCase().startsWith(state.audioAccent.toLowerCase())) ||
                        voices.find(x => x.lang.toLowerCase().startsWith('en'));
              if (v) u.voice = v;
              u.onstart = () => { state.isPlayingAudio = true; state.audioError = false; render(); };
              u.onend = () => { state.isPlayingAudio = false; render(); };
              u.onerror = () => { state.isPlayingAudio = false; state.audioError = true; render(); };
              window.speechSynthesis.speak(u);
            } catch (_) {
              state.isPlayingAudio = false;
              state.audioError = true;
              render();
            }
          };
        }
        const stopBtn = document.getElementById('lf-pt-stop-audio');
        if (stopBtn) stopBtn.onclick = () => { stopAudio(); render(); };
        root.querySelectorAll('[data-accent]').forEach(b => {
          b.onclick = () => { state.audioAccent = b.dataset.accent; render(); };
        });
        root.querySelectorAll('[data-rate]').forEach(b => {
          b.onclick = () => { state.audioRate = Number(b.dataset.rate); render(); };
        });
        const transBtn = document.getElementById('lf-pt-toggle-transcript');
        if (transBtn) {
          transBtn.onclick = () => {
            const shown = state.showTranscript || state.transcriptUsed.has(q.id);
            if (!shown) { state.transcriptUsed.add(q.id); state.showTranscript = true; }
            else { state.showTranscript = !state.showTranscript; }
            render();
          };
        }
      }

      if (state.stage === 'report') {
        const pr = document.getElementById('lf-pt-print');
        if (pr) pr.onclick = () => window.print();
        const rt = document.getElementById('lf-pt-retake');
        if (rt) rt.onclick = () => startExam(state.exam.id);
        const bh = document.getElementById('lf-pt-back-hub');
        if (bh) bh.onclick = () => { state.stage = 'hub'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
        root.querySelectorAll('[data-rtab]').forEach(b => {
          b.onclick = () => { state.reviewTab = b.dataset.rtab; render(); };
        });
      }
    }

    function render() {
      if (state.stage === 'hub') root.innerHTML = renderHub();
      else if (state.stage === 'exam') root.innerHTML = renderExam();
      else if (state.stage === 'report') root.innerHTML = renderReport();
      bindEvents();
    }

    window.addEventListener('keydown', (e) => {
      if (state.stage !== 'exam' || modalRoot.innerHTML !== '') return;
      const q = state.exam.questions[state.currentIndex];
      const k = e.key.toUpperCase();
      const idx = { '1': 0, '2': 1, '3': 2, '4': 3, A: 0, B: 1, C: 2, D: 3 }[k];
      if (idx !== undefined && q.options[idx]) {
        e.preventDefault();
        state.answers[q.id] = q.options[idx].id;
        render();
      } else if (e.key === 'ArrowRight' && state.currentIndex < state.exam.questions.length - 1) {
        e.preventDefault(); stopAudio(); state.currentIndex++; state.showTranscript = false; render();
      } else if (e.key === 'ArrowLeft' && state.currentIndex > 0) {
        e.preventDefault(); stopAudio(); state.currentIndex--; state.showTranscript = false; render();
      }
    });

    render();

    // Handle deep links from Dashboard (?view=history or ?view=latest)
    if (options.initialView === 'latest' && state.history.length > 0) {
      openReportByItem(state.history[0]);
    } else if (options.initialView === 'history') {
      openHistoryDrawer();
    }
  }

  window.LinguaFlowPlacement = {
    init: initPlacementModule,
    evaluateExamStrictly,
    CEFR_PROFILES
  };
})();
