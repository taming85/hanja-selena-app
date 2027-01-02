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

  const SHOP_SLOTS = [
    { id: 'pet',   label: '동반 정령' },
    { id: 'wings', label: '에너지 날개' },
    { id: 'aura',  label: '바닥 마법진' },
    { id: 'vfx',   label: '필살기' },
    { id: 'bg',    label: '배경 테마' }
  ];

  const SHOP_ITEMS = [
    /* 동반 정령 (3D 궤도 펫) */
    { id: 'pet_spark',  slot: 'pet',   name: '꼬마 별정령',     cost: 15, color: '#F59E0B', accent: '#FEF08A', style: 'star',   desc: '캐릭터 주위를 맴도는 황금 별빛 정령' },
    { id: 'pet_flame',  slot: 'pet',   name: '화염 도깨비불',   cost: 30, color: '#EA580C', accent: '#FDBA74', style: 'flame',  desc: '붉은 불꽃을 흩뿌리는 수호 정령' },
    { id: 'pet_water',  slot: 'pet',   name: '청옥 물정령',     cost: 35, color: '#0284C7', accent: '#7DD3FC', style: 'water',  desc: '맑은 푸른 빛을 내는 물방울 정령' },
    { id: 'pet_dragon', slot: 'pet',   name: '쌍궤도 신룡 구슬', cost: 80, color: '#CA8A04', accent: '#FEF08A', style: 'dragon', desc: '황금과 청옥 두 개의 용구슬이 교차 회전' },

    /* 에너지 날개 */
    { id: 'wings_angel',  slot: 'wings', name: '빛의 천사 날개',   cost: 25, color: '#F59E0B', accent: '#FEF08A', style: 'feather', desc: '순백과 황금빛이 감도는 빛의 날개' },
    { id: 'wings_fire',   slot: 'wings', name: '불사조 화염 날개', cost: 45, color: '#DC2626', accent: '#FDBA74', style: 'flame',   desc: '활활 타오르는 불사조 에너지 날개' },
    { id: 'wings_dragon', slot: 'wings', name: '청룡 폭풍 날개',   cost: 65, color: '#0284C7', accent: '#38BDF8', style: 'dragon',  desc: '번개와 바람을 품은 푸른 용의 날개' },
    { id: 'wings_void',   slot: 'wings', name: '은하 성운 날개',   cost: 95, color: '#7C3AED', accent: '#E879F9', style: 'galaxy',  desc: '신비로운 성운이 빛나는 전설 날개' },

    /* 바닥 마법진 (오라) */
    { id: 'aura_rune_gold', slot: 'aura', name: '황금 천자문 진법', cost: 20, color: '#D97706', accent: '#FDE047', style: 'rune',   desc: '天·地·玄·黃 한자가 회전하는 황금 마법진' },
    { id: 'aura_flame',     slot: 'aura', name: '홍염 불꽃 고리',   cost: 30, color: '#EA580C', accent: '#FB923C', style: 'flame',  desc: '발밑에서 불꽃 파동이 일렁이는 오라' },
    { id: 'aura_ice',       slot: 'aura', name: '서리 결정 진법',   cost: 40, color: '#0284C7', accent: '#67E8F9', style: 'ice',    desc: '6각 얼음 결정이 회전하는 빙결 마법진' },
    { id: 'aura_galaxy',    slot: 'aura', name: '성좌 은하 고리',   cost: 70, color: '#4F46E5', accent: '#C4B5FD', style: 'galaxy', desc: '별자리 궤도가 돌아가는 은하 마법진' },

    /* 필살기 이펙트 교체 */
    { id: 'vfx_gold_pillar',   slot: 'vfx', name: '황금 신성 강림',  cost: 25, color: '#D97706', accent: '#FEF08A', vfx: 'pillar',    desc: '하늘에서 황금 빛기둥이 내려오는 필살기' },
    { id: 'vfx_thunder_cyan',  slot: 'vfx', name: '청룡 뇌전 강타',  cost: 35, color: '#0284C7', accent: '#67E8F9', vfx: 'lightning', desc: '푸른 번개가 내리꽂히는 전격 필살기' },
    { id: 'vfx_crimson_slash', slot: 'vfx', name: '홍염 쌍참격',     cost: 40, color: '#DC2626', accent: '#FB7185', vfx: 'slash',     desc: '붉은 검기가 X자로 가르는 이중 참격' },
    { id: 'vfx_galaxy_dash',   slot: 'vfx', name: '은하 초광속 돌진', cost: 60, color: '#7C3AED', accent: '#38BDF8', vfx: 'dash',      desc: '별빛 속도선과 함께 질주하는 돌진기' },

    /* 스테이지 배경 테마 */
    { id: 'bg_cosmos',  slot: 'bg', name: '별빛 우주 성운',   cost: 20, color: '#312E81', accent: '#93C5FD', bgCss: 'radial-gradient(circle at 50% 38%, #4338CA66 0%, #0F1035 54%, #030414 100%)', desc: '깊은 은하수와 반짝이는 별빛 무대' },
    { id: 'bg_volcano', slot: 'bg', name: '화염 용암 신전',   cost: 30, color: '#9A3412', accent: '#FB923C', bgCss: 'radial-gradient(circle at 50% 42%, #EA580C5E 0%, #2A0C08 56%, #0D0404 100%)', desc: '붉은 불티가 솟구치는 화산 신전' },
    { id: 'bg_glacier', slot: 'bg', name: '오로라 빙하 궁전', cost: 35, color: '#0E7490', accent: '#67E8F9', bgCss: 'radial-gradient(circle at 50% 36%, #06B6D455 0%, #072638 56%, #030B14 100%)', desc: '푸른 오로라와 차가운 눈꽃 무대' },
    { id: 'bg_palace',  slot: 'bg', name: '황금 천자 신전',   cost: 55, color: '#B45309', accent: '#FDE047', bgCss: 'radial-gradient(circle at 50% 40%, #F59E0B55 0%, #261806 56%, #0A0703 100%)', desc: '눈부신 황금 후광이 비추는 신전' }
  ];

  function getShopItem(id) {
    if (!id) return null;
    return SHOP_ITEMS.find(x => x.id === id) || null;
  }

  function getStageBgCss(info, cosmetics) {
    const bgItem = getShopItem(cosmetics && cosmetics.bg);
    if (bgItem && bgItem.bgCss) return bgItem.bgCss;
    return `radial-gradient(circle at 50% 44%, ${info.color}42 0%, #0b1120 62%, #050914 100%)`;
  }

  function computeCharProgress(state) {
    const s = state || {};
    const stars = Number(s.stars || 0) + Number(s.starsSpent || 0);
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

  /* Subtle atmospheric ground glow */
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

  /* Procedural Magic Circle / Aura Ring Texture (Hanja Runes / Flame / Ice / Galaxy) */
  function makeAuraTexture(item) {
    const s = 512;
    const c = document.createElement('canvas');
    c.width = s; c.height = s;
    const ctx = c.getContext('2d');
    const cx = s / 2, cy = s / 2;
    const col = item.accent || '#FDE047';
    const base = item.color || '#F59E0B';

    // Soft center glow
    const bg = ctx.createRadialGradient(cx, cy, 30, cx, cy, 240);
    bg.addColorStop(0, base + '44');
    bg.addColorStop(0.65, col + '26');
    bg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, s, s);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.shadowColor = col;
    ctx.shadowBlur = 18;
    ctx.strokeStyle = col;

    // Outer & inner luminous circles
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, 224, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#FFFFFFcc';
    ctx.beginPath(); ctx.arc(0, 0, 210, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = col;
    ctx.beginPath(); ctx.arc(0, 0, 158, 0, Math.PI * 2); ctx.stroke();

    if (item.style === 'rune') {
      const runes = ['天', '地', '玄', '黃', '宇', '宙', '洪', '荒'];
      ctx.font = '900 34px "Noto Serif KR", Georgia, serif';
      ctx.fillStyle = '#FEF9C3';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < runes.length; i++) {
        const a = (i / runes.length) * Math.PI * 2;
        ctx.save();
        ctx.rotate(a);
        ctx.fillText(runes[i], 0, -184);
        ctx.restore();
      }
      // 8-point inner star
      ctx.strokeStyle = col + 'aa';
      ctx.lineWidth = 2.5;
      for (let k = 0; k < 2; k++) {
        ctx.beginPath();
        for (let i = 0; i <= 4; i++) {
          const a = (i / 4) * Math.PI * 2 + (k * Math.PI / 4);
          const x = Math.cos(a) * 150, y = Math.sin(a) * 150;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    } else if (item.style === 'ice') {
      ctx.lineWidth = 3;
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i / 6) * Math.PI * 2);
        ctx.beginPath();
        ctx.moveTo(0, -60); ctx.lineTo(0, -215);
        ctx.moveTo(-22, -165); ctx.lineTo(0, -188); ctx.lineTo(22, -165);
        ctx.moveTo(-16, -125); ctx.lineTo(0, -142); ctx.lineTo(16, -125);
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      for (let i = 0; i <= 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const x = Math.cos(a) * 158, y = Math.sin(a) * 158;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else if (item.style === 'flame') {
      for (let i = 0; i < 16; i++) {
        ctx.save();
        ctx.rotate((i / 16) * Math.PI * 2);
        const fg = ctx.createLinearGradient(0, -155, 0, -238);
        fg.addColorStop(0, '#FFFFFFcc');
        fg.addColorStop(0.5, col);
        fg.addColorStop(1, 'rgba(255,80,0,0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.moveTo(-14, -156);
        ctx.quadraticCurveTo(0, -242, 14, -156);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    } else {
      // Galaxy constellation ring
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const r = i % 2 === 0 ? 186 : 132;
        const x = Math.cos(a) * r, y = Math.sin(a) * r;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(x, y, i % 2 === 0 ? 5.5 : 3.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.setLineDash([8, 10]);
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 0, 186, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  /* Procedural Luminous Half-Wing Texture (mirrored left & right in 3D!) */
  function makeWingTexture(item) {
    const w = 320, h = 512;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    const col = item.accent || '#FEF08A';
    const base = item.color || '#F59E0B';

    ctx.save();
    ctx.shadowColor = col;
    ctx.shadowBlur = 22;

    const plumes = item.style === 'dragon' ? 6 : 8;
    for (let i = 0; i < plumes; i++) {
      const t = i / (plumes - 1);
      const startY = 170 + t * 145;
      const tipX = 295 - t * 125 + Math.sin(t * Math.PI) * 32;
      const tipY = 38 + t * 340;
      const ctrlX = tipX * 0.55;
      const ctrlY = startY - 68 + t * 48;
      const thick = (1 - t * 0.45) * 32;

      const grad = ctx.createLinearGradient(12, startY, tipX, tipY);
      grad.addColorStop(0.0, 'rgba(255,255,255,0.95)');
      grad.addColorStop(0.35, col + 'ee');
      grad.addColorStop(0.8, base + 'bb');
      grad.addColorStop(1.0, base + '00');
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(12, startY - thick * 0.35);
      ctx.quadraticCurveTo(ctrlX, ctrlY - thick * 0.55, tipX, tipY);
      ctx.quadraticCurveTo(ctrlX, ctrlY + thick * 0.65, 12, startY + thick * 0.45);
      ctx.closePath();
      ctx.fill();
    }

    // Bright inner bone/arc highlight
    ctx.strokeStyle = '#FFFFFFdd';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(10, 210);
    ctx.quadraticCurveTo(130, 88, 280, 56);
    ctx.stroke();
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  /* Procedural Glowing Companion Spirit Sprite Texture */
  function makePetTexture(item) {
    const s = 256;
    const c = document.createElement('canvas');
    c.width = s; c.height = s;
    const ctx = c.getContext('2d');
    const cx = s / 2, cy = s / 2;
    const col = item.accent || '#FEF08A';
    const base = item.color || '#F59E0B';

    const g = ctx.createRadialGradient(cx, cy, 8, cx, cy, 118);
    g.addColorStop(0, '#FFFFFF');
    g.addColorStop(0.25, col + 'ee');
    g.addColorStop(0.58, base + '66');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.shadowColor = col;
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#FFFFFF';

    if (item.style === 'star') {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 52 : 22;
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        const x = Math.cos(a) * r, y = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    } else if (item.style === 'flame') {
      ctx.beginPath();
      ctx.moveTo(0, -64);
      ctx.quadraticCurveTo(44, -8, 30, 34);
      ctx.quadraticCurveTo(0, 56, -30, 34);
      ctx.quadraticCurveTo(-44, -8, 0, -64);
      ctx.fill();
    } else if (item.style === 'water') {
      ctx.beginPath();
      ctx.moveTo(0, -58);
      ctx.bezierCurveTo(42, 4, 42, 46, 0, 52);
      ctx.bezierCurveTo(-42, 46, -42, 4, 0, -58);
      ctx.fill();
    } else {
      // Dragon pearl orb + ring
      ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(0, 0, 58, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();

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
  let _mountSeq = 0;

  function dispose() {
    _mountSeq++;
    if (!_inst) return;
    cancelAnimationFrame(_inst.raf);
    if (_inst.resizeObs) _inst.resizeObs.disconnect();
    if (_inst.cleanupEvents) _inst.cleanupEvents();
    if (_inst.renderer) _inst.renderer.dispose();
    _inst = null;
  }

  function buildStage(scene, level, cosmetics = {}) {
    const info = CHAR_LEVELS[level - 1] || CHAR_LEVELS[0];
    const auraItem = getShopItem(cosmetics && cosmetics.aura);
    const wingsItem = getShopItem(cosmetics && cosmetics.wings);
    const petItem = getShopItem(cosmetics && cosmetics.pet);
    const vfxItem = getShopItem(cosmetics && cosmetics.vfx);
    const bgItem = getShopItem(cosmetics && cosmetics.bg);

    const activeVfx = (vfxItem && vfxItem.vfx) || info.vfx;
    const activeAccent = (vfxItem && vfxItem.accent) || info.accent;
    const particleAccent = (bgItem && bgItem.accent) || activeAccent;

    const root = new THREE.Group();
    scene.add(root);

    // 1) Soft atmospheric floor spotlight
    const floorGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 4.6),
      new THREE.MeshBasicMaterial({ map: makeFloorGlowTexture((auraItem && auraItem.accent) || activeAccent), transparent: true, opacity: 0.65, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    floorGlow.rotation.x = -Math.PI / 2 + 0.14;
    floorGlow.position.set(0, -1.55, -0.2);
    root.add(floorGlow);

    // 1b) Equipped Procedural Magic Circle / Aura
    let auraMesh = null;
    if (auraItem) {
      auraMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(4.2, 4.2),
        new THREE.MeshBasicMaterial({ map: makeAuraTexture(auraItem), transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
      );
      auraMesh.rotation.x = -Math.PI / 2 + 0.24;
      auraMesh.position.set(0, -1.36, -0.14);
      root.add(auraMesh);
    }

    // 1c) Equipped Procedural Luminous Twin Wings (hinged behind character!)
    let wingLeft = null, wingRight = null;
    if (wingsItem) {
      const wingTex = makeWingTexture(wingsItem);
      const wingMat = new THREE.MeshBasicMaterial({ map: wingTex, transparent: true, opacity: 0.92, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      const rightGeo = new THREE.PlaneGeometry(2.15, 3.15);
      rightGeo.translate(1.05, 0.28, 0);
      wingRight = new THREE.Mesh(rightGeo, wingMat);
      wingRight.position.set(0.08, 0.08, -0.34);
      root.add(wingRight);

      const leftGeo = new THREE.PlaneGeometry(2.15, 3.15);
      leftGeo.scale(-1, 1, 1);
      leftGeo.translate(-1.05, 0.28, 0);
      wingLeft = new THREE.Mesh(leftGeo, wingMat);
      wingLeft.position.set(-0.08, 0.08, -0.34);
      root.add(wingLeft);
    }

    // 2) Live2D Deformable Transparent Character Mesh (56x56 subdivided 3D mesh)
    const charUniforms = {
      uMap: { value: loadCharTexture(level) },
      uTime: { value: 0 },
      uWingStrength: { value: info.wings },
      uEyeY: { value: info.eyeY },
      uBlink: { value: 0 },
      uEnergy: { value: 0 },
      uGlowColor: { value: new THREE.Color(activeAccent) }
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

    // 2b) Equipped Procedural 3D Orbiting Companion Pet(s)
    let petPrimary = null, petSecondary = null;
    if (petItem) {
      const petTex = makePetTexture(petItem);
      const mkPet = (sz) => new THREE.Mesh(
        new THREE.PlaneGeometry(sz, sz),
        new THREE.MeshBasicMaterial({ map: petTex, transparent: true, opacity: 0.96, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
      );
      petPrimary = mkPet(0.92);
      root.add(petPrimary);
      if (petItem.style === 'dragon') {
        petSecondary = mkPet(0.76);
        root.add(petSecondary);
      }
    }

    // 3) Archetype-Specific Dynamic VFX Meshes
    const mkFxPlane = (tex, w, h, z) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
      );
      m.position.set(0, 0.08, z);
      root.add(m);
      return m;
    };

    const slashTex = makeSlashTexture(activeAccent);
    const slash1 = mkFxPlane(slashTex, 5.4, 2.7, 0.85);
    const slash2 = mkFxPlane(slashTex, 5.4, 2.7, 0.92);
    const bolt1 = mkFxPlane(makeLightningTexture(activeAccent), 2.2, 5.4, 0.78);
    const pillar = mkFxPlane(makePillarTexture(activeAccent), 2.6, 5.6, -0.35);
    const speedLines = mkFxPlane(makeSpeedLinesTexture(activeAccent), 6.2, 3.2, 0.65);

    // 4) Ambient + Burst Elemental Sparks
    const pCount = (bgItem ? 110 : 0) + (level >= 25 ? 120 : level >= 15 ? 80 : 48);
    const pos = new Float32Array(pCount * 3);
    const vel = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.6 + Math.random() * 2.2;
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
      color: new THREE.Color(particleAccent),
      size: level >= 20 || bgItem ? 0.088 : 0.065,
      transparent: true, opacity: 0.82, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(pGeo, pMat);
    root.add(particles);

    return { root, info, activeVfx, activeAccent, floorGlow, auraMesh, wingLeft, wingRight, petPrimary, petSecondary, charMesh, charUniforms, slash1, slash2, bolt1, pillar, speedLines, particles, vel };
  }

  async function mount(containerId, level = 1, opts = {}) {
    const el = document.getElementById(containerId);
    if (!el) return;
    dispose();
    const mySeq = _mountSeq;
    const isHome = !!opts.homeStage;
    const isSilent = !!opts.silent;
    const allowTapSkill = !!opts.tapSkill;
    const cosmetics = opts.cosmetics ? { ...opts.cosmetics } : {};

    const info = CHAR_LEVELS[level - 1] || CHAR_LEVELS[0];
    const vfxOverride = getShopItem(cosmetics.vfx);
    const flashAccent = (vfxOverride && vfxOverride.accent) || info.accent;
    el.innerHTML = `
      <div class="relative w-full h-full overflow-hidden select-none"
        style="background: ${getStageBgCss(info, cosmetics)};">
        <div class="c3d-canvas-wrap absolute inset-0"></div>
        <div class="c3d-flash absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-200"
          style="background: radial-gradient(circle at 50% 50%, ${flashAccent}99 0%, transparent 65%); mix-blend-mode: screen;"></div>
      </div>
    `;

    const ok = await ensureThree();
    if (mySeq !== _mountSeq) return;
    if (!ok) {
      el.innerHTML = `<div class="w-full h-full flex items-center justify-center p-4"><img src="./chars/lv${level}.webp?v=2.9.0" class="max-h-full max-w-full object-contain" alt="Lv.${level}"/></div>`;
      return;
    }

    const wrap = el.querySelector('.c3d-canvas-wrap');
    if (!wrap) return;
    const w = Math.max(220, el.clientWidth || 340);
    const h = Math.max(220, el.clientHeight || 380);

    const calcBaseDist = (cw, ch) => {
      if (!isHome) return 5.35;
      const aspect = cw / Math.max(1, ch);
      if (aspect < 1.15) return Math.min(6.35, 5.45 + (1.15 - aspect) * 2.1);
      return 5.15;
    };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.set(0, 0.12, calcBaseDist(w, h));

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

    const stage = buildStage(scene, level, cosmetics);

    const state = {
      el, level, cosmetics, scene, camera, renderer, stage,
      isHome,
      baseDist: calcBaseDist(w, h),
      yaw: 0, targetYaw: 0,
      pitch: 0, targetPitch: 0,
      zoom: 1, targetZoom: 1,
      introTimer: isHome ? 0.62 : 0.92,
      skillTimer: 0,
      nextBlinkAt: 2.2,
      blinkProg: 0,
      dragging: false, downX: 0, downY: 0, downAt: 0, movedDist: 0, lastX: 0, lastY: 0, pinchDist: 0,
      raf: null, resizeObs: null, cleanupEvents: null,
      t0: performance.now()
    };
    _inst = state;

    if (!isSilent) playVfxSFX(stage.activeVfx, false);
    const flashEl = el.querySelector('.c3d-flash');
    if (flashEl && !isHome) {
      flashEl.style.opacity = '0.55';
      setTimeout(() => { if (flashEl) flashEl.style.opacity = '0'; }, 180);
    }

    const onPointerDown = (e) => {
      if (e.target.closest && e.target.closest('button')) return;
      state.dragging = true;
      state.downX = e.clientX;
      state.downY = e.clientY;
      state.downAt = performance.now();
      state.movedDist = 0;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!state.dragging) return;
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.movedDist += Math.hypot(dx, dy);
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.targetYaw = Math.max(-0.68, Math.min(0.68, state.targetYaw + dx * 0.008));
      state.targetPitch = Math.max(-0.36, Math.min(0.36, state.targetPitch + dy * 0.006));
    };
    const onPointerUp = () => {
      if (state.dragging && allowTapSkill && state.movedDist < 8 && (performance.now() - state.downAt) < 280) {
        triggerSkill();
      }
      state.dragging = false;
    };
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
    if (!isHome) {
      el.addEventListener('wheel', onWheel, { passive: false });
      el.addEventListener('touchstart', onTouchStart, { passive: true });
      el.addEventListener('touchmove', onTouchMove, { passive: false });
    }
    state.cleanupEvents = () => {
      el.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      if (!isHome) {
        el.removeEventListener('wheel', onWheel);
        el.removeEventListener('touchstart', onTouchStart);
        el.removeEventListener('touchmove', onTouchMove);
      }
    };

    state.resizeObs = new ResizeObserver(() => {
      if (_inst !== state || !el.clientWidth || !el.clientHeight) return;
      state.baseDist = calcBaseDist(el.clientWidth, el.clientHeight);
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
      const vfx = st.activeVfx || st.info.vfx;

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

      // Floor glow pulse & Equipped procedural cosmetics animation
      st.floorGlow.material.opacity = 0.52 + Math.sin(t * 2.4) * 0.12 + energy * 0.25;
      if (st.auraMesh) {
        st.auraMesh.rotation.z = t * (0.45 + energy * 1.1);
        st.auraMesh.material.opacity = 0.78 + Math.sin(t * 3.0) * 0.14 + energy * 0.18;
      }
      if (st.wingLeft && st.wingRight) {
        const flapSpd = 2.6 + energy * 4.5;
        const flapAngle = 0.28 + Math.sin(t * flapSpd) * (0.24 + energy * 0.16);
        const wingY = 0.08 + Math.sin(t * 2.1) * hoverAmp + charYOff;
        st.wingRight.rotation.y = -flapAngle;
        st.wingLeft.rotation.y = flapAngle;
        st.wingRight.position.y = wingY;
        st.wingLeft.position.y = wingY;
        st.wingRight.position.x = 0.08 + charX;
        st.wingLeft.position.x = -0.08 + charX;
      }
      if (st.petPrimary) {
        const a1 = t * 1.45;
        st.petPrimary.position.set(
          Math.cos(a1) * 1.52 + charX,
          0.42 + Math.sin(t * 2.7) * 0.24 + charYOff,
          Math.sin(a1) * 0.72 + 0.18
        );
        const ps = 0.92 + Math.sin(t * 4.2) * 0.1 + energy * 0.22;
        st.petPrimary.scale.setScalar(ps);
      }
      if (st.petSecondary) {
        const a2 = -t * 1.75 + Math.PI;
        st.petSecondary.position.set(
          Math.cos(a2) * 1.38 + charX,
          -0.24 + Math.cos(t * 2.3) * 0.22 + charYOff,
          Math.sin(a2) * 0.68 + 0.15
        );
        st.petSecondary.scale.setScalar(0.88 + Math.cos(t * 4.6) * 0.1 + energy * 0.2);
      }

      // Elemental particles
      const arr = st.particles.geometry.attributes.position.array;
      const spd = energy > 0.2 ? 2.5 : (state.level >= 20 ? 0.75 : 0.42);
      for (let i = 0; i < arr.length; i += 3) {
        arr[i + 1] += dt * st.vel[i + 1] * spd;
        if (arr[i + 1] > 2.2) arr[i + 1] = -1.6;
      }
      st.particles.geometry.attributes.position.needsUpdate = true;
      st.particles.rotation.y = t * 0.18;

      const dist = (state.baseDist || 5.35) / Math.max(0.75, state.zoom * 0.85 + 0.15);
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
      stageRoot.style.background = getStageBgCss(info, _inst.cosmetics);
    }
    if (_inst.scene && _inst.stage) {
      _inst.scene.remove(_inst.stage.root);
      _inst.stage = buildStage(_inst.scene, level, _inst.cosmetics);
    }
    const flash = _inst.el.querySelector('.c3d-flash');
    if (flash) {
      flash.style.background = `radial-gradient(circle at 50% 50%, ${_inst.stage.activeAccent}99 0%, transparent 65%)`;
      flash.style.opacity = '0.6';
      setTimeout(() => { if (flash) flash.style.opacity = '0'; }, 200);
    }
    _inst.introTimer = 0.92;
    _inst.skillTimer = 0;
    playVfxSFX(_inst.stage.activeVfx, false);
  }

  function setCosmetics(cosmetics = {}, playSkill = false) {
    if (!_inst) return;
    _inst.cosmetics = { ...cosmetics };
    const info = CHAR_LEVELS[_inst.level - 1] || CHAR_LEVELS[0];
    const stageRoot = _inst.el.firstElementChild;
    if (stageRoot) {
      stageRoot.style.background = getStageBgCss(info, _inst.cosmetics);
    }
    if (_inst.scene && _inst.stage) {
      _inst.scene.remove(_inst.stage.root);
      _inst.stage = buildStage(_inst.scene, _inst.level, _inst.cosmetics);
    }
    const flash = _inst.el.querySelector('.c3d-flash');
    if (flash) {
      flash.style.background = `radial-gradient(circle at 50% 50%, ${_inst.stage.activeAccent}99 0%, transparent 65%)`;
    }
    if (playSkill) {
      triggerSkill();
    }
  }

  function triggerSkill() {
    if (!_inst) return;
    const vfx = (_inst.stage && _inst.stage.activeVfx) || (CHAR_LEVELS[_inst.level - 1] || CHAR_LEVELS[0]).vfx;
    _inst.skillTimer = 1.05;
    _inst.introTimer = 0;
    playVfxSFX(vfx, true);
    const flash = _inst.el.querySelector('.c3d-flash');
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
    SHOP_SLOTS,
    SHOP_ITEMS,
    getShopItem,
    getStageBgCss,
    computeProgress: computeCharProgress,
    mount,
    setLevel,
    setCosmetics,
    triggerSkill,
    resetCamera,
    dispose
  };
})();
