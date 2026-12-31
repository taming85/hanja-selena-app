/* ============================================================
   HATCHUPING-BENCHMARK CLOUD TTS ENGINE (tts.js)
   Google Cloud HD (Chirp3-HD / Neural2 / WaveNet) + Azure Neural +
   Smart Browser Voice + IndexedDB Permanent Cache +
   Auto-Reuse of Hatchuping Vault Key (same taming85.github.io origin!)
   ============================================================ */

const HANYOUNG_TTS_VAULT_KEY = 'hanyoung_tts_vault_v1';
const HATCHUPING_TTS_VAULT_KEY = 'hatchuping_tts_vault_v1';

const GCLOUD_KO_VOICES = [
  { id: 'ko-KR-Chirp3-HD-Leda',   en: 'en-US-Chirp3-HD-Leda',   label: 'Leda (Gemini동일·추천)' },
  { id: 'ko-KR-Chirp3-HD-Aoede',  en: 'en-US-Chirp3-HD-Aoede',  label: 'Aoede (밝고 다정)' },
  { id: 'ko-KR-Chirp3-HD-Kore',   en: 'en-US-Chirp3-HD-Kore',   label: 'Kore (또렷·차분)' },
  { id: 'ko-KR-Chirp3-HD-Charon', en: 'en-US-Chirp3-HD-Charon', label: 'Charon (묵직한 남성)' },
  { id: 'ko-KR-Chirp3-HD-Fenrir', en: 'en-US-Chirp3-HD-Fenrir', label: 'Fenrir (힘찬 배틀)' },
  { id: 'ko-KR-Chirp3-HD-Zephyr', en: 'en-US-Chirp3-HD-Zephyr', label: 'Zephyr (경쾌함)' },
  { id: 'ko-KR-Neural2-A',        en: 'en-US-Neural2-F',        label: 'Neural2 A (월100만자)' },
  { id: 'ko-KR-Neural2-C',        en: 'en-US-Neural2-D',        label: 'Neural2 C (남성)' },
  { id: 'ko-KR-Wavenet-A',        en: 'en-US-Wavenet-F',        label: 'WaveNet A (월400만자)' }
];

const AZURE_KO_VOICES = [
  { id: 'ko-KR-SunHiNeural',    en: 'en-US-JennyNeural', label: '선희 (밝음·추천)' },
  { id: 'ko-KR-InJoonNeural',   en: 'en-US-GuyNeural',   label: '인준 (힘찬 남성)' },
  { id: 'ko-KR-SeoHyeonNeural', en: 'en-US-AriaNeural',  label: '서현 (상냥함)' },
  { id: 'ko-KR-JiMinNeural',    en: 'en-US-SaraNeural',  label: '지민 (발랄함)' },
  { id: 'ko-KR-YuJinNeural',    en: 'en-US-JennyNeural', label: '유진 (부드러움)' }
];

const AZURE_REGIONS = [
  { id: 'koreacentral',  label: '한국중부 (koreacentral)' },
  { id: 'eastus',        label: '미국동부 (eastus)' },
  { id: 'japaneast',     label: '일본동부 (japaneast)' },
  { id: 'southeastasia', label: '싱가포르 (southeastasia)' }
];

const TTS_DEFAULT = {
  voiceProvider: 'smart', // 'gcloud' | 'azure' | 'smart'
  gcloudApiKey: '',
  gcloudVoice: 'ko-KR-Chirp3-HD-Leda',
  azureApiKey: '',
  azureRegion: 'koreacentral',
  azureVoice: 'ko-KR-SunHiNeural',
  koSpeechRate: 1.0,
  browserVoiceName: '',
  importedFromHatchuping: false
};

let TTS_CFG = loadTtsVault();
let ttsShowKeyPlain = false;
let ttsStatusText = '';
let ttsStatusType = 'info';
let ttsReqSeq = 0;
let ttsCurrentSource = null;
let ttsCurrentAudioEl = null;
const ttsMemCache = new Map();

function readJsonStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function loadTtsVault() {
  const own = readJsonStorage(HANYOUNG_TTS_VAULT_KEY);
  const hp = readJsonStorage(HATCHUPING_TTS_VAULT_KEY);
  const cfg = { ...TTS_DEFAULT, ...(own || {}) };

  // Auto-inherit Hatchuping Cloud TTS key (same GitHub Pages origin!) if not yet configured here
  if (hp && !cfg.gcloudApiKey && !cfg.azureApiKey) {
    let copied = false;
    if (hp.gcloudApiKey && String(hp.gcloudApiKey).trim()) {
      cfg.gcloudApiKey = String(hp.gcloudApiKey).trim();
      if (hp.gcloudVoice) cfg.gcloudVoice = hp.gcloudVoice;
      copied = true;
    }
    if (hp.azureApiKey && String(hp.azureApiKey).trim()) {
      cfg.azureApiKey = String(hp.azureApiKey).trim();
      if (hp.azureRegion) cfg.azureRegion = hp.azureRegion;
      if (hp.azureVoice) cfg.azureVoice = hp.azureVoice;
      copied = true;
    }
    if (copied) {
      if (hp.voiceProvider === 'gcloud' && cfg.gcloudApiKey) cfg.voiceProvider = 'gcloud';
      else if (hp.voiceProvider === 'azure' && cfg.azureApiKey) cfg.voiceProvider = 'azure';
      else if (cfg.gcloudApiKey) cfg.voiceProvider = 'gcloud';
      else if (cfg.azureApiKey) cfg.voiceProvider = 'azure';
      cfg.importedFromHatchuping = true;
      try { localStorage.setItem(HANYOUNG_TTS_VAULT_KEY, JSON.stringify(cfg)); } catch {}
    }
  }
  return cfg;
}

function saveTtsVault() {
  try { localStorage.setItem(HANYOUNG_TTS_VAULT_KEY, JSON.stringify(TTS_CFG)); } catch {}
}

function syncFromHatchupingVault() {
  SFX.pop();
  const hp = readJsonStorage(HATCHUPING_TTS_VAULT_KEY);
  if (!hp || (!hp.gcloudApiKey && !hp.azureApiKey)) {
    setTtsStatus('이 기기에서 저장된 하츄핑 클라우드 음성 키를 찾지 못했어요. 아래에 API 키를 직접 입력해 주세요.', 'err');
    return;
  }
  if (hp.gcloudApiKey) {
    TTS_CFG.gcloudApiKey = String(hp.gcloudApiKey).trim();
    if (hp.gcloudVoice) TTS_CFG.gcloudVoice = hp.gcloudVoice;
  }
  if (hp.azureApiKey) {
    TTS_CFG.azureApiKey = String(hp.azureApiKey).trim();
    if (hp.azureRegion) TTS_CFG.azureRegion = hp.azureRegion;
    if (hp.azureVoice) TTS_CFG.azureVoice = hp.azureVoice;
  }
  if (hp.voiceProvider === 'gcloud' && TTS_CFG.gcloudApiKey) TTS_CFG.voiceProvider = 'gcloud';
  else if (hp.voiceProvider === 'azure' && TTS_CFG.azureApiKey) TTS_CFG.voiceProvider = 'azure';
  else if (TTS_CFG.gcloudApiKey) TTS_CFG.voiceProvider = 'gcloud';
  else if (TTS_CFG.azureApiKey) TTS_CFG.voiceProvider = 'azure';

  TTS_CFG.importedFromHatchuping = true;
  saveTtsVault();
  setTtsStatus(`✅ 하츄핑 앱의 ${TTS_CFG.voiceProvider === 'gcloud' ? 'Google Cloud HD' : 'Azure Neural'} 키를 그대로 불러왔어요! 테스트 버튼을 눌러보세요.`, 'ok');
  renderApp();
}

/* ============================================================
   INDEXEDDB PERMANENT AUDIO CACHE (Same architecture as hatchuping-edu)
   ============================================================ */
const HanyoungTtsStore = (() => {
  const DB_NAME = 'HanyoungTtsAudioDB';
  const STORE = 'clips';
  const MAX_ITEMS = 400;
  let dbPromise = null;
  let cachedCount = 0;

  function open() {
    if (!('indexedDB' in window)) return Promise.resolve(null);
    if (!dbPromise) {
      dbPromise = new Promise((resolve) => {
        try {
          const req = indexedDB.open(DB_NAME, 1);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(STORE)) {
              const os = db.createObjectStore(STORE, { keyPath: 'key' });
              os.createIndex('ts', 'ts', { unique: false });
            }
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
        } catch { resolve(null); }
      });
    }
    return dbPromise;
  }

  function refreshBadge() {
    const el = document.getElementById('hyTtsCacheBadge');
    if (el) el.textContent = `영구 캐시 ${cachedCount}개 (재호출 0회)`;
  }

  async function refreshCount() {
    const db = await open();
    if (!db) return 0;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE, 'readonly');
        const req = tx.objectStore(STORE).count();
        req.onsuccess = () => { cachedCount = req.result || 0; refreshBadge(); resolve(cachedCount); };
        req.onerror = () => resolve(cachedCount);
      } catch { resolve(cachedCount); }
    });
  }

  async function get(key) {
    const db = await open();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE, 'readonly');
        const req = tx.objectStore(STORE).get(key);
        req.onsuccess = () => {
          const row = req.result;
          if (row && row.buf && row.buf.byteLength > 0) {
            resolve({ buf: row.buf, mime: row.mime || 'audio/mpeg', model: (row.model || 'cache') + ' · 캐시' });
          } else resolve(null);
        };
        req.onerror = () => resolve(null);
      } catch { resolve(null); }
    });
  }

  async function pruneIfNeeded(db) {
    try {
      const tx = db.transaction(STORE, 'readwrite');
      const os = tx.objectStore(STORE);
      const countReq = os.count();
      countReq.onsuccess = () => {
        const total = countReq.result || 0;
        cachedCount = total;
        refreshBadge();
        if (total <= MAX_ITEMS) return;
        let toDelete = total - MAX_ITEMS + 40;
        const curReq = os.index('ts').openCursor();
        curReq.onsuccess = () => {
          const cur = curReq.result;
          if (cur && toDelete > 0) {
            os.delete(cur.primaryKey);
            toDelete--;
            cur.continue();
          } else {
            refreshCount();
          }
        };
      };
    } catch {}
  }

  async function put(key, result) {
    if (!result || !result.buf || !result.buf.byteLength) return;
    const db = await open();
    if (!db) return;
    try {
      const copy = result.buf.slice(0);
      await new Promise((resolve) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put({ key, buf: copy, mime: result.mime || 'audio/mpeg', model: result.model || 'cloud', ts: Date.now() });
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
      pruneIfNeeded(db);
    } catch {}
  }

  async function clear() {
    ttsMemCache.clear();
    const db = await open();
    if (!db) { cachedCount = 0; refreshBadge(); return; }
    await new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch { resolve(); }
    });
    cachedCount = 0;
    refreshBadge();
  }

  refreshCount();
  return { get, put, clear, refreshCount, getCount: () => cachedCount };
})();

/* ============================================================
   AUDIO PLAYBACK & CANCELLATION (Web Audio API + HTMLAudio Fallback)
   ============================================================ */
function stopAllCloudSpeech() {
  ttsReqSeq += 1;
  if (ttsCurrentSource) {
    try { ttsCurrentSource.onended = null; ttsCurrentSource.stop(); } catch {}
    ttsCurrentSource = null;
  }
  if (ttsCurrentAudioEl) {
    try { ttsCurrentAudioEl.onended = null; ttsCurrentAudioEl.onerror = null; ttsCurrentAudioEl.pause(); } catch {}
    ttsCurrentAudioEl = null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch {}
  }
}

function base64ToBuf(base64) {
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

function escapeXml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function playCloudBuffer(arrayBuf, mime, mySeq) {
  return new Promise(async (resolve) => {
    if (mySeq !== ttsReqSeq) { resolve(false); return; }
    // 1. Unlocked Web Audio API (never blocked by mobile async autoplay!)
    try {
      SFX.init();
      const ctx = SFX.ctx;
      if (ctx) {
        if (ctx.state === 'suspended') await ctx.resume();
        const audioBuffer = await ctx.decodeAudioData(arrayBuf.slice(0));
        if (mySeq !== ttsReqSeq) { resolve(false); return; }
        const src = ctx.createBufferSource();
        src.buffer = audioBuffer;
        src.connect(ctx.destination);
        ttsCurrentSource = src;
        src.onended = () => {
          if (ttsCurrentSource === src) ttsCurrentSource = null;
          resolve(true);
        };
        src.start(0);
        return;
      }
    } catch {}

    // 2. HTMLAudioElement fallback
    try {
      if (mySeq !== ttsReqSeq) { resolve(false); return; }
      const url = URL.createObjectURL(new Blob([arrayBuf], { type: mime || 'audio/mpeg' }));
      const audio = new Audio(url);
      ttsCurrentAudioEl = audio;
      const done = (ok) => {
        if (ttsCurrentAudioEl === audio) ttsCurrentAudioEl = null;
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        resolve(ok);
      };
      audio.onended = () => done(true);
      audio.onerror = () => done(false);
      await audio.play();
    } catch {
      resolve(false);
    }
  });
}

/* ============================================================
   CLOUD SYNTHESIS (Google Cloud HD & Azure Neural — KO + EN!)
   ============================================================ */
function resolveGcloudVoice(lang) {
  const koId = (TTS_CFG.gcloudVoice || 'ko-KR-Chirp3-HD-Leda').trim();
  if (lang && lang.startsWith('en')) {
    const match = GCLOUD_KO_VOICES.find(v => v.id === koId);
    return { langCode: 'en-US', voiceName: match ? match.en : 'en-US-Chirp3-HD-Leda' };
  }
  return { langCode: 'ko-KR', voiceName: koId };
}

function resolveAzureVoice(lang) {
  const koId = (TTS_CFG.azureVoice || 'ko-KR-SunHiNeural').trim();
  if (lang && lang.startsWith('en')) {
    const match = AZURE_KO_VOICES.find(v => v.id === koId);
    return { langCode: 'en-US', voiceName: match ? match.en : 'en-US-JennyNeural' };
  }
  return { langCode: 'ko-KR', voiceName: koId };
}

function explainCloudTtsError(err, prov) {
  const raw = String((err && err.message) || err || '');
  const low = raw.toLowerCase();
  if (low.includes('failed to fetch') || low.includes('networkerror') || low.includes('load failed')) {
    return prov === 'azure'
      ? '❌ Azure 연결 실패: 지역(Region) 철자(예: koreacentral) 또는 인터넷 연결을 확인해 주세요.'
      : '❌ 네트워크 연결 실패: 인터넷 연결을 확인해 주세요.';
  }
  if (raw.includes('400') || low.includes('api key not valid') || low.includes('invalid api key')) {
    return `❌ API 키 오류(${prov}): 입력하신 키에 공백이 없는지 다시 확인해 주세요.`;
  }
  if (raw.includes('401') || raw.includes('403')) {
    return prov === 'gcloud'
      ? '❌ Google Cloud 권한 거부(403): Google Cloud 콘솔에서 [Cloud Text-to-Speech API]를 사용 설정했는지 확인해 주세요.'
      : '❌ Azure 인증 실패(401): Azure Speech 키(KEY 1)와 지역(예: koreacentral)이 일치하는지 확인해 주세요.';
  }
  if (raw.includes('429') || low.includes('quota')) {
    return '❌ 무료 한도 초과(429): 잠시 후 다시 시도하거나 다른 음성(WaveNet/Azure)으로 전환해 보세요.';
  }
  return `❌ 클라우드 음성 오류: ${raw}`;
}

async function fetchCloudTtsAudio(cleanText, lang, rate) {
  const prov = TTS_CFG.voiceProvider;
  const effRate = Math.max(0.7, Math.min(1.25, Number(rate) || 0.98));
  const rateKey = effRate.toFixed(2);
  let cacheKey = '';

  if (prov === 'gcloud') {
    const { langCode, voiceName } = resolveGcloudVoice(lang);
    cacheKey = `gcloud:${voiceName}:${rateKey}:${cleanText}`;
    if (ttsMemCache.has(cacheKey)) return ttsMemCache.get(cacheKey);
    const persisted = await HanyoungTtsStore.get(cacheKey);
    if (persisted) { ttsMemCache.set(cacheKey, persisted); return persisted; }

    const key = (TTS_CFG.gcloudApiKey || '').trim();
    if (!key) throw new Error('Google Cloud API 키를 먼저 입력해 주세요.');

    const callApi = async (includeRate) => {
      const audioConfig = { audioEncoding: 'MP3' };
      if (includeRate) audioConfig.speakingRate = effRate;
      const res = await fetch(
        `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(key)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            input: { text: cleanText },
            voice: { languageCode: langCode, name: voiceName },
            audioConfig
          })
        }
      );
      const data = await res.json().catch(() => ({}));
      return { res, data };
    };

    let { res, data } = await callApi(true);
    // Chirp3-HD sometimes rejects speakingRate on certain locales — retry without it cleanly
    if (!res.ok && res.status === 400 && /speaking|rate|audio_config/i.test(data?.error?.message || '')) {
      ({ res, data } = await callApi(false));
    }
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${data?.error?.message || '요청 실패'}`);
    }
    if (!data || !data.audioContent) throw new Error('오디오 응답이 비어 있습니다.');
    const buf = base64ToBuf(data.audioContent);
    const result = { buf, mime: 'audio/mpeg', model: `Google ${voiceName.replace(/^(ko-KR|en-US)-/, '')}` };
    ttsMemCache.set(cacheKey, result);
    HanyoungTtsStore.put(cacheKey, result);
    return result;
  }

  if (prov === 'azure') {
    const { langCode, voiceName } = resolveAzureVoice(lang);
    cacheKey = `azure:${voiceName}:${rateKey}:${cleanText}`;
    if (ttsMemCache.has(cacheKey)) return ttsMemCache.get(cacheKey);
    const persisted = await HanyoungTtsStore.get(cacheKey);
    if (persisted) { ttsMemCache.set(cacheKey, persisted); return persisted; }

    const key = (TTS_CFG.azureApiKey || '').trim();
    if (!key) throw new Error('Azure Speech API 키를 먼저 입력해 주세요.');
    const region = (TTS_CFG.azureRegion || 'koreacentral').trim().toLowerCase().replace(/[^a-z0-9-]/g, '') || 'koreacentral';
    const rateDelta = Math.round((effRate - 1.0) * 100);
    const rateStr = `${rateDelta >= 0 ? '+' : ''}${rateDelta}%`;
    const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${langCode}"><voice name="${voiceName}"><prosody rate="${rateStr}">${escapeXml(cleanText)}</prosody></voice></speak>`;
    const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3'
      },
      body: ssml
    });
    if (!res.ok) {
      const errTxt = await res.text().catch(() => '');
      throw new Error(`HTTP ${res.status}: ${errTxt.slice(0, 120)}`);
    }
    const buf = await res.arrayBuffer();
    if (!buf || !buf.byteLength) throw new Error('Azure 오디오 응답이 비어 있습니다.');
    const result = { buf, mime: 'audio/mpeg', model: `Azure ${voiceName.replace(/^(ko-KR|en-US)-/, '').replace(/Neural$/, '')}` };
    ttsMemCache.set(cacheKey, result);
    HanyoungTtsStore.put(cacheKey, result);
    return result;
  }

  return null;
}

/* Smart Browser Voice Ranking (Best available local voice fallback) */
function getRankedBrowserVoices(langPrefix = 'ko') {
  if (!('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices() || [];
  const filtered = all.filter(v => (v.lang || '').toLowerCase().startsWith(langPrefix));
  const score = (v) => {
    const n = (v.name || '').toLowerCase();
    let s = 0;
    if (/natural|online|neural|premium|enhanced|유나/.test(n)) s += 40;
    if (/google/.test(n)) s += 25;
    if (/sunhi|heami|sora|yuna|samantha|aria|jenny/.test(n)) s += 20;
    if (v.localService === false) s += 10;
    return s;
  };
  return filtered.sort((a, b) => score(b) - score(a));
}

function speakBrowserFallback(cleanText, lang, rate, mySeq, onDone) {
  if (!('speechSynthesis' in window)) {
    if (onDone) onDone();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(cleanText);
    u.lang = lang || 'ko-KR';
    u.rate = rate || 0.96;
    u.pitch = lang && lang.startsWith('en') ? 1.0 : 1.02;
    const prefix = lang && lang.startsWith('en') ? 'en' : 'ko';
    const ranked = getRankedBrowserVoices(prefix);
    let chosen = (prefix === 'ko' && TTS_CFG.browserVoiceName)
      ? ranked.find(v => v.name === TTS_CFG.browserVoiceName)
      : null;
    if (!chosen && ranked.length) chosen = ranked[0];
    if (chosen) u.voice = chosen;

    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      if (mySeq === ttsReqSeq && onDone) onDone();
    };
    u.onend = done;
    u.onerror = done;
    window.speechSynthesis.speak(u);
    if (onDone) {
      const est = Math.max(2200, Math.min(9500, cleanText.length * 145 + 1600));
      setTimeout(done, est);
    }
  } catch {
    if (onDone) onDone();
  }
}

/* Main unified TTS entry point used across Hanja, Selena English, and Voice Battle! */
async function cloudSpeakText(text, lang = 'ko-KR', rate = null, onDone = null) {
  const clean = String(text || '').replace(/[✨⭐🔥🎉🏆💪🔊🐢💡🎯🔒📲🔄]/g, '').replace(/\s+/g, ' ').trim();
  if (!clean || !STATE.soundOn) {
    if (onDone) onDone();
    return;
  }
  // Unlock Web Audio synchronously inside user gesture
  SFX.init();
  stopAllCloudSpeech();
  const mySeq = ttsReqSeq;

  const effRate = rate != null
    ? rate
    : (lang && lang.startsWith('en') ? (STATE.ttsRate || 0.92) : (TTS_CFG.koSpeechRate || 1.0));

  const hasCloudKey = (TTS_CFG.voiceProvider === 'gcloud' && TTS_CFG.gcloudApiKey)
    || (TTS_CFG.voiceProvider === 'azure' && TTS_CFG.azureApiKey);

  if (hasCloudKey) {
    try {
      const audio = await fetchCloudTtsAudio(clean, lang, effRate);
      if (mySeq !== ttsReqSeq) return;
      if (audio) {
        const ok = await playCloudBuffer(audio.buf, audio.mime, mySeq);
        if (mySeq !== ttsReqSeq) return;
        if (ok) {
          setTtsStatus(`✅ ${TTS_CFG.voiceProvider.toUpperCase()} AI 음성 재생 (${audio.model})`, 'ok');
          if (onDone) onDone();
          return;
        }
      }
    } catch (e) {
      setTtsStatus(explainCloudTtsError(e, TTS_CFG.voiceProvider), 'err');
    }
  }

  if (mySeq !== ttsReqSeq) return;
  speakBrowserFallback(clean, lang, effRate, mySeq, onDone);
}

/* ============================================================
   PARENT MODE UI HELPERS FOR CLOUD TTS SETTINGS
   ============================================================ */
function setTtsStatus(msg, type = 'info') {
  ttsStatusText = msg;
  ttsStatusType = type;
  const el = document.getElementById('hyTtsStatusBox');
  if (el) {
    el.textContent = msg;
    el.className = 'text-xs font-bold leading-relaxed ' + (
      type === 'err' ? 'text-rose-700' : type === 'ok' ? 'text-emerald-700' : 'text-amber-900'
    );
  }
}

function maskTtsKey(k) {
  const s = String(k || '').trim();
  if (!s) return '';
  if (s.length <= 8) return '****';
  return s.slice(0, 5) + '••••' + s.slice(-4);
}

function setTtsProvider(prov) {
  SFX.pop();
  TTS_CFG.voiceProvider = prov;
  saveTtsVault();
  renderApp();
}

function updateTtsApiKey(field, val, notify = false) {
  TTS_CFG[field] = String(val || '').trim();
  TTS_CFG.importedFromHatchuping = false;
  saveTtsVault();
  if (notify) {
    SFX.correct();
    showToast('🔒 클라우드 음성 API 키가 안전하게 저장되었어요!');
    renderApp();
  }
}

async function testCloudTts(lang = 'ko-KR') {
  SFX.init();
  const sample = lang.startsWith('en')
    ? 'I want to visit the science museum with my best friend this Saturday.'
    : '정면 공격이라니! 막을 방, 막을 어! 철벽 방어로 완벽하게 막아낸다!';
  if (TTS_CFG.voiceProvider === 'smart') {
    const ranked = getRankedBrowserVoices(lang.startsWith('en') ? 'en' : 'ko');
    setTtsStatus(`📱 스마트 무료 음성 재생 중 (${ranked[0] ? ranked[0].name : '기본 음성'})`, 'ok');
    cloudSpeakText(sample, lang);
    return;
  }
  setTtsStatus(`⏳ ${TTS_CFG.voiceProvider.toUpperCase()} 클라우드 음성을 불러오는 중이에요...`, 'info');
  try {
    const effRate = lang.startsWith('en') ? (STATE.ttsRate || 0.92) : (TTS_CFG.koSpeechRate || 1.0);
    const audio = await fetchCloudTtsAudio(sample, lang, effRate);
    if (!audio) throw new Error('API 키를 먼저 입력해 주세요.');
    setTtsStatus(`✅ ${TTS_CFG.voiceProvider.toUpperCase()} 연결 성공! (${audio.model} · 재생 중)`, 'ok');
    stopAllCloudSpeech();
    const mySeq = ttsReqSeq;
    const ok = await playCloudBuffer(audio.buf, audio.mime, mySeq);
    if (!ok) setTtsStatus('⚠️ 오디오를 받았지만 재생이 차단되었어요. 화면을 한 번 터치한 뒤 다시 눌러주세요.', 'err');
  } catch (e) {
    setTtsStatus(explainCloudTtsError(e, TTS_CFG.voiceProvider), 'err');
  }
}

async function clearCloudTtsCache() {
  await HanyoungTtsStore.clear();
  SFX.pop();
  setTtsStatus('저장된 AI 음성 캐시를 모두 비웠어요. 새로 재생하는 문장부터 다시 저장됩니다.', 'info');
  renderApp();
}

function renderCloudTtsSettingsPanel() {
  const prov = TTS_CFG.voiceProvider || 'smart';
  const hpVault = readJsonStorage(HATCHUPING_TTS_VAULT_KEY);
  const hasHpKey = !!(hpVault && (hpVault.gcloudApiKey || hpVault.azureApiKey));
  const koVoices = getRankedBrowserVoices('ko');
  const esc = (s) => String(s || '').replace(/"/g, '&quot;');

  const keyInputHTML = (field, placeholder, val) => `
    <div class="flex items-center gap-1.5">
      <input type="${ttsShowKeyPlain ? 'text' : 'password'}" id="hyInput_${field}" value="${esc(val)}"
        autocomplete="off" spellcheck="false" placeholder="${placeholder}"
        oninput="updateTtsApiKey('${field}', this.value, false)"
        class="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-bold focus:outline-none focus:border-indigo-500" />
      <button type="button" onclick="ttsShowKeyPlain=!ttsShowKeyPlain; SFX.pop(); renderApp();"
        class="px-2.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-extrabold shrink-0">${ttsShowKeyPlain ? '숨김' : '보기'}</button>
      <button type="button" onclick="updateTtsApiKey('${field}', document.getElementById('hyInput_${field}').value, true)"
        class="px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-black shrink-0">저장</button>
    </div>
    <div class="mt-1.5 px-3 py-1.5 rounded-xl text-[11.5px] font-extrabold ${val ? 'bg-emerald-50 border border-emerald-200 text-emerald-800' : 'bg-amber-50 border border-amber-200 text-amber-900'}">
      ${val
        ? `🔒 금고 안전 저장됨 (${maskTtsKey(val)})${TTS_CFG.importedFromHatchuping ? ' · 하츄핑 앱 키 자동 연동!' : ' · 업데이트 후에도 유지'}`
        : 'API 키를 입력하면 앱 업데이트나 기록 초기화 후에도 유지됩니다.'}
    </div>
  `;

  let detailHTML = '';
  if (prov === 'gcloud') {
    detailHTML = `
      <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11.5px] font-bold text-amber-900 leading-relaxed">
        <b>하츄핑과 동일한 Google Cloud Chirp 3: HD 목소리!</b> 매월 <b>100만 글자 무료</b>(WaveNet 400만 글자) + 기기 영구 캐시로 한자 배틀·셀레나 영어 모두 자연스럽게 재생돼요.
      </div>
      ${keyInputHTML('gcloudApiKey', 'Google Cloud API 키 (AIza...)', TTS_CFG.gcloudApiKey)}
      <div class="flex flex-wrap gap-1.5 pt-1">
        ${GCLOUD_KO_VOICES.map(v => `
          <button type="button" onclick="TTS_CFG.gcloudVoice='${v.id}'; saveTtsVault(); SFX.pop(); renderApp();"
            class="px-2.5 py-1.5 rounded-lg border text-[11.5px] font-extrabold ${
              TTS_CFG.gcloudVoice === v.id ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'
            }">${v.label}</button>
        `).join('')}
      </div>
      <details class="p-2.5 rounded-xl bg-white border border-amber-200 text-[11.5px] text-slate-700 leading-relaxed">
        <summary class="cursor-pointer font-black text-amber-900">Google Cloud 무료 API 키 확인 / 발급 (3분)</summary>
        <div class="mt-1.5 space-y-0.5">
          1) <b>console.cloud.google.com</b> 접속 → 기존 프로젝트(하츄핑용 프로젝트 그대로 사용 가능!) 선택<br/>
          2) <b>Cloud Text-to-Speech API</b> 사용(Enable) 확인<br/>
          3) <b>API 및 서비스 &gt; 사용자 인증 정보</b>에서 API 키 복사 후 위에 붙여넣기!
        </div>
      </details>
    `;
  } else if (prov === 'azure') {
    const curRegion = (TTS_CFG.azureRegion || 'koreacentral').trim();
    detailHTML = `
      <div class="p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-[11.5px] font-bold text-sky-900 leading-relaxed">
        <b>매월 50만 글자 영구 무료(Free F0) · 초과 자동 과금 0원 안전!</b> 한국어·영어 Neural 음성을 지원합니다.
      </div>
      ${keyInputHTML('azureApiKey', 'Azure Speech 키 (KEY 1)', TTS_CFG.azureApiKey)}
      <div class="space-y-1.5 pt-1">
        <div class="text-[11.5px] font-extrabold text-slate-700">Azure 지역 (Region)</div>
        <div class="flex flex-wrap gap-1.5">
          ${AZURE_REGIONS.map(r => `
            <button type="button" onclick="TTS_CFG.azureRegion='${r.id}'; saveTtsVault(); SFX.pop(); renderApp();"
              class="px-2.5 py-1 rounded-lg border text-[11px] font-extrabold ${
                curRegion === r.id ? 'bg-sky-600 text-white border-sky-600' : 'bg-white text-slate-700 border-slate-200'
              }">${r.label}</button>
          `).join('')}
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 pt-1">
        ${AZURE_KO_VOICES.map(v => `
          <button type="button" onclick="TTS_CFG.azureVoice='${v.id}'; saveTtsVault(); SFX.pop(); renderApp();"
            class="px-2.5 py-1.5 rounded-lg border text-[11.5px] font-extrabold ${
              TTS_CFG.azureVoice === v.id ? 'bg-sky-600 text-white border-sky-600' : 'bg-white text-slate-700 border-slate-200'
            }">${v.label}</button>
        `).join('')}
      </div>
    `;
  } else {
    detailHTML = `
      <select onchange="TTS_CFG.browserVoiceName=this.value; saveTtsVault();" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold">
        <option value="">자동 최고음질 (${koVoices[0] ? koVoices[0].name : '기본 한국어'})</option>
        ${koVoices.map(v => `<option value="${esc(v.name)}" ${TTS_CFG.browserVoiceName === v.name ? 'selected' : ''}>${v.name}</option>`).join('')}
      </select>
      <p class="text-[11.5px] font-semibold text-slate-600 leading-relaxed">
        무료 기기 음성을 사용 중입니다. 위 <b>구글 HD (추천)</b>나 <b>Azure</b>를 선택하면 하츄핑처럼 자연스러운 AI 목소리로 들을 수 있어요.
      </p>
    `;
  }

  return `
    <div class="p-4 rounded-2xl bg-indigo-50/70 border-2 border-indigo-200 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="text-sm font-black text-indigo-950">AI 자연스러운 목소리 (TTS · 하츄핑 동일 엔진)</div>
          <div class="text-[11.5px] font-semibold text-indigo-800/80">한자 배틀 · 한자 학습 · 셀레나 영어 모두 적용</div>
        </div>
        <span id="hyTtsCacheBadge" class="px-2.5 py-1 rounded-full bg-white border border-indigo-200 text-[11px] font-extrabold text-indigo-800">
          영구 캐시 ${HanyoungTtsStore.getCount()}개 (재호출 0회)
        </span>
      </div>

      ${hasHpKey ? `
        <button type="button" onclick="syncFromHatchupingVault()"
          class="w-full py-2 px-3 rounded-xl bg-emerald-600 text-white text-xs font-black hover:bg-emerald-700 transition-all">
          🔗 하츄핑 앱에 저장된 클라우드 음성 키 바로 불러오기
        </button>
      ` : ''}

      <div class="grid grid-cols-3 gap-1.5">
        ${[
          { id: 'gcloud', label: '구글 HD (추천)' },
          { id: 'azure',  label: 'Azure (0원안전)' },
          { id: 'smart',  label: '스마트 무료' }
        ].map(p => `
          <button type="button" onclick="setTtsProvider('${p.id}')"
            class="py-2 px-2 rounded-xl border text-xs font-black transition-all ${
              prov === p.id ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-white text-slate-700 border-slate-200'
            }">${p.label}</button>
        `).join('')}
      </div>

      <div class="space-y-2.5">${detailHTML}</div>

      <div class="space-y-1">
        <label class="block text-xs font-extrabold text-slate-700">한국어(한자·배틀) 말하기 속도 (${(TTS_CFG.koSpeechRate || 1.0).toFixed(2)}x)</label>
        <input type="range" min="0.8" max="1.2" step="0.05" value="${TTS_CFG.koSpeechRate || 1.0}"
          oninput="TTS_CFG.koSpeechRate=Number(this.value); saveTtsVault(); renderApp();" class="w-full accent-indigo-600" />
      </div>

      <div class="flex flex-wrap gap-2">
        <button type="button" onclick="testCloudTts('ko-KR')" class="jelly jelly-blue px-3.5 py-2 text-xs font-black">한국어(배틀) 테스트</button>
        <button type="button" onclick="testCloudTts('en-US')" class="jelly jelly-emerald px-3.5 py-2 text-xs font-black">영어(셀레나) 테스트</button>
        <button type="button" onclick="clearCloudTtsCache()" class="jelly jelly-white px-3 py-2 text-xs font-extrabold">캐시 비우기</button>
      </div>

      <div id="hyTtsStatusBox" class="text-xs font-bold leading-relaxed ${
        ttsStatusType === 'err' ? 'text-rose-700' : ttsStatusType === 'ok' ? 'text-emerald-700' : 'text-indigo-900/80'
      }">
        ${ttsStatusText || (prov === 'smart'
          ? '구글 클라우드 HD(월 100만자 무료) 또는 Azure(월 50만자 무료) 키를 넣으면 훨씬 자연스러운 목소리로 말해요.'
          : '위 테스트 버튼을 눌러 클라우드 음성이 잘 나오는지 확인해 보세요! 한 번 재생된 문장은 기기에 영구 캐시됩니다.')}
      </div>
    </div>
  `;
}

// Preload browser voices list on load
if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => { window.speechSynthesis.getVoices(); };
}
