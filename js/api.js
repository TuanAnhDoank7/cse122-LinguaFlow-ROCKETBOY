/* =========================================================
   LinguaFlow REST API & Auto-Fallback Layer — js/api.js
   Pure Vanilla JS (No external libraries)
   - Connects to json-server at http://localhost:3000
   - Auto-fallback (800ms timeout) -> loads db.json + localStorage
     so CRUD runs seamlessly on Live Server & GitHub Pages.
   - Includes Callback & 5 Higher-Order Functions (.filter, .map,
     .reduce, .find, .sort) with Vietnamese annotations.
   ========================================================= */

(function () {
  const BASE_URL = 'http://localhost:3000';
  const STORAGE_KEY = 'lf_api_db_v3';
  const TIMEOUT_MS = 800;

  let useFallback = false;
  let memoryDb = null;
  let initPromise = null;

  /**
   * Tự động xác định đường dẫn tương đối tới db.json
   * bất kể trang HTML nằm ở thư mục gốc (index.html) hay thư mục con (pages/*).
   */
  function resolveDbJsonPath() {
    const p = window.location.pathname.replace(/\\/g, '/');
    return p.includes('/pages/') ? '../db.json' : './db.json';
  }

  /**
   * Gọi fetch() kèm AbortController để tự ngắt sau timeoutMs (mặc định 800ms).
   */
  async function fetchWithTimeout(url, options = {}, timeoutMs = TIMEOUT_MS) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, { ...options, signal: ctrl.signal });
      clearTimeout(timer);
      return res;
    } catch (err) {
      clearTimeout(timer);
      throw err;
    }
  }

  const LEGACY_STORE_KEY = 'lf_store_v2';

  /**
   * Đồng bộ mảng users & classes (316 tài khoản, 5 lớp) từ db.json sang
   * legacy store (lf_store_v2) để các widget dùng chung (Đua Top, Hồ sơ...) luôn khớp 100%.
   */
  function syncToLegacyStore(db) {
    if (!db || !Array.isArray(db.users) || db.users.length < 316) return;
    try {
      const raw = localStorage.getItem(LEGACY_STORE_KEY);
      if (!raw) return;
      const legacy = JSON.parse(raw);
      legacy.users = JSON.parse(JSON.stringify(db.users));
      if (Array.isArray(db.classes) && db.classes.length) {
        legacy.classes = JSON.parse(JSON.stringify(db.classes));
      }
      localStorage.setItem(LEGACY_STORE_KEY, JSON.stringify(legacy));
    } catch (_) {}
  }

  function saveLocalDb(db) {
    memoryDb = db;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (_) {}
    syncToLegacyStore(db);
  }

  function readLocalDb() {
    if (memoryDb) return memoryDb;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        memoryDb = JSON.parse(raw);
        return memoryDb;
      }
    } catch (_) {}
    return null;
  }

  function backfillExamBank(data) {
    if (!data) return false;
    let changed = false;
    const bank = window.LINGUAFLOW_EXAM_BANK || window.LINGUAFLOW_FALLBACK_DB || {};
    if (!Array.isArray(data.skillExams) || data.skillExams.length < 32) {
      if (Array.isArray(bank.skillExams) && bank.skillExams.length) {
        data.skillExams = JSON.parse(JSON.stringify(bank.skillExams));
        changed = true;
      }
    }
    if (!Array.isArray(data.skillQuizzes) || data.skillQuizzes.length < 32) {
      if (Array.isArray(bank.skillQuizzes) && bank.skillQuizzes.length) {
        data.skillQuizzes = JSON.parse(JSON.stringify(bank.skillQuizzes));
        changed = true;
      }
    }
    return changed;
  }

  /**
   * Nạp dữ liệu gốc từ db.json khi chế độ Fallback được kích hoạt.
   * Tự động migrate/reset nếu localStorage đang lưu bản cũ ít hơn 316 tài khoản.
   */
  async function loadSeedFromDbJson(forceReload = false) {
    if (!forceReload) {
      const cached = readLocalDb();
      const hasNewCreds = cached && Array.isArray(cached.users) && cached.users.some((u) => u.email === 'adminlta@linguaflow.edu.vn');
      if (cached && Array.isArray(cached.users) && cached.users.length >= 316 && hasNewCreds) {
        if (backfillExamBank(cached)) saveLocalDb(cached);
        else syncToLegacyStore(cached);
        if (Array.isArray(cached.skillExams) && cached.skillExams.length >= 32 && Array.isArray(cached.skillQuizzes) && cached.skillQuizzes.length >= 32) {
          return cached;
        }
      }
    }
    const candidates = [resolveDbJsonPath(), '../db.json', './db.json', '/db.json'];
    for (const url of candidates) {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data && Array.isArray(data.users) && data.users.length >= 316) {
            backfillExamBank(data);
            saveLocalDb(data);
            return data;
          }
        }
      } catch (_) {}
    }
    // Tầng dự phòng cuối cùng bằng JS thuần (chạy mượt 100% kể cả khi mở file:/// bị chặn CORS)
    if (window.LINGUAFLOW_FALLBACK_DB && Array.isArray(window.LINGUAFLOW_FALLBACK_DB.users) && window.LINGUAFLOW_FALLBACK_DB.users.length) {
      const cloned = JSON.parse(JSON.stringify(window.LINGUAFLOW_FALLBACK_DB));
      backfillExamBank(cloned);
      saveLocalDb(cloned);
      return cloned;
    }
    const empty = {
      classes: [], users: [], lessons: [], foundationalLessons: [],
      flashcards: [], testResults: [], anonymousChats: [], feedbacks: [],
      skillExams: [], skillQuizzes: [],
      systemSettings: {}, learningConfig: {}
    };
    backfillExamBank(empty);
    saveLocalDb(empty);
    return empty;
  }

  /**
   * Khởi tạo tầng API: kiểm tra json-server (timeout 800ms),
   * nếu thất bại thì chuyển sang Fallback db.json + localStorage.
   */
  async function init() {
    if (initPromise) return initPromise;
    initPromise = (async () => {
      const shouldProbeServer =
        location.port === '3000' ||
        location.search.includes('api=live') ||
        (window.LINGUAFLOW_CONFIG && window.LINGUAFLOW_CONFIG.DEMO_MODE === false);
      if (shouldProbeServer) {
        try {
          const res = await fetchWithTimeout(`${BASE_URL}/classes?_limit=1`, { method: 'GET' }, TIMEOUT_MS);
          if (res.ok) {
            useFallback = false;
            return { mode: 'json-server', baseUrl: BASE_URL };
          }
        } catch (_) {}
      }
      useFallback = true;
      await loadSeedFromDbJson(false);
      return { mode: 'fallback-local', baseUrl: resolveDbJsonPath() };
    })();
    return initPromise;
  }

  /**
   * Reset toàn bộ dữ liệu localStorage về lại file db.json gốc.
   */
  async function resetToSeed(onDone) {
    localStorage.removeItem(STORAGE_KEY);
    memoryDb = null;
    const data = await loadSeedFromDbJson(true);
    if (typeof onDone === 'function') onDone(data);
    return data;
  }

  // ==================== REST METHODS (GET / POST / PUT / PATCH / DELETE) ====================

  async function get(resource, id = null) {
    await init();
    if (!useFallback) {
      try {
        const url = id ? `${BASE_URL}/${resource}/${encodeURIComponent(id)}` : `${BASE_URL}/${resource}`;
        const res = await fetchWithTimeout(url, { method: 'GET' });
        if (res.ok) return await res.json();
      } catch (_) {
        useFallback = true;
        await loadSeedFromDbJson(false);
      }
    }
    const db = await loadSeedFromDbJson(false);
    const target = db[resource];
    if (id !== null && Array.isArray(target)) {
      return findRecord(target, (item) => String(item.id) === String(id)) || null;
    }
    return JSON.parse(JSON.stringify(target !== undefined ? target : []));
  }

  async function post(resource, payload) {
    await init();
    const record = { id: payload.id || `${resource.slice(0, 3)}-${Date.now()}`, ...payload };
    if (!useFallback) {
      try {
        const res = await fetchWithTimeout(`${BASE_URL}/${resource}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record)
        });
        if (res.ok) return await res.json();
      } catch (_) {
        useFallback = true;
      }
    }
    const db = await loadSeedFromDbJson(false);
    if (!Array.isArray(db[resource])) db[resource] = [];
    db[resource].unshift(record);
    saveLocalDb(db);
    return JSON.parse(JSON.stringify(record));
  }

  async function put(resource, idOrPayload, maybePayload) {
    await init();
    const isSingleton = maybePayload === undefined;
    const id = isSingleton ? null : idOrPayload;
    const payload = isSingleton ? idOrPayload : maybePayload;

    if (!useFallback) {
      try {
        const url = id ? `${BASE_URL}/${resource}/${encodeURIComponent(id)}` : `${BASE_URL}/${resource}`;
        const res = await fetchWithTimeout(url, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) return await res.json();
      } catch (_) {
        useFallback = true;
      }
    }
    const db = await loadSeedFromDbJson(false);
    if (isSingleton) {
      db[resource] = JSON.parse(JSON.stringify(payload));
      saveLocalDb(db);
      return db[resource];
    }
    db[resource] = mapRecords(db[resource] || [], (item) =>
      String(item.id) === String(id) ? { ...payload, id } : item
    );
    saveLocalDb(db);
    return { ...payload, id };
  }

  async function patch(resource, idOrPartial, maybePartial) {
    await init();
    const isSingleton = maybePartial === undefined;
    const id = isSingleton ? null : idOrPartial;
    const partial = isSingleton ? idOrPartial : maybePartial;

    if (!useFallback) {
      try {
        const url = id ? `${BASE_URL}/${resource}/${encodeURIComponent(id)}` : `${BASE_URL}/${resource}`;
        const res = await fetchWithTimeout(url, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(partial)
        });
        if (res.ok) return await res.json();
      } catch (_) {
        useFallback = true;
      }
    }
    const db = await loadSeedFromDbJson(false);
    if (isSingleton) {
      db[resource] = { ...(db[resource] || {}), ...partial };
      saveLocalDb(db);
      return JSON.parse(JSON.stringify(db[resource]));
    }
    let updated = null;
    db[resource] = mapRecords(db[resource] || [], (item) => {
      if (String(item.id) === String(id)) {
        updated = { ...item, ...partial };
        return updated;
      }
      return item;
    });
    saveLocalDb(db);
    return updated ? JSON.parse(JSON.stringify(updated)) : null;
  }

  async function del(resource, id) {
    await init();
    if (!useFallback) {
      try {
        const res = await fetchWithTimeout(`${BASE_URL}/${resource}/${encodeURIComponent(id)}`, { method: 'DELETE' });
        if (res.ok) return { ok: true, id };
      } catch (_) {
        useFallback = true;
      }
    }
    const db = await loadSeedFromDbJson(false);
    db[resource] = filterRecords(db[resource] || [], (item) => String(item.id) !== String(id));
    saveLocalDb(db);
    return { ok: true, id };
  }

  // ==================== CALLBACK & 5 HIGHER-ORDER FUNCTIONS ====================

  /**
   * [Callback] Tải dữ liệu bất đồng bộ và gọi lại hàm callback onSuccess / onError khi hoàn tất.
   */
  function fetchWithCallback(resource, onSuccess, onError) {
    get(resource)
      .then((data) => { if (typeof onSuccess === 'function') onSuccess(data); })
      .catch((err) => { if (typeof onError === 'function') onError(err); });
  }

  /**
   * [HOF 1 — .filter()] Lọc danh sách bản ghi thỏa mãn điều kiện predicate (dùng lọc lớp, vai trò, CEFR).
   */
  function filterRecords(list, predicate) {
    return (Array.isArray(list) ? list : []).filter(predicate);
  }

  /**
   * [HOF 2 — .map()] Biến đổi từng bản ghi sang định dạng mới hoặc chuỗi HTML hiển thị lên giao diện.
   */
  function mapRecords(list, mapper) {
    return (Array.isArray(list) ? list : []).map(mapper);
  }

  /**
   * [HOF 3 — .reduce()] Cộng dồn, tính tổng điểm, đếm thống kê nhóm CEFR hoặc tổng số sao học viên.
   */
  function reduceMetrics(list, reducer, initialValue) {
    return (Array.isArray(list) ? list : []).reduce(reducer, initialValue);
  }

  /**
   * [HOF 4 — .find()] Tìm bản ghi đầu tiên khớp điều kiện (dùng đăng nhập theo email, tìm lớp theo id).
   */
  function findRecord(list, predicate) {
    return (Array.isArray(list) ? list : []).find(predicate);
  }

  /**
   * [HOF 5 — .sort()] Sắp xếp bản sao danh sách theo tiêu chí (bảng xếp hạng sao giảm dần, mới nhất trước).
   */
  function sortRecords(list, compareFn) {
    return (Array.isArray(list) ? list : []).slice().sort(compareFn);
  }

  window.LinguaFlowAPI = {
    BASE_URL,
    init,
    getMode: () => (useFallback ? 'fallback-local' : 'json-server'),
    resetToSeed,
    get,
    getAll: get,
    post,
    put,
    patch,
    delete: del,
    fetchWithCallback,
    filterRecords,
    mapRecords,
    reduceMetrics,
    findRecord,
    sortRecords
  };
})();
