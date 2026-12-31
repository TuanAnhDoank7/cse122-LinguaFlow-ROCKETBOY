/* =========================================================
   LinguaFlow 3D Glass-Cylinder Carousel Engine
   js/modules/teacher-blindspot-3d.js
   Zero-Occlusion 3D Visualization:
   - 6 Spacious 3D Frosted-Glass Cylinders arranged on a circular 3D Pedestal
   - Central 3D Holographic Class Core showing active class & average risk
   - Click any cylinder or topic pill -> smooth 3D rotation to front spotlight
   - 5-Class quick comparison bars in Inspector + 1-click Mini-Test drainage
   - 7-Stage Timeline & What-If Intervention Wave Simulation
   ========================================================= */

(function () {
  const CLASS_CODES = ['LOP01', 'LOP02', 'LOP03', 'LOP04', 'LOP05'];
  const TOPICS = [
    { id: 'bs-c3', short: 'ĐK loại 3', full: 'Câu điều kiện loại 3' },
    { id: 'bs-link', short: 'Nghe nối âm', full: 'Nghe nối âm phụ âm–nguyên âm' },
    { id: 'bs-ed', short: 'Đuôi /ed/, /s/', full: 'Phát âm âm đuôi /ed/ và /s/' },
    { id: 'bs-pp', short: 'HTHT vs QKĐ', full: 'Hiện tại hoàn thành vs. Quá khứ đơn' },
    { id: 'bs-con', short: 'Although/Despite', full: 'Liên từ nhượng bộ (Although/Despite)' },
    { id: 'bs-str', short: 'Trọng âm 3 âm', full: 'Trọng âm từ 3 âm tiết (-tion/-sion)' }
  ];

  const STAGES = [
    { label: 'Tuần 1', tag: 'Khởi đầu học kỳ', factor: 1.22 },
    { label: 'Tuần 2', tag: 'Sau kiểm tra đầu kỳ', factor: 1.17 },
    { label: 'Tuần 3', tag: 'Bắt đầu luyện AI Coach', factor: 1.12 },
    { label: 'Tuần 4', tag: 'Ôn tập giữa kỳ', factor: 1.08 },
    { label: 'Tuần 5', tag: 'Tuần trước', factor: 1.04 },
    { label: 'Tuần 6 (Hiện tại)', tag: 'Dữ liệu thực tế hôm nay', factor: 1.00 },
    { label: '✨ Sau Can thiệp', tag: 'Dự báo sau bơm Mini-Test 3p', factor: 0.66 }
  ];

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getPalette(pct) {
    if (pct >= 60) {
      return {
        top: '#FDA4AF',
        bodyTop: '#FB7185',
        bodyBot: '#E11D48',
        glow: 'rgba(244, 63, 94, 0.48)',
        hex: '#F43F5E',
        badge: 'badge-coral',
        status: 'Báo động đỏ (≥60%)'
      };
    }
    if (pct >= 45) {
      return {
        top: '#FDE68A',
        bodyTop: '#FBBF24',
        bodyBot: '#D97706',
        glow: 'rgba(245, 158, 11, 0.42)',
        hex: '#D97706',
        badge: 'badge-gold',
        status: 'Cần ưu tiên (45–59%)'
      };
    }
    if (pct >= 30) {
      return {
        top: '#C7D2FE',
        bodyTop: '#818CF8',
        bodyBot: '#4F46E5',
        glow: 'rgba(79, 70, 229, 0.38)',
        hex: '#4F46E5',
        badge: 'badge-indigo',
        status: 'Cần ôn tập (30–44%)'
      };
    }
    return {
      top: '#99F6E4',
      bodyTop: '#2DD4BF',
      bodyBot: '#0D9488',
      glow: 'rgba(20, 184, 166, 0.38)',
      hex: '#0D9488',
      badge: 'badge-teal',
      status: 'Ổn định (<30%)'
    };
  }

  function mountBlindspot3D(rootEl) {
    if (!rootEl) return;
    const classesMap = window.LinguaFlowApp.TEACHER_CLASSES;

    // Track intervened state per "classCode:topicId"
    const intervenedSet = new Set();

    // Animated state for the 6 cylinders
    const cylState = TOPICS.map((tp, idx) => ({
      idx,
      id: tp.id,
      short: tp.short,
      full: tp.full,
      currentPct: 12
    }));

    // Carousel rotation & interaction state
    let rotAngle = 0;          // radians; angle 0 puts cylinder 0 at front-center (+Z)
    let targetRot = 0;
    let tilt = 0.34;           // vertical camera tilt
    let targetTilt = 0.34;
    let autoSpin = false;
    let stageIdx = 5;
    let simTimer = null;

    let selectedIdx = 0;
    let hoveredIdx = -1;
    let hitBoxes = [];
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragMoved = false;

    function getActiveClass() {
      return window.LinguaFlowApp.getSelectedTeacherClass() || 'ALL';
    }

    function getTopicRecord(clsCode, topicId) {
      const clsObj = classesMap[clsCode] || classesMap.ALL;
      const found = (clsObj?.blindSpots || []).find(b => b.id === topicId);
      const tp = TOPICS.find(t => t.id === topicId) || TOPICS[0];
      return found || {
        id: tp.id,
        topic: tp.full,
        shortTopic: tp.short,
        category: 'CEFR',
        weakPct: 36,
        total: clsCode === 'ALL' ? 260 : 52,
        detail: 'Phân tích tổng hợp từ bài kiểm tra gần nhất.',
        cta: '⚡ Bơm Mini-Test 3 phút',
        toastMsg: `⚡ Đã bơm Mini-Test ${tp.short}!`
      };
    }

    function isTopicIntervened(clsCode, topicId) {
      if (clsCode === 'ALL') {
        return intervenedSet.has(`ALL:${topicId}`) || CLASS_CODES.some(c => intervenedSet.has(`${c}:${topicId}`));
      }
      return intervenedSet.has(`${clsCode}:${topicId}`) || intervenedSet.has(`ALL:${topicId}`);
    }

    function getEffectivePct(clsCode, topicId) {
      const rec = getTopicRecord(clsCode, topicId);
      let val = Math.round(rec.weakPct * STAGES[stageIdx].factor);
      if (isTopicIntervened(clsCode, topicId) && stageIdx >= 5) {
        val = Math.round(val * 0.65);
      }
      return Math.max(8, Math.min(96, val));
    }

    // Rotate the 3D carousel cleanly along shortest arc so `idx` comes right to the front spotlight!
    function rotateToIndex(idx) {
      selectedIdx = idx;
      const desired = -(idx * (Math.PI * 2)) / TOPICS.length;
      const diff = Math.atan2(Math.sin(desired - targetRot), Math.cos(desired - targetRot));
      targetRot += diff;
      autoSpin = false;
      document.getElementById('bs3d-orbit-btn')?.classList.remove('active');
      updateTopicDock();
      updateInspector();
    }

    // Render Layout HTML
    rootEl.innerHTML = `
      <div class="bs3d-wrap">
        <div class="bs3d-kpi-strip" id="bs3d-kpi-strip"></div>
        <div class="bs3d-grid">
          <div class="bs3d-stage-card">
            <div class="bs3d-hud-top">
              <div class="bs3d-class-pills" id="bs3d-class-pills">
                <button type="button" class="bs3d-pill" data-cls="ALL">📚 5 Lớp</button>
                ${CLASS_CODES.map(c => `<button type="button" class="bs3d-pill" data-cls="${c}">${c}</button>`).join('')}
              </div>
              <div class="bs3d-cam-pills">
                <button type="button" class="bs3d-pill" id="bs3d-prev-btn">◀ Trước</button>
                <button type="button" class="bs3d-pill" id="bs3d-next-btn">Tiếp ▶</button>
                <button type="button" class="bs3d-pill" id="bs3d-orbit-btn">🔄 Tự xoay</button>
              </div>
            </div>

            <div class="bs3d-canvas-wrap" id="bs3d-canvas-wrap">
              <canvas class="bs3d-canvas" id="bs3d-canvas"></canvas>
              <div class="bs3d-hint">🖱️ Kéo ngang để xoay vòng 3D • Bấm vào bất kỳ ống trụ nào để đưa ra tâm điểm</div>
            </div>

            <div class="bs3d-topic-dock" id="bs3d-topic-dock"></div>

            <div class="bs3d-timeline-bar">
              <button type="button" class="bs3d-play-sim" id="bs3d-play-sim">▶ Chạy mô phỏng tiến trình</button>
              <div class="bs3d-slider-wrap">
                <div class="bs3d-slider-labels">
                  <span>Mốc thời gian: <strong id="bs3d-stage-name" style="color:var(--brand-teal);">Tuần 6 (Hiện tại)</strong></span>
                  <span id="bs3d-stage-tag">Dữ liệu thực tế hôm nay</span>
                </div>
                <input type="range" class="bs3d-range" id="bs3d-stage-slider" min="0" max="6" step="1" value="5" />
              </div>
            </div>
          </div>

          <aside class="bs3d-inspector" id="bs3d-inspector"></aside>
        </div>
      </div>
    `;

    const canvas = document.getElementById('bs3d-canvas');
    const canvasWrap = document.getElementById('bs3d-canvas-wrap');
    const kpiStrip = document.getElementById('bs3d-kpi-strip');
    const topicDock = document.getElementById('bs3d-topic-dock');
    const inspector = document.getElementById('bs3d-inspector');
    const stageSlider = document.getElementById('bs3d-stage-slider');
    const stageNameEl = document.getElementById('bs3d-stage-name');
    const stageTagEl = document.getElementById('bs3d-stage-tag');
    const playSimBtn = document.getElementById('bs3d-play-sim');

    function syncClassPills() {
      const cls = getActiveClass();
      document.querySelectorAll('#bs3d-class-pills [data-cls]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cls === cls);
      });
    }

    function updateTopicDock() {
      const cls = getActiveClass();
      topicDock.innerHTML = TOPICS.map((tp, idx) => {
        const pct = getEffectivePct(cls, tp.id);
        const pal = getPalette(pct);
        return `
          <button type="button" class="bs3d-topic-btn ${idx === selectedIdx ? 'active' : ''}" data-topic-idx="${idx}">
            <span class="bs3d-topic-dot" style="background:${pal.hex};"></span>
            <span>${esc(tp.short)}</span>
            <strong style="color:${pal.hex};">${pct}%</strong>
          </button>
        `;
      }).join('');
    }

    function updateKpis() {
      const cls = getActiveClass();
      const clsObj = classesMap[cls] || classesMap.ALL;
      const list = TOPICS.map(tp => ({ tp, pct: getEffectivePct(cls, tp.id) }));
      const avg = Math.round(list.reduce((s, x) => s + x.pct, 0) / list.length);
      const hot = list.reduce((b, x) => (x.pct > b.pct ? x : b), list[0]);
      const redCount = list.filter(x => x.pct >= 60).length;
      const intCount = TOPICS.filter(tp => isTopicIntervened(cls, tp.id)).length;

      kpiStrip.innerHTML = `
        <div class="bs3d-kpi">
          <div class="bs3d-kpi-label">🔥 Lỗ hổng lớn nhất (${esc(clsObj.shortLabel)})</div>
          <div class="bs3d-kpi-val" style="color:var(--alert-coral);">${hot.pct}%</div>
          <div class="bs3d-kpi-sub">${esc(hot.tp.short)}</div>
        </div>
        <div class="bs3d-kpi">
          <div class="bs3d-kpi-label">📊 Trung bình 6 mảng kiến thức</div>
          <div class="bs3d-kpi-val" style="color:var(--brand-teal);">${avg}%</div>
          <div class="bs3d-kpi-sub">${clsObj.studentCount} sinh viên trong phạm vi</div>
        </div>
        <div class="bs3d-kpi">
          <div class="bs3d-kpi-label">🚨 Mảng báo động đỏ (≥60%)</div>
          <div class="bs3d-kpi-val" style="color:${redCount > 0 ? 'var(--alert-coral)' : 'var(--progress-green)'};">${redCount} / 6</div>
          <div class="bs3d-kpi-sub">${redCount > 0 ? 'Cần ưu tiên bơm Mini-Test' : 'Tất cả đã về vùng an toàn!'}</div>
        </div>
        <div class="bs3d-kpi">
          <div class="bs3d-kpi-label">⚡ Đã kích hoạt Mini-Test</div>
          <div class="bs3d-kpi-val" style="color:var(--quiz-indigo);">${intCount} / 6</div>
          <div class="bs3d-kpi-sub">${stageIdx === 6 ? 'Chế độ dự báo sau can thiệp' : 'Bấm ống 3D để can thiệp ngay'}</div>
        </div>
      `;
    }

    function updateInspector() {
      const cls = getActiveClass();
      const clsObj = classesMap[cls] || classesMap.ALL;
      const tp = TOPICS[selectedIdx] || TOPICS[0];
      const rec = getTopicRecord(cls, tp.id);
      const pct = getEffectivePct(cls, tp.id);
      const total = clsObj.studentCount || 52;
      const weakCount = Math.round((pct / 100) * total);
      const pal = getPalette(pct);
      const intervened = isTopicIntervened(cls, tp.id);

      const compareRows = CLASS_CODES.map(code => {
        const cPct = getEffectivePct(code, tp.id);
        const cPal = getPalette(cPct);
        return `
          <div class="bs3d-cls-row ${cls === code ? 'active' : ''}" data-jump-cls="${code}" title="Bấm để chuyển sang xem lớp ${code}">
            <strong style="color:${cls === code ? 'var(--brand-teal)' : 'var(--text-primary)'};">${code}</strong>
            <div class="bs3d-cls-track"><div class="bs3d-cls-fill" style="width:${cPct}%;background:${cPal.hex};"></div></div>
            <strong style="text-align:right;color:${cPal.hex};">${cPct}%</strong>
          </div>
        `;
      }).join('');

      inspector.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="badge badge-indigo">🎯 Tâm điểm 3D • ${esc(clsObj.shortLabel)}</span>
            <span class="badge ${pal.badge}">${esc(pal.status)}</span>
          </div>

          <div>
            <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:.04em;">${esc(rec.category)}</div>
            <h3 style="font-size:17.5px;margin-top:3px;">${esc(rec.topic)}</h3>
          </div>

          <div class="bs3d-ins-metric">
            <div>
              <div style="font-size:11.5px;color:var(--text-muted);font-weight:600;">Tỷ lệ sinh viên yếu</div>
              <div class="bs3d-ins-pct" style="color:${pal.hex};">${pct}%</div>
            </div>
            <div style="text-align:right;">
              <strong style="font-size:15px;display:block;">${weakCount} / ${total} SV</strong>
              <small style="color:var(--text-muted);">${esc(STAGES[stageIdx].label)}</small>
            </div>
          </div>

          <p style="font-size:12.5px;color:var(--text-secondary);line-height:1.55;">
            ${intervened
              ? `✅ <strong>Đã bơm Mini-Test 3 phút!</strong> Mức chất lỏng trong ống 3D đã hạ xuống <strong>${pct}% (${weakCount}/${total} SV)</strong>.`
              : stageIdx === 6
                ? `✨ <strong>Dự báo sau can thiệp:</strong> Mảng ${esc(tp.short)} dự kiến giảm còn <strong>${weakCount}/${total} SV yếu (${pct}%)</strong>.`
                : esc(rec.detail)}
          </p>

          <button type="button" class="btn ${intervened ? 'btn-secondary' : 'btn-primary'}" id="bs3d-action-btn" style="width:100%;">
            ${intervened ? '↺ Hoàn tác mô phỏng can thiệp' : esc(rec.cta)}
          </button>
        </div>

        <div class="bs3d-cls-compare">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;">
            <strong style="font-size:11.5px;color:var(--text-muted);text-transform:uppercase;">So sánh 5 lớp — ${esc(tp.short)}</strong>
            <small style="font-size:10.5px;color:var(--brand-teal);font-weight:700;">Bấm lớp để lọc</small>
          </div>
          ${compareRows}
        </div>
      `;

      document.getElementById('bs3d-action-btn')?.addEventListener('click', () => {
        const key = `${cls}:${tp.id}`;
        if (intervened) {
          intervenedSet.delete(key);
          if (cls === 'ALL') CLASS_CODES.forEach(c => intervenedSet.delete(`${c}:${tp.id}`));
          else intervenedSet.delete(`ALL:${tp.id}`);
        } else {
          intervenedSet.add(key);
        }
        updateKpis();
        updateTopicDock();
        updateInspector();
        window.LinguaFlowApp.toast(
          !intervened
            ? `${rec.toastMsg} (Ống 3D đang hạ mức rủi ro!)`
            : `Đã khôi phục số liệu gốc của ${tp.short}.`,
          !intervened ? 'gold' : 'teal'
        );
      });

      inspector.querySelectorAll('[data-jump-cls]').forEach(row => {
        row.addEventListener('click', () => {
          const code = row.dataset.jumpCls;
          const topSwitcher = document.getElementById('teacher-class-switcher');
          if (topSwitcher) topSwitcher.value = code;
          window.LinguaFlowApp.setSelectedTeacherClass(code);
        });
      });
    }

    // Draw a single 3D Frosted-Glass Cylinder with inner glowing liquid core
    function drawGlassCylinder(ctx, cx, baseY, radius, fullH, fillPct, pal, isSelected, isHovered, isDark, scale, labelShort) {
      const ellY = radius * (0.34 + tilt * 0.25);
      const fillH = Math.max(10 * scale, fullH * (fillPct / 100));
      const topY = baseY - fullH;
      const liqTopY = baseY - fillH;

      // 1. Soft floor shadow / spotlight ring
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 4 * scale, radius * (isSelected ? 1.55 : 1.25), ellY * (isSelected ? 1.65 : 1.3), 0, 0, Math.PI * 2);
      ctx.fillStyle = isSelected ? pal.glow : (isDark ? 'rgba(0,0,0,0.42)' : 'rgba(15,23,42,0.10)');
      ctx.fill();
      if (isSelected) {
        ctx.strokeStyle = pal.hex;
        ctx.lineWidth = 2 * scale;
        ctx.stroke();
      }
      ctx.restore();

      // 2. Outer Frosted Glass Cylinder Back & Body (100% scale container)
      ctx.save();
      const glassGrad = ctx.createLinearGradient(cx - radius, baseY, cx + radius, baseY);
      if (isDark) {
        glassGrad.addColorStop(0, 'rgba(148, 163, 184, 0.16)');
        glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
        glassGrad.addColorStop(1, 'rgba(148, 163, 184, 0.18)');
      } else {
        glassGrad.addColorStop(0, 'rgba(15, 23, 42, 0.08)');
        glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.55)');
        glassGrad.addColorStop(1, 'rgba(15, 23, 42, 0.10)');
      }
      ctx.fillStyle = glassGrad;
      ctx.beginPath();
      ctx.moveTo(cx - radius, topY);
      ctx.lineTo(cx - radius, baseY);
      ctx.ellipse(cx, baseY, radius, ellY, 0, Math.PI, 0, true);
      ctx.lineTo(cx + radius, topY);
      ctx.ellipse(cx, topY, radius, ellY, 0, 0, Math.PI, true);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = isSelected || isHovered
        ? pal.hex
        : (isDark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.16)');
      ctx.lineWidth = (isSelected || isHovered ? 2.1 : 1.1) * scale;
      ctx.stroke();

      // 60% Danger Threshold Dashed Ring around the glass cylinder
      const warnY = baseY - fullH * 0.6;
      ctx.beginPath();
      ctx.ellipse(cx, warnY, radius, ellY, 0, 0, Math.PI, false);
      ctx.setLineDash([4 * scale, 3 * scale]);
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.45)';
      ctx.lineWidth = 1.2 * scale;
      ctx.stroke();
      ctx.setLineDash([]);

      // 3. Inner 3D Glowing Liquid Column
      const innerR = radius * 0.84;
      const innerEllY = ellY * 0.84;
      const liqGrad = ctx.createLinearGradient(cx - innerR, liqTopY, cx + innerR, baseY);
      liqGrad.addColorStop(0, pal.bodyTop);
      liqGrad.addColorStop(1, pal.bodyBot);

      ctx.beginPath();
      ctx.moveTo(cx - innerR, liqTopY);
      ctx.lineTo(cx - innerR, baseY - 2 * scale);
      ctx.ellipse(cx, baseY - 2 * scale, innerR, innerEllY, 0, Math.PI, 0, true);
      ctx.lineTo(cx + innerR, liqTopY);
      ctx.closePath();
      if (isSelected || isHovered) {
        ctx.shadowColor = pal.glow;
        ctx.shadowBlur = 18 * scale;
      }
      ctx.fillStyle = liqGrad;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Liquid elliptical 3D top surface
      ctx.beginPath();
      ctx.ellipse(cx, liqTopY, innerR, innerEllY, 0, 0, Math.PI * 2);
      ctx.fillStyle = pal.top;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 1.1 * scale;
      ctx.stroke();

      // Specular vertical glass reflection streak (makes it look truly 3D glass!)
      ctx.beginPath();
      ctx.moveTo(cx - radius * 0.56, topY + ellY);
      ctx.lineTo(cx - radius * 0.56, baseY - ellY * 0.6);
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.72)';
      ctx.lineWidth = 3.2 * scale;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Top glass rim ellipse
      ctx.beginPath();
      ctx.ellipse(cx, topY, radius, ellY, 0, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.32)' : 'rgba(15,23,42,0.18)';
      ctx.lineWidth = 1.2 * scale;
      ctx.stroke();
      ctx.restore();

      // 4. Crisp Floating Callout Pill above cylinder (Percentage + Short Name)
      const pillY = topY - 24 * scale;
      const pctStr = `${Math.round(fillPct)}%`;
      ctx.save();
      ctx.font = `800 ${Math.round(13.5 * scale)}px "Plus Jakarta Sans", Inter, sans-serif`;
      const tw1 = ctx.measureText(pctStr).width;
      ctx.font = `700 ${Math.round(11 * scale)}px Inter, sans-serif`;
      const tw2 = ctx.measureText(labelShort).width;
      const pillW = Math.max(tw1 + 22 * scale, tw2 + 20 * scale);
      const pillH = 36 * scale;
      const px = cx - pillW / 2;
      const py = pillY - pillH / 2;

      ctx.fillStyle = isSelected
        ? pal.hex
        : (isDark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(255, 255, 255, 0.94)');
      ctx.strokeStyle = isSelected ? '#FFFFFF' : pal.hex;
      ctx.lineWidth = (isSelected ? 2 : 1.3) * scale;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(px, py, pillW, pillH, 10 * scale);
      else ctx.rect(px, py, pillW, pillH);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isSelected ? '#FFFFFF' : pal.hex;
      ctx.font = `800 ${Math.round(13 * scale)}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillText(pctStr, cx, py + 12.5 * scale);

      ctx.fillStyle = isSelected ? 'rgba(255,255,255,0.92)' : (isDark ? '#E2E8F0' : '#334155');
      ctx.font = `700 ${Math.round(10.2 * scale)}px Inter, sans-serif`;
      ctx.fillText(labelShort, cx, py + 26.5 * scale);
      ctx.restore();

      return {
        x1: cx - Math.max(radius, pillW / 2),
        x2: cx + Math.max(radius, pillW / 2),
        y1: py,
        y2: baseY + ellY
      };
    }

    function drawFrame() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvasWrap.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const cw = Math.round(rect.width * dpr);
        const ch = Math.round(rect.height * dpr);
        if (canvas.width !== cw || canvas.height !== ch) {
          canvas.width = cw;
          canvas.height = ch;
        }
        const ctx = canvas.getContext('2d');
        ctx.save();
        ctx.scale(dpr, dpr);
        const w = rect.width;
        const h = rect.height;
        ctx.clearRect(0, 0, w, h);

        if (autoSpin && !isDragging) targetRot += 0.0055;
        rotAngle += (targetRot - rotAngle) * 0.12;
        tilt += (targetTilt - tilt) * 0.12;

        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const cls = getActiveClass();
        const clsObj = classesMap[cls] || classesMap.ALL;

        const centerX = w * 0.5;
        const floorY = h * 0.77;
        const orbitRx = Math.min(w * 0.38, 245);
        const orbitRy = orbitRx * (0.24 + tilt * 0.24);

        // 1. Draw Circular 3D Stage Platform & Concentric Radar Rings
        ctx.save();
        const stageGrad = ctx.createRadialGradient(centerX, floorY, 12, centerX, floorY, orbitRx * 1.25);
        stageGrad.addColorStop(0, isDark ? 'rgba(20, 184, 166, 0.22)' : 'rgba(20, 184, 166, 0.14)');
        stageGrad.addColorStop(0.7, isDark ? 'rgba(30, 41, 59, 0.55)' : 'rgba(255, 255, 255, 0.80)');
        stageGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.beginPath();
        ctx.ellipse(centerX, floorY, orbitRx * 1.26, orbitRy * 1.32, 0, 0, Math.PI * 2);
        ctx.fillStyle = stageGrad;
        ctx.fill();

        [1.15, 0.82, 0.42].forEach((f, idx) => {
          ctx.beginPath();
          ctx.ellipse(centerX, floorY, orbitRx * f, orbitRy * f, 0, 0, Math.PI * 2);
          ctx.strokeStyle = isDark
            ? `rgba(45, 212, 191, ${idx === 0 ? 0.28 : 0.16})`
            : `rgba(13, 148, 136, ${idx === 0 ? 0.24 : 0.14})`;
          ctx.lineWidth = idx === 0 ? 1.5 : 1;
          ctx.stroke();
        });
        ctx.restore();

        // 2. Compute 3D positions for the 6 cylinders + central class core
        let avgSum = 0;
        const items = cylState.map((st, idx) => {
          const target = getEffectivePct(cls, st.id);
          st.currentPct += (target - st.currentPct) * 0.13;
          avgSum += st.currentPct;
          const angle = rotAngle + (idx * Math.PI * 2) / TOPICS.length;
          // sin(angle) = X, cos(angle) = Z (+1 is closest to viewer at front-center!)
          const sinA = Math.sin(angle);
          const cosA = Math.cos(angle);
          const depthScale = 0.78 + ((cosA + 1) / 2) * 0.34; // 0.78 (back) -> 1.12 (front)
          return {
            kind: 'cyl',
            idx,
            st,
            z: cosA,
            x: centerX + sinA * orbitRx,
            y: floorY + cosA * orbitRy,
            scale: depthScale
          };
        });

        const avgPct = Math.round(avgSum / TOPICS.length);

        // Sort back-to-front by Z depth (-1 back -> +1 front)
        items.sort((a, b) => a.z - b.z);

        const nextHits = [];
        const baseFullH = Math.min(h * 0.36, 146);
        const baseRadius = Math.min(w * 0.042, 26);

        items.forEach(item => {
          const { idx, st, x, y, scale } = item;
          const pal = getPalette(Math.round(st.currentPct));
          const isSel = idx === selectedIdx;
          const isHov = idx === hoveredIdx;
          const box = drawGlassCylinder(
            ctx,
            x,
            y,
            baseRadius * scale,
            baseFullH * scale,
            st.currentPct,
            pal,
            isSel,
            isHov,
            isDark,
            scale,
            st.short
          );
          nextHits.push({ idx, box });
        });

        // Draw crisp non-occluded Class Core HUD badge at top-right of stage
        ctx.save();
        const hudLabel = `${cls === 'ALL' ? '5 LỚP' : cls} • TB ${avgPct}% yếu`;
        ctx.font = '800 12px "Plus Jakarta Sans", Inter, sans-serif';
        const hudW = ctx.measureText(hudLabel).width + 22;
        const hudX = w - hudW - 14;
        const hudY = 10;
        ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.86)' : 'rgba(255, 255, 255, 0.92)';
        ctx.strokeStyle = isDark ? 'rgba(45, 212, 191, 0.45)' : 'rgba(13, 148, 136, 0.35)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(hudX, hudY, hudW, 26, 999);
        else ctx.rect(hudX, hudY, hudW, 26);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDark ? '#2DD4BF' : '#0D9488';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(hudLabel, hudX + hudW / 2, hudY + 13);
        ctx.restore();

        hitBoxes = nextHits.reverse();
        ctx.restore();
      }
      requestAnimationFrame(drawFrame);
    }

    function hitTest(clientX, clientY) {
      const rect = canvasWrap.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      for (let i = 0; i < hitBoxes.length; i++) {
        const { idx, box } = hitBoxes[i];
        if (x >= box.x1 && x <= box.x2 && y >= box.y1 && y <= box.y2) return idx;
      }
      return -1;
    }

    // Pointer drag-to-spin & click-to-spotlight
    canvasWrap.addEventListener('pointerdown', (e) => {
      isDragging = true;
      dragMoved = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      canvasWrap.setPointerCapture?.(e.pointerId);
    });

    canvasWrap.addEventListener('pointermove', (e) => {
      if (isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
          dragMoved = true;
          autoSpin = false;
          document.getElementById('bs3d-orbit-btn')?.classList.remove('active');
        }
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        targetRot += dx * 0.009;
        targetTilt = Math.max(0.12, Math.min(0.85, targetTilt + dy * 0.004));
        return;
      }
      hoveredIdx = hitTest(e.clientX, e.clientY);
      canvasWrap.style.cursor = hoveredIdx >= 0 ? 'pointer' : 'grab';
    });

    canvasWrap.addEventListener('pointerup', (e) => {
      if (!dragMoved) {
        const hit = hitTest(e.clientX, e.clientY);
        if (hit >= 0) rotateToIndex(hit);
      }
      isDragging = false;
    });

    canvasWrap.addEventListener('pointerleave', () => {
      hoveredIdx = -1;
    });

    // HUD Buttons
    document.getElementById('bs3d-class-pills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cls]');
      if (!btn) return;
      const code = btn.dataset.cls;
      const topSwitcher = document.getElementById('teacher-class-switcher');
      if (topSwitcher) topSwitcher.value = code;
      window.LinguaFlowApp.setSelectedTeacherClass(code);
    });

    document.getElementById('bs3d-prev-btn')?.addEventListener('click', () => {
      rotateToIndex((selectedIdx - 1 + TOPICS.length) % TOPICS.length);
    });

    document.getElementById('bs3d-next-btn')?.addEventListener('click', () => {
      rotateToIndex((selectedIdx + 1) % TOPICS.length);
    });

    document.getElementById('bs3d-orbit-btn')?.addEventListener('click', (e) => {
      autoSpin = !autoSpin;
      e.currentTarget.classList.toggle('active', autoSpin);
    });

    topicDock.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-topic-idx]');
      if (!btn) return;
      rotateToIndex(Number(btn.dataset.topicIdx));
    });

    // Timeline / What-If Simulation
    function setStage(idx) {
      stageIdx = Math.max(0, Math.min(STAGES.length - 1, idx));
      stageSlider.value = String(stageIdx);
      stageNameEl.textContent = STAGES[stageIdx].label;
      stageTagEl.textContent = STAGES[stageIdx].tag;
      updateKpis();
      updateTopicDock();
      updateInspector();
    }

    stageSlider.addEventListener('input', () => {
      if (simTimer) {
        clearInterval(simTimer);
        simTimer = null;
        playSimBtn.textContent = '▶ Chạy mô phỏng tiến trình';
      }
      setStage(Number(stageSlider.value));
    });

    playSimBtn.addEventListener('click', () => {
      if (simTimer) {
        clearInterval(simTimer);
        simTimer = null;
        playSimBtn.textContent = '▶ Chạy mô phỏng tiến trình';
        return;
      }
      playSimBtn.textContent = '⏸ Dừng mô phỏng';
      setStage(0);
      simTimer = setInterval(() => {
        if (stageIdx >= STAGES.length - 1) {
          clearInterval(simTimer);
          simTimer = null;
          playSimBtn.textContent = '▶ Chạy lại mô phỏng';
          return;
        }
        setStage(stageIdx + 1);
      }, 900);
    });

    window.addEventListener('lf:teacher-class-change', () => {
      syncClassPills();
      updateKpis();
      updateTopicDock();
      updateInspector();
    });

    // Initialize: spotlight the highest blindspot of the active class!
    const initCls = getActiveClass();
    let maxIdx = 0;
    let maxVal = -1;
    TOPICS.forEach((tp, idx) => {
      const v = getEffectivePct(initCls, tp.id);
      if (v > maxVal) { maxVal = v; maxIdx = idx; }
    });
    syncClassPills();
    rotateToIndex(maxIdx);
    updateKpis();
    requestAnimationFrame(drawFrame);
  }

  window.LinguaFlowBlindspot3D = { mountBlindspot3D };
})();
