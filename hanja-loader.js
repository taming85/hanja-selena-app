/* ============================================================
   한영 스터디 v2.1.0 — Official 3,500-char Lazy Loader
   Source: 한국어문회 등급별 선정한자 (8급~1급 전수 3,500자)
   Loads per-grade JSON files on demand from ./data/hanja-{g}.json
   and merges seamlessly into window.HANJA_GRADE_CACHE & HANJA_DB.
   ============================================================ */

(function () {
  const OFFICIAL_TOTALS = { 8: 50, 7: 100, 6: 150, 5: 200, 4: 500, 3: 817, 2: 538, 1: 1145 };
  const CUMULATIVE_TOTALS = { 8: 50, 7: 150, 6: 300, 5: 500, 4: 1000, 3: 1817, 2: 2355, 1: 3500 };
  const cache = {};
  const inflight = {};
  let allLoaded = false;

  function normalizeItem(h) {
    if (!h.blank && h.words && h.words.length > 0) {
      const w0 = h.words[0];
      const masked = w0.w.includes(h.char) ? w0.w.replace(h.char, '( )') : `${w0.w} ( )`;
      h.blank = { term: masked, ans: h.char, read: `${w0.r}${w0.m ? `(${w0.m})` : ''}` };
    }
    if (!Array.isArray(h.allMeanings) || !h.allMeanings.length) {
      h.allMeanings = [`${h.hun} ${h.eum}`];
    }
    if (!h.hint) {
      const multiNote = h.allMeanings.length > 1 ? ` · 복수 훈음: ${h.allMeanings.join(' / ')}` : '';
      h.hint = `${h.subLevel || `${h.grade}급`} 배정한자 · 부수 ${h.radical}(부수 제외 ${h.radStrokes || '?'}획, 총 ${h.strokes}획)${multiNote}`;
    }
    return h;
  }

  function mergeIntoGlobalDB(items) {
    if (!Array.isArray(window.HANJA_DB)) return;
    const byChar = new Map(window.HANJA_DB.map((x, idx) => [x.char, idx]));
    for (const raw of items) {
      const item = normalizeItem(raw);
      if (byChar.has(item.char)) {
        // Prefer official Korean Eomunhoe grade/subLevel/allMeanings while preserving rich hand words/antonyms
        const idx = byChar.get(item.char);
        const prev = window.HANJA_DB[idx];
        window.HANJA_DB[idx] = {
          ...prev,
          ...item,
          words: (item.words && item.words.length) ? item.words : (prev.words || []),
          antonym: item.antonym || prev.antonym || '',
          synonym: item.synonym || prev.synonym || '',
          hint: (prev.hint && !prev.hint.includes('배정한자 · 부수')) ? prev.hint : item.hint
        };
      } else {
        byChar.set(item.char, window.HANJA_DB.length);
        window.HANJA_DB.push(item);
      }
    }
  }

  async function ensureGradeLoaded(grade, onDone) {
    const g = Number(grade);
    if (!g || g < 1 || g > 8) return [];
    if (cache[g]) {
      if (typeof onDone === 'function') onDone(cache[g]);
      return cache[g];
    }
    if (inflight[g]) {
      const res = await inflight[g];
      if (typeof onDone === 'function') onDone(res);
      return res;
    }
    inflight[g] = fetch(`./data/hanja-${g}.json?v=2.4.0`)
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(list => {
        const norm = list.map(normalizeItem);
        cache[g] = norm;
        mergeIntoGlobalDB(norm);
        delete inflight[g];
        if (Object.keys(cache).length === 8) allLoaded = true;
        if (typeof onDone === 'function') onDone(norm);
        return norm;
      })
      .catch(() => {
        delete inflight[g];
        return [];
      });
    return inflight[g];
  }

  async function prefetchAllGrades(onComplete) {
    const order = [5, 8, 7, 6, 4, 3, 2, 1];
    for (const g of order) {
      await ensureGradeLoaded(g);
    }
    allLoaded = true;
    if (typeof onComplete === 'function') onComplete();
  }

  window.HANJA_OFFICIAL_TOTALS = OFFICIAL_TOTALS;
  window.HANJA_CUMULATIVE_TOTALS = CUMULATIVE_TOTALS;
  window.ensureGradeLoaded = ensureGradeLoaded;
  window.prefetchAllHanjaGrades = prefetchAllGrades;
  window.isGradeOfficialLoaded = (g) => Boolean(cache[Number(g)]);
  window.getOfficialLoadedTotal = () => Object.values(cache).reduce((s, arr) => s + arr.length, 0);
  window.isAllOfficialHanjaLoaded = () => allLoaded;
})();
