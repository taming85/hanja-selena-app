/* ============================================================
   한영 스터디 v2.4.0 — Real Stroke-Order Animation & Grader
   Source: hanzi-writer-data (MakeMeAHanzi 1024x1024 SVG + Medians)
   Caches stroke JSON in IndexedDB (HanyoungStrokeDB) for offline use.
   ============================================================ */
(function () {
  const DB_NAME = 'HanyoungStrokeDB';
  const STORE_NAME = 'strokes';
  const memCache = new Map();
  const inflight = new Map();

  // Korean Hanja / CJK Compatibility / Kangxi variant fallbacks for hanzi-writer-data
  const VARIANT_MAP = {
    '敎': '教', '靑': '青', '爲': '為', '眞': '真', '直': '直', '步': '步',
    '狀': '状', '裝': '装', '悅': '悦', '說': '説', '稅': '税', '脫': '脱',
    '閱': '閲', '內': '内', '兩': '両', '硏': '研', '車': '車', '裡': '裏',
    '樂': '樂', '便': '便', '金': '金', '女': '女', '年': '年', '老': '老',
    '六': '六', '陸': '陸', '倫': '倫', '李': '李', '梨': '梨', '理': '理',
    '里': '里', '林': '林', '立': '立', '北': '北', '來': '來', '冷': '冷',
    '露': '露', '樓': '樓', '淚': '淚', '漏': '漏', '凌': '凌', '稜': '稜',
    '綾': '綾', '菱': '菱', '陵': '陵', '讀': '讀', '拏': '拿', '丹': '丹',
    '寧': '寧', '怒': '怒', '率': '率', '異': '異', '磻': '衰', '便': '便',
    '復': '復', '不': '不', '泌': '泌', '數': '數', '索': '索', '參': '參',
    '塞': '塞', '省': '省', '葉': '葉', '說': '說', '殺': '殺', '辰': '辰',
    '沈': '沈', '拾': '拾', '若': '若', '掠': '掠', '略': '略', '亮': '亮',
    '兩': '兩', '凉': '涼', '梁': '梁', '糧': '糧', '良': '良', '諒': '諒',
    '量': '量', '勵': '勵', '呂': '呂', '女': '女', '廬': '廬', '旅': '旅',
    '濾': '濾', '礪': '礪', '閭': '閭', '驪': '驪', '麗': '麗', '黎': '黎',
    '力': '力', '曆': '曆', '歷': '歷', '轢': '轢', '年': '年', '憐': '憐',
    '戀': '戀', '撚': '撚', '漣': '漣', '煉': '煉', '璉': '璉', '秊': '秊',
    '練': '練', '聯': '聯', '輦': '輦', '蓮': '蓮', '連': '連', '鍊': '鍊',
    '列': '列', '劣': '劣', '咽': '咽', '烈': '烈', '裂': '裂', '說': '說',
    '廉': '廉', '念': '念', '捻': '捻', '殮': '殮', '簾': '簾', '獵': '獵',
    '令': '令', '囹': '囹', '寧': '寧', '嶺': '嶺', '怜': '怜', '玲': '玲',
    '瑩': '瑩', '羚': '羚', '聆': '聆', '鈴': '鈴', '零': '零', '靈': '靈',
    '領': '領', '例': '例', '禮': '禮', '醴': '醴', '隸': '隸', '惡': '惡',
    '了': '了', '僚': '僚', '寮': '寮', '尿': '尿', '料': '料', '樂': '樂',
    '燎': '燎', '療': '療', '蓼': '蓼', '遼': '遼', '龍': '龍', '暈': '暈',
    '阮': '阮', '劉': '劉', '杻': '杻', '柳': '柳', '流': '流', '溜': '溜',
    '琉': '琉', '留': '留', '硫': '硫', '紐': '紐', '類': '類', '六': '六',
    '戮': '戮', '陸': '陸', '倫': '倫', '崙': '崙', '淪': '淪', '輪': '輪',
    '律': '律', '慄': '慄', '栗': '栗', '率': '率', '隆': '隆', '利': '利',
    '吏': '吏', '履': '履', '易': '易', '李': '李', '梨': '梨', '泥': '泥',
    '理': '理', '痢': '痢', '罹': '罹', '裏': '裏', '裡': '裡', '里': '里',
    '離': '離', '匿': '匿', '溺': '溺', '吝': '吝', '燐': '燐', '璘': '璘',
    '藺': '藺', '隣': '鄰', '鱗': '鱗', '麟': '麟', '林': '林', '淋': '淋',
    '臨': '臨', '立': '立', '笠': '笠', '粒': '粒', '狀': '狀', '炙': '炙',
    '識': '識', '什': '什', '茶': '茶', '刺': '刺', '切': '切', '度': '度',
    '拓': '拓', '糖': '糖', '宅': '宅', '洞': '洞', '暴': '暴', '輻': '輻',
    '行': '行', '降': '降', '見': '見', '廓': '廓', '兀': '兀', '嗀': '嗀',
    '﨎': '﨎', '﨏': '塚', '塚': '塚', '﨑': '崎', '晴': '晴', '益': '益',
    '礼': '禮', '神': '神', '祥': '祥', '福': '福', '靖': '靖', '精': '精',
    '羽': '羽', '蘒': '蘒', '諸': '諸', '逸': '逸', '都': '都', '飯': '飯',
    '飼': '飼', '館': '館', '鶴': '鶴', '郞': '鄰', '郞': '郎', '廊': '廊',
    '朗': '朗', '浪': '浪', '狼': '狼', '郎': '郎', '來': '來', '冷': '冷',
    '擄': '虜', '櫓': '魯', '爐': '爐', '盧': '盧', '老': '老', '虜': '虜',
    '路': '路', '露': '露', '魯': '魯', '鷺': '鷺', '碌': '碌', '祿': '祿',
    '綠': '綠', '菉': '菉', '錄': '錄', '鹿': '鹿', '論': '論', '壟': '壟',
    '弄': '弄', '籠': '籠', '聾': '聾', '牢': '牢', '磊': '磊', '賂': '賂',
    '雷': '雷', '壘': '壘', '屢': '屢'
  };

  function openDB() {
    return new Promise((resolve) => {
      if (!window.indexedDB) return resolve(null);
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function idbGet(key) {
    const db = await openDB();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function idbSet(key, val) {
    const db = await openDB();
    if (!db) return;
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(val, key);
    } catch {}
  }

  function resolveCandidates(char) {
    const c = (char || '').trim();
    if (!c) return [];
    const list = [c];
    if (VARIANT_MAP[c]) list.push(VARIANT_MAP[c]);
    const nfkc = c.normalize('NFKC');
    if (nfkc && !list.includes(nfkc)) list.push(nfkc);
    if (VARIANT_MAP[nfkc] && !list.includes(VARIANT_MAP[nfkc])) list.push(VARIANT_MAP[nfkc]);
    return list;
  }

  async function loadStrokeData(char) {
    if (memCache.has(char)) return memCache.get(char);
    if (inflight.has(char)) return inflight.get(char);

    const p = (async () => {
      const cached = await idbGet(char);
      if (cached && Array.isArray(cached.strokes) && Array.isArray(cached.medians)) {
        memCache.set(char, cached);
        return cached;
      }
      const candidates = resolveCandidates(char);
      for (const cand of candidates) {
        try {
          const res = await fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@latest/${encodeURIComponent(cand)}.json`);
          if (!res.ok) continue;
          const data = await res.json();
          if (data && Array.isArray(data.strokes) && Array.isArray(data.medians) && data.strokes.length > 0) {
            memCache.set(char, data);
            await idbSet(char, data);
            return data;
          }
        } catch {}
      }
      memCache.set(char, null);
      return null;
    })();

    inflight.set(char, p);
    try {
      return await p;
    } finally {
      inflight.delete(char);
    }
  }

  // Geometry helpers in MakeMeAHanzi 1024x1024 space (y=900 is top, y=-124 is bottom)
  function dist(a, b) {
    return Math.hypot(a[0] - b[0], a[1] - b[1]);
  }

  function polylineLength(pts) {
    let len = 0;
    for (let i = 1; i < pts.length; i++) len += dist(pts[i - 1], pts[i]);
    return len;
  }

  function resample(pts, n) {
    if (!pts.length) return [];
    if (pts.length === 1) return Array(n).fill(pts[0]);
    const total = polylineLength(pts);
    if (total < 1e-3) return Array(n).fill(pts[0]);
    const out = [pts[0]];
    const step = total / (n - 1);
    let acc = 0;
    let prev = pts[0];
    let i = 1;
    while (i < pts.length && out.length < n) {
      const cur = pts[i];
      const d = dist(prev, cur);
      if (acc + d >= step) {
        const t = (step - acc) / d;
        const nx = prev[0] + t * (cur[0] - prev[0]);
        const ny = prev[1] + t * (cur[1] - prev[1]);
        const np = [nx, ny];
        out.push(np);
        prev = np;
        acc = 0;
      } else {
        acc += d;
        prev = cur;
        i++;
      }
    }
    while (out.length < n) out.push(pts[pts.length - 1]);
    return out;
  }

  function pointToSegDist(p, a, b) {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len2 = dx * dx + dy * dy;
    if (len2 < 1e-6) return dist(p, a);
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2));
    return dist(p, [a[0] + t * dx, a[1] + t * dy]);
  }

  function minDistToPolyline(p, poly) {
    let best = Infinity;
    for (let i = 1; i < poly.length; i++) {
      const d = pointToSegDist(p, poly[i - 1], poly[i]);
      if (d < best) best = d;
    }
    return poly.length === 1 ? dist(p, poly[0]) : best;
  }

  function describeDirection(median) {
    const s = median[0];
    const e = median[median.length - 1];
    const dx = e[0] - s[0];
    const dy = s[1] - e[1]; // flipped so +dy means downward
    if (Math.hypot(dx, dy) < 60) return '점을 찍듯 짧게';
    if (Math.abs(dx) > Math.abs(dy) * 1.8) return dx > 0 ? '왼쪽 → 오른쪽으로' : '오른쪽 → 왼쪽으로';
    if (Math.abs(dy) > Math.abs(dx) * 1.8) return dy > 0 ? '위 → 아래로' : '아래 → 위로';
    if (dx > 0 && dy > 0) return '왼쪽 위 → 오른쪽 아래로';
    if (dx < 0 && dy > 0) return '오른쪽 위 → 왼쪽 아래로';
    return '획의 시작점에서 끝점 방향으로';
  }

  function gradeStroke(userPtsSvg, median, svgSize) {
    if (!userPtsSvg || userPtsSvg.length < 2) return { ok: false, reason: '획이 너무 짧아요.' };
    // Convert SVG (0..svgSize) -> MakeMeAHanzi (0..1024, y flipped at 900)
    const userM = userPtsSvg.map(([x, y]) => [(x / svgSize) * 1024, 900 - (y / svgSize) * 1024]);
    const uLen = polylineLength(userM);
    const mLen = polylineLength(median);
    const mStart = median[0];
    const mEnd = median[median.length - 1];
    const uStart = userM[0];
    const uEnd = userM[userM.length - 1];

    // Short dot stroke
    if (mLen < 95) {
      const dStart = dist(uStart, mStart);
      const dMid = minDistToPolyline(uStart, median);
      if (Math.min(dStart, dMid) <= 260 && uLen <= 280) return { ok: true };
      return { ok: false, reason: `획 위치나 길이를 확인하세요 (${describeDirection(median)})` };
    }

    if (uLen < Math.max(35, mLen * 0.28)) {
      return { ok: false, reason: `획을 끝까지 이어서 그려보세요 (${describeDirection(median)})` };
    }

    const startDist = dist(uStart, mStart);
    const endDist = dist(uEnd, mEnd);
    const maxEndpointTol = mLen < 200 ? 270 : 240;
    if (startDist > maxEndpointTol || endDist > maxEndpointTol) {
      // Check if drawn backwards
      if (dist(uStart, mEnd) < 220 && dist(uEnd, mStart) < 220) {
        return { ok: false, reason: `방향이 반대예요! ${describeDirection(median)} 써보세요.` };
      }
      return { ok: false, reason: `시작/끝 위치를 맞춰 ${describeDirection(median)} 써보세요.` };
    }

    // Direction cosine check
    const uDx = uEnd[0] - uStart[0];
    const uDy = uEnd[1] - uStart[1];
    const mDx = mEnd[0] - mStart[0];
    const mDy = mEnd[1] - mStart[1];
    const uMag = Math.hypot(uDx, uDy);
    const mMag = Math.hypot(mDx, mDy);
    if (uMag > 30 && mMag > 30) {
      const cos = (uDx * mDx + uDy * mDy) / (uMag * mMag);
      if (cos < 0.25) {
        return { ok: false, reason: `획 방향이 달라요! ${describeDirection(median)} 써보세요.` };
      }
    }

    // Shape proximity check
    const sampled = resample(userM, 8);
    const avgDist = sampled.reduce((s, p) => s + minDistToPolyline(p, median), 0) / sampled.length;
    if (avgDist > 195) {
      return { ok: false, reason: `가이드 선을 따라 ${describeDirection(median)} 써보세요.` };
    }

    return { ok: true };
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }

  function medianToSvgPoints(median, size) {
    return median.map(([x, y]) => [
      (x / 1024) * size,
      ((900 - y) / 1024) * size
    ]);
  }

  function mountWriter(container, char, opts = {}) {
    const SIZE = 300;
    const scale = SIZE / 1024;
    let destroyed = false;
    let demoTimer = null;
    let data = null;
    let currentIdx = 0;
    let mistakes = 0;
    let guideOn = opts.guideOn !== false;

    container.innerHTML = `
      <div class="relative w-full max-w-[320px] aspect-square rounded-2xl border-2 border-amber-200 bg-[#FFFDF7] shadow-inner overflow-hidden select-none touch-none flex items-center justify-center">
        <div class="text-xs font-bold text-slate-400 animate-pulse" data-sw-loading>획순 데이터 불러오는 중...</div>
      </div>
    `;

    const wrapper = container.firstElementChild;
    const svg = svgEl('svg', {
      viewBox: `0 0 ${SIZE} ${SIZE}`,
      class: 'w-full h-full block touch-none select-none cursor-crosshair'
    });

    // Grid layer (田)
    const gridG = svgEl('g', { stroke: '#FCD34D', 'stroke-width': '1.6', 'stroke-dasharray': '5 5', opacity: '0.85' });
    gridG.appendChild(svgEl('line', { x1: SIZE / 2, y1: 0, x2: SIZE / 2, y2: SIZE }));
    gridG.appendChild(svgEl('line', { x1: 0, y1: SIZE / 2, x2: SIZE, y2: SIZE / 2 }));
    gridG.appendChild(svgEl('line', { x1: 0, y1: 0, x2: SIZE, y2: SIZE, opacity: '0.5' }));
    gridG.appendChild(svgEl('line', { x1: SIZE, y1: 0, x2: 0, y2: SIZE, opacity: '0.5' }));
    svg.appendChild(gridG);

    // Coordinate group for MakeMeAHanzi paths
    const charTransform = `translate(0, ${(900 * scale).toFixed(2)}) scale(${scale.toFixed(5)}, ${(-scale).toFixed(5)})`;
    const guideG = svgEl('g', { transform: charTransform });
    const doneG = svgEl('g', { transform: charTransform });
    const hintG = svgEl('g', { transform: charTransform });
    const drawG = svgEl('g', {});
    const demoG = svgEl('g', {});
    svg.append(guideG, doneG, hintG, drawG, demoG);

    function renderLayers() {
      if (!data) return;
      guideG.innerHTML = '';
      doneG.innerHTML = '';

      data.strokes.forEach((d, i) => {
        if (guideOn) {
          const isNext = i === currentIdx;
          guideG.appendChild(svgEl('path', {
            d,
            fill: isNext ? 'rgba(185, 56, 21, 0.14)' : 'rgba(148, 163, 184, 0.24)'
          }));
        }
        if (i < currentIdx) {
          doneG.appendChild(svgEl('path', {
            d,
            fill: '#14181F'
          }));
        }
      });

      // Start dot hint for current stroke when guide is on
      if (guideOn && currentIdx < data.medians.length) {
        const m0 = data.medians[currentIdx][0];
        const dot = svgEl('circle', {
          cx: m0[0], cy: m0[1], r: 28,
          fill: '#B93815', opacity: '0.45'
        });
        guideG.appendChild(dot);
      }
    }

    function flashHint(idx) {
      if (!data || idx >= data.strokes.length) return;
      hintG.innerHTML = '';
      const p = svgEl('path', { d: data.strokes[idx], fill: '#B93815', opacity: '0.7' });
      hintG.appendChild(p);
      setTimeout(() => { if (!destroyed) hintG.innerHTML = ''; }, 700);
    }

    function stopDemo() {
      if (demoTimer) {
        cancelAnimationFrame(demoTimer);
        demoTimer = null;
      }
      demoG.innerHTML = '';
    }

    function playDemo() {
      if (!data || destroyed) return;
      stopDemo();
      let sIdx = 0;
      let progress = 0;

      const step = () => {
        if (destroyed || sIdx >= data.medians.length) {
          setTimeout(() => { if (!destroyed) demoG.innerHTML = ''; }, 500);
          return;
        }
        const pts = medianToSvgPoints(data.medians[sIdx], SIZE);
        demoG.innerHTML = '';
        // Previously animated strokes
        for (let k = 0; k < sIdx; k++) {
          const prevPts = medianToSvgPoints(data.medians[k], SIZE);
          const dStr = prevPts.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
          demoG.appendChild(svgEl('path', { d: dStr, fill: 'none', stroke: '#0F6B63', 'stroke-width': '11', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: '0.65' }));
        }
        // Current stroke animation
        progress += 0.055;
        const maxIdx = Math.max(1, Math.min(pts.length - 1, Math.floor(progress * (pts.length - 1))));
        const sub = pts.slice(0, maxIdx + 1);
        const dCur = sub.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
        demoG.appendChild(svgEl('path', { d: dCur, fill: 'none', stroke: '#B93815', 'stroke-width': '12', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
        const head = sub[sub.length - 1];
        demoG.appendChild(svgEl('circle', { cx: head[0], cy: head[1], r: '7', fill: '#B93815' }));

        if (progress >= 1) {
          sIdx++;
          progress = 0;
        }
        demoTimer = requestAnimationFrame(step);
      };
      demoTimer = requestAnimationFrame(step);
    }

    // Pointer drawing
    let drawing = false;
    let userPts = [];
    let activePathEl = null;

    const getSvgPos = (e) => {
      const r = svg.getBoundingClientRect();
      return [
        ((e.clientX - r.left) / r.width) * SIZE,
        ((e.clientY - r.top) / r.height) * SIZE
      ];
    };

    svg.addEventListener('pointerdown', (e) => {
      if (!data || currentIdx >= data.strokes.length) return;
      stopDemo();
      drawing = true;
      svg.setPointerCapture(e.pointerId);
      const p = getSvgPos(e);
      userPts = [p];
      drawG.innerHTML = '';
      activePathEl = svgEl('path', {
        d: `M${p[0].toFixed(1)},${p[1].toFixed(1)}`,
        fill: 'none', stroke: '#1E293B', 'stroke-width': '11',
        'stroke-linecap': 'round', 'stroke-linejoin': 'round'
      });
      drawG.appendChild(activePathEl);
    });

    svg.addEventListener('pointermove', (e) => {
      if (!drawing || !activePathEl) return;
      const p = getSvgPos(e);
      userPts.push(p);
      const d = userPts.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt[0].toFixed(1)},${pt[1].toFixed(1)}`).join(' ');
      activePathEl.setAttribute('d', d);
    });

    const finishPointer = () => {
      if (!drawing) return;
      drawing = false;
      drawG.innerHTML = '';
      if (!data || currentIdx >= data.strokes.length) return;

      const res = gradeStroke(userPts, data.medians[currentIdx], SIZE);
      if (res.ok) {
        currentIdx++;
        renderLayers();
        if (window.SFX && typeof window.SFX.pop === 'function') window.SFX.pop();
        if (typeof opts.onProgress === 'function') {
          opts.onProgress({ current: currentIdx, total: data.strokes.length, mistakes });
        }
        if (currentIdx >= data.strokes.length) {
          const total = data.strokes.length;
          const accuracy = Math.max(50, Math.round((total / (total + mistakes)) * 100));
          if (typeof opts.onComplete === 'function') {
            opts.onComplete({ strokes: total, mistakes, accuracy });
          }
        }
      } else {
        mistakes++;
        flashHint(currentIdx);
        if (window.SFX && typeof window.SFX.wrong === 'function') window.SFX.wrong();
        if (typeof opts.onMistake === 'function') {
          opts.onMistake({ reason: res.reason, current: currentIdx, total: data.strokes.length, mistakes });
        }
      }
    };

    svg.addEventListener('pointerup', finishPointer);
    svg.addEventListener('pointercancel', finishPointer);

    loadStrokeData(char).then((loaded) => {
      if (destroyed) return;
      if (!loaded) {
        if (typeof opts.onFallback === 'function') opts.onFallback();
        return;
      }
      data = loaded;
      wrapper.innerHTML = '';
      wrapper.appendChild(svg);
      renderLayers();
      if (typeof opts.onReady === 'function') {
        opts.onReady({ total: data.strokes.length });
      }
    });

    return {
      playDemo,
      reset() {
        stopDemo();
        currentIdx = 0;
        mistakes = 0;
        renderLayers();
        if (data && typeof opts.onProgress === 'function') {
          opts.onProgress({ current: 0, total: data.strokes.length, mistakes: 0 });
        }
      },
      setGuide(on) {
        guideOn = Boolean(on);
        renderLayers();
      },
      getStatus() {
        return data ? { supported: true, current: currentIdx, total: data.strokes.length, mistakes } : { supported: false };
      },
      destroy() {
        destroyed = true;
        stopDemo();
      }
    };
  }

  window.HanjaStrokeWriter = {
    load: loadStrokeData,
    mount: mountWriter
  };
})();
