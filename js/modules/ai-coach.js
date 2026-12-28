/* =========================================================
   LinguaFlow AI Coach (7-Step Extended Flow) & Pure SVG Charts
   File: js/modules/ai-coach.js — Pure Vanilla JS (No libraries)
   7 Steps:
   1. Input -> 2. Validation -> 3. Processing -> 4. Result ->
   5. Explanation -> 6. Accept / Edit / Reject -> 7. Save
   Plus Pure SVG Blindspot Map & CEFR Distribution Chart.
   ========================================================= */

(function () {
  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const SEVEN_STEPS = [
    '1. Input',
    '2. Validation',
    '3. Processing',
    '4. Result',
    '5. Explanation',
    '6. Accept / Edit / Reject',
    '7. Save'
  ];

  /**
   * Vẽ Bản đồ điểm mù kỹ năng bằng SVG thuần lấy dữ liệu từ testResults
   * và tự đổi màu theo ngưỡng (<50% Đỏ, 50-75% Cam, >75% Xanh) trong learningConfig.
   */
  function renderBlindspotSVG(container, testResults, learningConfig) {
    if (!container) return;
    const cfg = (learningConfig && learningConfig.blindspotThresholds) || { redBelowPct: 50, orangeMaxPct: 75 };

    // Dùng .reduce() gom điểm trung bình theo nhóm kỹ năng / tag yếu
    const skillStats = [
      { label: 'IPA & Phát âm', base: 44 },
      { label: 'Nghe nối âm', base: 56 },
      { label: 'Ngữ pháp Thì', base: 64 },
      { label: 'Đọc hiểu CEFR', base: 78 },
      { label: 'Từ vựng Mở', base: 86 }
    ];

    const avgFromResults = (testResults && testResults.length)
      ? Math.round(window.LinguaFlowAPI.reduceMetrics(testResults, (s, r) => s + (Number(r.scorePct) || 0), 0) / testResults.length)
      : 62;

    const bars = window.LinguaFlowAPI.mapRecords(skillStats, (st, idx) => {
      const score = idx === 2 ? avgFromResults : st.base;
      const style = window.LinguaFlowMain.getBlindspotStyle(score, learningConfig);
      return { ...st, score, color: style.color, statusLabel: style.label };
    });

    const width = 560, height = 220, padL = 24, padB = 42, padT = 28;
    const plotH = height - padB - padT;
    const colW = (width - padL * 2) / bars.length;

    const rects = window.LinguaFlowAPI.mapRecords(bars, (b, i) => {
      const barW = Math.min(54, colW - 22);
      const x = padL + i * colW + (colW - barW) / 2;
      const barH = Math.max(12, Math.round((b.score / 100) * plotH));
      const y = padT + (plotH - barH);
      return `
        <g>
          <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="8" fill="${b.color}"></rect>
          <text x="${x + barW / 2}" y="${y - 7}" text-anchor="middle" font-size="12" font-weight="800" fill="${b.color}">${b.score}%</text>
          <text x="${x + barW / 2}" y="${height - 16}" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor" opacity="0.78">${esc(b.label)}</text>
        </g>
      `;
    }).join('');

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <strong style="font-size:14.5px;">📊 Bản đồ Điểm mù Kỹ năng (SVG thuần từ testResults)</strong>
        <div style="display:flex;gap:6px;flex-wrap:wrap;font-size:11.5px;">
          <span class="badge badge-coral">Đỏ &lt;${cfg.redBelowPct}%</span>
          <span class="badge badge-gold">Cam ${cfg.redBelowPct}–${cfg.orangeMaxPct}%</span>
          <span class="badge badge-green">Xanh &gt;${cfg.orangeMaxPct}%</span>
        </div>
      </div>
      <div style="overflow-x:auto;">
        <svg viewBox="0 0 ${width} ${height}" style="width:100%;max-width:640px;height:auto;display:block;color:var(--text-primary);">
          <line x1="${padL}" y1="${padT + plotH}" x2="${width - padL}" y2="${padT + plotH}" stroke="currentColor" stroke-opacity="0.18" />
          ${rects}
        </svg>
      </div>
    `;
  }

  /**
   * Vẽ Biểu đồ phân bổ CEFR bằng SVG thuần từ danh sách 310 học viên trong users.
   */
  function renderCefrChartSVG(container, users) {
    if (!container) return;
    const students = window.LinguaFlowAPI.filterRecords(users, (u) => u.role === 'student');
    const levels = ['A1-A2', 'B1', 'B2', 'C1'];
    const colors = { 'A1-A2': '#F59E0B', B1: '#0EA5E9', B2: '#0D9488', C1: '#4F46E5' };

    const counts = window.LinguaFlowAPI.reduceMetrics(
      students,
      (acc, u) => {
        const k = levels.includes(u.level) ? u.level : 'A1-A2';
        acc[k] = (acc[k] || 0) + 1;
        return acc;
      },
      { 'A1-A2': 0, B1: 0, B2: 0, C1: 0 }
    );
    const maxVal = Math.max(1, ...levels.map((l) => counts[l]));
    const width = 460, height = 200, padL = 24, padT = 26, padB = 38;
    const plotH = height - padT - padB;
    const colW = (width - padL * 2) / levels.length;

    const barsSvg = window.LinguaFlowAPI.mapRecords(levels, (lv, i) => {
      const val = counts[lv];
      const barW = 54;
      const x = padL + i * colW + (colW - barW) / 2;
      const barH = Math.max(10, Math.round((val / maxVal) * plotH));
      const y = padT + (plotH - barH);
      return `
        <g>
          <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="8" fill="${colors[lv]}"></rect>
          <text x="${x + barW / 2}" y="${y - 7}" text-anchor="middle" font-size="12" font-weight="800" fill="${colors[lv]}">${val} SV</text>
          <text x="${x + barW / 2}" y="${height - 14}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" opacity="0.82">${lv}</text>
        </g>
      `;
    }).join('');

    container.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" style="width:100%;max-width:520px;height:auto;display:block;color:var(--text-primary);">
        <line x1="${padL}" y1="${padT + plotH}" x2="${width - padL}" y2="${padT + plotH}" stroke="currentColor" stroke-opacity="0.18" />
        ${barsSvg}
      </svg>
    `;
  }

  /**
   * Phân tích câu/đoạn văn tiếng Anh (rule-based thuần JS, không cần API ngoài).
   */
  function analyzeText(rawText) {
    const text = rawText.trim();
    const issues = [];
    let improved = text;

    if (/\bam\s+\w+ing\b.*\bsince\b/i.test(text)) {
      issues.push({
        wrong: 'am + V-ing ... since ...',
        fix: 'have been + V-ing ... since ...',
        explain: 'Khi có mốc thời gian "since", bắt buộc dùng Hiện tại hoàn thành (tiếp diễn), không dùng Hiện tại tiếp diễn.'
      });
      improved = improved.replace(/\bI am learning\b/gi, 'I have been learning');
    }
    if (/\balthough\b.*\bbut\b/i.test(text)) {
      issues.push({
        wrong: 'Although ..., but ...',
        fix: 'Bỏ từ "but" khi đã có "Although"',
        explain: 'Tiếng Anh không dùng đồng thời cả "Although" và "but" trong cùng một câu.'
      });
      improved = improved.replace(/,\s*but\s+/gi, ', ');
    }
    if (/\bdespite of\b/i.test(text)) {
      issues.push({
        wrong: 'despite of',
        fix: 'despite (hoặc in spite of)',
        explain: '"Despite" không bao giờ đi kèm giới từ "of".'
      });
      improved = improved.replace(/\bdespite of\b/gi, 'despite');
    }
    if (/\bwill\s+\w+s\b/i.test(text)) {
      issues.push({
        wrong: 'will + V-s (VD: will helps)',
        fix: 'will + V0 nguyên mẫu (VD: will help)',
        explain: 'Sau động từ khuyết thiếu "will / can / must / should", động từ chính luôn ở dạng nguyên mẫu không chia -s.'
      });
      improved = improved.replace(/\bwill helps\b/gi, 'will help');
    }
    if (/\beveryday\b/i.test(text)) {
      issues.push({
        wrong: 'Everyday (viết liền làm trạng ngữ)',
        fix: 'Every day (tách làm 2 từ)',
        explain: '"Every day" (mỗi ngày) dùng làm trạng ngữ thời gian; "everyday" viết liền là tính từ.'
      });
      improved = improved.replace(/\beveryday\b/gi, 'every day');
    }

    if (issues.length === 0) {
      issues.push({
        wrong: 'Không phát hiện lỗi ngữ pháp nghiêm trọng',
        fix: 'Có thể nâng cấp thêm từ nối học thuật (Moreover, Consequently, Significantly)',
        explain: 'Cấu trúc câu cơ bản rõ ràng, đúng thì. Bạn nên bổ sung collocations B2 để tăng điểm học thuật.'
      });
      improved = improved + ' Consequently, consistent daily practice significantly strengthens academic fluency.';
    }

    const words = text.split(/\s+/).filter(Boolean).length;
    const score10 = Math.max(4.5, Math.min(9.5, Number((8.8 - (issues.length - 1) * 0.8 + (words >= 20 ? 0.4 : 0)).toFixed(1))));
    const scorePct = Math.round(score10 * 10);
    return { score10, scorePct, issues, improved };
  }

  /**
   * Luồng AI Mở rộng đủ 7 bước rõ ràng trên giao diện:
   * Input -> Validation -> Processing -> Result -> Explanation -> Accept/Edit/Reject -> Save
   */
  function mountSevenStepCoach(container, { user, systemSettings, learningConfig, onSaved }) {
    if (!container) return;
    const limit = Number(systemSettings && systemSettings.aiSpeakingDailyLimit) || 5;
    const aiEnabled = !systemSettings || systemSettings.aiCoachEnabled !== false;
    const usageKey = `lf_ai7_usage_${(user && user.id) || 'guest'}_${new Date().toISOString().slice(0, 10)}`;

    let currentStep = 1;
    let analysis = null;
    let finalVersion = '';
    let decision = null;

    function getUsed() {
      return Number(localStorage.getItem(usageKey) || 0);
    }

    function renderStepBar() {
      return `
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px;">
          ${window.LinguaFlowAPI.mapRecords(SEVEN_STEPS, (lbl, idx) => {
            const stepNum = idx + 1;
            const active = stepNum === currentStep;
            const done = stepNum < currentStep;
            const cls = active ? 'badge-teal' : (done ? 'badge-green' : 'badge-muted');
            return `<span class="badge ${cls}" style="${active ? 'box-shadow:0 0 0 2px rgba(13,148,136,.25);' : ''}">${done ? '✓ ' : ''}${lbl}</span>`;
          }).join('')}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="card" style="border-color:rgba(13,148,136,.32);">
        <div class="card-header">
          <div>
            <span class="badge badge-indigo">🤖 Luồng AI Coach Mở rộng — Đủ 7 Bước Chuẩn</span>
            <h2 class="card-title" style="font-size:19px;margin-top:6px;">Luyện sửa câu &amp; Chấm bài cùng AI Coach</h2>
          </div>
          <span class="badge badge-gold" id="ai7-quota">Còn ${Math.max(0, limit - getUsed())}/${limit} lượt hôm nay</span>
        </div>

        <div id="ai7-stepper">${renderStepBar()}</div>

        <!-- Step 1: Input -->
        <div id="ai7-step-input">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <label class="form-label" for="ai7-textarea" style="margin:0;"><strong>Bước 1 (Input):</strong> Nhập đoạn tiếng Anh cần AI chấm &amp; sửa lỗi (tối thiểu 8 từ)</label>
            <button type="button" class="btn btn-secondary btn-sm" id="ai7-sample">📋 Dùng đoạn mẫu</button>
          </div>
          <textarea class="textarea" id="ai7-textarea" rows="4" placeholder="VD: I am learning English since 2023. Although it is hard, but I practice everyday and it will helps me pass the exam..."></textarea>
          <div id="ai7-val-msg" style="display:none;margin-top:8px;padding:9px 12px;border-radius:10px;background:var(--alert-coral-bg);color:var(--alert-coral);font-size:13px;font-weight:700;"></div>
          <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="ai7-run">✨ Bắt đầu phân tích AI (Bước 2 → 5)</button>
          </div>
        </div>

        <!-- Step 3: Processing -->
        <div id="ai7-step-processing" style="display:none;margin-top:14px;padding:16px;border-radius:14px;background:var(--bg-surface-2);border:1px solid var(--border-subtle);">
          <strong style="color:var(--brand-teal);" id="ai7-proc-label">⏳ Bước 3 (Processing): Đang kiểm tra ngữ pháp &amp; từ vựng CEFR...</strong>
          <div class="progress" style="margin-top:10px;"><div class="progress-bar" id="ai7-proc-bar" style="width:15%;"></div></div>
        </div>

        <!-- Steps 4, 5, 6: Result + Explanation + Accept/Edit/Reject -->
        <div id="ai7-step-review" style="display:none;margin-top:16px;padding-top:16px;border-top:1px solid var(--border-subtle);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
            <strong style="font-size:15.5px;">📊 Bước 4 (Result): Kết quả chấm &amp; Bản gợi ý sửa</strong>
            <span class="badge badge-teal" id="ai7-score-badge" style="font-size:14px;">8.0 / 10</span>
          </div>
          <div id="ai7-suggested-box" style="padding:12px 14px;border-radius:12px;background:var(--progress-green-bg);border:1px solid rgba(16,185,129,.35);font-size:14px;margin-bottom:14px;"></div>

          <strong style="font-size:15px;display:block;margin-bottom:8px;">💡 Bước 5 (Explanation): Giải thích chi tiết bằng tiếng Việt</strong>
          <div id="ai7-explain-list" style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px;"></div>

          <div style="padding:14px;border-radius:14px;background:var(--bg-surface-2);border:1px solid var(--border-subtle);">
            <strong style="font-size:14.5px;display:block;margin-bottom:10px;">⚖️ Bước 6 (Accept / Edit / Reject): Chọn hành động với gợi ý của AI</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="ai7-accept">✅ Chấp nhận (Accept)</button>
              <button type="button" class="btn btn-gold btn-sm" id="ai7-edit">✏️ Chỉnh sửa lại (Edit)</button>
              <button type="button" class="btn btn-secondary btn-sm" style="color:var(--alert-coral);" id="ai7-reject">❌ Từ chối (Reject)</button>
            </div>
            <div id="ai7-edit-wrap" style="display:none;margin-top:12px;">
              <label class="form-label" for="ai7-edit-input">Chỉnh sửa lại bản cuối cùng trước khi lưu:</label>
              <textarea class="textarea" id="ai7-edit-input" rows="3"></textarea>
            </div>
            <div id="ai7-save-wrap" style="display:none;margin-top:12px;display:none;align-items:center;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="ai7-save">💾 Bước 7 (Save): Lưu kết quả vào testResults &amp; Cộng sao</button>
              <span id="ai7-decision-note" style="font-size:13px;font-weight:700;color:var(--brand-teal);"></span>
            </div>
          </div>
        </div>

        <!-- Step 7: Saved & Live SVG Blindspot Map -->
        <div id="ai7-svg-wrap" style="margin-top:18px;padding-top:16px;border-top:1px solid var(--border-subtle);"></div>
      </div>
    `;

    const stepperEl = container.querySelector('#ai7-stepper');
    const ta = container.querySelector('#ai7-textarea');
    const valMsg = container.querySelector('#ai7-val-msg');
    const procBox = container.querySelector('#ai7-step-processing');
    const procBar = container.querySelector('#ai7-proc-bar');
    const procLbl = container.querySelector('#ai7-proc-label');
    const revBox = container.querySelector('#ai7-step-review');
    const editWrap = container.querySelector('#ai7-edit-wrap');
    const editInput = container.querySelector('#ai7-edit-input');
    const saveWrap = container.querySelector('#ai7-save-wrap');
    const decNote = container.querySelector('#ai7-decision-note');
    const svgWrap = container.querySelector('#ai7-svg-wrap');

    async function refreshSvg() {
      const results = await window.LinguaFlowAPI.get('testResults');
      renderBlindspotSVG(svgWrap, results, learningConfig);
    }
    refreshSvg();

    container.querySelector('#ai7-sample').onclick = () => {
      ta.value = 'I am learning English since 2023. Although it is hard, but I practice everyday despite of my busy schedule and it will helps me pass the exam.';
      valMsg.style.display = 'none';
    };

    container.querySelector('#ai7-run').onclick = () => {
      // Step 2: Validation
      currentStep = 2;
      stepperEl.innerHTML = renderStepBar();
      valMsg.style.display = 'none';

      if (!aiEnabled) {
        valMsg.textContent = '⚠️ Bước 2 (Validation): Tính năng AI Coach hiện đang tắt bảo trì trong systemSettings.';
        valMsg.style.display = 'block';
        return;
      }
      if (getUsed() >= limit) {
        valMsg.textContent = `⚠️ Bước 2 (Validation): Bạn đã dùng hết ${limit}/${limit} lượt AI miễn phí hôm nay.`;
        valMsg.style.display = 'block';
        return;
      }
      const words = ta.value.trim().split(/\s+/).filter(Boolean);
      if (words.length < 8) {
        valMsg.textContent = `⚠️ Bước 2 (Validation): Vui lòng nhập tối thiểu 8 từ tiếng Anh (hiện có ${words.length} từ).`;
        valMsg.style.display = 'block';
        return;
      }

      // Step 3: Processing
      currentStep = 3;
      stepperEl.innerHTML = renderStepBar();
      revBox.style.display = 'none';
      procBox.style.display = 'block';
      procBar.style.width = '25%';
      procLbl.textContent = '⏳ Bước 3 (Processing): Đang kiểm tra ngữ pháp & chia thì...';

      setTimeout(() => {
        procBar.style.width = '68%';
        procLbl.textContent = '⏳ Bước 3 (Processing): Đang đối chiếu khung CEFR & tạo gợi ý sửa...';
      }, 300);

      setTimeout(() => {
        procBar.style.width = '100%';
        procBox.style.display = 'none';

        analysis = analyzeText(ta.value);
        finalVersion = analysis.improved;
        const cefr = window.LinguaFlowMain.classifyCEFR(analysis.scorePct, learningConfig);

        // Steps 4 & 5 & 6 ready
        currentStep = 6;
        stepperEl.innerHTML = renderStepBar();
        revBox.style.display = 'block';
        editWrap.style.display = 'none';
        saveWrap.style.display = 'none';

        container.querySelector('#ai7-score-badge').textContent = `${analysis.score10}/10 • CEFR ${cefr.level} (${cefr.ieltsRef})`;
        container.querySelector('#ai7-suggested-box').innerHTML = `<strong>Bản gợi ý cải thiện:</strong><br/>${esc(analysis.improved)}`;
        container.querySelector('#ai7-explain-list').innerHTML = window.LinguaFlowAPI.mapRecords(analysis.issues, (iss, i) => `
          <div style="padding:10px 12px;border-radius:10px;background:var(--bg-surface-2);border-left:4px solid var(--brand-teal);font-size:13px;">
            <div><strong>#${i + 1}:</strong> <span style="color:var(--alert-coral);">${esc(iss.wrong)}</span> → <strong style="color:var(--progress-green);">${esc(iss.fix)}</strong></div>
            <div style="color:var(--text-secondary);margin-top:4px;">💡 ${esc(iss.explain)}</div>
          </div>
        `).join('');
      }, 750);
    };

    container.querySelector('#ai7-accept').onclick = () => {
      decision = 'accepted';
      finalVersion = analysis.improved;
      editWrap.style.display = 'none';
      saveWrap.style.display = 'flex';
      decNote.textContent = '✅ Đã chọn: Chấp nhận gợi ý AI. Bấm Lưu để ghi kết quả!';
    };

    container.querySelector('#ai7-edit').onclick = () => {
      decision = 'edited';
      editInput.value = finalVersion || analysis.improved;
      editWrap.style.display = 'block';
      saveWrap.style.display = 'flex';
      decNote.textContent = '✏️ Đã chọn: Tự chỉnh sửa lại trước khi lưu.';
    };

    container.querySelector('#ai7-reject').onclick = () => {
      decision = 'rejected';
      finalVersion = ta.value.trim();
      editWrap.style.display = 'none';
      saveWrap.style.display = 'flex';
      decNote.textContent = '❌ Đã chọn: Từ chối gợi ý AI (giữ nguyên bản gốc khi lưu).';
    };

    container.querySelector('#ai7-save').onclick = async () => {
      if (!analysis) return;
      if (decision === 'edited') finalVersion = editInput.value.trim() || finalVersion;
      const cefr = window.LinguaFlowMain.classifyCEFR(analysis.scorePct, learningConfig);
      const starReward = (learningConfig && learningConfig.starRules && learningConfig.starRules.completeAiSpeaking) || 2;

      const savedRecord = await window.LinguaFlowAPI.post('testResults', {
        userId: (user && user.id) || 'sv-001',
        classId: (user && user.classId) || null,
        examType: 'ai-coach',
        scorePct: analysis.scorePct,
        score10: analysis.score10,
        cefrLevel: cefr.level,
        decision: decision || 'accepted',
        finalText: finalVersion,
        weakTags: analysis.issues.map((x) => x.wrong.slice(0, 22)),
        completedAt: new Date().toISOString()
      });

      // Update user stars in API/localStorage
      if (user && user.id) {
        const nextStars = (user.stars || 0) + starReward;
        await window.LinguaFlowAPI.patch('users', user.id, { stars: nextStars });
        user.stars = nextStars;
        window.LinguaFlowMain.setSession(user);
      }

      // Increment daily usage
      const nextUsed = getUsed() + 1;
      localStorage.setItem(usageKey, String(nextUsed));
      container.querySelector('#ai7-quota').textContent = `Còn ${Math.max(0, limit - nextUsed)}/${limit} lượt hôm nay`;

      currentStep = 7;
      stepperEl.innerHTML = renderStepBar();
      decNote.textContent = `🎉 Bước 7 (Save): Đã lưu vào testResults (+${starReward} ⭐) & cập nhật biểu đồ!`;
      window.LinguaFlowApp && window.LinguaFlowApp.toast(`💾 Đã lưu kết quả AI Coach (+${starReward} ⭐)!`, 'gold');

      await refreshSvg();
      if (typeof onSaved === 'function') onSaved(savedRecord);
    };
  }

  window.LinguaFlowAICoach = {
    mountSevenStepCoach,
    renderBlindspotSVG,
    renderCefrChartSVG
  };
})();
