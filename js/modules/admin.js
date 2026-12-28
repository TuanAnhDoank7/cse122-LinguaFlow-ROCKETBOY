/* =========================================================
   LinguaFlow Admin Module — js/modules/admin.js
   Pure Vanilla JS:
   - Manage all 316 accounts (search, filter by role/class/status,
     Lock/Unlock via PATCH, Pagination 15 rows/page)
   - Manage Feedbacks (Resolve/Reopen via PATCH)
   - Control AI & Anonymous Chatbot (systemSettings + anonymousChats)
   - Manage Appearance (eventBanner, widgets, brand + Reset db.json)
   ========================================================= */

(function () {
  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Quản lý 316 tài khoản có Tìm kiếm, Lọc vai trò/lớp/trạng thái, Khóa/Mở khóa & PHÂN TRANG 15 dòng/trang.
   */
  async function mountUserManager({
    searchEl, roleEl, classEl, statusEl, tbodyEl, paginationEl, summaryEl, resetBtnEl
  }) {
    const PAGE_SIZE = 15;
    let currentPage = 1;
    let [users, classes] = await Promise.all([
      window.LinguaFlowAPI.get('users'),
      window.LinguaFlowAPI.get('classes')
    ]);

    if (classEl) {
      classEl.innerHTML = '<option value="ALL" selected>Tất cả lớp</option><option value="INDEPENDENT">Học viên tự do</option>' +
        window.LinguaFlowAPI.mapRecords(classes, (c) => `<option value="${esc(c.id)}">${esc(c.code)} (${c.studentCount} SV)</option>`).join('');
    }
    // Ép giá trị mặc định về "Tất cả" để tránh trình duyệt tự khôi phục lựa chọn cũ từ bfcache
    if (searchEl) searchEl.value = '';
    if (roleEl) roleEl.value = 'all';
    if (classEl) classEl.value = 'ALL';
    if (statusEl) statusEl.value = 'ALL';

    function getFiltered() {
      const q = (searchEl && searchEl.value || '').trim().toLowerCase();
      const role = roleEl ? roleEl.value : 'all';
      const cls = classEl ? classEl.value : 'ALL';
      const st = statusEl ? statusEl.value : 'ALL';

      return window.LinguaFlowAPI.filterRecords(users, (u) => {
        if (role !== 'all' && u.role !== role) return false;
        if (cls === 'INDEPENDENT' && !u.isIndependent) return false;
        if (cls !== 'ALL' && cls !== 'INDEPENDENT' && u.classId !== cls) return false;
        if (st !== 'ALL' && u.status !== st) return false;
        if (q && !(u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))) return false;
        return true;
      });
    }

    function render() {
      const list = getFiltered();
      const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
      if (currentPage > totalPages) currentPage = totalPages;
      const start = (currentPage - 1) * PAGE_SIZE;
      const pageItems = list.slice(start, start + PAGE_SIZE);

      if (summaryEl) {
        summaryEl.textContent = `Tổng ${list.length} / ${users.length} tài khoản • Trang ${currentPage}/${totalPages} (${PAGE_SIZE} dòng/trang)`;
      }

      if (tbodyEl) {
        tbodyEl.innerHTML = pageItems.length
          ? window.LinguaFlowAPI.mapRecords(pageItems, (u) => {
              const isLocked = u.status === 'locked' || u.status === 'disabled';
              const isPending = u.status === 'pending';
              const roleBadge = u.role === 'admin'
                ? '<span class="badge badge-indigo">Admin</span>'
                : u.role === 'teacher'
                  ? '<span class="badge badge-teal">Giảng viên</span>'
                  : (u.isIndependent ? '<span class="badge badge-muted">SV Tự do</span>' : '<span class="badge badge-green">SV Lớp</span>');
              const stBadge = isPending
                ? '<span class="badge badge-gold">Chờ duyệt</span>'
                : isLocked
                  ? '<span class="badge badge-coral">Đã khóa</span>'
                  : u.status === 'at-risk'
                    ? '<span class="badge badge-gold">Nguy cơ</span>'
                    : u.status === 'inactive'
                      ? '<span class="badge badge-muted">Tạm nghỉ</span>'
                      : '<span class="badge badge-green">Hoạt động</span>';
              const actionBtn = u.role === 'admin'
                ? '<span style="font-size:12px;color:var(--text-muted);">Hệ thống</span>'
                : isPending
                  ? `<button type="button" class="btn btn-primary btn-sm" data-approve-id="${esc(u.id)}">✅ Duyệt GV</button>`
                  : `<button type="button" class="btn ${isLocked ? 'btn-primary' : 'btn-secondary'} btn-sm" data-lock-id="${esc(u.id)}">${isLocked ? 'Mở khóa' : 'Khóa'}</button>`;
              return `
                <tr>
                  <td><strong>${esc(u.name)}</strong>${u.organization ? `<div style="font-size:11.5px;color:var(--text-muted);">${esc(u.organization)}</div>` : ''}</td>
                  <td class="mono" style="font-size:12.5px;">${esc(u.email)}</td>
                  <td>${roleBadge}</td>
                  <td>${u.classCode ? `<span class="badge badge-indigo">${esc(u.classCode)}</span>` : '<span class="badge badge-muted">Tự do</span>'} • <strong>${esc(u.level || 'A1-A2')}</strong></td>
                  <td>⭐ ${u.stars || 0}</td>
                  <td>${stBadge}</td>
                  <td>${actionBtn}</td>
                </tr>
              `;
            }).join('')
          : '<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--text-muted);">Không tìm thấy tài khoản phù hợp.</td></tr>';
      }

      if (paginationEl) {
        const winStart = Math.max(1, currentPage - 2);
        const winEnd = Math.min(totalPages, winStart + 4);
        let pageBtns = '';
        for (let p = winStart; p <= winEnd; p++) {
          pageBtns += `<button type="button" class="btn btn-sm ${p === currentPage ? 'btn-primary' : 'btn-secondary'}" data-page="${p}">${p}</button>`;
        }
        paginationEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:16px;">
            <span style="font-size:12.5px;color:var(--text-muted);">Hiển thị ${list.length ? start + 1 : 0}–${Math.min(start + PAGE_SIZE, list.length)} trong ${list.length} tài khoản</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary btn-sm" data-page="${currentPage - 1}" ${currentPage <= 1 ? 'disabled' : ''}>← Trước</button>
              ${pageBtns}
              <button type="button" class="btn btn-secondary btn-sm" data-page="${currentPage + 1}" ${currentPage >= totalPages ? 'disabled' : ''}>Sau →</button>
            </div>
          </div>
        `;
      }
    }

    searchEl && searchEl.addEventListener('input', () => { currentPage = 1; render(); });
    roleEl && roleEl.addEventListener('change', () => { currentPage = 1; render(); });
    classEl && classEl.addEventListener('change', () => { currentPage = 1; render(); });
    statusEl && statusEl.addEventListener('change', () => { currentPage = 1; render(); });

    if (paginationEl) {
      paginationEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-page]');
        if (!btn || btn.disabled) return;
        currentPage = Number(btn.dataset.page);
        render();
      });
    }

    if (tbodyEl) {
      tbodyEl.addEventListener('click', async (e) => {
        const approveBtn = e.target.closest('[data-approve-id]');
        if (approveBtn) {
          const target = window.LinguaFlowAPI.findRecord(users, (u) => String(u.id) === String(approveBtn.dataset.approveId));
          if (!target) return;
          await window.LinguaFlowAPI.patch('users', target.id, { status: 'active' });
          target.status = 'active';
          render();
          window.LinguaFlowApp && window.LinguaFlowApp.toast(`✅ Đã phê duyệt tài khoản Giảng viên: ${target.name}`, 'gold');
          return;
        }
        const btn = e.target.closest('[data-lock-id]');
        if (!btn) return;
        const target = window.LinguaFlowAPI.findRecord(users, (u) => String(u.id) === String(btn.dataset.lockId));
        if (!target) return;
        const nextStatus = (target.status === 'locked' || target.status === 'disabled') ? 'active' : 'locked';
        await window.LinguaFlowAPI.patch('users', target.id, { status: nextStatus });
        target.status = nextStatus;
        render();
        window.LinguaFlowApp && window.LinguaFlowApp.toast(
          nextStatus === 'locked' ? `🔒 Đã khóa tài khoản ${target.name}` : `🔓 Đã mở khóa tài khoản ${target.name}`
        );
      });
    }

    if (resetBtnEl) {
      resetBtnEl.addEventListener('click', async () => {
        await window.LinguaFlowAPI.resetToSeed();
        users = await window.LinguaFlowAPI.get('users');
        currentPage = 1;
        render();
        window.LinguaFlowApp && window.LinguaFlowApp.toast('↻ Đã khôi phục dữ liệu gốc từ db.json (316 tài khoản)!', 'gold');
      });
    }

    render();
  }

  /**
   * Xử lý danh sách Feedback từ Học viên & Giảng viên qua REST API.
   */
  async function mountFeedbackManager(container) {
    if (!container) return;
    let list = await window.LinguaFlowAPI.get('feedbacks');

    function render() {
      container.innerHTML = list.length
        ? window.LinguaFlowAPI.mapRecords(list, (fb) => {
            const isDone = fb.status === 'resolved';
            return `
              <div class="task-item ${isDone ? 'done' : ''}" style="align-items:flex-start;">
                <div style="flex:1;min-width:220px;">
                  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:4px;">
                    <span class="badge ${isDone ? 'badge-green' : 'badge-gold'}">${isDone ? '✓ Đã xử lý' : '⏳ Chờ xử lý'}</span>
                    <span class="badge badge-indigo">${esc(fb.category)}</span>
                    <span class="badge badge-muted">${fb.role === 'teacher' ? 'Giảng viên' : 'Học viên'} (${esc(fb.userId)})</span>
                  </div>
                  <strong style="font-size:14.5px;display:block;">${esc(fb.title)}</strong>
                  <div style="font-size:13px;color:var(--text-secondary);margin-top:3px;">${esc(fb.content)}</div>
                </div>
                <button type="button" class="btn ${isDone ? 'btn-secondary' : 'btn-primary'} btn-sm" data-fb-toggle="${esc(fb.id)}">
                  ${isDone ? 'Mở lại' : 'Đánh dấu đã xử lý'}
                </button>
              </div>
            `;
          }).join('')
        : '<div class="state-empty">Chưa có phản hồi nào.</div>';
    }

    container.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-fb-toggle]');
      if (!btn) return;
      const item = window.LinguaFlowAPI.findRecord(list, (f) => String(f.id) === String(btn.dataset.fbToggle));
      if (!item) return;
      const nextStatus = item.status === 'resolved' ? 'open' : 'resolved';
      await window.LinguaFlowAPI.patch('feedbacks', item.id, { status: nextStatus });
      item.status = nextStatus;
      render();
      window.LinguaFlowApp && window.LinguaFlowApp.toast(nextStatus === 'resolved' ? '✅ Đã xử lý Feedback!' : 'Đã mở lại Feedback.');
    });

    render();
  }

  window.LinguaFlowAdmin = {
    mountUserManager,
    mountFeedbackManager
  };
})();
