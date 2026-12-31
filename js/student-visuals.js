/* =========================================================
   LinguaFlow Student Visuals & Micro-Interactions — js/student-visuals.js
   Pure Vanilla JS + SVG + Canvas (0 external libraries):
   - Animated KPI number counter (animateCount)
   - Interactive 4-Skill SVG Radar Chart (renderSkillRadarSVG)
   - 28-Day Streak Heatmap (renderStudyHeatmap)
   - Live Audio Equalizer Waveform (renderWaveform / setWaveformActive)
   - Pure Canvas Celebration Confetti (launchConfetti)
   ========================================================= */

(function () {
  /**
   * Đếm số mượt (easeOutCubic) cho các thẻ KPI trên Dashboard.
   */
  function animateCount(el, targetValue, durationMs = 700) {
    if (!el) return;
    const end = Number(targetValue) || 0;
    const start = 0;
    const startTime = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(start + (end - start) * eased);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /**
   * Pháo giấy ăn mừng bằng Canvas thuần (tự hủy sau 2.6 giây, nhẹ 60fps).
   */
  function launchConfetti() {
    const existing = document.getElementById('lf-confetti-canvas');
    if (existing) existing.remove();
    const canvas = document.createElement('canvas');
    canvas.id = 'lf-confetti-canvas';
    canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999;';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const colors = ['#0D9488', '#14B8A6', '#F59E0B', '#4F46E5', '#10B981', '#F43F5E', '#38BDF8'];
    const particles = Array.from({ length: 85 }, () => {
      const angle = (Math.random() * Math.PI) + Math.PI;
      const speed = 5 + Math.random() * 9;
      return {
        x: W * (0.2 + Math.random() * 0.6),
        y: H * 0.35 + (Math.random() * 60 - 30),
        vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1) * 0.85,
        vy: -6 - Math.random() * 8,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      };
    });

    const started = performance.now();
    function frame(now) {
      const elapsed = now - started;
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.32;
        p.vx *= 0.99;
        p.rot += p.vRot;
        p.life = Math.max(0, 1 - elapsed / 2400);
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (elapsed < 2450) {
        requestAnimationFrame(frame);
      } else {
        canvas.remove();
      }
    }
    requestAnimationFrame(frame);
  }

  /**
   * Biểu đồ Radar 4 Kỹ năng tương tác bằng SVG thuần (Listening / Speaking / Reading / Writing).
   */
  function renderSkillRadarSVG(container, rawScores) {
    if (!container) return;
    const skills = [
      { key: 'Listening', label: 'Listening', icon: '🎧', href: 'student-listening.html', val: Math.max(20, Math.min(100, Number(rawScores.Listening) || 68)) },
      { key: 'Speaking', label: 'Speaking', icon: '🗣️', href: 'student-ai-coach.html', val: Math.max(20, Math.min(100, Number(rawScores.Speaking) || 56)) },
      { key: 'Reading', label: 'Reading', icon: '📖', href: 'student-quiz.html?tab=exams&skill=Reading', val: Math.max(20, Math.min(100, Number(rawScores.Reading) || 82)) },
      { key: 'Writing', label: 'Writing', icon: '✍️', href: 'student-quiz.html?tab=exams&skill=Writing', val: Math.max(20, Math.min(100, Number(rawScores.Writing) || 64)) }
    ];

    const cx = 120, cy = 115, maxR = 78;
    const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];

    const pt = (r, angle) => [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    const ringPoly = (ratio) => angles.map(a => pt(maxR * ratio, a).map(n => n.toFixed(1)).join(',')).join(' ');
    const dataCoords = skills.map((s, i) => pt((s.val / 100) * maxR, angles[i]));
    const dataPoly = dataCoords.map(c => c.map(n => n.toFixed(1)).join(',')).join(' ');

    const weakest = skills.slice().sort((a, b) => a.val - b.val)[0];
    const avg = Math.round(skills.reduce((sum, s) => sum + s.val, 0) / skills.length);

    const labelOffsets = [
      { x: cx, y: cy - maxR - 14, anchor: 'middle' },
      { x: cx + maxR + 12, y: cy + 4, anchor: 'start' },
      { x: cx, y: cy + maxR + 20, anchor: 'middle' },
      { x: cx - maxR - 12, y: cy + 4, anchor: 'end' }
    ];

    container.innerHTML = `
      <div class="lf-radar-wrap">
        <div>
          <svg class="lf-radar-svg" viewBox="0 0 240 232" role="img" aria-label="Biểu đồ Radar 4 kỹ năng tiếng Anh">
            ${[0.25, 0.5, 0.75, 1].map(r => `<polygon points="${ringPoly(r)}" fill="none" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="${r < 1 ? '3 3' : '0'}"/>`).join('')}
            ${angles.map(a => {
              const [x2, y2] = pt(maxR, a);
              return `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1"/>`;
            }).join('')}
            <polygon class="lf-radar-poly" points="${dataPoly}" />
            ${dataCoords.map((c, i) => `
              <circle class="lf-radar-dot" cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="4.8" data-skill-idx="${i}">
                <title>${skills[i].label}: ${skills[i].val}%</title>
              </circle>
            `).join('')}
            ${skills.map((s, i) => `
              <text class="lf-radar-label" x="${labelOffsets[i].x}" y="${labelOffsets[i].y}" text-anchor="${labelOffsets[i].anchor}">${s.label}</text>
            `).join('')}
            <text x="${cx}" y="${cy + 4}" text-anchor="middle" style="font-size:13px;font-weight:800;fill:var(--brand-teal);">${avg}%</text>
          </svg>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${skills.map((s, i) => {
            const barColor = s.val < 60 ? 'var(--alert-coral)' : s.val < 75 ? 'var(--effort-gold)' : 'var(--progress-green)';
            return `
              <a href="${s.href}" class="lf-skill-row" data-radar-row="${i}">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.8px;">
                  <strong>${s.icon} ${s.label}</strong>
                  <strong style="color:${barColor};">${s.val}%</strong>
                </div>
                <div class="progress" style="height:6px;"><div class="progress-bar" style="width:${s.val}%;background:${barColor};"></div></div>
              </a>
            `;
          }).join('')}
          <div style="margin-top:4px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px;color:var(--text-muted);">
            <span>💡 Kỹ năng nên ưu tiên: <strong style="color:var(--alert-coral);">${weakest.label} (${weakest.val}%)</strong></span>
            <a href="${weakest.href}" class="btn btn-primary btn-sm" style="padding:5px 11px;font-size:12px;">Luyện ngay →</a>
          </div>
        </div>
      </div>
    `;

    // Interactive hover link between SVG vertices and skill rows
    container.querySelectorAll('.lf-radar-dot').forEach(dot => {
      dot.addEventListener('mouseenter', () => {
        const idx = dot.dataset.skillIdx;
        container.querySelectorAll('.lf-skill-row').forEach(r => r.classList.toggle('highlight', r.dataset.radarRow === idx));
      });
      dot.addEventListener('mouseleave', () => {
        container.querySelectorAll('.lf-skill-row').forEach(r => r.classList.remove('highlight'));
      });
    });
  }

  /**
   * Lịch nhiệt Chuỗi học tập 28 ngày (Duolingo / GitHub Streak Heatmap).
   */
  function renderStudyHeatmap(container, user) {
    if (!container) return;
    const streak = Number((user && user.streak) || 12);
    const today = new Date();
    const dayNames = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

    const cells = [];
    for (let i = 27; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
      let level = 0;
      if (i < streak) {
        level = ((i * 7 + streak) % 4) + 1;
      } else {
        level = (i % 3 === 0) ? 0 : ((i % 2) + 1);
      }
      if (i === 0) level = Math.max(2, level);
      const lessons = level === 0 ? 0 : level;
      const stars = level * 3;
      cells.push({ dateStr, level, lessons, stars, isToday: i === 0 });
    }

    const activeDays = cells.filter(c => c.level > 0).length;
    const totalStars28 = cells.reduce((s, c) => s + c.stars, 0);

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:12.5px;color:var(--text-secondary);">
        <span>🔥 Học đều <strong>${activeDays}/28 ngày</strong> gần nhất</span>
        <span class="badge badge-gold">+${totalStars28} ⭐ tích lũy</span>
      </div>
      <div class="lf-hm-grid">
        ${dayNames.map(dn => `<div class="lf-hm-day-hdr">${dn}</div>`).join('')}
        ${cells.map((c, idx) => `
          <div class="lf-hm-cell ${c.level ? 'lv' + c.level : ''} ${c.isToday ? 'today' : ''}" data-hm-idx="${idx}" title="${c.dateStr}: ${c.lessons} bài • +${c.stars} ⭐"></div>
        `).join('')}
      </div>
      <div class="lf-hm-tooltip" id="lf-hm-tip">
        <span>📅 <strong>Hôm nay (${cells[cells.length - 1].dateStr}):</strong> ${cells[cells.length - 1].lessons} bài hoàn thành • +${cells[cells.length - 1].stars} ⭐</span>
        <span class="lf-hm-legend">
          Ít
          <span class="lf-hm-swatch" style="background:var(--bg-surface);border:1px solid var(--border-strong);"></span>
          <span class="lf-hm-swatch" style="background:rgba(13,148,136,0.22);"></span>
          <span class="lf-hm-swatch" style="background:rgba(13,148,136,0.5);"></span>
          <span class="lf-hm-swatch" style="background:var(--brand-teal);"></span>
          Nhiều
        </span>
      </div>
    `;

    const tipEl = container.querySelector('#lf-hm-tip span:first-child');
    container.querySelectorAll('.lf-hm-cell').forEach(cell => {
      cell.addEventListener('mouseenter', () => {
        const c = cells[Number(cell.dataset.hmIdx)];
        if (tipEl && c) {
          tipEl.innerHTML = c.lessons > 0
            ? `📅 <strong>${c.isToday ? 'Hôm nay ' : 'Ngày '}${c.dateStr}:</strong> ${c.lessons} bài học • <strong style="color:var(--brand-teal);">+${c.stars} ⭐</strong>`
            : `📅 <strong>Ngày ${c.dateStr}:</strong> Ngày nghỉ (dùng Khiên giữ Streak)`;
        }
      });
    });
  }

  /**
   * Tạo HTML thanh sóng âm Equalizer 16 cột.
   */
  function createWaveformHtml(id, label) {
    const bars = Array.from({ length: 16 }, () => '<span class="lf-wave-bar"></span>').join('');
    return `
      <div class="lf-wave-box" id="${id}" aria-label="${label || 'Sóng âm thanh'}">
        ${bars}
      </div>
    `;
  }

  function setWaveformActive(id, active) {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('playing', Boolean(active));
  }

  window.LinguaFlowVisuals = {
    animateCount,
    launchConfetti,
    renderSkillRadarSVG,
    renderStudyHeatmap,
    createWaveformHtml,
    setWaveformActive
  };
})();
