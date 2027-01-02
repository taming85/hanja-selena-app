/* ============================================================
   한영 스터디 — 가족 기기 실시간 클라우드 동기화 (cloud-sync.js)
   하츄핑 Firebase Realtime Database 재사용 (무료 Spark 티어)
   경로: /families/{famId}/hanjaSelena.json (기존 Rules 100% 호환)
   전송: REST PUT/GET + EventSource (SSE) 실시간 수신 (외부 SDK 불필요)
   ============================================================ */
(function () {
  const DEFAULT_SYNC_DB_URL = 'https://hachuping-edu-default-rtdb.asia-southeast1.firebasedatabase.app/';
  const SYNC_CFG_KEY = 'hanja_selena_sync_cfg_v1';
  const SYNC_NODE = 'hanjaSelena';
  const DEBOUNCE_MS = 900;

  let _es = null;
  let _pushTimer = null;
  let _applyingRemote = false;
  let _lastPushAt = 0;
  let _status = 'disconnected'; // 'disconnected' | 'connecting' | 'connected' | 'error'
  let _statusMsg = '';

  function genDeviceId() {
    return 'dev_' + Math.random().toString(36).slice(2, 10) + '_' + Date.now().toString(36);
  }

  function loadCfg() {
    try {
      const raw = localStorage.getItem(SYNC_CFG_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        dbUrl: (parsed.dbUrl || DEFAULT_SYNC_DB_URL).trim(),
        familyCode: (parsed.familyCode || '').trim(),
        deviceId: parsed.deviceId || genDeviceId(),
        lastSyncAt: Number(parsed.lastSyncAt || 0)
      };
    } catch {
      return {
        dbUrl: DEFAULT_SYNC_DB_URL,
        familyCode: '',
        deviceId: genDeviceId(),
        lastSyncAt: 0
      };
    }
  }

  let _cfg = loadCfg();

  function saveCfg() {
    try { localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(_cfg)); } catch {}
  }

  function normalizeDbUrl(url) {
    let u = String(url || DEFAULT_SYNC_DB_URL).trim();
    if (!u) u = DEFAULT_SYNC_DB_URL;
    if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
    return u.replace(/\/+$/, '');
  }

  function sanitizeFamilyKey(code) {
    return String(code || '')
      .trim()
      .toLowerCase()
      .replace(/[.$#[\]/\s]+/g, '_');
  }

  function getEndpointUrl(cfg = _cfg) {
    const base = normalizeDbUrl(cfg.dbUrl);
    const key = sanitizeFamilyKey(cfg.familyCode);
    if (!key) return '';
    return `${base}/families/${encodeURIComponent(key)}/${SYNC_NODE}.json`;
  }

  function uniqArr(a, b) {
    const s = new Set();
    if (Array.isArray(a)) a.forEach(x => s.add(x));
    if (Array.isArray(b)) b.forEach(x => s.add(x));
    return Array.from(s);
  }

  function uniqById(a, b, limit = 200) {
    const map = new Map();
    if (Array.isArray(a)) a.forEach(x => { if (x && x.id) map.set(x.id, x); });
    if (Array.isArray(b)) b.forEach(x => { if (x && x.id) map.set(x.id, x); });
    const out = Array.from(map.values());
    return limit && out.length > limit ? out.slice(out.length - limit) : out;
  }

  function mergeWeekly(a, b) {
    const aa = Array.isArray(a) ? a : [0, 0, 0, 0, 0, 0, 0];
    const bb = Array.isArray(b) ? b : [0, 0, 0, 0, 0, 0, 0];
    return Array.from({ length: 7 }, (_, i) => Math.max(Number(aa[i] || 0), Number(bb[i] || 0)));
  }

  function mergeExamHistory(a, b) {
    const map = new Map();
    const put = (e) => {
      if (!e) return;
      const k = e.id || `${e.date || ''}_${e.grade || ''}_${e.score || ''}`;
      map.set(k, e);
    };
    if (Array.isArray(a)) a.forEach(put);
    if (Array.isArray(b)) b.forEach(put);
    return Array.from(map.values()).slice(-60);
  }

  function mergeStates(local, remote) {
    const l = local || {};
    const r = remote || {};
    const lTime = Number(l.updatedAt || 0);
    const rTime = Number(r.updatedAt || 0);
    const newer = rTime >= lTime ? r : l;

    return {
      ...l,
      ...r,
      ...newer,
      // Union collections (학습 기록 절대 유실 방지)
      todayHanjaDone: uniqArr(l.todayHanjaDone, r.todayHanjaDone),
      todaySelenaDone: uniqArr(l.todaySelenaDone, r.todaySelenaDone),
      collectedHanja: uniqArr(l.collectedHanja, r.collectedHanja),
      collectedSelena: uniqArr(l.collectedSelena, r.collectedSelena),
      ownedCharCosmetics: uniqArr(l.ownedCharCosmetics, r.ownedCharCosmetics),
      unlockedItems: uniqArr(l.unlockedItems, r.unlockedItems),
      passedGrades: uniqArr(l.passedGrades, r.passedGrades),
      customSelena: uniqById(l.customSelena, r.customSelena, 200),
      voiceLogs: uniqById(l.voiceLogs, r.voiceLogs, 50),
      examHistory: mergeExamHistory(l.examHistory, r.examHistory),
      // Wrong notes follow newer timestamp so clearing a mistake propagates!
      wrongHanjaIds: Array.isArray(newer.wrongHanjaIds) ? newer.wrongHanjaIds : [],
      wrongSelenaIds: Array.isArray(newer.wrongSelenaIds) ? newer.wrongSelenaIds : [],
      // Numeric progress never goes backward
      streak: Math.max(Number(l.streak || 0), Number(r.streak || 0)),
      battleBestRelay: Math.max(Number(l.battleBestRelay || 0), Number(r.battleBestRelay || 0)),
      battleBossWins: Math.max(Number(l.battleBossWins || 0), Number(r.battleBossWins || 0)),
      battleTotalTurns: Math.max(Number(l.battleTotalTurns || 0), Number(r.battleTotalTurns || 0)),
      starsSpent: Math.max(Number(l.starsSpent || 0), Number(r.starsSpent || 0)),
      weeklyLog: mergeWeekly(l.weeklyLog, r.weeklyLog),
      // Latest settings / equipped / continue positions
      stars: Number(newer.stars ?? l.stars ?? 0),
      charCosmetics: {
        pet: null, wings: null, aura: null, vfx: null, bg: null,
        ...(newer.charCosmetics || l.charCosmetics || {})
      },
      equipped: {
        ...(l.equipped || {}),
        ...(newer.equipped || {})
      },
      updatedAt: Math.max(lTime, rTime, Date.now())
    };
  }

  function updateStatusUI(status, msg = '') {
    _status = status;
    if (msg) _statusMsg = msg;
    const badge = document.getElementById('familySyncBadge');
    const msgEl = document.getElementById('familySyncStatusMsg');
    if (badge) {
      if (status === 'connected') {
        badge.textContent = '🟢 실시간 연결됨';
        badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-500/15 text-emerald-700 border border-emerald-500/30';
      } else if (status === 'connecting') {
        badge.textContent = '🟡 연결 중...';
        badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-500/15 text-amber-800 border border-amber-500/30';
      } else if (status === 'error') {
        badge.textContent = '🔴 연결 오류';
        badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-rose-500/15 text-rose-700 border border-rose-500/30';
      } else {
        badge.textContent = '⚪ 미연결';
        badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-slate-200 text-slate-600';
      }
    }
    if (msgEl && _statusMsg) msgEl.textContent = _statusMsg;
  }

  function formatSyncTime(ts) {
    if (!ts) return '기록 없음';
    try {
      const d = new Date(ts);
      const hh = String(d.getHours()).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      const ss = String(d.getSeconds()).padStart(2, '0');
      return `${hh}:${mm}:${ss}`;
    } catch {
      return '';
    }
  }

  function buildPayload() {
    let favs = null;
    try {
      const raw = localStorage.getItem('hanja_selena_favorites_v2');
      if (raw) favs = JSON.parse(raw);
    } catch {}
    const ts = Date.now();
    _lastPushAt = ts;
    if (typeof STATE !== 'undefined') STATE.updatedAt = ts;
    return {
      schema: 1,
      deviceId: _cfg.deviceId,
      updatedAt: ts,
      state: typeof STATE !== 'undefined' ? STATE : {},
      favorites: Array.isArray(favs) ? favs : null
    };
  }

  async function pushNow() {
    if (_applyingRemote || !_cfg.familyCode) return false;
    const url = getEndpointUrl();
    if (!url) return false;
    try {
      const payload = buildPayload();
      const res = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          updateStatusUI('error', 'Firebase 규칙(Rules)에서 /families/$famId 읽기·쓰기 허용 여부를 확인해 주세요.');
        } else {
          updateStatusUI('error', `동기화 업로드 실패 (HTTP ${res.status})`);
        }
        return false;
      }
      _cfg.lastSyncAt = payload.updatedAt;
      saveCfg();
      updateStatusUI('connected', `마지막 동기화: ${formatSyncTime(_cfg.lastSyncAt)} (자동 저장됨)`);
      return true;
    } catch (e) {
      updateStatusUI('error', '네트워크 오류로 동기화에 실패했습니다. 오프라인 학습 기록은 안전하게 보관됩니다.');
      return false;
    }
  }

  function schedulePush() {
    if (_applyingRemote || !_cfg.familyCode) return;
    if (_pushTimer) clearTimeout(_pushTimer);
    _pushTimer = setTimeout(() => {
      _pushTimer = null;
      pushNow();
    }, DEBOUNCE_MS);
  }

  function applyRemotePayload(remote) {
    if (!remote || typeof remote !== 'object' || !remote.state) return false;
    if (remote.deviceId === _cfg.deviceId && Number(remote.updatedAt) === _lastPushAt) return false;

    _applyingRemote = true;
    try {
      const merged = mergeStates(STATE, remote.state);
      Object.assign(STATE, merged);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE)); } catch {}
      if (Array.isArray(remote.favorites) && remote.favorites.length) {
        try { localStorage.setItem('hanja_selena_favorites_v2', JSON.stringify(remote.favorites)); } catch {}
      }
      if (typeof updateHeaderStats === 'function') updateHeaderStats();
      _cfg.lastSyncAt = Number(remote.updatedAt || Date.now());
      saveCfg();
      updateStatusUI('connected', `다른 기기 변경 반영됨 (${formatSyncTime(_cfg.lastSyncAt)})`);
      if (typeof VIEW !== 'undefined' && ['home', 'hanjaHub', 'englishHub', 'vault', 'parent'].includes(VIEW.screen)) {
        if (VIEW.screen !== 'parent' || VIEW.parentTab !== 'selenaReg') {
          if (typeof renderApp === 'function') renderApp();
        }
      }
      return true;
    } finally {
      _applyingRemote = false;
    }
  }

  function stopStream() {
    if (_es) {
      try { _es.close(); } catch {}
      _es = null;
    }
  }

  function startStream() {
    stopStream();
    const url = getEndpointUrl();
    if (!url || typeof EventSource === 'undefined') return;
    try {
      const es = new EventSource(url);
      _es = es;
      es.addEventListener('put', (ev) => {
        try {
          const msg = JSON.parse(ev.data);
          if (msg && msg.path === '/' && msg.data) {
            applyRemotePayload(msg.data);
          } else if (msg && msg.path && msg.path !== '/' && msg.data) {
            // Patch merge: fetch full snapshot to merge safely
            pullAndMerge(false);
          }
        } catch {}
      });
      es.addEventListener('patch', () => {
        pullAndMerge(false);
      });
      es.onopen = () => {
        updateStatusUI('connected', `실시간 수신 대기 중 (${formatSyncTime(_cfg.lastSyncAt)})`);
      };
      es.onerror = () => {
        // EventSource auto-reconnects; keep quiet unless disconnected
        if (es.readyState === EventSource.CLOSED) {
          updateStatusUI('error', '실시간 스트림이 종료되었습니다.');
        }
      };
    } catch {}
  }

  async function pullAndMerge(uploadMerged = true) {
    const url = getEndpointUrl();
    if (!url) return false;
    updateStatusUI('connecting', '클라우드와 데이터를 비교·병합하고 있습니다...');
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          updateStatusUI('error', '권한 오류(401/403): Firebase Rules에서 families/$famId 읽기·쓰기를 허용해 주세요.');
        } else {
          updateStatusUI('error', `클라우드 조회 실패 (HTTP ${res.status})`);
        }
        return false;
      }
      const remote = await res.json();
      if (remote && remote.state) {
        _applyingRemote = true;
        try {
          const merged = mergeStates(STATE, remote.state);
          Object.assign(STATE, merged);
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE)); } catch {}
          if (Array.isArray(remote.favorites) && remote.favorites.length) {
            try { localStorage.setItem('hanja_selena_favorites_v2', JSON.stringify(remote.favorites)); } catch {}
          }
          if (typeof updateHeaderStats === 'function') updateHeaderStats();
        } finally {
          _applyingRemote = false;
        }
      }
      if (uploadMerged) {
        const ok = await pushNow();
        if (!ok) return false;
      } else {
        _cfg.lastSyncAt = Date.now();
        saveCfg();
        updateStatusUI('connected', `마지막 동기화: ${formatSyncTime(_cfg.lastSyncAt)}`);
      }
      startStream();
      if (typeof renderApp === 'function') renderApp();
      return true;
    } catch (e) {
      updateStatusUI('error', '네트워크 연결을 확인해 주세요.');
      return false;
    }
  }

  async function connect(dbUrl, familyCode) {
    const code = String(familyCode || '').trim();
    if (code.length < 4) {
      if (typeof showToast === 'function') showToast('가족 비밀 코드는 4자 이상 입력해 주세요.');
      updateStatusUI('error', '가족 비밀 코드는 4자 이상이어야 합니다.');
      return false;
    }
    _cfg.dbUrl = normalizeDbUrl(dbUrl || DEFAULT_SYNC_DB_URL);
    _cfg.familyCode = code;
    saveCfg();
    const ok = await pullAndMerge(true);
    if (ok && typeof showToast === 'function') {
      showToast('가족 기기 실시간 동기화가 연결되었어요!');
    }
    return ok;
  }

  function disconnect() {
    stopStream();
    if (_pushTimer) { clearTimeout(_pushTimer); _pushTimer = null; }
    _cfg.familyCode = '';
    _cfg.lastSyncAt = 0;
    saveCfg();
    updateStatusUI('disconnected', '동기화 연결이 해제되었습니다. 학습 기록은 이 기기에 그대로 유지됩니다.');
    if (typeof showToast === 'function') showToast('동기화 연결을 해제했어요.');
    if (typeof renderApp === 'function') renderApp();
  }

  function getInviteUrl() {
    if (!_cfg.familyCode) return '';
    const payload = JSON.stringify({ u: normalizeDbUrl(_cfg.dbUrl), c: _cfg.familyCode });
    const bytes = new TextEncoder().encode(payload);
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    const b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const base = location.origin + location.pathname;
    return `${base}?sync=${b64}`;
  }

  async function copyInviteLink() {
    const link = getInviteUrl();
    if (!link) {
      if (typeof showToast === 'function') showToast('먼저 가족 코드를 입력하고 연결해 주세요.');
      return;
    }
    try {
      await navigator.clipboard.writeText(link);
      if (typeof showToast === 'function') showToast('초대 링크 복사 완료! 카톡으로 폰·태블릿에 보내세요.');
    } catch {
      prompt('아래 초대 링크를 복사해 다른 기기에서 열어주세요:', link);
    }
  }

  function checkUrlInvite() {
    try {
      const params = new URLSearchParams(window.location.search);
      const token = params.get('sync');
      if (!token) return;
      const b64 = token.replace(/-/g, '+').replace(/_/g, '/');
      const pad = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
      const bin = atob(pad);
      const bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
      const data = JSON.parse(new TextDecoder().decode(bytes));
      if (window.history && window.history.replaceState) {
        params.delete('sync');
        const nextUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
        window.history.replaceState({}, document.title, nextUrl);
      }
      if (data && data.c) {
        setTimeout(() => connect(data.u || DEFAULT_SYNC_DB_URL, data.c), 500);
      }
    } catch {}
  }

  function renderPanel() {
    const connected = _status === 'connected' && !!_cfg.familyCode;
    const badgeCls = connected
      ? 'bg-emerald-500/15 text-emerald-700 border border-emerald-500/30'
      : _status === 'connecting'
        ? 'bg-amber-500/15 text-amber-800 border border-amber-500/30'
        : _status === 'error'
          ? 'bg-rose-500/15 text-rose-700 border border-rose-500/30'
          : 'bg-slate-200 text-slate-600';
    const badgeText = connected
      ? '🟢 실시간 연결됨'
      : _status === 'connecting'
        ? '🟡 연결 중...'
        : _status === 'error'
          ? '🔴 연결 오류'
          : '⚪ 미연결';

    return `
      <div class="panel p-5 space-y-4">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="text-base font-black text-slate-900">가족 기기 실시간 동기화</h3>
            <p class="text-xs text-slate-500 mt-0.5">하츄핑 Firebase DB 재사용 · 폰 ↔ 태블릿 자동 양방향 연동</p>
          </div>
          <span id="familySyncBadge" class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold shrink-0 ${badgeCls}">${badgeText}</span>
        </div>

        <div class="space-y-2.5">
          <div class="space-y-1">
            <label class="block text-xs font-extrabold text-slate-700">Firebase Realtime Database 주소</label>
            <input id="syncDbUrlInput" type="url" value="${(_cfg.dbUrl || DEFAULT_SYNC_DB_URL).replace(/"/g, '&quot;')}"
              placeholder="${DEFAULT_SYNC_DB_URL}"
              class="w-full px-3.5 py-2 rounded-xl border border-slate-300/80 bg-white/85 text-xs font-semibold focus:outline-none focus:border-[#007AFF]" />
          </div>
          <div class="space-y-1">
            <label class="block text-xs font-extrabold text-slate-700">우리 가족 비밀 코드 (4자 이상)</label>
            <input id="syncFamilyCodeInput" type="text" value="${(_cfg.familyCode || '').replace(/"/g, '&quot;')}"
              placeholder="예: 우리집-7788"
              class="w-full px-3.5 py-2 rounded-xl border border-slate-300/80 bg-white/85 text-sm font-bold focus:outline-none focus:border-[#007AFF]" />
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <button onclick="window.FAMILY_SYNC.connectFromUI()" class="btn btn-ios px-4 py-2 text-xs font-black">연결 & 즉시 동기화</button>
          ${_cfg.familyCode ? `
            <button onclick="window.FAMILY_SYNC.copyInviteLink()" class="btn btn-ghost px-3.5 py-2 text-xs font-extrabold">초대 링크 복사</button>
            <button onclick="window.FAMILY_SYNC.syncNow()" class="btn btn-ghost px-3.5 py-2 text-xs font-extrabold">지금 동기화</button>
            <button onclick="window.FAMILY_SYNC.disconnect()" class="btn btn-danger-soft px-3 py-2 text-xs font-extrabold">연결 해제</button>
          ` : ''}
        </div>

        <div id="familySyncStatusMsg" class="text-xs text-slate-600 leading-relaxed">
          ${_statusMsg || (_cfg.familyCode ? `저장된 가족 코드(${_cfg.familyCode})로 자동 연결됩니다.` : '아빠 폰에서 가족 코드를 입력해 연결한 뒤, 초대 링크를 카톡으로 보내면 엄마 폰·태블릿도 1초 만에 연동됩니다.')}
        </div>
      </div>
    `;
  }

  function connectFromUI() {
    const uEl = document.getElementById('syncDbUrlInput');
    const cEl = document.getElementById('syncFamilyCodeInput');
    const dbUrl = uEl ? uEl.value : DEFAULT_SYNC_DB_URL;
    const code = cEl ? cEl.value : '';
    connect(dbUrl, code);
  }

  function init() {
    checkUrlInvite();
    if (_cfg.familyCode) {
      setTimeout(() => pullAndMerge(true), 600);
    }
    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && _pushTimer) {
        clearTimeout(_pushTimer);
        _pushTimer = null;
        pushNow();
      } else if (document.visibilityState === 'visible' && _cfg.familyCode) {
        pullAndMerge(false);
      }
    });
    window.addEventListener('beforeunload', () => {
      if (_pushTimer) {
        clearTimeout(_pushTimer);
        _pushTimer = null;
        pushNow();
      }
    });
  }

  window.FAMILY_SYNC = {
    DEFAULT_SYNC_DB_URL,
    init,
    connect,
    connectFromUI,
    disconnect,
    syncNow: () => pullAndMerge(true),
    schedulePush,
    copyInviteLink,
    renderPanel,
    getStatus: () => ({ status: _status, familyCode: _cfg.familyCode, dbUrl: _cfg.dbUrl, lastSyncAt: _cfg.lastSyncAt }),
    mergeStates
  };
})();
