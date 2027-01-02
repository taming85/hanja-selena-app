/* ============================================================
   한영 스터디 v2.9.0 — Lv.1 ~ Lv.30 PoE2/판타지 진화 캐릭터 엔진
   30 Distinct Heroes (Weapons, Shields, Masks, Helmets, Mounts: Bike/Horse/Wolf/Lion/Tiger/Dragon/Phoenix/Pegasus)
   Live2D GLSL Mesh Deformation + 4 Custom Archetype VFX (Slash / Dash / Lightning / Light Pillar)
   ============================================================ */
(function () {
  const CHAR_LEVELS = [
    /* === 초급 수련 (Lv.1 ~ Lv.10) === */
    { lv: 1,  xp: 0,     tier: 1, vfx: 'slash',     blink: true,  wings: 0.20, eyeY: 0.77, title: '떠돌이 꼬마',       hanja: '木', color: '#8D6E63', accent: '#D7CCC8', desc: '낡은 삼베옷과 나뭇가지를 든 첫 수련생' },
    { lv: 2,  xp: 50,    tier: 1, vfx: 'slash',     blink: true,  wings: 0.35, eyeY: 0.76, title: '입문 수련생',       hanja: '水', color: '#2563EB', accent: '#60A5FA', desc: '푸른 머리띠와 수련 목봉, 물기운 각성' },
    { lv: 3,  xp: 120,   tier: 1, vfx: 'slash',     blink: true,  wings: 0.45, eyeY: 0.75, title: '불꽃 제자',         hanja: '火', color: '#EA580C', accent: '#FB923C', desc: '붉은 조끼와 양끝이 타오르는 불꽃 수련봉' },
    { lv: 4,  xp: 220,   tier: 1, vfx: 'dash',      blink: true,  wings: 0.65, eyeY: 0.75, title: '바람 무사',         hanja: '風', color: '#0D9488', accent: '#2DD4BF', desc: '어깨 보호대·붉은 망토, 휘몰아치는 바람봉' },
    { lv: 5,  xp: 360,   tier: 1, vfx: 'pillar',    blink: true,  wings: 0.45, eyeY: 0.75, title: '청동 수호자',       hanja: '鐵', color: '#B45309', accent: '#F59E0B', desc: '청동 흉갑과 건틀릿, 황금 테두리 여의봉' },
    { lv: 6,  xp: 540,   tier: 1, vfx: 'slash',     blink: true,  wings: 0.55, eyeY: 0.75, title: '쌍단검 척후병',     hanja: '影', color: '#334155', accent: '#38BDF8', desc: '은빛 반가면·붉은 스카프, 양손 쌍단검 암살자' },
    { lv: 7,  xp: 760,   tier: 1, vfx: 'pillar',    blink: true,  wings: 0.35, eyeY: 0.74, title: '강철 방패 기사',    hanja: '盾', color: '#1D4ED8', accent: '#93C5FD', desc: '강철 투구 + 한손 장검 + 사자 문양 대형 방패' },
    { lv: 8,  xp: 1020,  tier: 1, vfx: 'slash',     blink: true,  wings: 0.40, eyeY: 0.75, title: '전투도끼 광전사',   hanja: '斧', color: '#B91C1C', accent: '#FCA5A5', desc: '야수 모피 갑주·쇠사슬 + 거대 양손 전투 도끼' },
    { lv: 9,  xp: 1320,  tier: 1, vfx: 'lightning', blink: true,  wings: 0.55, eyeY: 0.74, title: '여우가면 신궁',     hanja: '弓', color: '#059669', accent: '#34D399', desc: '동양 여우 가면 + 화살통 + 빛나는 영혼 장궁' },
    { lv: 10, xp: 1680,  tier: 1, vfx: 'dash',      blink: true,  wings: 0.45, eyeY: 0.76, title: '터보 자전거 라이더', hanja: '輪', color: '#0284C7', accent: '#38BDF8', desc: '고글 헬멧·등 뒤 장검 + 네온 터보 배틀 자전거 탑승!' },

    /* === 중급 영웅 (Lv.11 ~ Lv.20) === */
    { lv: 11, xp: 2100,  tier: 2, vfx: 'slash',     blink: true,  wings: 0.65, eyeY: 0.74, title: '도깨비가면 쌍검사', hanja: '雙', color: '#DC2626', accent: '#FB7185', desc: '도깨비 반가면 + 불꽃·빙결 양손 쌍검 교차' },
    { lv: 12, xp: 2600,  tier: 2, vfx: 'slash',     blink: false, wings: 0.50, eyeY: 0.74, title: '은빛 대검 기사',    hanja: '劍', color: '#2563EB', accent: '#7DD3FC', desc: '깃털 기사 풀헬름 + 거대 룬 양손 대검' },
    { lv: 13, xp: 3200,  tier: 2, vfx: 'dash',      blink: true,  wings: 0.50, eyeY: 0.76, title: '백마 기병 대장',    hanja: '馬', color: '#1E40AF', accent: '#FACC15', desc: '갑옷 입은 백마 탑승! + 기병 창 + 방패 돌격' },
    { lv: 14, xp: 3900,  tier: 2, vfx: 'pillar',    blink: false, wings: 0.45, eyeY: 0.74, title: '철퇴 성기사',       hanja: '鎚', color: '#B45309', accent: '#FDE047', desc: '성기사 후드 + 가시 쇠사슬 철퇴 + 초대형 타워쉴드' },
    { lv: 15, xp: 4700,  tier: 2, vfx: 'lightning', blink: false, wings: 0.60, eyeY: 0.74, title: '뇌전 쌍도끼 전사',  hanja: '雷', color: '#4338CA', accent: '#60A5FA', desc: '뿔 달린 바이킹 투구 + 번개 양손 쌍도끼' },
    { lv: 16, xp: 5600,  tier: 2, vfx: 'dash',      blink: false, wings: 0.55, eyeY: 0.76, title: '서리 늑대 라이더',  hanja: '狼', color: '#0369A1', accent: '#67E8F9', desc: '늑대 투구·빙결 창 + 거대 서리 늑대 탑승!' },
    { lv: 17, xp: 6600,  tier: 2, vfx: 'slash',     blink: false, wings: 0.75, eyeY: 0.74, title: '유령 사신 술사',    hanja: '冥', color: '#6D28D9', accent: '#C084FC', desc: '환영 해골 반가면·자수정 망토 + 거대 룬 사신 낫' },
    { lv: 18, xp: 7700,  tier: 2, vfx: 'lightning', blink: true,  wings: 0.45, eyeY: 0.74, title: '화염 핸드캐논 공병', hanja: '砲', color: '#C2410C', accent: '#FDBA74', desc: '스팀펑크 고글·기계 건틀릿 + 화염 룬 핸드캐논' },
    { lv: 19, xp: 8900,  tier: 2, vfx: 'dash',      blink: false, wings: 0.50, eyeY: 0.76, title: '기계사자 기수',     hanja: '獅', color: '#CA8A04', accent: '#FDE047', desc: '사자 투구·황금 해머 + 거대 황금 기계사자 탑승!' },
    { lv: 20, xp: 10200, tier: 2, vfx: 'pillar',    blink: false, wings: 0.65, eyeY: 0.74, title: '용혈 풀헬름 팔라딘', hanja: '血', color: '#991B1B', accent: '#F87171', desc: 'POE2풍 진홍 용 풀헬름 + 마그마 대검 + 용머리 방패' },

    /* === 신화 각성 (Lv.21 ~ Lv.30) === */
    { lv: 21, xp: 11600, tier: 3, vfx: 'slash',     blink: true,  wings: 0.85, eyeY: 0.74, title: '옥빛 비검 협객',    hanja: '氣', color: '#047857', accent: '#34D399', desc: '옥빛 반가면 + 등 뒤 6자루 부유 비검 진법' },
    { lv: 22, xp: 13100, tier: 3, vfx: 'dash',      blink: false, wings: 0.65, eyeY: 0.76, title: '신수 백호 무장',    hanja: '虎', color: '#0284C7', accent: '#7DD3FC', desc: '백호 투구·쌍 발톱 건틀릿 + 전격 신수 백호 탑승!' },
    { lv: 23, xp: 14700, tier: 3, vfx: 'slash',     blink: false, wings: 0.70, eyeY: 0.74, title: '심연 흑요석 기사',  hanja: '暗', color: '#450A0A', accent: '#EF4444', desc: 'POE2 흑요석 가시 갑옷·붉은 눈 투구 + 암흑 대검' },
    { lv: 24, xp: 16400, tier: 3, vfx: 'pillar',    blink: true,  wings: 1.15, eyeY: 0.72, title: '천공 근두운 신장',  hanja: '雲', color: '#D97706', accent: '#FDE047', desc: '황금 용갑주·불꽃 날개·후광 + 근두운 + 쌍날 여의봉' },
    { lv: 25, xp: 18200, tier: 3, vfx: 'dash',      blink: true,  wings: 0.90, eyeY: 0.75, title: '창공 청룡 라이더',  hanja: '龍', color: '#0369A1', accent: '#38BDF8', desc: '청룡 갑주·용창 + 하늘을 휘감는 동양 청룡 탑승!' },
    { lv: 26, xp: 20100, tier: 3, vfx: 'lightning', blink: true,  wings: 0.85, eyeY: 0.74, title: '성좌 대마도사',     hanja: '星', color: '#312E81', accent: '#A5B4FC', desc: '황금 가면·은하 망토 + 회전 천구의 지팡이와 별자리' },
    { lv: 27, xp: 22100, tier: 3, vfx: 'pillar',    blink: true,  wings: 1.25, eyeY: 0.74, title: '불사조 화염 군주',  hanja: '鳳', color: '#EA580C', accent: '#FDE047', desc: '태양 쌍검·깃털 왕관 + 거대 불사조 화염 날개 강림' },
    { lv: 28, xp: 24200, tier: 3, vfx: 'lightning', blink: false, wings: 0.75, eyeY: 0.74, title: '천둥 티탄 갑주',    hanja: '覇', color: '#1E3A8A', accent: '#38BDF8', desc: '백금 메카닉 신화 갑주·바이저 투구 + 초대형 전격 쌍도끼' },
    { lv: 29, xp: 26400, tier: 3, vfx: 'dash',      blink: false, wings: 1.10, eyeY: 0.75, title: '시공 천마 제왕',    hanja: '空', color: '#4F46E5', accent: '#E0E7FF', desc: '백금 왕관·부유 검방패 + 은하 날개 천마(페가수스) 탑승!' },
    { lv: 30, xp: 29000, tier: 3, vfx: 'pillar',    blink: true,  wings: 1.20, eyeY: 0.74, title: '태초 천자문 절대신', hanja: '神', color: '#B45309', accent: '#FEF08A', desc: '백금·황금 절대 갑주 + 거대 황금 신룡 + 부유 신기 무기고 최종 초월' }
  ];

  function computeCharProgress(state) {
    const s = state || {};
    const stars = Number(s.stars || 0);
    const hanjaCount = Array.isArray(s.collectedHanja) ? s.collectedHanja.length : 0;
    const selenaCount = Array.isArray(s.todaySelenaDone) ? s.todaySelenaDone.length : 0;
    const examPassed = Array.isArray(s.examHistory) ? s.examHistory.filter(e => e && e.passed).length : 0;
    const xp = stars * 2 + hanjaCount * 10 + selenaCount * 15 + examPassed * 80;
    let level = 1;
    for (const info of CHAR_LEVELS) {
      if (xp >= info.xp) level = info.lv;
    }
    const cur = CHAR_LEVELS[level - 1];
    const next = CHAR_LEVELS[level] || null;
    const pct = next ? Math.max(0, Math.min(100, Math.round(((xp - cur.xp) / (next.xp - cur.xp)) * 100))) : 100;
    return { xp, level, cur, next, pct };
  }

  /* Archetype-tailored crisp WebAudio SFX (Slash / Dash / Thunder / Pillar) */
  function playVfxSFX(vfxType, heavy = false) {
    try {
      if (typeof STATE !== 'undefined' && STATE.soundMuted) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const now = ctx.currentTime;
      const dur = heavy ? 0.42 : 0.28;

      const bufSize = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
      const noise = ctx.createBufferSource();
      noise.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = vfxType === 'dash' ? 'lowpass' : 'bandpass';
      const fStart = vfxType === 'lightning' ? 4200 : vfxType === 'dash' ? 950 : 2800;
      const fEnd = vfxType === 'dash' ? 220 : 380;
      filter.frequency.setValueAtTime(fStart, now);
      filter.frequency.exponentialRampToValueAtTime(fEnd, now + dur);
      filter.Q.value = vfxType === 'lightning' ? 0.9 : 1.5;

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(heavy ? 0.24 : 0.16, now + 0.025);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      noise.connect(filter).connect(nGain).connect(ctx.destination);
      noise.start(now);

      // Harmonic tone accent
      const osc = ctx.createOscillator();
      osc.type = vfxType === 'pillar' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(vfxType === 'pillar' ? 520 : vfxType === 'dash' ? 180 : 1080, now);
      osc.frequency.exponentialRampToValueAtTime(vfxType === 'pillar' ? 880 : 240, now + dur * 0.9);
      const oGain = ctx.createGain();
      oGain.gain.setValueAtTime(0.001, now);
      oGain.gain.linearRampToValueAtTime(heavy ? 0.12 : 0.07, now + 0.02);
      oGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(oGain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur);
      setTimeout(() => { try { ctx.close(); } catch {} }, 650);
    } catch {}
  }

  let THREE = null;
  let _loadPromise = null;
  const _texCache = {};

  async function ensureThree() {
    if (THREE) return true;
    if (_loadPromise) return _loadPromise;
    _loadPromise = (async () => {
      try {
        THREE = await import('https://esm.sh/three@0.160.0');
        return true;
      } catch (err) {
        console.warn('[CHAR3D] Failed to load Three.js:', err);
        _loadPromise = null;
        return false;
      }
    })();
    return _loadPromise;
  }

  function loadCharTexture(level) {
    const key = `lv${level}`;
    if (_texCache[key]) return _texCache[key];
    const loader = new THREE.TextureLoader();
    const tex = loader.load(`./chars/lv${level}.webp?v=2.9.0`, () => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
    });
    tex.colorSpace = THREE.SRGBColorSpace;
    _texCache[key] = tex;
    return tex;
  }

  /* Sharp dynamic curved blade slash arc */
  function makeSlashTexture(colorHex) {
    const w = 512, h = 256;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    ctx.save();
    ctx.translate(w / 2, h * 0.72);
    const grad = ctx.createLinearGradient(-240, 0, 240, 0);
    grad.addColorStop(0.0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.22, colorHex + 'cc');
    grad.addColorStop(0.55, '#ffffff');
    grad.addColorStop(0.85, colorHex + 'ee');
    grad.addColorStop(1.0, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.shadowColor = colorHex;
    ctx.shadowBlur = 26;
    ctx.beginPath();
    ctx.arc(0, 80, 250, Math.PI * 1.14, Math.PI * 1.86, false);
    ctx.arc(0, 130, 224, Math.PI * 1.83, Math.PI * 1.17, true);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 88, 242, Math.PI * 1.18, Math.PI * 1.82, false);
    ctx.stroke();
    ctx.restore();
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  /* Jagged sky-to-ground lightning bolt texture */
  function makeLightningTexture(colorHex) {
    const w = 256, h = 512;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');

    const drawBolt = (startX, width, alpha) => {
      ctx.save();
      ctx.strokeStyle = alpha > 0.8 ? '#FFFFFF' : colorHex;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowColor = colorHex;
      ctx.shadowBlur = 24;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      let x = startX, y = 0;
      ctx.moveTo(x, y);
      for (let i = 1; i <= 11; i++) {
        y = (i / 11) * h;
        x += (Math.sin(i * 4.7 + startX) * 34);
        x = Math.max(30, Math.min(w - 30, x));
        ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    };
    drawBolt(128, 18, 0.55);
    drawBolt(128, 7, 1.0);
    drawBolt(92, 5, 0.65);
    drawBolt(166, 5, 0.65);

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  /* Vertical celestial light beam pillar texture */
  function makePillarTexture(colorHex) {
    const w = 256, h = 512;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0.0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.25, colorHex + '66');
    grad.addColorStop(0.5, '#ffffffdd');
    grad.addColorStop(0.75, colorHex + '66');
    grad.addColorStop(1.0, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Vertical fade at top & bottom
    ctx.globalCompositeOperation = 'destination-in';
    const vGrad = ctx.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0.0, 'rgba(0,0,0,0)');
    vGrad.addColorStop(0.18, 'rgba(0,0,0,1)');
    vGrad.addColorStop(0.85, 'rgba(0,0,0,1)');
    vGrad.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, w, h);

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  /* Speed-lines horizontal dash streak texture (for Bike / Horse / Wolf / Tiger / Dragon riders!) */
  function makeSpeedLinesTexture(colorHex) {
    const w = 512, h = 256;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    for (let i = 0; i < 16; i++) {
      const y = 18 + (i / 15) * (h - 36);
      const x1 = (i * 53) % 140;
      const len = 180 + ((i * 97) % 240);
      const grad = ctx.createLinearGradient(x1, y, x1 + len, y);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.5, i % 2 === 0 ? '#ffffffdd' : colorHex + 'dd');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(x1, y, len, i % 3 === 0 ? 5 : 2.5);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  /* Subtle atmospheric ground glow (no tacky rings!) */
  function makeFloorGlowTexture(colorHex) {
    const s = 256;
    const c = document.createElement('canvas');
    c.width = s; c.height = s;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(s / 2, s / 2, 10, s / 2, s / 2, s / 2);
    g.addColorStop(0, colorHex + '66');
    g.addColorStop(0.5, colorHex + '22');
    g.addColorStop(1, colorHex + '00');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  const CHAR_VERT = `
    uniform float uTime;
    uniform float uWingStrength;
    uniform float uEnergy;
    varying vec2 vUv;

    void main() {
      vUv = uv;
      vec3 pos = position;

      float dx = uv.x - 0.5;
      float adx = abs(dx);
      float dy = uv.y - 0.5;

      // Sculptural 3D center relief bulge (feels genuinely 3D when rotated)
      float centerMask = exp(-((dx * dx) * 12.0 + (dy * dy) * 5.5));
      pos.z += centerMask * 0.30;

      // Alive breathing
      float breath = sin(uTime * 2.15);
      float chestMask = smoothstep(0.30, 0.56, uv.y) * smoothstep(0.84, 0.58, uv.y) * smoothstep(0.30, 0.04, adx);
      pos.y += breath * 0.022 * smoothstep(0.22, 0.86, uv.y);
      pos.x += dx * breath * 0.042 * chestMask;
      pos.z += breath * 0.042 * chestMask;

      // 3D Wing Flapping & Flowing Cape / Weapon Aura ripple on outer left/right zones
      float wingZone = smoothstep(0.16, 0.44, adx) * smoothstep(0.24, 0.52, uv.y);
      float flapWave = sin(uTime * (3.2 + uEnergy * 4.5) - adx * 5.2);
      pos.z += flapWave * 0.27 * wingZone * uWingStrength;
      pos.y += cos(uTime * (3.2 + uEnergy * 4.5) - adx * 4.0) * 0.08 * wingZone * uWingStrength;

      // Lower cape / mane / mist wave
      float lowerZone = smoothstep(0.42, 0.12, uv.y) * smoothstep(0.10, 0.38, adx);
      pos.x += sin(uTime * 2.8 + uv.y * 7.0) * 0.05 * lowerZone * (0.55 + uWingStrength * 0.45);
      pos.z += cos(uTime * 2.8 + uv.x * 6.0) * 0.085 * lowerZone;

      // Energetic subtle head micro-sway
      float headMask = smoothstep(0.66, 0.84, uv.y) * smoothstep(0.20, 0.04, adx);
      pos.x += sin(uTime * 1.15) * 0.016 * headMask;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `;

  const CHAR_FRAG = `
    uniform sampler2D uMap;
    uniform float uTime;
    uniform float uBlink;
    uniform float uEyeY;
    uniform float uEnergy;
    uniform vec3 uGlowColor;
    varying vec2 vUv;

    void main() {
      vec4 tex = texture2D(uMap, vUv);
      if (tex.a < 0.02) discard;

      vec3 col = tex.rgb;

      // Natural eye blink (only active for non-helmet characters)
      if (uBlink > 0.01) {
        float eyeBandX = smoothstep(0.09, 0.05, abs(vUv.x - 0.5)) * smoothstep(0.008, 0.022, abs(vUv.x - 0.5));
        float eyeBandY = smoothstep(0.021, 0.004, abs(vUv.y - uEyeY));
        float eyeMask = eyeBandX * eyeBandY * uBlink;
        vec3 lidCol = vec3(0.82, 0.62, 0.49);
        float crease = smoothstep(0.006, 0.001, abs(vUv.y - (uEyeY - 0.005))) * eyeMask;
        col = mix(col, lidCol, eyeMask * 0.8);
        col = mix(col, vec3(0.18, 0.11, 0.09), crease * 0.85);
      }

      // Metallic armor & weapon sheen sweep
      float lum = dot(col, vec3(0.299, 0.587, 0.114));
      float shineSweep = smoothstep(0.58, 0.96, sin((vUv.x * 4.2 + vUv.y * 2.4) - uTime * 2.1));
      col += uGlowColor * (shineSweep * 0.15 * smoothstep(0.55, 0.92, lum));
      col += uGlowColor * (uEnergy * 0.48 * smoothstep(0.35, 0.95, lum));

      gl_FragColor = vec4(col, tex.a);
    }
  `;

  let _inst = null;

  function dispose() {
    if (!_inst) return;
    cancelAnimationFrame(_inst.raf);
    if (_inst.resizeObs) _inst.resizeObs.disconnect();
    if (_inst.cleanupEvents) _inst.cleanupEvents();
    if (_inst.renderer) _inst.renderer.dispose();
    _inst = null;
  }

  function buildStage(scene, level) {
    const info = CHAR_LEVELS[level - 1] || CHAR_LEVELS[0];
    const root = new THREE.Group();
    scene.add(root);

    // 1) Soft atmospheric floor spotlight (clean, modern — NO cheesy geometric ring!)
    const floorGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 4.6),
      new THREE.MeshBasicMaterial({ map: makeFloorGlowTexture(info.accent), transparent: true, opacity: 0.65, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    floorGlow.rotation.x = -Math.PI / 2 + 0.14;
    floorGlow.position.set(0, -1.55, -0.2);
    root.add(floorGlow);

    // 2) Live2D Deformable Transparent Character Mesh (56x56 subdivided 3D mesh)
    const charUniforms = {
      uMap: { value: loadCharTexture(level) },
      uTime: { value: 0 },
      uWingStrength: { value: info.wings },
      uEyeY: { value: info.eyeY },
      uBlink: { value: 0 },
      uEnergy: { value: 0 },
      uGlowColor: { value: new THREE.Color(info.accent) }
    };
    const charMat = new THREE.ShaderMaterial({
      uniforms: charUniforms,
      vertexShader: CHAR_VERT,
      fragmentShader: CHAR_FRAG,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const charMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.75, 3.75, 56, 56), charMat);
    charMesh.position.set(0, 0.04, 0);
    root.add(charMesh);

    // 3) Archetype-Specific Dynamic VFX Meshes (NO plain circle rings!)
    const mkFxPlane = (tex, w, h, z) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
      );
      m.position.set(0, 0.08, z);
      root.add(m);
      return m;
    };

    const slashTex = makeSlashTexture(info.accent);
    const slash1 = mkFxPlane(slashTex, 5.4, 2.7, 0.85);
    const slash2 = mkFxPlane(slashTex, 5.4, 2.7, 0.92);
    const bolt1 = mkFxPlane(makeLightningTexture(info.accent), 2.2, 5.4, 0.78);
    const pillar = mkFxPlane(makePillarTexture(info.accent), 2.6, 5.6, -0.35);
    const speedLines = mkFxPlane(makeSpeedLinesTexture(info.accent), 6.2, 3.2, 0.65);

    // 4) Ambient + Burst Elemental Sparks (radial burst velocity built-in!)
    const pCount = level >= 25 ? 120 : level >= 15 ? 80 : 48;
    const pos = new Float32Array(pCount * 3);
    const vel = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.6 + Math.random() * 2.1;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = -1.6 + Math.random() * 3.4;
      pos[i * 3 + 2] = Math.sin(a) * r * 0.7;
      vel[i * 3] = Math.cos(a) * (0.4 + Math.random() * 1.4);
      vel[i * 3 + 1] = 0.4 + Math.random() * 1.2;
      vel[i * 3 + 2] = Math.sin(a) * (0.4 + Math.random() * 1.0);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: new THREE.Color(info.accent),
      size: level >= 20 ? 0.085 : 0.065,
      transparent: true, opacity: 0.78, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(pGeo, pMat);
    root.add(particles);

    return { root, info, floorGlow, charMesh, charUniforms, slash1, slash2, bolt1, pillar, speedLines, particles, vel };
  }

  async function mount(containerId, level = 1) {
    const el = document.getElementById(containerId);
    if (!el) return;
    dispose();

    const info = CHAR_LEVELS[level - 1] || CHAR_LEVELS[0];
    el.innerHTML = `
      <div class="relative w-full h-full overflow-hidden select-none"
        style="background: radial-gradient(circle at 50% 44%, ${info.color}42 0%, #0b1120 62%, #050914 100%);">
        <div id="c3dCanvasWrap" class="absolute inset-0"></div>
        <div id="c3dFlash" class="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-200"
          style="background: radial-gradient(circle at 50% 50%, ${info.accent}99 0%, transparent 65%); mix-blend-mode: screen;"></div>
      </div>
    `;

    const ok = await ensureThree();
    if (!ok) {
      el.innerHTML = `<div class="w-full h-full flex items-center justify-center p-4"><img src="./chars/lv${level}.webp?v=2.9.0" class="max-h-full max-w-full object-contain" alt="Lv.${level}"/></div>`;
      return;
    }

    const wrap = document.getElementById('c3dCanvasWrap');
    if (!wrap) return;
    const w = Math.max(260, el.clientWidth || 340);
    const h = Math.max(260, el.clientHeight || 380);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.set(0, 0.12, 5.35);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      el.innerHTML = `<div class="w-full h-full flex items-center justify-center p-4"><img src="./chars/lv${level}.webp?v=2.9.0" class="max-h-full max-w-full object-contain" alt="Lv.${level}"/></div>`;
      return;
    }
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    wrap.appendChild(renderer.domElement);

    const stage = buildStage(scene, level);

    const state = {
      el, level, scene, camera, renderer, stage,
      yaw: 0, targetYaw: 0,
      pitch: 0, targetPitch: 0,
      zoom: 1, targetZoom: 1,
      introTimer: 0.92,
      skillTimer: 0,
      nextBlinkAt: 2.2,
      blinkProg: 0,
      dragging: false, lastX: 0, lastY: 0, pinchDist: 0,
      raf: null, resizeObs: null, cleanupEvents: null,
      t0: performance.now()
    };
    _inst = state;

    playVfxSFX(info.vfx, false);
    const flashEl = document.getElementById('c3dFlash');
    if (flashEl) {
      flashEl.style.opacity = '0.55';
      setTimeout(() => { if (flashEl) flashEl.style.opacity = '0'; }, 180);
    }

    const onPointerDown = (e) => {
      if (e.target.closest && e.target.closest('button')) return;
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!state.dragging) return;
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.targetYaw = Math.max(-0.68, Math.min(0.68, state.targetYaw + dx * 0.008));
      state.targetPitch = Math.max(-0.36, Math.min(0.36, state.targetPitch + dy * 0.006));
    };
    const onPointerUp = () => { state.dragging = false; };
    const onWheel = (e) => {
      e.preventDefault();
      state.targetZoom = Math.max(0.82, Math.min(2.2, state.targetZoom - e.deltaY * 0.0012));
    };
    const onTouchStart = (e) => {
      if (e.touches.length === 2) {
        state.pinchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    };
    const onTouchMove = (e) => {
      if (e.touches.length === 2 && state.pinchDist > 0) {
        e.preventDefault();
        const d = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        state.targetZoom = Math.max(0.82, Math.min(2.2, state.targetZoom * (d / state.pinchDist)));
        state.pinchDist = d;
      }
    };

    el.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    state.cleanupEvents = () => {
      el.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
    };

    state.resizeObs = new ResizeObserver(() => {
      if (_inst !== state || !el.clientWidth || !el.clientHeight) return;
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    });
    state.resizeObs.observe(el);

    let lastTs = performance.now();
    function tick(now) {
      if (_inst !== state) return;
      state.raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const t = (now - state.t0) / 1000;
      const st = state.stage;
      const vfx = st.info.vfx;

      if (!state.dragging) {
        state.targetYaw *= Math.pow(0.95, dt * 60);
        state.targetPitch *= Math.pow(0.95, dt * 60);
      }
      state.yaw += (state.targetYaw - state.yaw) * 0.14;
      state.pitch += (state.targetPitch - state.pitch) * 0.14;
      state.zoom += (state.targetZoom - state.zoom) * 0.14;

      // Eye blinking (only for open-face levels)
      if (st.info.blink && t >= state.nextBlinkAt) {
        state.blinkProg = 0.15;
        state.nextBlinkAt = t + 2.8 + Math.random() * 2.3;
      }
      let blinkVal = 0;
      if (state.blinkProg > 0) {
        state.blinkProg = Math.max(0, state.blinkProg - dt);
        blinkVal = st.info.blink ? Math.sin((state.blinkProg / 0.15) * Math.PI) : 0;
      }
      st.charUniforms.uBlink.value = blinkVal;
      st.charUniforms.uTime.value = t;

      // Reset transient FX
      st.slash1.material.opacity = 0;
      st.slash2.material.opacity = 0;
      st.bolt1.material.opacity = 0;
      st.pillar.material.opacity = 0;
      st.speedLines.material.opacity = 0;

      let shakeX = 0, shakeY = 0;
      let charScale = 1, charX = 0, charYOff = 0, charZ = 0, charRotZ = 0;
      let energy = 0;

      if (state.introTimer > 0) {
        state.introTimer = Math.max(0, state.introTimer - dt);
        const p = 1 - state.introTimer / 0.92;

        if (vfx === 'slash') {
          // Diagonal glowing blade slash cuts open the void -> hero leaps through!
          if (p < 0.44) {
            const sp = p / 0.44;
            st.slash1.material.opacity = Math.sin(sp * Math.PI);
            st.slash1.rotation.z = -0.9 + sp * 1.8;
            st.slash1.scale.setScalar(0.8 + sp * 0.55);
            shakeX = (Math.random() - 0.5) * 0.14 * (1 - sp);
            shakeY = (Math.random() - 0.5) * 0.14 * (1 - sp);
          }
          const cp = Math.max(0, Math.min(1, (p - 0.08) / 0.65));
          charScale = Math.max(0.08, 1 + 2.0 * Math.pow(cp - 1, 3) + 1.0 * Math.pow(cp - 1, 2));
          charZ = (1 - cp) * -3.2;
          charRotZ = (1 - cp) * -0.16;
          energy = Math.sin(cp * Math.PI) * 1.1;
        } else if (vfx === 'dash') {
          // High-speed rider drift entry from left with horizontal speed-lines!
          const dp = Math.min(1, p / 0.72);
          const easeOut = 1 - Math.pow(1 - dp, 3);
          charX = (1 - easeOut) * -4.8;
          charRotZ = (1 - easeOut) * -0.22;
          charScale = 0.85 + easeOut * 0.15;
          if (p < 0.68) {
            const lp = p / 0.68;
            st.speedLines.material.opacity = Math.sin(lp * Math.PI) * 0.95;
            st.speedLines.position.x = -1.2 + lp * 2.6;
            shakeX = (Math.random() - 0.5) * 0.1 * (1 - lp);
          }
          energy = Math.sin(dp * Math.PI) * 0.95;
        } else if (vfx === 'lightning') {
          // Sky lightning bolts strike down with flicker flash!
          if (p < 0.52) {
            const lp = p / 0.52;
            const flicker = Math.sin(lp * 28.0) > -0.3 ? 1 : 0.25;
            st.bolt1.material.opacity = Math.sin(lp * Math.PI) * flicker;
            st.bolt1.scale.set(0.8 + lp * 0.4, 1.0, 1);
            shakeX = (Math.random() - 0.5) * 0.16 * (1 - lp);
            shakeY = (Math.random() - 0.5) * 0.16 * (1 - lp);
          }
          const cp = Math.max(0, Math.min(1, (p - 0.1) / 0.58));
          charScale = Math.max(0.1, 1 - Math.pow(1 - cp, 3));
          charYOff = (1 - cp) * 0.85;
          energy = Math.sin(cp * Math.PI) * 1.3;
        } else {
          // Celestial vertical light beam descent (Paladin / Mythic God!)
          const pp = Math.min(1, p / 0.85);
          st.pillar.material.opacity = Math.sin(pp * Math.PI) * 0.95;
          st.pillar.scale.x = 0.6 + Math.sin(pp * Math.PI) * 0.95;
          const cp = Math.max(0, Math.min(1, (p - 0.08) / 0.7));
          const ease = 1 - Math.pow(1 - cp, 3);
          charYOff = (1 - ease) * 1.65;
          charScale = 0.7 + ease * 0.3;
          energy = Math.sin(pp * Math.PI) * 1.25;
        }
      } else if (state.skillTimer > 0) {
        // Ultimate Skill Animation tailored to archetype!
        state.skillTimer = Math.max(0, state.skillTimer - dt);
        const p = 1 - state.skillTimer / 1.05;
        const punch = Math.sin(p * Math.PI);

        if (vfx === 'lightning') {
          st.bolt1.material.opacity = punch * (Math.sin(p * 34) > -0.2 ? 1 : 0.3);
          st.bolt1.position.x = Math.sin(p * 18) * 0.35;
          st.slash1.material.opacity = punch * 0.75;
          st.slash1.rotation.z = -0.8 + p * 1.6;
        } else if (vfx === 'dash') {
          st.speedLines.material.opacity = punch;
          st.speedLines.position.x = -2.2 + p * 4.4;
          charX = Math.sin(p * Math.PI * 2) * 0.45;
          charRotZ = -Math.sin(p * Math.PI * 2) * 0.1;
          st.slash1.material.opacity = punch * 0.9;
          st.slash1.rotation.z = -0.4 + p * 1.1;
        } else if (vfx === 'pillar') {
          st.pillar.material.opacity = punch * 0.98;
          st.pillar.scale.x = 0.8 + punch * 1.3;
          st.slash1.material.opacity = punch * 0.85;
          st.slash1.rotation.z = -1.0 + p * 2.0;
          st.slash2.material.opacity = punch * 0.85;
          st.slash2.rotation.z = 1.0 - p * 2.0;
        } else {
          // Double-Cross X-Slash!
          if (p < 0.5) {
            const s1 = p / 0.5;
            st.slash1.material.opacity = Math.sin(s1 * Math.PI);
            st.slash1.rotation.z = -1.1 + s1 * 2.2;
            st.slash1.scale.setScalar(0.9 + s1 * 0.65);
          }
          if (p > 0.18 && p < 0.72) {
            const s2 = (p - 0.18) / 0.54;
            st.slash2.material.opacity = Math.sin(s2 * Math.PI);
            st.slash2.rotation.z = 1.1 - s2 * 2.2;
            st.slash2.scale.setScalar(0.95 + s2 * 0.65);
          }
        }
        charScale = 1 + punch * 0.15;
        charZ = punch * 0.55;
        energy = punch * 1.45;
        shakeX = (Math.random() - 0.5) * 0.15 * punch;
        shakeY = (Math.random() - 0.5) * 0.15 * punch;
      }

      st.charUniforms.uEnergy.value = energy;

      // Apply hover + entrance + skill transform
      const hoverAmp = state.level >= 21 ? 0.10 : 0.045;
      st.charMesh.position.set(charX, 0.04 + Math.sin(t * 2.1) * hoverAmp + charYOff, charZ);
      st.charMesh.scale.setScalar(charScale);
      st.charMesh.rotation.z = charRotZ;
      st.charMesh.rotation.y = Math.sin(t * 0.85) * 0.07;

      // Floor glow pulse
      st.floorGlow.material.opacity = 0.52 + Math.sin(t * 2.4) * 0.12 + energy * 0.25;

      // Elemental particles
      const arr = st.particles.geometry.attributes.position.array;
      const spd = energy > 0.2 ? 2.5 : (state.level >= 20 ? 0.75 : 0.42);
      for (let i = 0; i < arr.length; i += 3) {
        arr[i + 1] += dt * st.vel[i + 1] * spd;
        if (arr[i + 1] > 2.2) arr[i + 1] = -1.6;
      }
      st.particles.geometry.attributes.position.needsUpdate = true;
      st.particles.rotation.y = t * 0.18;

      const dist = 5.35 / Math.max(0.75, state.zoom * 0.85 + 0.15);
      camera.position.x = Math.sin(state.yaw) * dist + shakeX;
      camera.position.y = 0.12 + Math.sin(state.pitch) * dist * 0.7 + shakeY;
      camera.position.z = Math.cos(state.yaw) * dist;
      camera.lookAt(0, 0.04, 0);

      renderer.render(scene, camera);
    }
    state.raf = requestAnimationFrame(tick);
  }

  function setLevel(level) {
    if (!_inst) return;
    const info = CHAR_LEVELS[level - 1] || CHAR_LEVELS[0];
    _inst.level = level;
    const stageRoot = _inst.el.firstElementChild;
    if (stageRoot) {
      stageRoot.style.background = `radial-gradient(circle at 50% 44%, ${info.color}42 0%, #0b1120 62%, #050914 100%)`;
    }
    const flash = document.getElementById('c3dFlash');
    if (flash) {
      flash.style.background = `radial-gradient(circle at 50% 50%, ${info.accent}99 0%, transparent 65%)`;
      flash.style.opacity = '0.6';
      setTimeout(() => { if (flash) flash.style.opacity = '0'; }, 200);
    }
    if (_inst.scene && _inst.stage) {
      _inst.scene.remove(_inst.stage.root);
      _inst.stage = buildStage(_inst.scene, level);
    }
    _inst.introTimer = 0.92;
    _inst.skillTimer = 0;
    playVfxSFX(info.vfx, false);
  }

  function triggerSkill() {
    if (!_inst) return;
    const info = CHAR_LEVELS[_inst.level - 1] || CHAR_LEVELS[0];
    _inst.skillTimer = 1.05;
    _inst.introTimer = 0;
    playVfxSFX(info.vfx, true);
    const flash = document.getElementById('c3dFlash');
    if (flash) {
      flash.style.opacity = '0.85';
      setTimeout(() => { if (flash) flash.style.opacity = '0'; }, 260);
    }
    if (typeof SFX !== 'undefined') {
      if (_inst.level >= 20 && SFX.fanfare) setTimeout(() => SFX.fanfare(), 160);
      else if (SFX.correct) setTimeout(() => SFX.correct(), 140);
    }
  }

  function resetCamera() {
    if (!_inst) return;
    _inst.targetYaw = 0;
    _inst.targetPitch = 0;
    _inst.targetZoom = 1;
  }

  window.CHAR3D = {
    LEVELS: CHAR_LEVELS,
    computeProgress: computeCharProgress,
    mount,
    setLevel,
    triggerSkill,
    resetCamera,
    dispose
  };
})();
