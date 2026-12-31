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
   * Vẽ Bản đồ điểm mù kỹ năng bằng SVG thuần (Gradient + Đường ngưỡng mục tiêu +
   * Đường xu hướng Bezier + Vòng tròn tổng quan + Thẻ chẩn đoán tương tác khi rê chuột).
   */
  function renderBlindspotSVG(container, testResults, learningConfig) {
    if (!container) return;
    const cfg = (learningConfig && learningConfig.blindspotThresholds) || { redBelowPct: 50, orangeMaxPct: 75 };
    const redMax = Number(cfg.redBelowPct) || 50;
    const orangeMax = Number(cfg.orangeMaxPct) || 75;

    // Đồng bộ điểm trực tiếp từ store.knowledgeBlindSpots (nếu học viên vừa Vá lỗ hổng 30s) + testResults
    const store = (window.LinguaFlowApp && typeof window.LinguaFlowApp.getStore === 'function')
      ? window.LinguaFlowApp.getStore()
      : null;
    const bsList = (store && Array.isArray(store.knowledgeBlindSpots)) ? store.knowledgeBlindSpots : [];
    const findBsScore = (kw, fallback) => {
      const hit = bsList.find(x => String(x.skill || '').toLowerCase().includes(kw));
      return hit ? Number(hit.score) : fallback;
    };

    const avgFromResults = (testResults && testResults.length)
      ? Math.round(window.LinguaFlowAPI.reduceMetrics(testResults, (s, r) => s + (Number(r.score || r.scorePct) || 0), 0) / testResults.length)
      : 64;

    const skillStats = [
      {
        label: 'IPA & Trọng âm',
        icon: '🎙️',
        score: findBsScore('trọng âm', 48),
        href: 'student-ai-coach.html',
        tip: 'Luyện phát âm từng từ với AI Speaking Coach để sửa trọng âm từ 3 âm tiết và âm cuối.'
      },
      {
        label: 'Nghe nối âm',
        icon: '🎧',
        score: findBsScore('nghe nối âm', 42),
        href: 'student-listening.html',
        tip: 'Bật chế độ Karaoke Transcript tốc độ 0.85x để bắt rõ nối âm phụ âm – nguyên âm.'
      },
      {
        label: 'Ngữ pháp Thì',
        icon: '🧱',
        score: findBsScore('hiện tại hoàn thành', avgFromResults),
        href: 'student-foundations.html',
        tip: 'Ôn bảng công thức & bẫy lỗi người Việt hay mắc trong mục Kiến thức nền tảng.'
      },
      {
        label: 'Đọc hiểu CEFR',
        icon: '📖',
        score: 78,
        href: 'student-reading.html',
        tip: 'Đang đạt mức tốt! Duy trì đọc bài B2–C1 và lưu từ học thuật vào Sổ từ cá nhân.'
      },
      {
        label: 'Từ vựng Mở',
        icon: '🃏',
        score: findBsScore('từ vựng', 88),
        href: 'student-flashcard.html',
        tip: 'Thế mạnh nổi bật! Thử sức với Word Shooter cấp độ B2–C1 để tăng tốc phản xạ.'
      }
    ];

    const bars = window.LinguaFlowAPI.mapRecords(skillStats, (st) => {
      const style = window.LinguaFlowMain.getBlindspotStyle(st.score, learningConfig);
      const gradId = st.score < redMax ? 'lfGradCoral' : (st.score <= orangeMax ? 'lfGradAmber' : 'lfGradGreen');
      return { ...st, color: style.color, statusLabel: style.label, badge: style.badge, gradId };
    });

    const overallAvg = Math.round(window.LinguaFlowAPI.reduceMetrics(bars, (s, b) => s + b.score, 0) / bars.length);
    const weakest = window.LinguaFlowAPI.sortRecords(bars, (a, b) => a.score - b.score)[0];

    const width = 620, height = 248, padL = 44, padR = 20, padT = 32, padB = 44;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const colW = plotW / bars.length;

    const yFor = (pct) => padT + plotH - Math.round((pct / 100) * plotH);

    // Lưới ngang 0% - 25% - 50% - 75% - 100%
    const gridLines = [0, 25, 50, 75, 100].map(pct => {
      const y = yFor(pct);
      const isTarget = pct === orangeMax;
      const isWarn = pct === redMax;
      const stroke = isTarget ? '#10B981' : (isWarn ? '#F43F5E' : 'currentColor');
      const opacity = (isTarget || isWarn) ? '0.48' : '0.10';
      const dash = (isTarget || isWarn) ? '5 4' : '0';
      return `
        <g>
          <line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="${isTarget ? 1.5 : 1}" stroke-dasharray="${dash}" />
          <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" font-weight="600" fill="currentColor" opacity="0.52">${pct}%</text>
          ${isTarget ? `<text x="${width - padR - 4}" y="${y - 5}" text-anchor="end" font-size="10" font-weight="800" fill="#10B981">🎯 Ngưỡng Thành thạo (${orangeMax}%)</text>` : ''}
        </g>
      `;
    }).join('');

    const points = [];
    const colsSvg = window.LinguaFlowAPI.mapRecords(bars, (b, i) => {
      const barW = Math.min(54, colW - 28);
      const x = padL + i * colW + (colW - barW) / 2;
      const barH = Math.max(12, Math.round((b.score / 100) * plotH));
      const y = padT + (plotH - barH);
      const cx = x + barW / 2;
      points.push([cx, y]);

      return `
        <g class="lf-bs-col" data-bs-idx="${i}" style="cursor:pointer;">
          <!-- Khung nền 100% (Ghost Track) -->
          <rect x="${x}" y="${padT}" width="${barW}" height="${plotH}" rx="12" fill="currentColor" fill-opacity="0.05"></rect>
          <!-- Cột điểm Gradient có hiệu ứng mọc từ dưới lên -->
          <rect class="lf-bs-bar-rect" x="${x}" y="${y}" width="${barW}" height="${barH}" rx="12" fill="url(#${b.gradId})" filter="url(#lfBarShadow)">
            <animate attributeName="y" from="${padT + plotH}" to="${y}" dur="0.65s" fill="freeze" calcMode="spline" keySplines="0.22 1 0.36 1" keyTimes="0;1" />
            <animate attributeName="height" from="0" to="${barH}" dur="0.65s" fill="freeze" calcMode="spline" keySplines="0.22 1 0.36 1" keyTimes="0;1" />
          </rect>
          <!-- Nhãn % dạng viên thuốc nổi phía trên cột -->
          <rect x="${cx - 23}" y="${y - 24}" width="46" height="19" rx="9.5" fill="${b.color}" fill-opacity="0.15"></rect>
          <text x="${cx}" y="${y - 11}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${b.color}">${b.score}%</text>
          <!-- Nhãn tên kỹ năng trục X -->
          <text x="${cx}" y="${height - 15}" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" opacity="0.85">${esc(b.label)}</text>
        </g>
      `;
    }).join('');

    // Đường nối xu hướng mượt (Smooth Catmull/Cubic Bezier) qua đỉnh các cột
    let trendPath = '';
    if (points.length > 1) {
      trendPath = `M ${points[0][0]} ${points[0][1]}`;
      for (let i = 0; i < points.length - 1; i++) {
        const [x0, y0] = points[i];
        const [x1, y1] = points[i + 1];
        const midX = (x0 + x1) / 2;
        trendPath += ` C ${midX} ${y0}, ${midX} ${y1}, ${x1} ${y1}`;
      }
    }

    const ringCircumference = 2 * Math.PI * 30;
    const ringOffset = ringCircumference * (1 - overallAvg / 100);
    const avgColor = overallAvg < redMax ? '#F43F5E' : (overallAvg <= orangeMax ? '#F59E0B' : '#10B981');

    container.innerHTML = `
      <style>
        .lf-bs-viz-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.6fr) minmax(245px, 0.85fr);
          gap: 18px;
          align-items: stretch;
        }
        .lf-bs-col:hover .lf-bs-bar-rect { filter: brightness(1.08) drop-shadow(0 6px 14px rgba(13,148,136,0.28)); }
        .lf-bs-inspector {
          padding: 16px;
          border-radius: 14px;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 12px;
          box-shadow: var(--shadow-xs);
        }
        @media (max-width: 860px) {
          .lf-bs-viz-layout { grid-template-columns: 1fr; }
        }
      </style>
      <div class="lf-bs-viz-layout">
        <div style="min-width:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <strong style="font-size:14.5px;">📊 Biểu đồ Độ Vững Kỹ Năng &amp; Đường Ngưỡng Mục Tiêu</strong>
            <span style="font-size:12px;color:var(--text-muted);">👆 Rê chuột hoặc bấm vào từng cột để xem chẩn đoán</span>
          </div>
          <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;color:var(--text-primary);overflow:visible;">
            <defs>
              <linearGradient id="lfGradCoral" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#FB7185" />
                <stop offset="100%" stop-color="#E11D48" />
              </linearGradient>
              <linearGradient id="lfGradAmber" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#FBBF24" />
                <stop offset="100%" stop-color="#D97706" />
              </linearGradient>
              <linearGradient id="lfGradGreen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#34D399" />
                <stop offset="100%" stop-color="#059669" />
              </linearGradient>
              <filter id="lfBarShadow" x="-15%" y="-10%" width="130%" height="130%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#0F172A" flood-opacity="0.10" />
              </filter>
            </defs>
            ${gridLines}
            ${colsSvg}
            <path d="${trendPath}" fill="none" stroke="var(--brand-teal)" stroke-width="2" stroke-opacity="0.38" stroke-dasharray="4 4" pointer-events="none" />
            ${points.map(([px, py], i) => `<circle cx="${px}" cy="${py}" r="4" fill="var(--bg-surface)" stroke="${bars[i].color}" stroke-width="2.4" pointer-events="none" />`).join('')}
          </svg>
        </div>

        <aside class="lf-bs-inspector" id="lf-bs-inspector">
          <div style="display:flex;align-items:center;gap:12px;padding-bottom:12px;border-bottom:1px solid var(--border-subtle);">
            <svg width="70" height="70" viewBox="0 0 72 72" style="flex-shrink:0;">
              <circle cx="36" cy="36" r="30" fill="none" stroke="var(--border-strong)" stroke-width="6.5" />
              <circle cx="36" cy="36" r="30" fill="none" stroke="${avgColor}" stroke-width="6.5" stroke-linecap="round"
                stroke-dasharray="${ringCircumference.toFixed(1)}" stroke-dashoffset="${ringOffset.toFixed(1)}"
                transform="rotate(-90 36 36)" />
              <text x="36" y="40" text-anchor="middle" font-size="14" font-weight="800" fill="var(--text-primary)">${overallAvg}%</text>
            </svg>
            <div>
              <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.04em;">Độ vững trung bình</div>
              <strong style="font-size:15px;display:block;margin-top:2px;">5 Nhóm Kỹ năng Cốt lõi</strong>
              <span style="font-size:12px;color:var(--alert-coral);font-weight:600;">Ưu tiên vá: ${esc(weakest.label)} (${weakest.score}%)</span>
            </div>
          </div>

          <div id="lf-bs-detail-slot"></div>
        </aside>
      </div>
    `;

    const slot = container.querySelector('#lf-bs-detail-slot');
    function showSkillDetail(idx) {
      const b = bars[idx] || weakest;
      const gap = orangeMax + 1 - b.score;
      const gapNote = gap > 0
        ? `⚡ Cần tăng thêm <strong>+${gap}%</strong> để vượt ngưỡng Thành thạo (${orangeMax}%).`
        : `✅ Đã vượt ngưỡng Thành thạo <strong>+${b.score - orangeMax}%</strong>!`;
      if (!slot) return;
      slot.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
          <strong style="font-size:14.5px;">${b.icon} ${esc(b.label)}</strong>
          <span class="badge ${b.badge}">${b.score}%</span>
        </div>
        <div style="font-size:12.4px;color:var(--text-secondary);margin-bottom:6px;">${gapNote}</div>
        <p style="font-size:12.4px;color:var(--text-muted);line-height:1.5;margin:0 0 10px;">💡 ${esc(b.tip)}</p>
        <a href="${b.href}" class="btn btn-primary btn-sm" style="width:100%;">Luyện ngay ${esc(b.label)} →</a>
      `;
    }

    const defaultIdx = bars.findIndex(x => x.label === weakest.label);
    showSkillDetail(defaultIdx >= 0 ? defaultIdx : 0);

    container.querySelectorAll('.lf-bs-col').forEach(col => {
      col.addEventListener('mouseenter', () => showSkillDetail(Number(col.dataset.bsIdx)));
      col.addEventListener('click', () => {
        const b = bars[Number(col.dataset.bsIdx)];
        if (b && b.href) window.location.href = b.href;
      });
    });
  }

  /**
   * Vẽ Biểu đồ phân bổ CEFR bằng SVG thuần (Gradient + % Tỷ trọng) từ 310 học viên trong users.
   */
  function renderCefrChartSVG(container, users) {
    if (!container) return;
    const students = window.LinguaFlowAPI.filterRecords(users, (u) => u.role === 'student');
    const total = Math.max(1, students.length);
    const levels = ['A1-A2', 'B1', 'B2', 'C1'];
    const meta = {
      'A1-A2': { color: '#F59E0B', grad: 'cefrAmber', desc: 'Nền tảng & Sơ cấp' },
      B1: { color: '#0EA5E9', grad: 'cefrSky', desc: 'Trung cấp Giao tiếp' },
      B2: { color: '#0D9488', grad: 'cefrTeal', desc: 'Trung cao Học thuật' },
      C1: { color: '#4F46E5', grad: 'cefrIndigo', desc: 'Nâng cao Chuyên sâu' }
    };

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
    const width = 520, height = 220, padL = 32, padR = 20, padT = 32, padB = 40;
    const plotH = height - padT - padB;
    const colW = (width - padL - padR) / levels.length;

    const barsSvg = window.LinguaFlowAPI.mapRecords(levels, (lv, i) => {
      const val = counts[lv];
      const pct = Math.round((val / total) * 100);
      const barW = 58;
      const x = padL + i * colW + (colW - barW) / 2;
      const barH = Math.max(14, Math.round((val / maxVal) * plotH));
      const y = padT + (plotH - barH);
      const cx = x + barW / 2;
      return `
        <g>
          <rect x="${x}" y="${padT}" width="${barW}" height="${plotH}" rx="12" fill="currentColor" fill-opacity="0.05"></rect>
          <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="12" fill="url(#${meta[lv].grad})">
            <animate attributeName="y" from="${padT + plotH}" to="${y}" dur="0.6s" fill="freeze" />
            <animate attributeName="height" from="0" to="${barH}" dur="0.6s" fill="freeze" />
          </rect>
          <text x="${cx}" y="${y - 8}" text-anchor="middle" font-size="12" font-weight="800" fill="${meta[lv].color}">${val} SV (${pct}%)</text>
          <text x="${cx}" y="${height - 14}" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" opacity="0.88">CEFR ${lv}</text>
        </g>
      `;
    }).join('');

    container.innerHTML = `
      <div style="display:grid;grid-template-columns:minmax(0,1.4fr) minmax(220px,1fr);gap:18px;align-items:center;">
        <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;color:var(--text-primary);">
          <defs>
            <linearGradient id="cefrAmber" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FBBF24"/><stop offset="100%" stop-color="#D97706"/></linearGradient>
            <linearGradient id="cefrSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#0284C7"/></linearGradient>
            <linearGradient id="cefrTeal" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2DD4BF"/><stop offset="100%" stop-color="#0D9488"/></linearGradient>
            <linearGradient id="cefrIndigo" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#818CF8"/><stop offset="100%" stop-color="#4F46E5"/></linearGradient>
          </defs>
          <line x1="${padL}" y1="${padT + plotH}" x2="${width - padR}" y2="${padT + plotH}" stroke="currentColor" stroke-opacity="0.16" />
          ${barsSvg}
        </svg>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${levels.map(lv => {
            const val = counts[lv];
            const pct = Math.round((val / total) * 100);
            return `
              <div style="padding:9px 12px;border-radius:11px;background:var(--bg-surface-2);border:1px solid var(--border-subtle);display:flex;justify-content:space-between;align-items:center;">
                <div><strong style="font-size:13px;color:${meta[lv].color};">CEFR ${lv}</strong><div style="font-size:11.5px;color:var(--text-muted);">${meta[lv].desc}</div></div>
                <strong style="font-size:13.5px;">${val} SV <span style="color:var(--text-muted);font-weight:600;">(${pct}%)</span></strong>
              </div>
            `;
          }).join('')}
        </div>
      </div>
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
