/* =========================================================
   LinguaFlow Teacher Module — js/modules/teacher.js
   Pure Vanilla JS:
   - Full CRUD (Add / Edit / Delete) for lessons via LinguaFlowAPI
   - Filter & search exact 52 students per assigned class
   - Display approved AI Insights from anonymousChats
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
   * Quản lý danh sách đúng 52 học sinh theo lớp phụ trách (tìm kiếm + lọc CEFR & trạng thái).
   */
  async function mountClassRoster({ classSelectEl, searchEl, levelEl, tbodyEl, countBadgeEl, titleEl }) {
    const [classes, users] = await Promise.all([
      window.LinguaFlowAPI.get('classes'),
      window.LinguaFlowAPI.get('users')
    ]);

    if (classSelectEl && classes.length) {
      classSelectEl.innerHTML = window.LinguaFlowAPI.mapRecords(
        classes,
        (c) => `<option value="${esc(c.id)}">${esc(c.code)} — ${esc(c.name)} (${c.studentCount} SV)</option>`
      ).join('');
    }

    function render() {
      const selectedClassId = classSelectEl ? classSelectEl.value : (classes[0] && classes[0].id);
      const clsObj = window.LinguaFlowAPI.findRecord(classes, (c) => c.id === selectedClassId);
      const q = (searchEl && searchEl.value || '').trim().toLowerCase();
      const lvl = levelEl ? levelEl.value : 'ALL';

      // Lọc đúng 52 học sinh thuộc lớp phụ trách bằng .filter()
      const classStudents = window.LinguaFlowAPI.filterRecords(
        users,
        (u) => u.role === 'student' && !u.isIndependent && u.classId === selectedClassId
      );

      const filtered = window.LinguaFlowAPI.filterRecords(classStudents, (u) => {
        const okLevel = lvl === 'ALL' || u.level === lvl;
        const okQuery = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
        return okLevel && okQuery;
      });

      const sorted = window.LinguaFlowAPI.sortRecords(filtered, (a, b) => (b.stars || 0) - (a.stars || 0));

      if (titleEl && clsObj) titleEl.textContent = `👥 Hồ sơ Tiến độ Sinh viên — Lớp ${clsObj.code}`;
      if (countBadgeEl) countBadgeEl.textContent = `Hiển thị ${sorted.length} / ${classStudents.length} SV`;

      if (tbodyEl) {
        tbodyEl.innerHTML = sorted.length
          ? window.LinguaFlowAPI.mapRecords(sorted, (u, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td><strong>${esc(u.name)}</strong><div style="font-size:12px;color:var(--text-muted);">${esc(u.email)}</div></td>
                <td><span class="badge badge-indigo">${esc(u.level)}</span></td>
                <td>🔥 ${u.streak || 0} ngày</td>
                <td><span class="badge badge-gold">⭐ ${u.stars || 0}</span></td>
                <td>
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    ${u.status === 'active'
                      ? '<span class="badge badge-green">Đang học</span>'
                      : u.status === 'at-risk'
                        ? '<span class="badge badge-coral">Nguy cơ mất Streak</span>'
                        : '<span class="badge badge-muted">Tạm nghỉ</span>'}
                    <button type="button" class="btn btn-secondary btn-sm" data-stu-nudge="${esc(u.id)}" title="Gửi động viên & tặng +1 Sao">⚡ Hỗ trợ</button>
                  </div>
                </td>
              </tr>
            `).join('')
          : '<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--text-muted);">Không có học sinh nào khớp bộ lọc.</td></tr>';
      }
    }

    if (tbodyEl) {
      tbodyEl.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-stu-nudge]');
        if (!btn) return;
        const stu = window.LinguaFlowAPI.findRecord(users, (x) => String(x.id) === String(btn.dataset.stuNudge));
        if (!stu) return;
        stu.stars = (stu.stars || 0) + 1;
        if (stu.status === 'at-risk') stu.status = 'active';
        await window.LinguaFlowAPI.patch('users', stu.id, { stars: stu.stars, status: stu.status });
        render();
        window.LinguaFlowApp && window.LinguaFlowApp.toast(`🛡️ Đã gửi nhắc nhở & tặng +1 Sao khích lệ cho ${stu.name}!`, 'gold');
      });
    }

    classSelectEl && classSelectEl.addEventListener('change', render);
    searchEl && searchEl.addEventListener('input', render);
    levelEl && levelEl.addEventListener('change', render);
    render();
  }

  /**
   * CRUD đầy đủ (Thêm / Sửa / Xóa) Bài học & Bài tập kết nối LinguaFlowAPI (POST / PATCH / DELETE).
   */
  async function mountLessonCrud({ tbodyEl, countEl, formEl, editIdEl, titleEl, skillEl, levelEl, durationEl, descEl, cancelBtnEl }) {
    let lessons = await window.LinguaFlowAPI.get('lessons');

    function resetForm() {
      if (editIdEl) editIdEl.value = '';
      if (formEl) formEl.reset();
      if (cancelBtnEl) cancelBtnEl.style.display = 'none';
      const submitBtn = formEl && formEl.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.textContent = '+ Thêm bài học mới';
    }

    function render() {
      if (countEl) countEl.textContent = `${lessons.length} bài học`;
      if (!tbodyEl) return;
      tbodyEl.innerHTML = lessons.length
        ? window.LinguaFlowAPI.mapRecords(lessons, (ls) => `
            <tr>
              <td>
                <strong>${esc(ls.title)}</strong>
                <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${esc(ls.description || '')}</div>
              </td>
              <td><span class="badge badge-teal">${esc(ls.skill)}</span></td>
              <td><span class="badge badge-indigo">${esc(ls.level)}</span></td>
              <td>${ls.durationMinutes || 15} phút</td>
              <td>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-secondary btn-sm" data-ls-edit="${esc(ls.id)}">Sửa</button>
                  <button type="button" class="btn btn-danger btn-sm" data-ls-del="${esc(ls.id)}">Xóa</button>
                </div>
              </td>
            </tr>
          `).join('')
        : '<tr><td colspan="5" style="text-align:center;padding:24px;color:var(--text-muted);">Chưa có bài học nào.</td></tr>';
    }

    if (formEl) {
      formEl.addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = {
          title: titleEl.value.trim(),
          skill: skillEl.value,
          level: levelEl.value,
          durationMinutes: Number(durationEl.value) || 15,
          description: descEl.value.trim(),
          isPublic: true,
          source: 'Giảng viên biên soạn'
        };
        const editingId = editIdEl && editIdEl.value;
        if (editingId) {
          await window.LinguaFlowAPI.patch('lessons', editingId, payload);
          window.LinguaFlowApp && window.LinguaFlowApp.toast('✅ Đã cập nhật bài học!');
        } else {
          await window.LinguaFlowAPI.post('lessons', payload);
          window.LinguaFlowApp && window.LinguaFlowApp.toast('✅ Đã thêm bài học mới!');
        }
        lessons = await window.LinguaFlowAPI.get('lessons');
        resetForm();
        render();
      });
    }

    if (cancelBtnEl) cancelBtnEl.addEventListener('click', resetForm);

    if (tbodyEl) {
      tbodyEl.addEventListener('click', async (e) => {
        const editBtn = e.target.closest('[data-ls-edit]');
        if (editBtn) {
          const item = window.LinguaFlowAPI.findRecord(lessons, (x) => String(x.id) === String(editBtn.dataset.lsEdit));
          if (!item) return;
          if (editIdEl) editIdEl.value = item.id;
          if (titleEl) titleEl.value = item.title || '';
          if (skillEl) skillEl.value = item.skill || 'Listening';
          if (levelEl) levelEl.value = item.level || 'B1';
          if (durationEl) durationEl.value = item.durationMinutes || 15;
          if (descEl) descEl.value = item.description || '';
          if (cancelBtnEl) cancelBtnEl.style.display = 'inline-flex';
          const submitBtn = formEl && formEl.querySelector('button[type="submit"]');
          if (submitBtn) submitBtn.textContent = '💾 Lưu cập nhật';
          return;
        }
        const delBtn = e.target.closest('[data-ls-del]');
        if (delBtn) {
          await window.LinguaFlowAPI.delete('lessons', delBtn.dataset.lsDel);
          lessons = await window.LinguaFlowAPI.get('lessons');
          render();
          window.LinguaFlowApp && window.LinguaFlowApp.toast('Đã xóa bài học khỏi hệ thống.');
        }
      });
    }

    render();
  }

  /**
   * Hiển thị thẻ Insight AI từ anonymousChats đã qua duyệt (status === 'approved').
   */
  async function mountApprovedInsights(container, classId = null) {
    if (!container) return;
    const chats = await window.LinguaFlowAPI.get('anonymousChats');
    const approved = window.LinguaFlowAPI.filterRecords(
      chats,
      (c) => c.status === 'approved' && (!classId || c.classId === classId)
    );
    container.innerHTML = approved.length
      ? window.LinguaFlowAPI.mapRecords(approved, (it) => `
          <article class="card" style="background:var(--bg-surface-2);padding:16px;">
            <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;">
              <div>
                <span class="badge badge-indigo">${esc(it.topic)}</span>
                <span class="badge badge-muted" style="margin-left:6px;">${esc(it.classId || 'Chung')} • Ẩn danh</span>
              </div>
              <small style="color:var(--text-muted);">${new Date(it.createdAt).toLocaleDateString('vi-VN')}</small>
            </div>
            <p style="margin:10px 0 0;font-size:14px;color:var(--text-primary);">"${esc(it.message)}"</p>
          </article>
        `).join('')
      : '<div class="state-empty">Chưa có thẻ Insight AI nào được Admin duyệt cho lớp này.</div>';
  }

  window.LinguaFlowTeacher = {
    mountClassRoster,
    mountLessonCrud,
    mountApprovedInsights
  };
})();
