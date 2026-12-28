/* =========================================================
   LinguaFlow Embedded Vocabulary Games — js/vocab-games.js
   1) Word Match (extracted core game engine from LexiMatch)
   2) Word Shooter (embedded canvas typing shooter)
   Both run directly inside #lf-game-mount (no outer navbar/footer)
   and consume the CEFR A1-C1 openVocabulary dataset.
   ========================================================= */

(function () {
  'use strict';

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  let audioCtx = null;
  function playTone(freq, dur, type = 'sine', gainVal = 0.08, delay = 0) {
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  /* =========================================================
     GAME 1: EMBEDDED WORD MATCH (Core LexiMatch Engine)
     ========================================================= */
  function mountWordMatch(container, words, levelLabel, onFinish) {
    let active = true;
    let timerSetting = 45;
    let showIpa = true;
    let autoTts = true;
    let sfxEnabled = true;

    let pool = words.filter(w => w.word && w.meaningVi).map((w, i) => ({
      id: w.id || `wm_${i}`,
      w: w.word,
      ipa: w.phonetic || '',
      pos: w.partOfSpeech || '',
      vi: w.meaningVi,
      level: w.level || levelLabel
    }));
    if (pool.length < 4) {
      container.innerHTML = '<div class="state-empty">Không đủ từ vựng ở cấp độ này để ghép thẻ.</div>';
      return () => {};
    }

    let unusedPool = shuffle(pool);
    let wave = 1;
    let score = 0;
    let combo = 0;
    let maxCombo = 0;
    let pairsCleared = 0;
    let attempts = 0;
    let mistakesMap = new Map();
    let timeLeft = timerSetting;
    let maxTime = timerSetting;
    let timerId = null;
    let started = false;
    let paused = false;
    let locked = false;
    let selectedEl = null;

    container.innerHTML = `
      <style>
        .wm-root { display:flex; flex-direction:column; gap:14px; padding:18px; background:var(--bg-surface); color:var(--text-primary); }
        .wm-hud { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; padding:12px 14px; border-radius:14px; background:var(--bg-surface-2); border:1px solid var(--border-subtle); }
        .wm-hud-group { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
        .wm-pill { display:inline-flex; align-items:center; gap:5px; padding:5px 11px; border-radius:999px; font-weight:700; font-size:13px; background:var(--bg-surface); border:1px solid var(--border-subtle); }
        .wm-pill.score { color:var(--effort-gold-text); background:var(--effort-gold-bg); border-color:rgba(245,158,11,.3); }
        .wm-pill.combo { color:#fff; background:linear-gradient(135deg,#f59e0b,#ef4444); border:0; }
        .wm-pill.warn { color:#b45309; background:#fef3c7; }
        .wm-pill.danger { color:#dc2626; background:#fee2e2; }
        .wm-timer-bar { flex:1; min-width:120px; max-width:260px; height:8px; border-radius:999px; background:var(--border-subtle); overflow:hidden; }
        .wm-timer-fill { height:100%; width:100%; background:var(--flow-gradient); transition:width .1s linear; }
        .wm-timer-fill.warn { background:#f59e0b; }
        .wm-timer-fill.danger { background:#ef4444; }
        .wm-board-wrap { position:relative; min-height:420px; border-radius:16px; padding:12px; background:var(--bg-surface-2); border:1px solid var(--border-subtle); overflow:hidden; }
        .wm-beam { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:6; }
        .wm-float { position:absolute; inset:0; pointer-events:none; z-index:8; overflow:hidden; }
        .wm-pop { position:absolute; transform:translate(-50%,-50%); font-weight:800; font-size:14px; padding:4px 10px; border-radius:999px; background:#10b981; color:#fff; box-shadow:0 6px 16px rgba(16,185,129,.35); animation:wmPop .8s ease forwards; white-space:nowrap; }
        .wm-pop.bad { background:#ef4444; box-shadow:0 6px 16px rgba(239,68,68,.35); }
        @keyframes wmPop { 0%{opacity:0;transform:translate(-50%,-20%) scale(.85)} 25%{opacity:1;transform:translate(-50%,-60%) scale(1.04)} 100%{opacity:0;transform:translate(-50%,-135%) scale(.96)} }
        .wm-grid { display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:10px; transition:filter .2s; }
        .wm-grid.blurred { filter:blur(5px); pointer-events:none; }
        @media (max-width: 900px) { .wm-grid { grid-template-columns:repeat(3, minmax(0, 1fr)); } }
        @media (max-width: 580px) { .wm-grid { grid-template-columns:repeat(2, minmax(0, 1fr)); } }
        .wm-card { position:relative; min-height:112px; padding:14px 12px; border-radius:14px; border:1.5px solid var(--border-strong); background:var(--bg-surface); display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; cursor:pointer; user-select:none; transition:transform .14s, border-color .14s, box-shadow .14s, opacity .2s; }
        .wm-card:hover { transform:translateY(-2px); box-shadow:var(--shadow-sm); }
        .wm-card.word-card { background:rgba(13,148,136,.07); border-color:rgba(13,148,136,.35); }
        .wm-card.meaning-card { background:rgba(245,158,11,.08); border-color:rgba(245,158,11,.38); }
        .wm-card.selected { border-color:var(--quiz-indigo); box-shadow:0 0 0 3px rgba(79,70,229,.22); transform:translateY(-2px) scale(1.02); }
        .wm-card.correct { border-color:#10b981; background:#d1fae5; color:#065f46; transform:scale(1.04); }
        .wm-card.wrong { border-color:#ef4444; background:#fee2e2; color:#991b1b; animation:wmShake .32s; }
        .wm-card.matched { opacity:0; pointer-events:none; transform:scale(.85); }
        @keyframes wmShake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-6px)} 75%{transform:translateX(6px)} }
        .wm-tag { position:absolute; top:7px; left:8px; font-size:10px; font-weight:800; padding:2px 6px; border-radius:6px; background:rgba(13,148,136,.16); color:var(--brand-teal); }
        .wm-card.meaning-card .wm-tag { background:rgba(217,119,6,.16); color:#b45309; }
        .wm-speak { position:absolute; top:6px; right:6px; width:26px; height:26px; border-radius:8px; border:0; background:transparent; cursor:pointer; font-size:13px; display:grid; place-items:center; }
        .wm-speak:hover { background:rgba(15,23,42,.08); }
        .wm-word { font-family:var(--font-display); font-size:17px; font-weight:800; line-height:1.25; word-break:break-word; }
        .wm-ipa { font-family:var(--font-mono); font-size:11.5px; color:var(--text-muted); margin-top:4px; }
        .wm-meaning { font-size:14px; font-weight:600; line-height:1.35; color:var(--text-primary); }
        .wm-overlay { position:absolute; inset:0; z-index:12; display:flex; align-items:center; justify-content:center; padding:18px; background:rgba(15,23,42,.52); backdrop-filter:blur(4px); }
        .wm-overlay.hidden { display:none; }
        .wm-modal { width:100%; max-width:500px; background:var(--bg-surface); border:1px solid var(--border-subtle); border-radius:18px; padding:22px; text-align:center; box-shadow:var(--shadow-lg); max-height:92%; overflow-y:auto; }
        .wm-stats { display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin:14px 0; }
        .wm-stat { padding:10px 6px; border-radius:12px; background:var(--bg-surface-2); }
        .wm-stat small { display:block; font-size:11px; color:var(--text-muted); }
        .wm-stat strong { font-size:18px; font-family:var(--font-display); }
        .wm-mistakes { text-align:left; margin:12px 0; padding:10px 12px; border-radius:12px; background:var(--bg-surface-2); max-height:140px; overflow-y:auto; font-size:13px; }
        .wm-foot { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; font-size:13px; color:var(--text-muted); }
      </style>
      <div class="wm-root">
        <div class="wm-hud">
          <div class="wm-hud-group">
            <span class="badge badge-teal">🧩 Word Match • ${esc(levelLabel)} (${pool.length} từ)</span>
            <span class="wm-pill score">★ <span id="wm-score">0</span></span>
            <span class="wm-pill combo" id="wm-combo" style="display:none;">🔥 x1</span>
          </div>
          <div class="wm-hud-group" style="flex:1;justify-content:center;">
            <span class="wm-pill" id="wm-timer-pill">⏱️ <span id="wm-timer-text">45s</span></span>
            <div class="wm-timer-bar" id="wm-timer-bar"><div class="wm-timer-fill" id="wm-timer-fill"></div></div>
          </div>
          <div class="wm-hud-group">
            <button type="button" class="btn btn-secondary btn-sm" id="wm-ipa-btn">IPA: Bật</button>
            <button type="button" class="btn btn-secondary btn-sm" id="wm-tts-btn">🔊 Phát âm</button>
            <button type="button" class="btn btn-secondary btn-sm" id="wm-sfx-btn">🎵 SFX</button>
            <button type="button" class="btn btn-secondary btn-sm" id="wm-pause-btn">⏸</button>
          </div>
        </div>

        <div class="wm-board-wrap" id="wm-board-wrap">
          <svg class="wm-beam" id="wm-beam"></svg>
          <div class="wm-float" id="wm-float"></div>
          <div class="wm-grid blurred" id="wm-grid"></div>

          <div class="wm-overlay" id="wm-ready">
            <div class="wm-modal">
              <span class="badge badge-teal">Kho mở CEFR • ${esc(levelLabel)}</span>
              <h2 style="font-size:22px;margin:10px 0 6px;">Sẵn sàng ghép từ Word Match?</h2>
              <p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:14px;">Chạm từ tiếng Anh rồi chạm nghĩa tiếng Việt tương ứng. Ghép đúng liên tiếp để nhân Combo (+15 + 5×combo điểm &amp; +2s)!</p>
              <div style="display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin-bottom:16px;" id="wm-time-opts">
                <button type="button" class="cefr-pill active" data-t="45">45s</button>
                <button type="button" class="cefr-pill" data-t="60">60s</button>
                <button type="button" class="cefr-pill" data-t="30">30s</button>
                <button type="button" class="cefr-pill" data-t="0">∞ Tự do</button>
              </div>
              <button type="button" class="btn btn-primary btn-lg" id="wm-start-btn">▶ Bắt đầu ghép từ</button>
            </div>
          </div>

          <div class="wm-overlay hidden" id="wm-pause">
            <div class="wm-modal">
              <h2 style="font-size:21px;margin-bottom:8px;">Đang tạm dừng</h2>
              <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:16px;">Đồng hồ đã được giữ nguyên.</p>
              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" id="wm-resume-btn">▶ Tiếp tục</button>
                <button type="button" class="btn btn-secondary" id="wm-restart-btn">↻ Chơi lại</button>
              </div>
            </div>
          </div>

          <div class="wm-overlay hidden" id="wm-summary">
            <div class="wm-modal">
              <span class="badge badge-gold">Hoàn thành ván Word Match</span>
              <h2 id="wm-sum-title" style="font-size:22px;margin:8px 0 4px;">Hết giờ!</h2>
              <div class="wm-stats">
                <div class="wm-stat"><small>Điểm</small><strong id="wm-sum-score">0</strong></div>
                <div class="wm-stat"><small>Cặp đúng</small><strong id="wm-sum-pairs">0</strong></div>
                <div class="wm-stat"><small>Chính xác</small><strong id="wm-sum-acc">100%</strong></div>
                <div class="wm-stat"><small>Max Combo</small><strong id="wm-sum-combo">x0</strong></div>
              </div>
              <div class="wm-mistakes" id="wm-mistakes" style="display:none;"></div>
              <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
                <button type="button" class="btn btn-primary" id="wm-again-btn">↻ Chơi lại</button>
                <button type="button" class="btn btn-gold" id="wm-practice-err" style="display:none;">🎯 Ôn lại từ sai</button>
              </div>
            </div>
          </div>
        </div>

        <div class="wm-foot">
          <span><strong id="wm-wave">Lượt 1</strong> • <span id="wm-progress">Đã ghép 0 cặp</span></span>
          <button type="button" class="btn btn-secondary btn-sm" id="wm-zen-end" style="display:none;">Kết thúc &amp; Xem kết quả</button>
        </div>
      </div>
    `;

    const $ = id => container.querySelector(id);
    const gridEl = $('#wm-grid');
    const beamEl = $('#wm-beam');
    const floatEl = $('#wm-float');
    const wrapEl = $('#wm-board-wrap');

    function updateTimerUI() {
      const pill = $('#wm-timer-pill');
      const txt = $('#wm-timer-text');
      const fill = $('#wm-timer-fill');
      if (timerSetting === 0) {
        txt.textContent = '∞';
        pill.className = 'wm-pill';
        $('#wm-timer-bar').style.display = 'none';
        return;
      }
      $('#wm-timer-bar').style.display = 'block';
      txt.textContent = `${Math.ceil(timeLeft)}s`;
      const pct = Math.min(100, Math.max(0, (timeLeft / maxTime) * 100));
      fill.style.width = `${pct}%`;
      const danger = timeLeft <= 5;
      const warn = !danger && timeLeft <= 12;
      pill.className = 'wm-pill' + (danger ? ' danger' : warn ? ' warn' : '');
      fill.className = 'wm-timer-fill' + (danger ? ' danger' : warn ? ' warn' : '');
    }

    function drawPairs(n) {
      const out = [];
      const seen = new Set();
      while (out.length < n && out.length < pool.length) {
        if (!unusedPool.length) unusedPool = shuffle(pool);
        const item = unusedPool.pop();
        if (!seen.has(item.id)) { seen.add(item.id); out.push(item); }
      }
      return out;
    }

    function dealWave() {
      const pairs = drawPairs(Math.min(6, pool.length));
      const cards = [];
      pairs.forEach(item => {
        cards.push({ pairId: item.id, kind: 'word', item });
        cards.push({ pairId: item.id, kind: 'meaning', item });
      });
      const deck = shuffle(cards);
      selectedEl = null;
      locked = false;
      beamEl.innerHTML = '';
      $('#wm-wave').textContent = `Lượt ${wave}`;
      $('#wm-progress').textContent = `Đã ghép ${pairsCleared} cặp`;

      gridEl.innerHTML = deck.map(c => {
        if (c.kind === 'word') {
          return `
            <div class="wm-card word-card" data-pair="${esc(c.pairId)}" data-kind="word" data-word="${esc(c.item.w)}">
              <span class="wm-tag">EN${c.item.pos ? ' · ' + esc(c.item.pos) : ''}</span>
              <button type="button" class="wm-speak" data-speak="${esc(c.item.w)}" title="Nghe phát âm">🔊</button>
              <div class="wm-word">${esc(c.item.w)}</div>
              ${showIpa && c.item.ipa ? `<div class="wm-ipa">${esc(c.item.ipa)}</div>` : ''}
            </div>
          `;
        }
        return `
          <div class="wm-card meaning-card" data-pair="${esc(c.pairId)}" data-kind="meaning">
            <span class="wm-tag">VI</span>
            <div class="wm-meaning">${esc(c.item.vi)}</div>
          </div>
        `;
      }).join('');
    }

    function drawBeam(a, b) {
      const wr = wrapEl.getBoundingClientRect();
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', ra.left - wr.left + ra.width / 2);
      line.setAttribute('y1', ra.top - wr.top + ra.height / 2);
      line.setAttribute('x2', rb.left - wr.left + rb.width / 2);
      line.setAttribute('y2', rb.top - wr.top + rb.height / 2);
      line.setAttribute('stroke', '#f59e0b');
      line.setAttribute('stroke-width', '5');
      line.setAttribute('stroke-linecap', 'round');
      beamEl.appendChild(line);
      setTimeout(() => line.remove(), 280);
    }

    function popFloat(a, b, txt, bad) {
      const wr = wrapEl.getBoundingClientRect();
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      const el = document.createElement('div');
      el.className = 'wm-pop' + (bad ? ' bad' : '');
      el.style.left = (((ra.left + rb.left) / 2) - wr.left + ra.width / 2) + 'px';
      el.style.top = (((ra.top + rb.top) / 2) - wr.top + ra.height / 2) + 'px';
      el.textContent = txt;
      floatEl.appendChild(el);
      setTimeout(() => el.remove(), 820);
    }

    function startRound(customPool) {
      clearInterval(timerId);
      if (customPool && customPool.length >= 2) pool = customPool.slice();
      unusedPool = shuffle(pool);
      wave = 1; score = 0; combo = 0; maxCombo = 0; pairsCleared = 0; attempts = 0;
      mistakesMap = new Map();
      maxTime = timerSetting;
      timeLeft = timerSetting;
      started = true; paused = false; locked = false; selectedEl = null;

      $('#wm-score').textContent = '0';
      $('#wm-combo').style.display = 'none';
      $('#wm-ready').classList.add('hidden');
      $('#wm-pause').classList.add('hidden');
      $('#wm-summary').classList.add('hidden');
      $('#wm-zen-end').style.display = timerSetting === 0 ? 'inline-flex' : 'none';
      gridEl.classList.remove('blurred');
      updateTimerUI();
      dealWave();

      if (timerSetting > 0) {
        timerId = setInterval(() => {
          if (!active || paused || !started) return;
          timeLeft = Math.max(0, +(timeLeft - 0.1).toFixed(1));
          updateTimerUI();
          if (timeLeft <= 0) finishRound(false);
        }, 100);
      }
    }

    function finishRound(isZen) {
      started = false;
      clearInterval(timerId);
      if (sfxEnabled) { playTone(440, 0.16, 'sine', 0.07, 0); playTone(349, 0.24, 'sine', 0.07, 0.12); }
      const acc = attempts > 0 ? Math.round((pairsCleared / attempts) * 100) : 100;
      $('#wm-sum-title').textContent = isZen ? 'Hoàn thành luyện tập!' : 'Hết giờ!';
      $('#wm-sum-score').textContent = score;
      $('#wm-sum-pairs').textContent = pairsCleared;
      $('#wm-sum-acc').textContent = acc + '%';
      $('#wm-sum-combo').textContent = 'x' + maxCombo;

      const errs = Array.from(mistakesMap.values());
      const mBox = $('#wm-mistakes');
      if (errs.length) {
        mBox.style.display = 'block';
        mBox.innerHTML = `<strong style="display:block;margin-bottom:6px;color:var(--alert-coral);">Từ cần ôn lại (${errs.length}):</strong>` +
          errs.map(e => `<div style="padding:3px 0;border-bottom:1px solid var(--border-subtle);"><strong>${esc(e.w)}</strong> <span class="mono" style="font-size:11.5px;color:var(--text-muted);">${esc(e.ipa)}</span> — ${esc(e.vi)}</div>`).join('');
        $('#wm-practice-err').style.display = errs.length >= 2 ? 'inline-flex' : 'none';
      } else {
        mBox.style.display = 'none';
        $('#wm-practice-err').style.display = 'none';
      }
      $('#wm-summary').classList.remove('hidden');
      gridEl.classList.add('blurred');
      if (typeof onFinish === 'function') onFinish({ game: 'word_match', score, pairsCleared, accuracy: acc });
    }

    gridEl.addEventListener('click', (e) => {
      const spk = e.target.closest('[data-speak]');
      if (spk) {
        e.stopPropagation();
        window.LinguaFlowApp?.speak(spk.dataset.speak);
        return;
      }
      const card = e.target.closest('.wm-card');
      if (!card || !started || paused || locked || card.classList.contains('matched')) return;
      if (card.dataset.kind === 'word' && autoTts) window.LinguaFlowApp?.speak(card.dataset.word);
      if (selectedEl === card) { card.classList.remove('selected'); selectedEl = null; return; }
      if (!selectedEl) { card.classList.add('selected'); selectedEl = card; return; }
      if (selectedEl.dataset.kind === card.dataset.kind) {
        selectedEl.classList.remove('selected');
        card.classList.add('selected');
        selectedEl = card;
        return;
      }
      const first = selectedEl;
      const second = card;
      selectedEl = null;
      first.classList.remove('selected');
      attempts++;

      if (first.dataset.pair === second.dataset.pair) {
        combo++;
        if (combo > maxCombo) maxCombo = combo;
        pairsCleared++;
        const gained = 15 + 5 * combo;
        score += gained;
        if (timerSetting > 0) { timeLeft = Math.min(maxTime + 15, +(timeLeft + 2).toFixed(1)); updateTimerUI(); }
        $('#wm-score').textContent = score;
        $('#wm-combo').style.display = 'inline-flex';
        $('#wm-combo').textContent = `🔥 x${combo}`;
        $('#wm-progress').textContent = `Đã ghép ${pairsCleared} cặp`;
        first.classList.add('correct'); second.classList.add('correct');
        if (sfxEnabled) {
          const base = 440 * Math.pow(1.06, Math.min(combo, 12));
          playTone(base, 0.13, 'triangle', 0.08, 0);
          playTone(base * 1.25, 0.16, 'sine', 0.07, 0.06);
        }
        drawBeam(first, second);
        popFloat(first, second, `+${gained} · x${combo}`, false);
        setTimeout(() => {
          if (!active) return;
          first.classList.remove('correct'); second.classList.remove('correct');
          first.classList.add('matched'); second.classList.add('matched');
          if (!gridEl.querySelectorAll('.wm-card:not(.matched)').length && started) {
            wave++;
            if (sfxEnabled) { playTone(523, 0.12, 'triangle', 0.08, 0); playTone(659, 0.12, 'triangle', 0.08, 0.07); playTone(784, 0.2, 'triangle', 0.09, 0.14); }
            setTimeout(() => { if (active && started) dealWave(); }, 200);
          }
        }, 240);
      } else {
        locked = true;
        combo = 0;
        $('#wm-combo').style.display = 'none';
        if (timerSetting > 0) { timeLeft = Math.max(0, +(timeLeft - 3).toFixed(1)); updateTimerUI(); }
        const wc = first.dataset.kind === 'word' ? first : second;
        const missed = pool.find(x => x.id === wc.dataset.pair);
        if (missed) mistakesMap.set(missed.id, missed);
        first.classList.add('wrong'); second.classList.add('wrong');
        if (sfxEnabled) { playTone(190, 0.12, 'sawtooth', 0.05, 0); playTone(150, 0.16, 'sawtooth', 0.05, 0.07); }
        popFloat(first, second, timerSetting > 0 ? '-3s' : 'Sai', true);
        setTimeout(() => {
          first.classList.remove('wrong'); second.classList.remove('wrong');
          locked = false;
          if (timerSetting > 0 && timeLeft <= 0 && started) finishRound(false);
        }, 340);
      }
    });

    $('#wm-time-opts').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-t]');
      if (!btn) return;
      timerSetting = Number(btn.dataset.t);
      $('#wm-time-opts').querySelectorAll('[data-t]').forEach(b => b.classList.toggle('active', b === btn));
      maxTime = timerSetting; timeLeft = timerSetting;
      updateTimerUI();
    });
    $('#wm-start-btn').addEventListener('click', () => startRound());
    $('#wm-again-btn').addEventListener('click', () => startRound(words.filter(w => w.word && w.meaningVi).map((w, i) => ({ id: w.id || `wm_${i}`, w: w.word, ipa: w.phonetic || '', pos: w.partOfSpeech || '', vi: w.meaningVi }))));
    $('#wm-practice-err').addEventListener('click', () => startRound(Array.from(mistakesMap.values())));
    $('#wm-pause-btn').addEventListener('click', () => {
      if (!started) return;
      paused = !paused;
      $('#wm-pause').classList.toggle('hidden', !paused);
      gridEl.classList.toggle('blurred', paused);
    });
    $('#wm-resume-btn').addEventListener('click', () => { paused = false; $('#wm-pause').classList.add('hidden'); gridEl.classList.remove('blurred'); });
    $('#wm-restart-btn').addEventListener('click', () => startRound());
    $('#wm-zen-end').addEventListener('click', () => finishRound(true));
    $('#wm-ipa-btn').addEventListener('click', (e) => {
      showIpa = !showIpa;
      e.target.textContent = showIpa ? 'IPA: Bật' : 'IPA: Tắt';
      if (started) dealWave();
    });
    $('#wm-tts-btn').addEventListener('click', (e) => {
      autoTts = !autoTts;
      e.target.textContent = autoTts ? '🔊 Phát âm' : '🔇 Tắt giọng';
    });
    $('#wm-sfx-btn').addEventListener('click', (e) => {
      sfxEnabled = !sfxEnabled;
      e.target.textContent = sfxEnabled ? '🎵 SFX' : '🔇 SFX';
    });

    dealWave();
    return () => { active = false; clearInterval(timerId); };
  }

  /* =========================================================
     GAME 2: EMBEDDED WORD SHOOTER (Canvas Typing Arcade)
     ========================================================= */
  function mountWordShooter(container, words, levelLabel, onFinish) {
    let alive = true;
    const pool = words
      .filter(w => w.word && /^[a-zA-Z]+$/.test(w.word.trim()) && w.word.length >= 2 && w.word.length <= 13)
      .map(w => [w.word.trim().toLowerCase(), w.meaningVi || '']);

    if (pool.length < 5) {
      container.innerHTML = '<div class="state-empty">Không đủ từ đơn tiếng Anh ở cấp độ này để chơi Word Shooter.</div>';
      return () => {};
    }

    container.innerHTML = `
      <style>
        .ws-root { display:flex; flex-direction:column; background:#120a26; color:#f3eeff; border-radius:16px; overflow:hidden; }
        .ws-hud { display:flex; align-items:center; gap:8px; padding:10px 14px; flex-wrap:wrap; border-bottom:1px solid #3b2c6e; background:rgba(18,10,38,.96); }
        .ws-chip { background:#2d2057; border-radius:999px; padding:4px 12px; font-weight:700; font-size:13px; white-space:nowrap; }
        .ws-btn { font:inherit; font-size:13px; color:#f3eeff; background:#2d2057; border:0; border-radius:10px; padding:6px 12px; cursor:pointer; font-weight:700; }
        .ws-btn:hover { background:#3b2c75; }
        .ws-btn.pri { background:#4b8bff; padding:9px 20px; font-size:15px; }
        .ws-stage { position:relative; height:470px; width:100%; overflow:hidden; }
        @media (max-width: 640px) { .ws-stage { height:390px; } }
        .ws-stage canvas { position:absolute; inset:0; width:100%; height:100%; display:block; }
        .ws-typed { position:absolute; left:50%; bottom:10px; transform:translateX(-50%); font-size:18px; font-weight:800; background:rgba(18,10,38,.92); border:1px solid #3b2c6e; border-radius:999px; padding:3px 18px; min-width:48px; text-align:center; pointer-events:none; color:#ffd166; }
        .ws-ov { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; background:rgba(10,5,25,.76); padding:16px; z-index:5; }
        .ws-ov.hidden { display:none; }
        .ws-box { background:rgba(18,10,38,.96); border:1px solid #3b2c6e; border-radius:18px; padding:22px; max-width:480px; width:100%; text-align:center; }
        .ws-diff-row { display:flex; gap:8px; justify-content:center; margin:12px 0 16px; flex-wrap:wrap; }
        .ws-btn.on { background:#4b8bff; }
        .ws-kb { position:absolute; opacity:0; pointer-events:none; width:1px; height:1px; left:0; bottom:0; }
      </style>
      <div class="ws-root">
        <div class="ws-hud">
          <span class="ws-chip">🚀 Word Shooter • ${esc(levelLabel)}</span>
          <span class="ws-chip">🏆 <span id="ws-sc">0</span></span>
          <span class="ws-chip">🎯 <span id="ws-done">0</span> từ</span>
          <span style="flex:1;"></span>
          <span class="ws-chip" id="ws-hearts" style="color:#ff4d6d;letter-spacing:2px;">♥♥♥</span>
          <button type="button" class="ws-btn" id="ws-hint">Nghĩa: Bật</button>
          <button type="button" class="ws-btn" id="ws-snd">🔊</button>
          <button type="button" class="ws-btn" id="ws-pause">⏸</button>
        </div>
        <div class="ws-stage" id="ws-stage">
          <canvas id="ws-cv"></canvas>
          <div class="ws-typed" id="ws-typed"></div>
          <input class="ws-kb" id="ws-kb" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" />
          <div class="ws-ov" id="ws-ov">
            <div class="ws-box" id="ws-box">
              <h2 style="margin:0 0 6px;font-size:24px;color:#fff;">🚀 Word Shooter (${esc(levelLabel)})</h2>
              <p style="margin:0 0 10px;color:#a99cd0;font-size:13.5px;">Gõ đúng các từ tiếng Anh đang rơi xuống kèm nghĩa tiếng Việt để bắn hạ thiên thạch! (${pool.length} từ mở khóa)</p>
              <div class="ws-diff-row" id="ws-diffs">
                <button type="button" class="ws-btn" data-d="0">🌱 Dễ</button>
                <button type="button" class="ws-btn on" data-d="1">⚡ Vừa</button>
                <button type="button" class="ws-btn" data-d="2">🔥 Khó</button>
              </div>
              <button type="button" class="ws-btn pri" id="ws-play">▶ Bắt đầu bắn từ</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const $ = id => container.querySelector(id);
    const cv = $('#ws-cv');
    const ctx = cv.getContext('2d');
    const stage = $('#ws-stage');
    const kb = $('#ws-kb');
    const typedEl = $('#ws-typed');

    const DIFFS = [
      { spd: 32, spawn: 2.8, maxOn: 4 },
      { spd: 46, spawn: 2.2, maxOn: 5 },
      { spd: 64, spawn: 1.7, maxOn: 6 }
    ];

    let diff = 1, showHint = true, snd = true;
    let state = 'idle'; // idle | play | pause | over
    let score = 0, cleared = 0, hp = 3, spawnT = 0;
    let enemies = [], bullets = [], parts = [], target = null;
    let shipX = 240, W = 600, H = 470, lastT = 0, rafId = 0;
    let stars = Array.from({ length: 48 }, () => ({ x: Math.random(), y: Math.random(), s: 1 + Math.random() * 1.8, v: 8 + Math.random() * 18 }));
    let deck = shuffle(pool);

    function resize() {
      const r = stage.getBoundingClientRect();
      W = Math.max(300, r.width);
      H = Math.max(320, r.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      shipX = W / 2;
    }

    function nextWord() {
      if (!deck.length) deck = shuffle(pool);
      return deck.pop();
    }

    function spawnEnemy() {
      const [w, vi] = nextWord();
      const pad = 70;
      const x = pad + Math.random() * Math.max(40, W - pad * 2);
      const spd = DIFFS[diff].spd + Math.min(28, cleared * 0.6);
      enemies.push({ w, vi, idx: 0, x, y: -24, spd });
    }

    function startPlay() {
      score = 0; cleared = 0; hp = 3; spawnT = 0.2;
      enemies = []; bullets = []; parts = []; target = null;
      $('#ws-sc').textContent = '0';
      $('#ws-done').textContent = '0';
      $('#ws-hearts').textContent = '♥♥♥';
      typedEl.textContent = '';
      $('#ws-ov').classList.add('hidden');
      state = 'play';
      kb.focus();
    }

    function gameOver() {
      state = 'over';
      $('#ws-ov').classList.remove('hidden');
      $('#ws-box').innerHTML = `
        <h2 style="margin:0 0 8px;font-size:24px;color:#ffd166;">Kết thúc lượt bắn!</h2>
        <p style="color:#a99cd0;margin-bottom:14px;">Điểm: <strong style="color:#fff;">${score}</strong> • Đã hạ: <strong style="color:#fff;">${cleared} từ</strong></p>
        <button type="button" class="ws-btn pri" id="ws-retry">↻ Chơi lại</button>
      `;
      $('#ws-retry').addEventListener('click', startPlay);
      if (typeof onFinish === 'function') onFinish({ game: 'word_shooter', score, cleared });
    }

    function onChar(ch) {
      if (state !== 'play') return;
      const c = ch.toLowerCase();
      if (!/^[a-z]$/.test(c)) return;
      if (!target) {
        const candidates = enemies.filter(e => e.w[0] === c).sort((a, b) => b.y - a.y);
        if (!candidates.length) {
          if (snd) playTone(180, 0.08, 'sawtooth', 0.04);
          return;
        }
        target = candidates[0];
      }
      if (target.w[target.idx] === c) {
        target.idx++;
        score += 10;
        $('#ws-sc').textContent = score;
        bullets.push({ x: shipX, y: H - 36, tx: target.x, ty: target.y, p: 0 });
        if (snd) playTone(520 + target.idx * 45, 0.07, 'triangle', 0.06);
        typedEl.textContent = target.w.slice(0, target.idx);
        if (target.idx >= target.w.length) {
          cleared++;
          score += 25;
          $('#ws-sc').textContent = score;
          $('#ws-done').textContent = cleared;
          for (let i = 0; i < 14; i++) {
            const ang = Math.random() * Math.PI * 2;
            const sp = 40 + Math.random() * 110;
            parts.push({ x: target.x, y: target.y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 0.45 });
          }
          if (snd) playTone(780, 0.14, 'sine', 0.08);
          enemies = enemies.filter(e => e !== target);
          target = null;
          typedEl.textContent = '';
        }
      } else {
        if (snd) playTone(160, 0.09, 'sawtooth', 0.045);
      }
    }

    function onKeyDown(e) {
      if (!alive || state !== 'play') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') { target = null; typedEl.textContent = ''; return; }
      if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        onChar(e.key);
      }
    }

    function loop(ts) {
      if (!alive) return;
      const dt = Math.min(0.05, (ts - lastT) / 1000 || 0.016);
      lastT = ts;

      ctx.fillStyle = '#120a26';
      ctx.fillRect(0, 0, W, H);

      // Stars
      ctx.fillStyle = 'rgba(255,255,255,.55)';
      stars.forEach(s => {
        s.y += (s.v * dt) / H;
        if (s.y > 1) { s.y = 0; s.x = Math.random(); }
        ctx.fillRect(s.x * W, s.y * H, s.s, s.s);
      });

      if (state === 'play') {
        spawnT -= dt;
        if (spawnT <= 0 && enemies.length < DIFFS[diff].maxOn) {
          spawnEnemy();
          spawnT = DIFFS[diff].spawn;
        }
        enemies.forEach(e => { e.y += e.spd * dt; });
        for (let i = enemies.length - 1; i >= 0; i--) {
          if (enemies[i].y >= H - 46) {
            if (enemies[i] === target) { target = null; typedEl.textContent = ''; }
            enemies.splice(i, 1);
            hp--;
            $('#ws-hearts').textContent = '♥'.repeat(Math.max(0, hp)) || '✕';
            if (snd) playTone(130, 0.22, 'sawtooth', 0.07);
            if (hp <= 0) gameOver();
          }
        }
        bullets.forEach(b => { b.p += dt * 7; });
        bullets = bullets.filter(b => b.p < 1);
        parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; });
        parts = parts.filter(p => p.life > 0);
      }

      // Draw enemies
      ctx.textAlign = 'center';
      enemies.forEach(e => {
        const isT = e === target;
        const wText = e.w;
        ctx.font = '700 17px "JetBrains Mono", monospace';
        const tw = Math.max(90, ctx.measureText(wText).width + 28);
        const bh = showHint ? 46 : 30;
        ctx.fillStyle = isT ? 'rgba(75,139,255,.28)' : 'rgba(45,32,87,.92)';
        ctx.strokeStyle = isT ? '#ffd166' : '#564396';
        ctx.lineWidth = isT ? 2 : 1;
        ctx.beginPath();
        ctx.roundRect(e.x - tw / 2, e.y - 16, tw, bh, 10);
        ctx.fill(); ctx.stroke();

        const typedPart = wText.slice(0, e.idx);
        const remPart = wText.slice(e.idx);
        const fullW = ctx.measureText(wText).width;
        let sx = e.x - fullW / 2;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#34d399';
        ctx.fillText(typedPart, sx, e.y + 5);
        sx += ctx.measureText(typedPart).width;
        ctx.fillStyle = '#ffffff';
        ctx.fillText(remPart, sx, e.y + 5);

        if (showHint && e.vi) {
          ctx.textAlign = 'center';
          ctx.font = '600 11.5px Inter, sans-serif';
          ctx.fillStyle = '#ffd166';
          const shortVi = e.vi.length > 26 ? e.vi.slice(0, 25) + '…' : e.vi;
          ctx.fillText(shortVi, e.x, e.y + 23);
        }
        ctx.textAlign = 'center';
      });

      // Bullets
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 3;
      bullets.forEach(b => {
        const cx = b.x + (b.tx - b.x) * b.p;
        const cy = b.y + (b.ty - b.y) * b.p;
        ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(cx, cy); ctx.stroke();
      });

      // Particles
      parts.forEach(p => {
        ctx.fillStyle = `rgba(255,209,102,${Math.max(0, p.life * 2)})`;
        ctx.fillRect(p.x, p.y, 4, 4);
      });

      // Ship
      const sx = target ? shipX + (target.x - shipX) * 0.14 : shipX + (W / 2 - shipX) * 0.08;
      shipX = sx;
      ctx.fillStyle = '#14b8a6';
      ctx.beginPath();
      ctx.moveTo(shipX, H - 44);
      ctx.lineTo(shipX - 16, H - 18);
      ctx.lineTo(shipX + 16, H - 18);
      ctx.closePath();
      ctx.fill();

      rafId = requestAnimationFrame(loop);
    }

    $('#ws-diffs').addEventListener('click', (e) => {
      const b = e.target.closest('[data-d]');
      if (!b) return;
      diff = Number(b.dataset.d);
      $('#ws-diffs').querySelectorAll('[data-d]').forEach(x => x.classList.toggle('on', x === b));
    });
    $('#ws-play').addEventListener('click', startPlay);
    $('#ws-hint').addEventListener('click', (e) => { showHint = !showHint; e.target.textContent = showHint ? 'Nghĩa: Bật' : 'Nghĩa: Tắt'; });
    $('#ws-snd').addEventListener('click', (e) => { snd = !snd; e.target.textContent = snd ? '🔊' : '🔇'; });
    $('#ws-pause').addEventListener('click', () => {
      if (state === 'play') { state = 'pause'; $('#ws-pause').textContent = '▶'; }
      else if (state === 'pause') { state = 'play'; $('#ws-pause').textContent = '⏸'; kb.focus(); }
    });
    stage.addEventListener('click', () => { if (state === 'play') kb.focus(); });
    kb.addEventListener('input', () => {
      const val = kb.value;
      kb.value = '';
      for (const ch of val) onChar(ch);
    });

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', resize);
    resize();
    rafId = requestAnimationFrame(loop);

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', resize);
    };
  }

  window.LinguaFlowVocabGames = {
    mountWordMatch,
    mountWordShooter
  };
})();
