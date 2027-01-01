/* ============================================================
   한영 스터디 v2.0.0 — Ebbinghaus SRS & Achievement Analytics Engine
   Provides:
   - Per-item spaced repetition scheduling (1 / 3 / 7 / 14 day boxes)
   - Per-type accuracy tracking (Hanja & Selena English)
   - 30-day activity heatmap data
   - Grade mastery % & real 한국어문회 pass-probability prediction
   - Animated SVG visual components + tabular count-up utility
   ============================================================ */

const SRS_INTERVAL_DAYS = [1, 3, 7, 14, 30];
const QUIZ_TYPE_LABELS = {
  huneum:   '훈음',
  findChar: '한자 선택',
  blank:    '단어 빈칸',
  radical:  '부수',
  strokes:  '획수',
  antonym:  '반의어',
  synonym:  '유의어',
  writeRead:'주관식 독음',
  write:    '쓰기 연습',
  enSpeak:  '영어 말하기',
  enBuild:  '청크 조립',
  enListen: '듣기·빈칸'
};

function todayIsoKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function ensureAnalyticsState(state) {
  if (!state.srs || typeof state.srs !== 'object') state.srs = {};
  if (!state.typeStats || typeof state.typeStats !== 'object') state.typeStats = {};
  if (!state.dailyLog || typeof state.dailyLog !== 'object') state.dailyLog = {};
  if (!Array.isArray(state.examHistory)) state.examHistory = [];
}

function recordDailyActivity(state, count = 1) {
  ensureAnalyticsState(state);
  const k = todayIsoKey();
  state.dailyLog[k] = (state.dailyLog[k] || 0) + count;
}

/* Update Ebbinghaus SRS box & accuracy stats */
function recordSrsAttempt(state, itemKey, isRight, quizType) {
  ensureAnalyticsState(state);
  const now = Date.now();
  const cur = state.srs[itemKey] || { box: 0, right: 0, wrong: 0, dueAt: now, lastSeen: now };
  if (isRight) {
    cur.right += 1;
    cur.box = Math.min(SRS_INTERVAL_DAYS.length - 1, cur.box + 1);
  } else {
    cur.wrong += 1;
    cur.box = 0; // Reset to 1-day review interval on miss
  }
  const days = SRS_INTERVAL_DAYS[cur.box];
  cur.dueAt = now + days * 24 * 60 * 60 * 1000;
  cur.lastSeen = now;
  state.srs[itemKey] = cur;

  if (quizType) {
    const ts = state.typeStats[quizType] || { right: 0, wrong: 0 };
    if (isRight) ts.right += 1; else ts.wrong += 1;
    state.typeStats[quizType] = ts;
  }
  recordDailyActivity(state, 1);
}

function getDueSrsKeys(state, prefix = '') {
  ensureAnalyticsState(state);
  const now = Date.now();
  return Object.entries(state.srs)
    .filter(([k, v]) => (!prefix || k.startsWith(prefix)) && v && v.dueAt <= now)
    .sort((a, b) => a[1].dueAt - b[1].dueAt)
    .map(([k]) => k);
}

function getGradeMastery(state, grade, hanjaList) {
  ensureAnalyticsState(state);
  const list = hanjaList.filter(h => h.grade === grade);
  if (!list.length) return { total: 0, seen: 0, mastered: 0, masteryPct: 0, accuracyPct: 0, dueCount: 0 };

  let seen = 0;
  let mastered = 0;
  let rightSum = 0;
  let wrongSum = 0;
  let dueCount = 0;
  const now = Date.now();

  for (const h of list) {
    const rec = state.srs[`hanja:${h.id}`];
    if (rec) {
      seen += 1;
      rightSum += rec.right || 0;
      wrongSum += rec.wrong || 0;
      if ((rec.box || 0) >= 2) mastered += 1;
      if ((rec.dueAt || 0) <= now) dueCount += 1;
    } else if ((state.collectedHanja || []).includes(h.id)) {
      seen += 1;
    }
  }

  const attempts = rightSum + wrongSum;
  const accuracyPct = attempts > 0 ? Math.round((rightSum / attempts) * 100) : 0;
  const masteryPct = Math.round(((mastered * 1.0 + (seen - mastered) * 0.35) / list.length) * 100);
  return {
    total: list.length,
    seen,
    mastered,
    masteryPct: Math.min(100, masteryPct),
    accuracyPct,
    dueCount
  };
}

function getOverallAccuracy(state) {
  ensureAnalyticsState(state);
  let r = 0, w = 0;
  for (const ts of Object.values(state.typeStats)) {
    r += ts.right || 0;
    w += ts.wrong || 0;
  }
  const total = r + w;
  return { right: r, wrong: w, total, pct: total > 0 ? Math.round((r / total) * 100) : 0 };
}

/* Predict realistic 한국어문회 pass score (threshold: 70%) */
function computePassPrediction(state, grade, hanjaList) {
  ensureAnalyticsState(state);
  const m = getGradeMastery(state, grade, hanjaList);
  const recentExams = (state.examHistory || []).filter(e => e.grade === grade).slice(-3);
  const examAvg = recentExams.length
    ? recentExams.reduce((s, e) => s + e.pct, 0) / recentExams.length
    : null;

  let score;
  if (examAvg !== null) {
    score = Math.round(examAvg * 0.55 + m.accuracyPct * 0.25 + m.masteryPct * 0.20);
  } else {
    score = Math.round(m.accuracyPct * 0.55 + m.masteryPct * 0.45);
  }
  score = Math.max(0, Math.min(100, score));

  const status = score >= 78 ? '안정권' : score >= 70 ? '합격권' : score >= 50 ? '보완 필요' : '기초 다지기';
  const tone = score >= 70 ? 'celadon' : score >= 50 ? 'ochre' : 'seal';
  return { score, status, tone, mastery: m, examCount: recentExams.length, examAvg: examAvg !== null ? Math.round(examAvg) : null };
}

function getWeakTypeList(state, limit = 6) {
  ensureAnalyticsState(state);
  const rows = Object.entries(QUIZ_TYPE_LABELS).map(([key, label]) => {
    const ts = state.typeStats[key] || { right: 0, wrong: 0 };
    const total = ts.right + ts.wrong;
    const pct = total > 0 ? Math.round((ts.right / total) * 100) : null;
    return { key, label, right: ts.right, wrong: ts.wrong, total, pct };
  });
  return rows
    .filter(r => r.total > 0)
    .sort((a, b) => (a.pct ?? 999) - (b.pct ?? 999))
    .slice(0, limit);
}

/* Build 30-day activity heatmap array */
function getHeatmap30Days(state) {
  ensureAnalyticsState(state);
  const out = [];
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${day}`;
    const count = state.dailyLog[key] || 0;
    const lvl = count === 0 ? 0 : count < 4 ? 1 : count < 10 ? 2 : count < 20 ? 3 : 4;
    out.push({ key, label: `${m}/${day}`, count, lvl, isToday: i === 0 });
  }
  return out;
}

/* ---------- Animated SVG Components ---------- */
function renderMasteryRingSVG(pct, size = 76, stroke = 7, color = '#0F6B63', label = '') {
  const safePct = Math.max(0, Math.min(100, Math.round(pct || 0)));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const targetOffset = c * (1 - safePct / 100);
  return `
    <div class="relative inline-flex items-center justify-center shrink-0" style="width:${size}px;height:${size}px">
      <svg class="ring-svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-label="${label || safePct + '%'}">
        <circle class="ring-track" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}"></circle>
        <circle class="ring-progress" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${color}"
          stroke-width="${stroke}" stroke-dasharray="${c.toFixed(1)}"
          data-target-offset="${targetOffset.toFixed(1)}"
          style="stroke-dashoffset:${c.toFixed(1)}"></circle>
      </svg>
      <div class="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span class="font-extrabold tabular-nums" style="font-size:${size >= 84 ? 19 : 15}px" data-count-to="${safePct}" data-suffix="%">${safePct}%</span>
        ${label ? `<span class="text-[10px] font-semibold mt-0.5" style="color:var(--ink-3)">${label}</span>` : ''}
      </div>
    </div>
  `;
}

function renderPassGaugeSVG(score, size = 150) {
  const safe = Math.max(0, Math.min(100, Math.round(score || 0)));
  const r = 56;
  const halfC = Math.PI * r;
  const targetOffset = halfC * (1 - safe / 100);
  const strokeColor = safe >= 70 ? '#16847A' : safe >= 50 ? '#C98A28' : '#D14A25';
  const passAngle = Math.PI * (1 - 0.7);
  const mx = 75 + r * Math.cos(passAngle);
  const my = 72 - r * Math.sin(passAngle);
  return `
    <div class="relative inline-flex flex-col items-center" style="width:${size}px">
      <svg width="${size}" height="88" viewBox="0 0 150 88" aria-label="합격 예측 ${safe}점">
        <path d="M 19 72 A 56 56 0 0 1 131 72" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="11" stroke-linecap="round"></path>
        <path class="ring-progress" d="M 19 72 A 56 56 0 0 1 131 72" fill="none" stroke="${strokeColor}" stroke-width="11" stroke-linecap="round"
          stroke-dasharray="${halfC.toFixed(1)}" data-target-offset="${targetOffset.toFixed(1)}"
          style="stroke-dashoffset:${halfC.toFixed(1)}"></path>
        <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="3.5" fill="#F6F5F0"></circle>
      </svg>
      <div class="absolute bottom-1 inset-x-0 text-center">
        <div class="text-2xl font-black text-white tabular-nums leading-none" data-count-to="${safe}" data-suffix="점">${safe}점</div>
        <div class="text-[10px] font-semibold text-stone-400 mt-1">합격 기준 70점</div>
      </div>
    </div>
  `;
}

function renderHeatmapHTML(state) {
  const days = getHeatmap30Days(state);
  const activeDays = days.filter(d => d.count > 0).length;
  return `
    <div class="space-y-2.5">
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-bold" style="color:var(--ink-2)">최근 30일 학습 기록</span>
        <span class="text-xs font-extrabold tabular-nums" style="color:var(--p-celadon-600)">${activeDays}일 참여</span>
      </div>
      <div class="heatmap-grid" role="img" aria-label="최근 30일 학습 히트맵, ${activeDays}일 참여">
        ${days.map(d => `<div class="hm-cell ${d.isToday ? 'is-today' : ''}" data-lvl="${d.lvl}" title="${d.label}: ${d.count}회"></div>`).join('')}
      </div>
      <div class="flex items-center justify-end gap-1.5 text-[10px] font-semibold" style="color:var(--ink-3)">
        <span>적음</span>
        <span class="hm-cell w-2.5 h-2.5" data-lvl="0"></span>
        <span class="hm-cell w-2.5 h-2.5" data-lvl="1"></span>
        <span class="hm-cell w-2.5 h-2.5" data-lvl="2"></span>
        <span class="hm-cell w-2.5 h-2.5" data-lvl="3"></span>
        <span class="hm-cell w-2.5 h-2.5" data-lvl="4"></span>
        <span>많음</span>
      </div>
    </div>
  `;
}

function renderTypeAccuracyBarsHTML(state) {
  const rows = getWeakTypeList(state, 8);
  if (!rows.length) {
    return `<p class="text-xs font-medium py-3 text-center" style="color:var(--ink-3)">퀴즈나 말하기를 풀면 유형별 정답률이 이곳에 표시됩니다.</p>`;
  }
  return `
    <div class="space-y-2.5">
      ${rows.map(r => {
        const color = r.pct >= 80 ? 'var(--p-celadon-600)' : r.pct >= 60 ? 'var(--p-ochre-600)' : 'var(--p-seal-600)';
        return `
          <div class="space-y-1">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold" style="color:var(--ink)">${r.label}</span>
              <span class="font-extrabold tabular-nums" style="color:${color}">${r.pct}% <span class="font-medium" style="color:var(--ink-3)">(${r.right}/${r.total})</span></span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width:${r.pct}%;background:${color}"></div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

/* Trigger SVG stroke draw & tabular count-up after render */
function runVisualMotionPass() {
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  requestAnimationFrame(() => {
    document.querySelectorAll('.ring-progress[data-target-offset]').forEach(el => {
      const target = el.getAttribute('data-target-offset');
      el.style.strokeDashoffset = target;
    });
    if (reduced) return;
    document.querySelectorAll('[data-count-to]').forEach(el => {
      const target = Number(el.getAttribute('data-count-to'));
      const suffix = el.getAttribute('data-suffix') || '';
      if (!Number.isFinite(target) || el.dataset.counted === String(target)) return;
      el.dataset.counted = String(target);
      const start = performance.now();
      const dur = 580;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  });
}
