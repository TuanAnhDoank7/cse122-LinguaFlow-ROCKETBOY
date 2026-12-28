/* =========================================================
   LinguaFlow Application Bootstrap & Config Sync — js/main.js
   Pure Vanilla JS (No external libraries)
   - Initializes LinguaFlowAPI (REST + 800ms Fallback)
   - Verifies active session & syncs systemSettings / learningConfig
     (event banner, widget visibility, AI quota, CEFR thresholds)
   - Updates Admin sidebar footer labels ("Hồ sơ Quản trị" &
     "Cài đặt Hệ thống")
   ========================================================= */

(function () {
  const SESSION_KEY = 'lf_session';

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function setSession(user) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } catch (_) {}
  }

  /**
   * Quy đổi % điểm bài thi sang mức CEFR kèm quy đổi tham khảo TOEIC / IELTS
   * dựa trên learningConfig.cefrThresholds.
   */
  function classifyCEFR(scorePct, learningConfig) {
    const thresholds = (learningConfig && Array.isArray(learningConfig.cefrThresholds))
      ? learningConfig.cefrThresholds
      : [
          { level: 'A1-A2', minPct: 0, maxPct: 49, toeicRef: 'TOEIC 250–450', ieltsRef: 'IELTS 3.0–4.5' },
          { level: 'B1', minPct: 50, maxPct: 69, toeicRef: 'TOEIC 500–650', ieltsRef: 'IELTS 5.0–5.5' },
          { level: 'B2', minPct: 70, maxPct: 84, toeicRef: 'TOEIC 700–850', ieltsRef: 'IELTS 6.0–6.5' },
          { level: 'C1', minPct: 85, maxPct: 100, toeicRef: 'TOEIC 880–990', ieltsRef: 'IELTS 7.0–8.5' }
        ];
    const pct = Math.max(0, Math.min(100, Math.round(Number(scorePct) || 0)));
    const matched = window.LinguaFlowAPI.findRecord(
      thresholds,
      (t) => pct >= Number(t.minPct) && pct <= Number(t.maxPct)
    );
    return matched || thresholds[0];
  }

  /**
   * Trả về màu sắc & trạng thái cho Bản đồ điểm mù theo ngưỡng trong learningConfig
   * (<50% Đỏ, 50-75% Cam, >75% Xanh).
   */
  function getBlindspotStyle(scorePct, learningConfig) {
    const cfg = (learningConfig && learningConfig.blindspotThresholds) || { redBelowPct: 50, orangeMaxPct: 75 };
    const redMax = Number(cfg.redBelowPct) || 50;
    const orangeMax = Number(cfg.orangeMaxPct) || 75;
    if (scorePct < redMax) {
      return { color: '#F43F5E', badge: 'badge-coral', label: `Cần ôn ngay (<${redMax}%)`, status: 'weak' };
    }
    if (scorePct <= orangeMax) {
      return { color: '#F59E0B', badge: 'badge-gold', label: `Đang cải thiện (${redMax}–${orangeMax}%)`, status: 'improving' };
    }
    return { color: '#10B981', badge: 'badge-green', label: `Thành thạo (>${orangeMax}%)`, status: 'mastered' };
  }

  /**
   * Đổi nhãn menu footer trên Sidebar của Admin thành
   * "Hồ sơ Quản trị" và "Cài đặt Hệ thống".
   */
  function updateAdminSidebarLabels() {
    const sidebar = document.getElementById('app-sidebar');
    if (!sidebar) return;
    const profLink = sidebar.querySelector('.sidebar-footer a[href="profile.html"] .nav-item-left span:last-child');
    if (profLink) profLink.textContent = 'Hồ sơ Quản trị';
    const setLink = sidebar.querySelector('.sidebar-footer a[href="settings.html"] .nav-item-left span:last-child');
    if (setLink) setLink.textContent = 'Cài đặt Hệ thống';
  }

  /**
   * Đồng bộ systemSettings ra giao diện: màu nhấn, khẩu hiệu, banner sự kiện, ẩn/hiện widget.
   */
  function applySystemSettings(settings) {
    if (!settings) return;
    if (settings.brand && settings.brand.accentColor) {
      document.documentElement.style.setProperty('--brand-teal', settings.brand.accentColor);
    }
    if (settings.brand && settings.brand.slogan) {
      document.querySelectorAll('.brand-text small').forEach((el) => {
        el.textContent = settings.brand.slogan;
      });
    }

    const widgets = settings.widgets || {};
    // Ẩn/hiện widget Bảng xếp hạng & Chuỗi Streak ở cột phải nếu có
    const rightPanel = document.getElementById('app-right-panel');
    if (rightPanel) {
      rightPanel.querySelectorAll('.card').forEach((card) => {
        if (card.textContent.includes('Đua Top Vinh Danh')) {
          card.style.display = widgets.showLeaderboard === false ? 'none' : '';
        }
      });
    }

    // Banner bảo trì toàn hệ thống
    const oldMaint = document.getElementById('lf-main-maint');
    if (widgets.maintenanceMode) {
      if (!oldMaint) {
        const host = document.querySelector('.page-content') || document.querySelector('main');
        if (host) {
          const bar = document.createElement('div');
          bar.id = 'lf-main-maint';
          bar.style.cssText = 'padding:12px 16px;border-radius:12px;background:var(--effort-gold-bg);border:1px solid rgba(245,158,11,.4);color:var(--effort-gold-text);font-size:13.5px;font-weight:700;';
          bar.textContent = '🛠️ Hệ thống đang trong chế độ bảo trì định kỳ. Một số tính năng AI có thể tạm ngưng.';
          host.prepend(bar);
        }
      }
    } else if (oldMaint) {
      oldMaint.remove();
    }

    // Banner sự kiện (nếu có slot #admin-event-banner)
    const bannerHost = document.getElementById('admin-event-banner');
    const eb = settings.eventBanner;
    if (bannerHost && eb) {
      if (eb.enabled && eb.title) {
        bannerHost.style.display = 'block';
        bannerHost.innerHTML = `
          <div class="card" style="padding:15px 18px;border-color:rgba(13,148,136,.38);background:rgba(13,148,136,.08);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div style="flex:1;min-width:220px;">
              <strong style="font-size:15px;color:var(--brand-teal);display:block;">${eb.title}</strong>
              <span style="font-size:13px;color:var(--text-secondary);">${eb.description || ''}</span>
            </div>
            <a href="${eb.ctaUrl || 'placement-test.html'}" class="btn btn-primary btn-sm">${eb.ctaText || 'Khám phá ngay'} →</a>
          </div>
        `;
      } else {
        bannerHost.style.display = 'none';
      }
    }
  }

  /**
   * Khởi động hệ thống cho mỗi trang: nạp API + systemSettings + learningConfig + session.
   */
  async function boot({ role = null } = {}) {
    const apiStatus = await window.LinguaFlowAPI.init();
    const [systemSettings, learningConfig] = await Promise.all([
      window.LinguaFlowAPI.get('systemSettings'),
      window.LinguaFlowAPI.get('learningConfig')
    ]);
    applySystemSettings(systemSettings);
    if (role === 'admin') updateAdminSidebarLabels();
    return {
      apiStatus,
      session: getSession(),
      systemSettings,
      learningConfig
    };
  }

  window.LinguaFlowMain = {
    boot,
    getSession,
    setSession,
    classifyCEFR,
    getBlindspotStyle,
    applySystemSettings,
    updateAdminSidebarLabels
  };
})();
