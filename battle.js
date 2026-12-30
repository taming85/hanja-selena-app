/* ============================================================
   VOICE HANJA BATTLE ("음성 한자 배틀" — 무한 릴레이 & 보스 배틀)
   Built-in 14-Attribute Counter Engine + Continuous Voice Loop
   ============================================================ */

const BATTLE_TYPES = {
  attack:  { label: '공격',     color: '#EF4444', bg: 'from-rose-500 to-red-600',      chip: 'bg-rose-100 text-rose-800 border-rose-300',      glyph: '攻' },
  defense: { label: '방어',     color: '#3B82F6', bg: 'from-blue-500 to-indigo-600',   chip: 'bg-blue-100 text-blue-800 border-blue-300',      glyph: '防' },
  pierce:  { label: '충격·관통', color: '#F97316', bg: 'from-orange-500 to-amber-600',  chip: 'bg-orange-100 text-orange-800 border-orange-300', glyph: '衝' },
  destroy: { label: '파괴',     color: '#DC2626', bg: 'from-red-600 to-rose-800',      chip: 'bg-red-100 text-red-900 border-red-300',         glyph: '破' },
  fire:    { label: '화염',     color: '#EA580C', bg: 'from-orange-500 to-red-600',    chip: 'bg-amber-100 text-amber-900 border-amber-300',   glyph: '火' },
  water:   { label: '수·빙',    color: '#0284C7', bg: 'from-sky-500 to-cyan-600',      chip: 'bg-sky-100 text-sky-900 border-sky-300',         glyph: '水' },
  thunder: { label: '번개',     color: '#EAB308', bg: 'from-amber-400 to-yellow-600',  chip: 'bg-yellow-100 text-yellow-900 border-yellow-300', glyph: '雷' },
  wind:    { label: '바람',     color: '#10B981', bg: 'from-emerald-500 to-teal-600',  chip: 'bg-emerald-100 text-emerald-900 border-emerald-300', glyph: '風' },
  earth:   { label: '대지·강철', color: '#78716C', bg: 'from-stone-500 to-slate-700',   chip: 'bg-stone-200 text-stone-800 border-stone-400',   glyph: '山' },
  light:   { label: '빛',       color: '#F59E0B', bg: 'from-yellow-400 to-amber-500',  chip: 'bg-amber-100 text-amber-800 border-amber-300',   glyph: '光' },
  dark:    { label: '어둠',     color: '#4F46E5', bg: 'from-indigo-700 to-slate-900',  chip: 'bg-indigo-100 text-indigo-900 border-indigo-300', glyph: '暗' },
  control: { label: '봉인·속박', color: '#7C3AED', bg: 'from-violet-600 to-purple-800', chip: 'bg-violet-100 text-violet-900 border-violet-300', glyph: '封' },
  evade:   { label: '회피·반사', color: '#06B6D4', bg: 'from-cyan-500 to-teal-700',     chip: 'bg-cyan-100 text-cyan-900 border-cyan-300',      glyph: '鏡' },
  heal:    { label: '회복·각성', color: '#16A34A', bg: 'from-green-500 to-emerald-700', chip: 'bg-green-100 text-green-900 border-green-300',   glyph: '生' }
};

/* Ordered counter graph: key = incoming move type, value = ordered best counter types */
const BATTLE_COUNTERS = {
  attack:  ['defense', 'evade', 'pierce'],
  defense: ['pierce', 'destroy', 'control'],
  pierce:  ['destroy', 'evade', 'defense'],
  destroy: ['heal', 'evade', 'control'],
  fire:    ['water', 'earth', 'defense'],
  water:   ['thunder', 'earth', 'fire'],
  thunder: ['earth', 'evade', 'control'],
  wind:    ['earth', 'fire', 'control'],
  earth:   ['destroy', 'pierce', 'wind'],
  light:   ['dark', 'evade', 'defense'],
  dark:    ['light', 'destroy', 'heal'],
  control: ['destroy', 'heal', 'evade'],
  evade:   ['control', 'pierce', 'light'],
  heal:    ['control', 'destroy', 'attack']
};

const BATTLE_BOSSES = [
  {
    id: 'dragon',
    name: '청룡 수호자',
    title: '입문 · 8~6급 중심',
    hp: 80,
    reward: 25,
    grades: [8, 7, 6],
    accent: 'from-sky-600 to-indigo-700',
    glyph: '龍',
    intro: '청룡 수호자 등장! 어떤 한자로 덤벼올지 보여줘!',
    winLine: '크윽, 대단한 한자 실력이군! 네 승리다!',
    loseLine: '아쉽군! 한자를 조금 더 익히고 다시 도전해 봐!'
  },
  {
    id: 'tiger',
    name: '백호 검객',
    title: '추천 · 5급 목표 집중',
    hp: 100,
    reward: 40,
    grades: [6, 5, 4],
    accent: 'from-amber-600 to-rose-700',
    glyph: '虎',
    intro: '백호 검객이 상대한다! 5급 한자로 승부를 내보자!',
    winLine: '완벽한 반격이었다! 너를 5급 한자 고수로 인정한다!',
    loseLine: '내 검을 막아내려면 상성을 잘 노려야 해! 다시 붙자!'
  },
  {
    id: 'demon',
    name: '흑암 마왕',
    title: '고급 · 5~2급 실전',
    hp: 130,
    reward: 60,
    grades: [5, 4, 3, 2],
    accent: 'from-violet-700 to-slate-900',
    glyph: '魔',
    intro: '흑암 마왕의 영역에 온 걸 환영한다! 최강의 한자를 외쳐보아라!',
    winLine: '이럴 수가! 내 어둠을 한자로 깨뜨리다니, 네가 최강이다!',
    loseLine: '후후, 아직 부족하다! 더 강력한 한자로 다시 도전해라!'
  }
];

/* Curated Battle Lexicon (~130 rich Hanja & Hanja-words across 14 battle types) */
const BATTLE_LEXICON = [
  // === 1. ATTACK (공격) ===
  { id: 'b-atk-1', hanja: '攻', word: '공격', hunEum: '칠 공', grade: 4, type: 'attack', power: 2,
    aliases: ['공격', '칠공', '공격해', '맹공', '총공격', '선공', '기습공격'],
    aiLine: '빈틈이 보인다! 칠 공! 정면 공격이다!' },
  { id: 'b-atk-2', hanja: '擊', word: '타격', hunEum: '칠 격', grade: 4, type: 'attack', power: 2,
    aliases: ['타격', '칠격', '일격', '강타', '연타', '반격', '직격', '공격타'],
    aiLine: '놓치지 않는다! 칠 격! 번개 같은 일격!' },
  { id: 'b-atk-3', hanja: '斬', word: '참격', hunEum: '벨 참', grade: 2, type: 'attack', power: 3,
    aliases: ['참격', '벨참', '베기', '칼베기', '일도양단', '참수'],
    aiLine: '벨 참! 날카로운 참격으로 베어버린다!' },
  { id: 'b-atk-4', hanja: '劍', word: '검격', hunEum: '칼 검', grade: 3, type: 'attack', power: 2,
    aliases: ['칼검', '검', '검격', '검술', '칼', '대검', '성검', '마검', '검기'],
    aiLine: '칼 검! 빛나는 검기로 맞선다!' },
  { id: 'b-atk-5', hanja: '矢', word: '화살', hunEum: '화살 시', grade: 3, type: 'attack', power: 1,
    aliases: ['화살', '화살시', '활', '활쏘기', '사격', '화살비', '궁술'],
    aiLine: '화살 시! 빗발치는 화살 공격을 받아라!' },
  { id: 'b-atk-6', hanja: '槍', word: '창', hunEum: '창 창', grade: 3, type: 'attack', power: 2,
    aliases: ['창', '창창', '찌르기', '투창', '창술', '돌격창'],
    aiLine: '창 창! 날카로운 창끝으로 찔러 들어간다!' },
  { id: 'b-atk-7', hanja: '拳', word: '주먹', hunEum: '주먹 권', grade: 3, type: 'attack', power: 2,
    aliases: ['주먹', '주먹권', '펀치', '철권', '정권', '권법', '발차기', '태권도'],
    aiLine: '주먹 권! 묵직한 철권 일격이다!' },
  { id: 'b-atk-8', hanja: '戰', word: '돌격', hunEum: '싸울 전', grade: 5, type: 'attack', power: 2,
    aliases: ['싸울전', '돌격', '전투', '도전', '결전', '교전', '난전'],
    aiLine: '싸울 전! 물러서지 않고 정면 돌격이다!' },
  { id: 'b-atk-9', hanja: '刺', word: '기습', hunEum: '찌를 자', grade: 3, type: 'attack', power: 2,
    aliases: ['찌를자', '기습', '찌르기', '급습', '암습'],
    aiLine: '찌를 자! 허를 찌르는 기습 공격!' },
  { id: 'b-atk-10', hanja: '射', word: '발사', hunEum: '쏠 사', grade: 4, type: 'attack', power: 2,
    aliases: ['쏠사', '발사', '사격', '연사', '난사', '투척'],
    aiLine: '쏠 사! 연달아 쏘아 올린다!' },

  // === 2. DEFENSE (방어) ===
  { id: 'b-def-1', hanja: '防', word: '방어', hunEum: '막을 방', grade: 5, type: 'defense', power: 2,
    aliases: ['방어', '막을방', '마글방', '방어막', '방어벽', '철벽방어', '방위', '예방', '차단', '막기', '막아'],
    aiLine: '막을 방! 철벽 방어로 완벽하게 막아낸다!' },
  { id: 'b-def-2', hanja: '守', word: '수비', hunEum: '지킬 수', grade: 5, type: 'defense', power: 2,
    aliases: ['지킬수', '수비', '수호', '방수', '엄호', '사수', '지키기'],
    aiLine: '지킬 수! 빈틈없는 수호로 막아낸다!' },
  { id: 'b-def-3', hanja: '盾', word: '방패', hunEum: '방패 순', grade: 2, type: 'defense', power: 3,
    aliases: ['방패', '방패순', '쉴드', '실드', '철방패', '황금방패', '무적방패'],
    aiLine: '방패 순! 단단한 황금 방패로 튕겨낸다!' },
  { id: 'b-def-4', hanja: '壁', word: '철벽', hunEum: '벽 벽', grade: 4, type: 'defense', power: 2,
    aliases: ['벽벽', '철벽', '장벽', '성벽', '방벽', '결계', '보호막', '배리어'],
    aiLine: '벽 벽! 거대한 철벽 장벽을 세워 막아낸다!' },
  { id: 'b-def-5', hanja: '護', word: '보호', hunEum: '도울 호', grade: 5, type: 'defense', power: 2,
    aliases: ['도울호', '보호', '수호', '가호', '호위', '방호'],
    aiLine: '도울 호! 강력한 보호 결계를 펼친다!' },
  { id: 'b-def-6', hanja: '甲', word: '갑옷', hunEum: '갑옷 갑', grade: 4, type: 'defense', power: 2,
    aliases: ['갑옷', '갑옷갑', '장갑', '철갑', '아머', '중장갑'],
    aiLine: '갑옷 갑! 강철 갑옷으로 충격을 버텨낸다!' },
  { id: 'b-def-7', hanja: '固', word: '견고', hunEum: '굳을 고', grade: 5, type: 'defense', power: 2,
    aliases: ['굳을고', '견고', '공고', '단단', '튼튼', '요새', '성채'],
    aiLine: '굳을 고! 바위처럼 굳건하게 버텨낸다!' },
  { id: 'b-def-8', hanja: '遮', word: '차단', hunEum: '가릴 차', grade: 2, type: 'defense', power: 2,
    aliases: ['가릴차', '차단', '저지', '봉쇄', '막아내기'],
    aiLine: '가릴 차! 모든 공격을 완전히 차단한다!' },

  // === 3. PIERCE / SHOCKWAVE (충격·관통) ===
  { id: 'b-prc-1', hanja: '衝', word: '충격파', hunEum: '부딪힐 충', grade: 4, type: 'pierce', power: 3,
    aliases: ['충격파', '충격', '부딪힐충', '충돌', '충겨파', '쇼크웨이브', '파동포'],
    aiLine: '부딪힐 충! 거대한 충격파로 방어막을 밀어버린다!' },
  { id: 'b-prc-2', hanja: '貫', word: '관통', hunEum: '꿸 관', grade: 4, type: 'pierce', power: 3,
    aliases: ['관통', '꿸관', '뚫을관', '뚫기', '꿰뚫기', '관통탄', '돌파'],
    aiLine: '꿸 관! 어떤 방패도 꿰뚫는 관통 일격이다!' },
  { id: 'b-prc-3', hanja: '震', word: '진동', hunEum: '우레 진', grade: 4, type: 'pierce', power: 2,
    aliases: ['진동', '우레진', '지진', '진동파', '충격진동', '대지진', '흔들기'],
    aiLine: '우레 진! 땅을 뒤흔드는 진동파로 균형을 무너뜨린다!' },
  { id: 'b-prc-4', hanja: '波', word: '파동', hunEum: '물결 파', grade: 5, type: 'pierce', power: 2,
    aliases: ['파동', '물결파', '음파', '초음파', '에너지파', '기공파', '열파'],
    aiLine: '물결 파! 끝없이 밀려오는 초음파 파동이다!' },
  { id: 'b-prc-5', hanja: '突', word: '돌파', hunEum: '부딪힐 돌', grade: 4, type: 'pierce', power: 2,
    aliases: ['돌파', '부딪힐돌', '돌진', '정면돌파', '충돌', '돌격파'],
    aiLine: '부딪힐 돌! 정면 돌파로 방어선을 뚫고 들어간다!' },
  { id: 'b-prc-6', hanja: '砲', word: '포격', hunEum: '대포 포', grade: 3, type: 'pierce', power: 3,
    aliases: ['포격', '대포포', '대포', '폭탄', '포탄', '미사일', '레이저', '빔', '광선포'],
    aiLine: '대포 포! 초강력 포격으로 방어를 날려버린다!' },
  { id: 'b-prc-7', hanja: '壓', word: '압력', hunEum: '누를 압', grade: 4, type: 'pierce', power: 2,
    aliases: ['압력', '누를압', '압축', '압도', '중압', '기압'],
    aiLine: '누를 압! 엄청난 압력으로 눌러버린다!' },

  // === 4. DESTROY (파괴) ===
  { id: 'b-dst-1', hanja: '破', word: '파괴', hunEum: '깨뜨릴 파', grade: 5, type: 'destroy', power: 3,
    aliases: ['파괴', '깨뜨릴파', '깨트릴파', '격파', '폭파', '파쇄', '부수기', '박살', '깨뜨리기', '산산조각'],
    aiLine: '깨뜨릴 파! 네 기술을 산산조각 파괴해 버린다!' },
  { id: 'b-dst-2', hanja: '碎', word: '분쇄', hunEum: '부술 쇄', grade: 2, type: 'destroy', power: 3,
    aliases: ['분쇄', '부술쇄', '부술세', '파쇄', '가루', '완전분쇄'],
    aiLine: '부술 쇄! 가루가 되도록 완전히 분쇄한다!' },
  { id: 'b-dst-3', hanja: '滅', word: '소멸', hunEum: '멸할 멸', grade: 4, type: 'destroy', power: 3,
    aliases: ['소멸', '멸할멸', '멸망', '파멸', '전멸', '박멸', '섬멸', '없애기', '삭제'],
    aiLine: '멸할 멸! 흔적도 없이 소멸시켜 주마!' },
  { id: 'b-dst-4', hanja: '斷', word: '절단', hunEum: '끊을 단', grade: 5, type: 'destroy', power: 2,
    aliases: ['절단', '끊을단', '차단', '양단', '끊기', '잘라내기'],
    aiLine: '끊을 단! 기세의 맥을 단번에 절단한다!' },
  { id: 'b-dst-5', hanja: '爆', word: '폭발', hunEum: '터질 폭', grade: 4, type: 'destroy', power: 3,
    aliases: ['폭발', '터질폭', '대폭발', '폭파', '기폭', '빅뱅', '터뜨리기'],
    aiLine: '터질 폭! 모든 걸 날려버리는 대폭발이다!' },
  { id: 'b-dst-6', hanja: '崩', word: '붕괴', hunEum: '무너질 붕', grade: 3, type: 'destroy', power: 2,
    aliases: ['붕괴', '무너질붕', '무너뜨리기', '산사태', '완전붕괴'],
    aiLine: '무너질 붕! 중심을 무너뜨려 붕괴시킨다!' },
  { id: 'b-dst-7', hanja: '解', word: '해제', hunEum: '풀 해', grade: 5, type: 'destroy', power: 2,
    aliases: ['해제', '풀해', '해체', '분해', '봉인해제', '해결', '풀기'],
    aiLine: '풀 해! 네 술법과 봉인을 말끔히 해제한다!' },

  // === 5. FIRE (화염) ===
  { id: 'b-fir-1', hanja: '火', word: '불', hunEum: '불 화', grade: 8, type: 'fire', power: 2,
    aliases: ['불', '불화', '불꽃', '화구', '파이어', '파이어볼', '화염구', '불덩이', '불기둥'],
    aiLine: '불 화! 타오르는 거대한 불기둥이다!' },
  { id: 'b-fir-2', hanja: '炎', word: '화염', hunEum: '불꽃 염', grade: 3, type: 'fire', power: 3,
    aliases: ['화염', '불꽃염', '폭염', '홍염', '화염방사', '화염폭풍', '불바다'],
    aiLine: '불꽃 염! 모든 걸 태우는 맹렬한 화염이다!' },
  { id: 'b-fir-3', hanja: '熱', word: '열기', hunEum: '더울 열', grade: 6, type: 'fire', power: 2,
    aliases: ['열기', '더울열', '고열', '열파', '작열', '용암', '마그마', '화산'],
    aiLine: '더울 열! 녹여버릴 듯한 뜨거운 열기다!' },
  { id: 'b-fir-4', hanja: '燒', word: '소각', hunEum: '사를 소', grade: 3, type: 'fire', power: 2,
    aliases: ['소각', '사를소', '연소', '태우기', '불태우기'],
    aiLine: '사를 소! 남김없이 모두 태워버린다!' },
  { id: 'b-fir-5', hanja: '陽', word: '태양', hunEum: '볕 양', grade: 6, type: 'fire', power: 3,
    aliases: ['태양', '볕양', '태양열', '태양광', '햇빛', '플레어'],
    aiLine: '볕 양! 태양의 불꽃으로 태워버린다!' },

  // === 6. WATER / ICE (수·빙) ===
  { id: 'b-wat-1', hanja: '水', word: '물', hunEum: '물 수', grade: 8, type: 'water', power: 2,
    aliases: ['물', '물수', '물대포', '물기둥', '홍수', '소화', '물폭탄', '워터'],
    aiLine: '물 수! 거대한 물기둥으로 불길을 꺼주마!' },
  { id: 'b-wat-2', hanja: '氷', word: '얼음', hunEum: '얼음 빙', grade: 6, type: 'water', power: 2,
    aliases: ['얼음', '얼음빙', '빙결', '빙하', '빙벽', '얼음창', '아이스', '냉동'],
    aiLine: '얼음 빙! 차가운 얼음으로 꽁꽁 얼려버린다!' },
  { id: 'b-wat-3', hanja: '凍', word: '동결', hunEum: '얼 동', grade: 4, type: 'water', power: 3,
    aliases: ['동결', '얼동', '냉기', '절대영도', '얼리기', '급속냉동'],
    aiLine: '얼 동! 움직이지 못하게 완전히 동결시킨다!' },
  { id: 'b-wat-4', hanja: '海', word: '해일', hunEum: '바다 해', grade: 7, type: 'water', power: 3,
    aliases: ['바다해', '해일', '쓰나미', '파도', '대해일', '바다', '폭포'],
    aiLine: '바다 해! 집채만 한 해일로 쓸어버린다!' },
  { id: 'b-wat-5', hanja: '雪', word: '눈보라', hunEum: '눈 설', grade: 6, type: 'water', power: 2,
    aliases: ['눈설', '눈보라', '폭설', '블리자드', '눈사태', '서리'],
    aiLine: '눈 설! 앞이 보이지 않는 눈보라를 부른다!' },
  { id: 'b-wat-6', hanja: '雨', word: '폭우', hunEum: '비 우', grade: 7, type: 'water', power: 2,
    aliases: ['비우', '폭우', '소나기', '장대비', '빗줄기'],
    aiLine: '비 우! 쏟아지는 폭우로 모든 불씨를 잠재운다!' },

  // === 7. THUNDER (번개) ===
  { id: 'b-thd-1', hanja: '雷', word: '천둥', hunEum: '우레 뢰', grade: 3, type: 'thunder', power: 3,
    aliases: ['천둥', '우레뢰', '낙뢰', '벼락', '뇌격', '천둥번개', '썬더', '우레'],
    aiLine: '우레 뢰! 하늘에서 내리꽂히는 강력한 낙뢰다!' },
  { id: 'b-thd-2', hanja: '電', word: '번개', hunEum: '번개 전', grade: 7, type: 'thunder', power: 2,
    aliases: ['번개', '번개전', '전기', '전격', '감전', '방전', '전류', '스파크', '플라즈마', '라이트닝'],
    aiLine: '번개 전! 백만 볼트 전격으로 찌릿하게 받아쳐 주마!' },
  { id: 'b-thd-3', hanja: '霹', word: '벼락', hunEum: '벼락 벽', grade: 1, type: 'thunder', power: 3,
    aliases: ['벼락벽', '청천벽력', '벽력', '대벼락'],
    aiLine: '벼락 벽! 마른하늘에 떨어지는 청천벽력이다!' },

  // === 8. WIND (바람) ===
  { id: 'b-wnd-1', hanja: '風', word: '바람', hunEum: '바람 풍', grade: 7, type: 'wind', power: 2,
    aliases: ['바람', '바람풍', '돌풍', '강풍', '질풍', '선풍', '칼바람', '바람칼날', '윈드'],
    aiLine: '바람 풍! 거센 칼바람으로 베고 날려버린다!' },
  { id: 'b-wnd-2', hanja: '嵐', word: '폭풍', hunEum: '남기 람', grade: 1, type: 'wind', power: 3,
    aliases: ['폭풍', '태풍', '회오리', '토네이도', '허리케인', '폭풍우', '용권풍'],
    aiLine: '거대한 태풍 회오리! 모두 하늘로 날려버린다!' },
  { id: 'b-wnd-3', hanja: '空', word: '진공', hunEum: '빌 공', grade: 6, type: 'wind', power: 2,
    aliases: ['빌공', '진공', '공기', '공기포', '허공', '비행', '날개'],
    aiLine: '빌 공! 공기를 압축한 진공 칼날을 날린다!' },

  // === 9. EARTH / METAL (대지·강철) ===
  { id: 'b-ert-1', hanja: '土', word: '대지', hunEum: '흙 토', grade: 8, type: 'earth', power: 2,
    aliases: ['흙토', '흙', '땅', '대지', '모래', '모래폭풍', '지반', '접지'],
    aiLine: '흙 토! 단단한 대지가 번개와 충격을 모두 흡수한다!' },
  { id: 'b-ert-2', hanja: '山', word: '태산', hunEum: '뫼 산', grade: 8, type: 'earth', power: 2,
    aliases: ['뫼산', '산', '태산', '산맥', '거산'],
    aiLine: '뫼 산! 태산처럼 우뚝 서서 꿈쩍도 하지 않는다!' },
  { id: 'b-ert-3', hanja: '岩', word: '바위', hunEum: '바위 암', grade: 4, type: 'earth', power: 2,
    aliases: ['바위', '바위암', '암석', '돌', '돌석', '운석', '메테오', '낙석'],
    aiLine: '바위 암! 거대한 바위 운석을 떨어뜨린다!' },
  { id: 'b-ert-4', hanja: '鐵', word: '강철', hunEum: '쇠 철', grade: 5, type: 'earth', power: 3,
    aliases: ['쇠철', '강철', '쇠', '철', '쇠금', '금강석', '다이아몬드', '철벽'],
    aiLine: '쇠 철! 어떤 공격도 튕겨내는 강철의 힘이다!' },
  { id: 'b-ert-5', hanja: '重', word: '중력', hunEum: '무거울 중', grade: 6, type: 'earth', power: 3,
    aliases: ['무거울중', '중력', '초중력', '인력', '자석', '자기장'],
    aiLine: '무거울 중! 강력한 초중력으로 꼼짝 못 하게 누른다!' },

  // === 10. LIGHT (빛) ===
  { id: 'b-lgt-1', hanja: '光', word: '빛', hunEum: '빛 광', grade: 6, type: 'light', power: 2,
    aliases: ['빛', '빛광', '광선', '광선검', '빛줄기', '찬란', '성광', '레이저빛'],
    aiLine: '빛 광! 눈부신 빛의 광선으로 어둠을 몰아낸다!' },
  { id: 'b-lgt-2', hanja: '閃', word: '섬광', hunEum: '번쩍일 섬', grade: 1, type: 'light', power: 3,
    aliases: ['섬광', '번쩍일섬', '섬광탄', '플래시', '번쩍'],
    aiLine: '번쩍일 섬! 눈부신 섬광으로 시야를 빼앗는다!' },
  { id: 'b-lgt-3', hanja: '明', word: '광명', hunEum: '밝을 명', grade: 6, type: 'light', power: 2,
    aliases: ['밝을명', '광명', '여명', '밝음', '조명'],
    aiLine: '밝을 명! 환한 광명으로 숨은 그림자를 드러낸다!' },
  { id: 'b-lgt-4', hanja: '星', word: '별빛', hunEum: '별 성', grade: 6, type: 'light', power: 2,
    aliases: ['별성', '별', '별빛', '유성', '별똥별', '성운', '우주'],
    aiLine: '별 성! 밤하늘의 유성우를 쏟아붓는다!' },

  // === 11. DARK (어둠) ===
  { id: 'b-drk-1', hanja: '暗', word: '어둠', hunEum: '어두울 암', grade: 5, type: 'dark', power: 2,
    aliases: ['어둠', '어두울암', '암흑', '암전', '흑암', '어둠의힘', '다크'],
    aiLine: '어두울 암! 칠흑 같은 암흑으로 빛을 삼켜버린다!' },
  { id: 'b-drk-2', hanja: '影', word: '그림자', hunEum: '그림자 영', grade: 4, type: 'dark', power: 2,
    aliases: ['그림자', '그림자영', '그림자분신', '섀도우', '환영', '환상'],
    aiLine: '그림자 영! 그림자 속에 숨어 기습한다!' },
  { id: 'b-drk-3', hanja: '黑', word: '블랙홀', hunEum: '검을 흑', grade: 5, type: 'dark', power: 3,
    aliases: ['검을흑', '블랙홀', '흑구', '심연', '밤야', '어둠구슬'],
    aiLine: '검을 흑! 모든 빛을 빨아들이는 블랙홀이다!' },

  // === 12. CONTROL / SEAL (봉인·속박) ===
  { id: 'b-ctl-1', hanja: '封', word: '봉인', hunEum: '봉할 봉', grade: 4, type: 'control', power: 3,
    aliases: ['봉인', '봉할봉', '영원봉인', '봉인술', '밀봉', '감옥', '감금'],
    aiLine: '봉할 봉! 네 힘을 한자 결계 안에 봉인해 버린다!' },
  { id: 'b-ctl-2', hanja: '縛', word: '속박', hunEum: '묶을 박', grade: 2, type: 'control', power: 2,
    aliases: ['속박', '묶을박', '묶기', '포박', '구속', '쇠사슬', '그물', '함정'],
    aiLine: '묶을 박! 보이지 않는 사슬로 단단히 속박한다!' },
  { id: 'b-ctl-3', hanja: '止', word: '정지', hunEum: '그칠 지', grade: 6, type: 'control', power: 3,
    aliases: ['그칠지', '정지', '시간정지', '멈춤', '스톱', '정지술', '중지'],
    aiLine: '그칠 지! 시간이 멈춘 듯 그 자리에 정지시킨다!' },
  { id: 'b-ctl-4', hanja: '禁', word: '금지', hunEum: '금할 금', grade: 5, type: 'control', power: 2,
    aliases: ['금할금', '금지', '금술', '금고', '봉금'],
    aiLine: '금할 금! 그 기술은 이제 사용 금지다!' },
  { id: 'b-ctl-5', hanja: '毒', word: '맹독', hunEum: '독 독', grade: 5, type: 'control', power: 2,
    aliases: ['독독', '독', '맹독', '독안개', '마비', '저주', '최면', '약화', '늪'],
    aiLine: '독 독! 기운을 빼앗는 안개로 움직임을 둔하게 만든다!' },

  // === 13. EVADE / REFLECT (회피·반사) ===
  { id: 'b-evd-1', hanja: '鏡', word: '반사거울', hunEum: '거울 경', grade: 4, type: 'evade', power: 3,
    aliases: ['거울경', '거울', '반사거울', '거울반사', '미러', '빛반사'],
    aiLine: '거울 경! 마법 거울로 네 기술을 그대로 되돌려준다!' },
  { id: 'b-evd-2', hanja: '反', word: '반사', hunEum: '되돌릴 반', grade: 6, type: 'evade', power: 3,
    aliases: ['반사', '되돌릴반', '되받아치기', '카운터', '역전', '반격기', '되돌리기'],
    aiLine: '되돌릴 반! 네 힘을 두 배로 반사해 돌려준다!' },
  { id: 'b-evd-3', hanja: '避', word: '회피', hunEum: '피할 피', grade: 4, type: 'evade', power: 2,
    aliases: ['회피', '피할피', '피하기', '순간회피', '도피', '닷지'],
    aiLine: '피할 피! 눈 깜짝할 사이에 가볍게 피해 버렸다!' },
  { id: 'b-evd-4', hanja: '瞬', word: '순간이동', hunEum: '눈깜짝할 순', grade: 3, type: 'evade', power: 3,
    aliases: ['순간이동', '눈깜짝할순', '텔레포트', '워프', '점멸', '분신', '분신술'],
    aiLine: '눈깜짝할 순! 순간이동으로 등 뒤로 돌아갔다!' },
  { id: 'b-evd-5', hanja: '隱', word: '은신', hunEum: '숨을 은', grade: 3, type: 'evade', power: 2,
    aliases: ['숨을은', '은신', '투명', '투명화', '숨기', '잠복'],
    aiLine: '숨을 은! 투명하게 숨어서 공격을 흘려보낸다!' },
  { id: 'b-evd-6', hanja: '吸', word: '흡수', hunEum: '마실 흡', grade: 4, type: 'evade', power: 3,
    aliases: ['흡수', '마실흡', '빨아들이기', '에너지흡수', '무효', '무효화'],
    aiLine: '마실 흡! 네 공격 에너지를 통째로 흡수해 내 힘으로 쓴다!' },

  // === 14. HEAL / BOOST / TRANSCEND (회복·초월) ===
  { id: 'b-hel-1', hanja: '復', word: '회복', hunEum: '회복할 복', grade: 5, type: 'heal', power: 2,
    aliases: ['회복', '회복할복', '부활', '재생', '초재생', '복구', '복원', '시간역행'],
    aiLine: '회복할 복! 부서진 힘을 순식간에 다시 회복한다!' },
  { id: 'b-hel-2', hanja: '治', word: '치유', hunEum: '다스릴 치', grade: 5, type: 'heal', power: 2,
    aliases: ['치유', '다스릴치', '치료', '완치', '힐', '힐링'],
    aiLine: '다스릴 치! 푸른 빛으로 상처를 말끔히 치유한다!' },
  { id: 'b-hel-3', hanja: '生', word: '부활', hunEum: '날 생', grade: 7, type: 'heal', power: 2,
    aliases: ['날생', '생명', '생기', '소생', '부활', '되살아나기'],
    aiLine: '날 생! 끝없는 생명의 기운으로 다시 일어난다!' },
  { id: 'b-hel-4', hanja: '强', word: '강화', hunEum: '강할 강', grade: 6, type: 'heal', power: 2,
    aliases: ['강할강', '강화', '초강화', '파워업', '힘력', '기운', '각성', '변신', '거대화'],
    aiLine: '강할 강! 기운을 모아 전투력을 두 배로 강화한다!' },
  { id: 'b-hel-5', hanja: '龍', word: '용소환', hunEum: '용 룡', grade: 4, type: 'heal', power: 3,
    aliases: ['용룡', '용', '드래곤', '소환', '청룡', '흑룡', '황룡', '신수'],
    aiLine: '용 룡! 하늘을 가르는 거대한 용을 소환한다!' },
  { id: 'b-hel-6', hanja: '超', word: '초월', hunEum: '뛰어넘을 초', grade: 4, type: 'heal', power: 3,
    aliases: ['뛰어넘을초', '초월', '무적', '궁극', '필살기', '천하무적', '최강', '신', '하늘천'],
    aiLine: '뛰어넘을 초! 한계를 뛰어넘는 초월 각성이다!' }
];

/* Map existing HANJA_DB characters (8급~1급) to battle types so study chars work seamlessly in battle! */
const HANJA_DB_TYPE_MAP = {
  '火': 'fire', '水': 'water', '木': 'earth', '山': 'earth', '大': 'heal', '小': 'evade',
  '日': 'light', '月': 'dark', '一': 'attack', '人': 'heal',
  '生': 'heal', '春': 'heal', '冬': 'water', '國': 'defense', '家': 'defense', '先': 'evade',
  '氣': 'heal', '音': 'pierce', '强': 'heal', '弱': 'control', '世': 'earth', '界': 'defense',
  '建': 'defense', '決': 'destroy', '廣': 'wind', '規': 'control', '努': 'heal', '獨': 'attack',
  '發': 'pierce', '實': 'earth', '望': 'light', '觀': 'evade', '思': 'control', '感': 'heal',
  '鏡': 'evade', '康': 'heal', '密': 'control', '創': 'heal', '群': 'attack', '夢': 'dark',
  '耐': 'defense', '挑': 'attack', '默': 'control', '敏': 'evade', '智': 'light', '範': 'defense',
  '迅': 'evade', '毅': 'defense', '啓': 'light', '慧': 'light', '謹': 'defense',
  '鑑': 'evade', '傑': 'heal', '凜': 'water', '淵': 'water', '燦': 'light', '熙': 'light'
};

let FULL_BATTLE_POOL = [];
function buildBattlePool() {
  if (FULL_BATTLE_POOL.length) return FULL_BATTLE_POOL;
  const seenChar = new Set();
  const pool = [];

  BATTLE_LEXICON.forEach(item => {
    seenChar.add(item.hanja);
    const heNoSpace = item.hunEum.replace(/[^가-힣]/g, '');
    const allTerms = Array.from(new Set([item.word, heNoSpace, ...(item.aliases || [])].filter(Boolean)));
    pool.push({
      ...item,
      _terms: allTerms,
      _phonetics: allTerms.map(t => toKoreanPhonetic(t)),
      _hunPhonetic: toKoreanPhonetic(heNoSpace),
      _hunCompact: heNoSpace
    });
  });

  if (typeof HANJA_DB !== 'undefined') {
    HANJA_DB.forEach(h => {
      if (seenChar.has(h.char)) return;
      const t = HANJA_DB_TYPE_MAP[h.char] || 'attack';
      const he = `${h.hun} ${h.eum}`;
      const heCompact = (h.hun + h.eum).replace(/[^가-힣]/g, '');
      const wordReads = (h.words || []).map(w => w.r).filter(Boolean);
      const primaryWord = wordReads[0] || he;
      const allTerms = Array.from(new Set([heCompact, ...wordReads]));
      const typeLabel = BATTLE_TYPES[t].label;
      pool.push({
        id: 'db-' + h.id,
        dbId: h.id,
        hanja: h.char,
        word: primaryWord,
        hunEum: he,
        grade: h.grade,
        type: t,
        power: h.grade <= 5 ? 2 : 1,
        aliases: allTerms,
        aiLine: `${he}! ${primaryWord}의 ${typeLabel} 기운으로 맞선다!`,
        _terms: allTerms,
        _phonetics: allTerms.map(x => toKoreanPhonetic(x)),
        _hunPhonetic: toKoreanPhonetic(heCompact),
        _hunCompact: heCompact
      });
    });
  }

  FULL_BATTLE_POOL = pool;
  return FULL_BATTLE_POOL;
}

/* ============================================================
   KOREAN PHONETIC NORMALIZATION (Handles Liaison & STT Quirks!)
   e.g. "막을 방" === "마글 방", "얼음 빙" === "어름 빙"
   ============================================================ */
const CHO_LIST = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const JUNG_LIST = ['ㅏ','ㅔ','ㅑ','ㅖ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅞ','ㅞ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
const JONG_LIST = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

function toKoreanPhonetic(str) {
  const clean = (str || '').replace(/[^가-힣a-zA-Z0-9]/g, '').toLowerCase();
  let out = '';
  for (let i = 0; i < clean.length; i++) {
    const code = clean.charCodeAt(i);
    if (code >= 0xAC00 && code <= 0xD7A3) {
      const idx = code - 0xAC00;
      const cho = Math.floor(idx / 588);
      const jung = Math.floor((idx % 588) / 28);
      const jong = idx % 28;
      out += CHO_LIST[cho] + JUNG_LIST[jung] + JONG_LIST[jong];
    } else {
      out += clean[i];
    }
  }
  // Normalize common Korean STT consonant confusions slightly
  return out.replace(/ㄸ/g, 'ㅌ').replace(/ㅃ/g, 'ㅍ').replace(/ㅆ/g, 'ㅅ');
}

function editDist(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp = Array.from({ length: a.length + 1 }, (_, i) => i);
  for (let j = 1; j <= b.length; j++) {
    let prev = dp[0];
    dp[0] = j;
    for (let i = 1; i <= a.length; i++) {
      const temp = dp[i];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i] = Math.min(dp[i] + 1, dp[i - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[a.length];
}

/* Parse spoken/typed Korean into a voice command or a battle move */
function parseSpokenBattleMove(rawText) {
  const trimmed = (rawText || '').trim();
  const compact = trimmed.replace(/[^가-힣一-龥a-zA-Z0-9]/g, '').toLowerCase();
  if (!compact) return { kind: 'empty' };

  // 1. Voice Control Commands (only on short utterances)
  if (compact.length <= 9) {
    if (/^(그만|그만할래|그만해|끝|끝내|종료|배틀종료|나갈래|나가|스톱|멈춰)$/.test(compact)) {
      return { kind: 'cmd', cmd: 'stop', raw: trimmed };
    }
    if (/^(잠깐|잠깐만|잠시만|일시정지|정지해|쉬어|잠시)$/.test(compact)) {
      return { kind: 'cmd', cmd: 'pause', raw: trimmed };
    }
    if (/^(힌트|힌트줘|도와줘|추천|모르겠어|뭐내지|뭐하지|알려줘)$/.test(compact)) {
      return { kind: 'cmd', cmd: 'hint', raw: trimmed };
    }
    if (/^(다시|다시말해줘|다시들려줘|뭐라고|안들려|못들었어)$/.test(compact)) {
      return { kind: 'cmd', cmd: 'repeat', raw: trimmed };
    }
  }

  const pool = buildBattlePool();
  const spokenPhon = toKoreanPhonetic(compact);
  let best = null;
  let bestScore = 0;
  let usedHunEum = false;

  for (const item of pool) {
    let score = 0;
    let isHun = false;

    // Direct Hanja character match (if typed)
    if (trimmed.includes(item.hanja)) {
      score = Math.max(score, 100);
    }

    // Check hun+eum exact or phonetic match first (rewards saying "막을 방"!)
    if (item._hunCompact && (compact === item._hunCompact || compact.includes(item._hunCompact))) {
      score = Math.max(score, compact === item._hunCompact ? 105 : 92 + item._hunCompact.length);
      isHun = true;
    } else if (item._hunPhonetic && item._hunPhonetic.length >= 4 &&
               (spokenPhon === item._hunPhonetic || spokenPhon.includes(item._hunPhonetic))) {
      score = Math.max(score, spokenPhon === item._hunPhonetic ? 102 : 89 + item._hunCompact.length);
      isHun = true;
    } else if (item._hunPhonetic && item._hunPhonetic.length >= 5 && editDist(spokenPhon, item._hunPhonetic) <= 1) {
      score = Math.max(score, 86);
      isHun = true;
    }

    // Check all aliases/words
    for (let idx = 0; idx < item._terms.length; idx++) {
      const term = item._terms[idx];
      const tPhon = item._phonetics[idx];
      if (!term) continue;

      if (compact === term) {
        score = Math.max(score, 100);
      } else if (tPhon && spokenPhon === tPhon && term.length >= 2) {
        score = Math.max(score, 96);
      } else if (term.length >= 2 && compact.includes(term)) {
        score = Math.max(score, 80 + term.length * 2.5);
      } else if (term.length === 1 && new RegExp(`(^|\\s)${term}(\\s|이야|야|이다|공격|방어|발사|!|$)`).test(trimmed)) {
        score = Math.max(score, 82);
      } else if (tPhon && tPhon.length >= 5 && spokenPhon.includes(tPhon)) {
        score = Math.max(score, 76 + term.length * 2);
      } else if (tPhon && tPhon.length >= 5 && spokenPhon.length <= tPhon.length + 2 && editDist(spokenPhon, tPhon) <= 1) {
        score = Math.max(score, 72);
      }
    }

    if (score > bestScore) {
      bestScore = score;
      best = item;
      usedHunEum = isHun;
    }
  }

  if (best && bestScore >= 70) {
    return { kind: 'move', move: best, usedHunEum, raw: trimmed, isCreative: false };
  }

  // Fallback: Creative kid move (NEVER breaks the battle!)
  const inferred = inferCreativeType(compact);
  const tMeta = BATTLE_TYPES[inferred];
  return {
    kind: 'move',
    move: {
      id: 'creative-' + compact,
      hanja: tMeta.glyph,
      word: trimmed.length > 14 ? trimmed.slice(0, 14) : trimmed,
      hunEum: `창의 기술 · ${tMeta.label}`,
      grade: 0,
      type: inferred,
      power: 2
    },
    usedHunEum: false,
    raw: trimmed,
    isCreative: true
  };
}

function inferCreativeType(compact) {
  if (/불|화염|용암|마그마|태양|폭염|열|파이어|태우/.test(compact)) return 'fire';
  if (/물|얼음|빙|냉|눈|바다|해일|쓰나미|파도|비|아이스|워터/.test(compact)) return 'water';
  if (/번개|전기|천둥|벼락|뇌|스파크|플라즈마|볼트|썬더/.test(compact)) return 'thunder';
  if (/바람|태풍|폭풍|회오리|토네이도|공기|날개|윈드/.test(compact)) return 'wind';
  if (/땅|흙|바위|돌|산|쇠|강철|철|운석|메테오|중력|다이아/.test(compact)) return 'earth';
  if (/막|방어|방패|지키|수호|벽|갑옷|결계|쉴드|실드|보호/.test(compact)) return 'defense';
  if (/충격|관통|뚫|진동|지진|레이저|빔|포|파동|음파|돌진|미사일/.test(compact)) return 'pierce';
  if (/파괴|부수|깨|분쇄|폭발|폭파|멸|박살|없애|절단|끊|해제/.test(compact)) return 'destroy';
  if (/봉인|묶|가두|멈|정지|금지|독|저주|마비|최면|감옥/.test(compact)) return 'control';
  if (/피하|반사|거울|투명|분신|순간|텔레포트|흡수|무효|카운터|역전/.test(compact)) return 'evade';
  if (/회복|치료|치유|재생|부활|각성|강화|초월|무적|용|드래곤|신|궁극|힐/.test(compact)) return 'heal';
  if (/빛|섬광|별|유성|우주|광선|플래시/.test(compact)) return 'light';
  if (/어둠|암흑|그림자|블랙홀|밤|심연|마왕|다크/.test(compact)) return 'dark';
  return 'attack';
}

/* ============================================================
   AI COUNTER PICKER & VERDICT EVALUATOR
   ============================================================ */
function evaluatePlayerMove(pMove, usedHunEum, isCreative, prevAiMove) {
  let verdict = '유효 공격!';
  let tone = 'normal'; // 'crit' | 'clash' | 'normal'
  let dmgToBoss = 14;
  let bonusNotes = [];

  if (prevAiMove) {
    const counters = BATTLE_COUNTERS[prevAiMove.type] || [];
    if (counters[0] === pMove.type) {
      verdict = '완벽한 상성 반격!';
      tone = 'crit';
      dmgToBoss = 24;
      bonusNotes.push('상성 대성공');
    } else if (counters.includes(pMove.type)) {
      verdict = '상성 카운터 성공!';
      tone = 'crit';
      dmgToBoss = 20;
      bonusNotes.push('상성 유리');
    } else if (pMove.type === prevAiMove.type) {
      verdict = '같은 속성 맞불 충돌!';
      tone = 'clash';
      dmgToBoss = 13;
    } else {
      verdict = '기습 한자 공격!';
      tone = 'normal';
      dmgToBoss = 15;
    }
  } else {
    verdict = '선공 발동!';
    tone = 'normal';
    dmgToBoss = 16;
  }

  if (usedHunEum) {
    dmgToBoss += 6;
    bonusNotes.push('훈음 크리티컬 +6');
  }
  if (pMove.grade && pMove.grade <= 5) {
    dmgToBoss += 4;
    bonusNotes.push(`${pMove.grade}급 보너스 +4`);
  }
  if (isCreative) {
    bonusNotes.push('창의 기술!');
  }

  // Heal moves also restore player HP in boss mode!
  let healPlayer = pMove.type === 'heal' ? 14 : 0;
  if (healPlayer > 0 && BATTLE.mode === 'boss') {
    bonusNotes.push(`체력 회복 +${healPlayer}`);
  }

  return { verdict, tone, dmgToBoss, healPlayer, bonusText: bonusNotes.join(' · ') };
}

/* Natural Korean particle helper (받침 유무 자동 처리) */
function josa(word, pair) {
  const [withBat, noBat] = pair.split('/');
  const clean = (word || '').replace(/[^가-힣]/g, '');
  if (!clean) return word + noBat;
  const code = clean.charCodeAt(clean.length - 1);
  const hasBatchim = code >= 0xAC00 && code <= 0xD7A3 && ((code - 0xAC00) % 28 !== 0);
  return word + (hasBatchim ? withBat : noBat);
}

function pickAiCounter(pMove) {
  const pool = buildBattlePool();
  const counterTypes = BATTLE_COUNTERS[pMove.type] || ['defense', 'destroy', 'evade'];
  const preferredGrades = BATTLE.mode === 'boss'
    ? BATTLE_BOSSES[BATTLE.bossIdx].grades
    : [STATE.targetGrade, Math.max(1, STATE.targetGrade - 1), Math.min(8, STATE.targetGrade + 1)];

  const usedSet = new Set(BATTLE.usedIds);

  // Score candidate moves (prefer curated BATTLE_LEXICON for lively battle counters!)
  const candidates = pool
    .filter(m => counterTypes.includes(m.type) && !m.isCreative)
    .map(m => {
      let w = 0;
      const rank = counterTypes.indexOf(m.type);
      w += (3 - rank) * 24; // primary counter strongly preferred (e.g. attack -> defense, pierce -> destroy)
      if (!m.id.startsWith('db-')) w += 18; // curated battle moves first
      if (preferredGrades.includes(m.grade)) w += 14;
      if (m.grade === STATE.targetGrade) w += 10; // prioritize child's target grade (5급)
      if (usedSet.has(m.id)) w -= 80; // strongly avoid repeating already-used Hanja
      w += Math.random() * 12;
      return { m, w };
    })
    .sort((a, b) => b.w - a.w);

  const picked = (candidates[0] && candidates[0].m) || BATTLE_LEXICON[10]; // fallback 막을 방

  // Build natural, energetic reaction line (separate display vs pure-Korean TTS line)
  const pName = pMove.word;
  const reactions = {
    attack:  [`${pName}인가!`, `날카로운 ${josa(pName, '이군/군')}!`, `정면 ${josa(pName, '이라니/라니')}!`],
    defense: [`단단한 ${josa(pName, '이로구나/로구나')}!`, `${josa(pName, '으로/로')} 막아낼 셈인가!`, `철벽 같은 ${josa(pName, '이군/군')}!`],
    pierce:  [`으악, ${josa(pName, '이/가')} 밀려온다!`, `방어가 흔들리는 ${josa(pName, '이라니/라니')}!`, `강력한 ${josa(pName, '이군/군')}!`],
    destroy: [`이럴 수가, ${josa(pName, '이라니/라니')}!`, `무서운 ${pName}의 위력이군!`, `모든 걸 부수는 ${pName}인가!`],
    fire:    [`뜨거운 ${josa(pName, '이군/군')}!`, `활활 타오르는 ${josa(pName, '이라니/라니')}!`],
    water:   [`차가운 ${pName} 공격이군!`, `거센 ${josa(pName, '이/가')} 밀려온다!`],
    thunder: [`짜릿한 ${josa(pName, '이라니/라니')}!`, `번쩍이는 ${josa(pName, '이군/군')}!`],
    wind:    [`거센 ${josa(pName, '이/가')} 몰아친다!`, `휘몰아치는 ${josa(pName, '이군/군')}!`],
    earth:   [`묵직한 ${pName}의 힘!`, `단단한 ${josa(pName, '이로구나/로구나')}!`],
    light:   [`눈부신 ${josa(pName, '이군/군')}!`, `화려한 ${pName} 공격이다!`],
    dark:    [`어두운 ${pName}의 기운!`, `음산한 ${josa(pName, '이로군/로군')}!`],
    control: [`움직임이 묶이는 ${josa(pName, '이라니/라니')}!`, `성가신 ${josa(pName, '이군/군')}!`],
    evade:   [`내 공격을 ${pName}하다니!`, `재빠른 ${josa(pName, '이로구나/로구나')}!`],
    heal:    [`기운을 되찾는 ${pName}인가!`, `엄청난 ${pName}의 힘이군!`]
  };
  const rList = reactions[pMove.type] || [`대단한 ${josa(pName, '이군/군')}!`];
  const lead = rList[Math.floor(Math.random() * rList.length)];
  const displayLine = `${lead} ${picked.aiLine}`;
  // Pure Korean TTS line (no Hanja brackets)
  const speakLine = displayLine.replace(/[一-龥()（）]/g, '');

  return { move: picked, displayLine, speakLine };
}

/* Suggest 3 smart counter Hanja chips for current AI move (prioritizing target grade 5급) */
function getBattleHints() {
  const pool = buildBattlePool();
  const usedSet = new Set(BATTLE.usedIds);
  const targetTypes = BATTLE.lastAiMove
    ? (BATTLE_COUNTERS[BATTLE.lastAiMove.type] || ['attack', 'destroy', 'pierce'])
    : ['attack', 'fire', 'pierce'];

  const ranked = pool
    .filter(m => targetTypes.includes(m.type) && !usedSet.has(m.id))
    .map(m => {
      let s = (3 - targetTypes.indexOf(m.type)) * 20;
      if (!m.id.startsWith('db-')) s += 12;
      if (m.grade === STATE.targetGrade) s += 15;
      return { m, s };
    })
    .sort((a, b) => b.s - a.s);

  const out = [];
  const seenTypes = new Set();
  for (const r of ranked) {
    if (out.length >= 3) break;
    if (out.length < 2 && seenTypes.has(r.m.type) && ranked.length > 4) continue;
    seenTypes.add(r.m.type);
    out.push(r.m);
  }
  return out;
}

/* ============================================================
   BATTLE STATE & CONTINUOUS VOICE TURN MACHINE
   ============================================================ */
let BATTLE = {
  mode: 'relay',          // 'relay' | 'boss'
  bossIdx: 1,             // default 백호 검객 (5급 추천)
  phase: 'setup',         // 'setup' | 'listening' | 'clash' | 'ai_speaking' | 'paused' | 'ended'
  autoListen: true,       // continuous hands-free voice loop
  firstTurn: 'player',    // 'player' | 'ai'
  turn: 0,
  combo: 0,
  maxCombo: 0,
  starsEarned: 0,
  playerHp: 100,
  playerMaxHp: 100,
  bossHp: 100,
  bossMaxHp: 100,
  lastPlayerMove: null,
  lastAiMove: null,
  lastAiLine: '',
  lastAiSpeak: '',
  lastSpokenRaw: '',
  clashInfo: null,
  interimText: '',
  statusText: '',
  micSupported: true,
  micDenied: false,
  usedIds: [],
  encountered: [],
  history: [],
  showHints: false,
  showTextInput: false,
  showLog: false,
  resultReason: '',       // 'victory' | 'defeat' | 'stopped'
  silenceCount: 0,
  sessionId: 0
};

let battleRecognition = null;
let battleTtsTimer = null;
let battleListenTimer = null;
let battleClashTimer = null;

function stopBattleVoice() {
  BATTLE.sessionId += 1;
  clearTimeout(battleTtsTimer);
  clearTimeout(battleListenTimer);
  clearTimeout(battleClashTimer);
  battleTtsTimer = battleListenTimer = battleClashTimer = null;
  if (battleRecognition) {
    try { battleRecognition.onend = null; battleRecognition.onerror = null; battleRecognition.onresult = null; battleRecognition.abort(); } catch {}
    battleRecognition = null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch {}
  }
}

function openBattle(mode = 'relay') {
  SFX.pop();
  stopRecognition();
  stopBattleVoice();
  BATTLE.mode = mode;
  BATTLE.phase = 'setup';
  BATTLE.showHints = false;
  BATTLE.showLog = false;
  BATTLE.micSupported = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  BATTLE.micDenied = false;
  BATTLE.showTextInput = !BATTLE.micSupported;
  VIEW.screen = 'battle';
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setBattleMode(mode) {
  SFX.pop();
  BATTLE.mode = mode;
  renderApp();
}

function setBattleBoss(idx) {
  SFX.pop();
  BATTLE.bossIdx = idx;
  renderApp();
}

function setBattleFirstTurn(who) {
  SFX.pop();
  BATTLE.firstTurn = who;
  renderApp();
}

function toggleBattleAutoListen() {
  SFX.pop();
  BATTLE.autoListen = !BATTLE.autoListen;
  renderApp();
}

function recordEncounteredHanja(move) {
  if (!move || move.isCreative || !move.hanja) return;
  if (!BATTLE.encountered.some(x => x.hanja === move.hanja)) {
    BATTLE.encountered.push({
      hanja: move.hanja,
      word: move.word,
      hunEum: move.hunEum,
      grade: move.grade,
      type: move.type,
      dbId: move.dbId || null
    });
  }
  // Auto-collect if this character exists in HANJA_DB!
  if (typeof HANJA_DB !== 'undefined') {
    const match = HANJA_DB.find(h => h.char === move.hanja);
    if (match && !STATE.collectedHanja.includes(match.id)) {
      STATE.collectedHanja.push(match.id);
      if (!STATE.todayHanjaDone.includes(match.id)) STATE.todayHanjaDone.push(match.id);
      saveState();
    }
  }
}

function startBattleGame() {
  SFX.init();
  SFX.clash();
  stopBattleVoice();

  const boss = BATTLE_BOSSES[BATTLE.bossIdx];
  BATTLE.turn = 0;
  BATTLE.combo = 0;
  BATTLE.maxCombo = 0;
  BATTLE.starsEarned = 0;
  BATTLE.playerHp = 100;
  BATTLE.playerMaxHp = 100;
  BATTLE.bossHp = boss.hp;
  BATTLE.bossMaxHp = boss.hp;
  BATTLE.lastPlayerMove = null;
  BATTLE.lastAiMove = null;
  BATTLE.lastAiLine = '';
  BATTLE.lastAiSpeak = '';
  BATTLE.lastSpokenRaw = '';
  BATTLE.clashInfo = null;
  BATTLE.interimText = '';
  BATTLE.usedIds = [];
  BATTLE.encountered = [];
  BATTLE.history = [];
  BATTLE.showHints = false;
  BATTLE.showLog = false;
  BATTLE.silenceCount = 0;
  BATTLE.resultReason = '';
  BATTLE.micSupported = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  BATTLE.micDenied = false;
  BATTLE.showTextInput = !BATTLE.micSupported;

  const sid = BATTLE.sessionId;

  if (BATTLE.firstTurn === 'ai') {
    // AI opens with an attack!
    const openers = BATTLE_LEXICON.filter(m => ['attack', 'fire', 'pierce'].includes(m.type));
    const opener = openers[Math.floor(Math.random() * openers.length)] || BATTLE_LEXICON[0];
    BATTLE.usedIds.push(opener.id);
    recordEncounteredHanja(opener);
    BATTLE.lastAiMove = opener;
    const prefix = BATTLE.mode === 'boss' ? `${boss.name} 출격! ` : '내가 먼저 간다! ';
    BATTLE.lastAiLine = `${prefix}${opener.aiLine}`;
    BATTLE.lastAiSpeak = BATTLE.lastAiLine.replace(/[一-龥()（）]/g, '');
    BATTLE.history.unshift({
      who: 'ai', hanja: opener.hanja, word: opener.word, hunEum: opener.hunEum,
      type: opener.type, grade: opener.grade, line: BATTLE.lastAiLine
    });
    BATTLE.phase = 'ai_speaking';
    BATTLE.statusText = '상대가 선공을 외치고 있어요...';
    renderApp();
    speakBattleLine(BATTLE.lastAiSpeak, sid, () => {
      if (sid !== BATTLE.sessionId || BATTLE.phase === 'ended' || BATTLE.phase === 'paused') return;
      if (BATTLE.autoListen && BATTLE.micSupported && !BATTLE.micDenied) {
        startBattleListening();
      } else {
        BATTLE.phase = 'listening';
        BATTLE.statusText = '마이크 버튼을 누르거나 입력해서 반격하세요!';
        renderApp();
      }
    });
  } else {
    // Player goes first!
    const greet = BATTLE.mode === 'boss'
      ? `${boss.intro}`
      : '한자 배틀 시작! 공격할 한자를 먼저 외쳐봐!';
    BATTLE.lastAiLine = greet;
    BATTLE.lastAiSpeak = greet;
    BATTLE.phase = 'ai_speaking';
    BATTLE.statusText = '배틀을 시작합니다...';
    renderApp();
    speakBattleLine(greet, sid, () => {
      if (sid !== BATTLE.sessionId || BATTLE.phase === 'ended' || BATTLE.phase === 'paused') return;
      if (BATTLE.autoListen && BATTLE.micSupported && !BATTLE.micDenied) {
        startBattleListening();
      } else {
        BATTLE.phase = 'listening';
        BATTLE.statusText = '마이크 버튼을 누르거나 입력해서 공격하세요!';
        renderApp();
      }
    });
  }
}

/* Speak Korean battle line with safe fallback timer so voice loop NEVER stalls */
function speakBattleLine(text, sid, onDone) {
  clearTimeout(battleTtsTimer);
  const finishOnce = (() => {
    let called = false;
    return () => {
      if (called) return;
      called = true;
      clearTimeout(battleTtsTimer);
      if (sid !== BATTLE.sessionId) return;
      // 380ms echo guard before opening microphone
      battleListenTimer = setTimeout(() => {
        if (sid !== BATTLE.sessionId) return;
        if (onDone) onDone();
      }, 380);
    };
  })();

  if (!('speechSynthesis' in window) || !STATE.soundOn) {
    battleTtsTimer = setTimeout(finishOnce, 1100);
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ko-KR';
    u.rate = 1.06;
    u.pitch = 1.02;
    u.onend = finishOnce;
    u.onerror = finishOnce;
    window.speechSynthesis.speak(u);
    // Watchdog in case Android/Chrome drops onend event
    const estMs = Math.max(2400, Math.min(9000, text.length * 145 + 1800));
    battleTtsTimer = setTimeout(finishOnce, estMs);
  } catch {
    battleTtsTimer = setTimeout(finishOnce, 1200);
  }
}

function startBattleListening() {
  if (BATTLE.phase === 'ended' || BATTLE.phase === 'setup') return;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    BATTLE.micSupported = false;
    BATTLE.showTextInput = true;
    BATTLE.phase = 'listening';
    BATTLE.statusText = '이 브라우저는 음성 인식을 지원하지 않아요. 아래 입력창이나 추천 한자로 배틀해 보세요!';
    renderApp();
    return;
  }

  // Stop any current TTS or old recognizer cleanly
  clearTimeout(battleTtsTimer);
  clearTimeout(battleListenTimer);
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch {}
  }
  if (battleRecognition) {
    try { battleRecognition.onend = null; battleRecognition.onerror = null; battleRecognition.onresult = null; battleRecognition.abort(); } catch {}
    battleRecognition = null;
  }

  const sid = BATTLE.sessionId;
  const rec = new SR();
  rec.lang = 'ko-KR';
  rec.interimResults = true;
  rec.continuous = false;
  rec.maxAlternatives = 3;
  battleRecognition = rec;

  BATTLE.micDenied = false;
  BATTLE.phase = 'listening';
  BATTLE.interimText = '';
  BATTLE.statusText = '듣고 있어요! 한자나 기술을 크게 외쳐보세요!';
  SFX.micStart();
  renderApp();

  let gotFinal = false;

  rec.onresult = (e) => {
    if (sid !== BATTLE.sessionId || BATTLE.phase !== 'listening') return;
    let interim = '';
    let finalText = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const res = e.results[i];
      if (res.isFinal) {
        // Pick best alternative that matches our lexicon if available
        let bestAlt = res[0].transcript;
        for (let a = 0; a < res.length; a++) {
          const parsed = parseSpokenBattleMove(res[a].transcript);
          if (parsed.kind === 'cmd' || (parsed.kind === 'move' && !parsed.isCreative)) {
            bestAlt = res[a].transcript;
            break;
          }
        }
        finalText = bestAlt;
      } else {
        interim += res[0].transcript;
      }
    }

    if (interim) {
      BATTLE.interimText = interim;
      const el = document.getElementById('battleLiveTranscript');
      if (el) el.textContent = `"${interim}..."`;
    }
    if (finalText) {
      gotFinal = true;
      BATTLE.silenceCount = 0;
      try { rec.stop(); } catch {}
      battleRecognition = null;
      handleBattlePlayerInput(finalText);
    }
  };

  rec.onerror = (e) => {
    if (sid !== BATTLE.sessionId) return;
    const err = e && e.error;
    if (err === 'not-allowed' || err === 'service-not-allowed') {
      BATTLE.micDenied = true;
      BATTLE.showTextInput = true;
      BATTLE.statusText = '마이크 권한이 차단되었어요. 권한을 허용하거나 아래 입력창을 사용해 주세요.';
      battleRecognition = null;
      renderApp();
      return;
    }
    if (err === 'aborted') return;
    // 'no-speech' or 'network' handled in onend
  };

  rec.onend = () => {
    if (sid !== BATTLE.sessionId) return;
    battleRecognition = null;
    if (gotFinal || BATTLE.phase !== 'listening' || BATTLE.micDenied) return;

    // Auto-continue listening if user didn't speak yet
    if (BATTLE.autoListen) {
      BATTLE.silenceCount += 1;
      if (BATTLE.silenceCount <= 2) {
        BATTLE.statusText = '다시 듣고 있어요! 한자를 외쳐보세요!';
        renderApp();
        battleListenTimer = setTimeout(() => {
          if (sid === BATTLE.sessionId && BATTLE.phase === 'listening') startBattleListening();
        }, 420);
      } else {
        BATTLE.silenceCount = 0;
        BATTLE.phase = 'ai_speaking';
        const nudge = '생각 중이야? 막히면 힌트라고 말해봐!';
        BATTLE.statusText = nudge;
        renderApp();
        speakBattleLine(nudge, sid, () => {
          if (sid === BATTLE.sessionId && BATTLE.phase === 'ai_speaking') startBattleListening();
        });
      }
    } else {
      BATTLE.statusText = '마이크 버튼을 눌러서 다음 한자를 외쳐보세요!';
      renderApp();
    }
  };

  try {
    rec.start();
  } catch {
    battleRecognition = null;
    BATTLE.statusText = '마이크 버튼을 눌러서 말해 주세요!';
    renderApp();
  }
}

/* Main turn processor (works identically for voice STT, hint chip tap, or text input!) */
function handleBattlePlayerInput(rawText) {
  if (BATTLE.phase === 'ended' || BATTLE.phase === 'setup') return;
  const parsed = parseSpokenBattleMove(rawText);
  if (parsed.kind === 'empty') {
    if (BATTLE.autoListen && BATTLE.micSupported && !BATTLE.micDenied) startBattleListening();
    return;
  }

  // Handle voice commands
  if (parsed.kind === 'cmd') {
    if (parsed.cmd === 'stop') {
      endBattleGame('stopped');
      return;
    }
    if (parsed.cmd === 'pause') {
      pauseBattleGame();
      return;
    }
    if (parsed.cmd === 'hint') {
      triggerBattleHint(true);
      return;
    }
    if (parsed.cmd === 'repeat') {
      repeatBattleAiLine();
      return;
    }
  }

  const sid = BATTLE.sessionId;
  const pMove = parsed.move;

  // Duplicate guard (only for real lexicon Hanja already used in this battle)
  if (!parsed.isCreative && BATTLE.usedIds.includes(pMove.id)) {
    SFX.wrong();
    BATTLE.lastSpokenRaw = parsed.raw;
    BATTLE.phase = 'ai_speaking';
    const dupLine = `${josa(pMove.word, '은/는')} 아까 이미 썼어! 다른 한자로 덤벼봐!`;
    BATTLE.lastAiLine = dupLine;
    BATTLE.statusText = '중복 한자! 다른 한자를 외쳐보세요.';
    renderApp();
    speakBattleLine(dupLine, sid, () => {
      if (sid !== BATTLE.sessionId || BATTLE.phase === 'ended' || BATTLE.phase === 'paused') return;
      if (BATTLE.autoListen && BATTLE.micSupported && !BATTLE.micDenied) startBattleListening();
      else { BATTLE.phase = 'listening'; renderApp(); }
    });
    return;
  }

  // Valid Move! Advance turn & evaluate clash
  BATTLE.turn += 1;
  BATTLE.showHints = false;
  BATTLE.lastSpokenRaw = parsed.raw;
  BATTLE.lastPlayerMove = pMove;
  if (!parsed.isCreative) {
    BATTLE.usedIds.push(pMove.id);
    recordEncounteredHanja(pMove);
  }

  const evalRes = evaluatePlayerMove(pMove, parsed.usedHunEum, parsed.isCreative, BATTLE.lastAiMove);
  if (evalRes.tone === 'crit') {
    BATTLE.combo += 1;
    SFX.crit();
  } else {
    BATTLE.combo = evalRes.tone === 'clash' ? BATTLE.combo : Math.max(1, BATTLE.combo);
    SFX.clash();
  }
  BATTLE.maxCombo = Math.max(BATTLE.maxCombo, BATTLE.combo);

  // Relay star reward every 5 turns
  if (BATTLE.mode === 'relay' && BATTLE.turn % 5 === 0) {
    BATTLE.starsEarned += 5;
    addStars(5, `${BATTLE.turn}턴 릴레이 돌파!`);
  }
  // Best relay tracking
  if (BATTLE.turn > (STATE.battleBestRelay || 0)) {
    STATE.battleBestRelay = BATTLE.turn;
    saveState();
  }
  STATE.battleTotalTurns = (STATE.battleTotalTurns || 0) + 1;

  // Apply Boss Mode damage / heal
  if (BATTLE.mode === 'boss') {
    BATTLE.bossHp = Math.max(0, BATTLE.bossHp - evalRes.dmgToBoss);
    if (evalRes.healPlayer > 0) {
      BATTLE.playerHp = Math.min(BATTLE.playerMaxHp, BATTLE.playerHp + evalRes.healPlayer);
    }
  }

  BATTLE.clashInfo = evalRes;
  BATTLE.history.unshift({
    who: 'player',
    hanja: pMove.hanja,
    word: pMove.word,
    hunEum: pMove.hunEum,
    type: pMove.type,
    grade: pMove.grade,
    line: parsed.raw,
    verdict: evalRes.verdict
  });

  BATTLE.phase = 'clash';
  BATTLE.statusText = evalRes.verdict;
  renderApp();

  // Check Boss Victory!
  if (BATTLE.mode === 'boss' && BATTLE.bossHp <= 0) {
    battleClashTimer = setTimeout(() => {
      if (sid !== BATTLE.sessionId) return;
      endBattleGame('victory');
    }, 900);
    return;
  }

  // After short dramatic clash pause (650ms), AI counters!
  battleClashTimer = setTimeout(() => {
    if (sid !== BATTLE.sessionId || BATTLE.phase === 'ended' || BATTLE.phase === 'paused') return;

    const ai = pickAiCounter(pMove);
    BATTLE.usedIds.push(ai.move.id);
    recordEncounteredHanja(ai.move);
    BATTLE.lastAiMove = ai.move;
    BATTLE.lastAiLine = ai.displayLine;
    BATTLE.lastAiSpeak = ai.speakLine;

    // In Boss Mode, AI deals counter damage (less if player defended/evaded/healed)
    if (BATTLE.mode === 'boss') {
      const bossDmgBase = BATTLE.bossIdx === 0 ? 11 : BATTLE.bossIdx === 1 ? 14 : 17;
      const reduced = ['defense', 'evade', 'heal'].includes(pMove.type) ? Math.round(bossDmgBase * 0.5) : bossDmgBase;
      BATTLE.playerHp = Math.max(0, BATTLE.playerHp - reduced);
      BATTLE.clashInfo = { ...BATTLE.clashInfo, aiDmg: reduced };
      if (['defense', 'evade'].includes(ai.move.type)) SFX.shield();
      else SFX.bossHit();
    } else {
      if (['defense', 'evade'].includes(ai.move.type)) SFX.shield();
      else SFX.pop();
    }

    BATTLE.history.unshift({
      who: 'ai',
      hanja: ai.move.hanja,
      word: ai.move.word,
      hunEum: ai.move.hunEum,
      type: ai.move.type,
      grade: ai.move.grade,
      line: ai.displayLine
    });

    // Check Player Defeat in Boss Mode
    if (BATTLE.mode === 'boss' && BATTLE.playerHp <= 0) {
      BATTLE.phase = 'ai_speaking';
      renderApp();
      speakBattleLine(ai.speakLine, sid, () => {
        if (sid !== BATTLE.sessionId) return;
        endBattleGame('defeat');
      });
      return;
    }

    BATTLE.phase = 'ai_speaking';
    BATTLE.statusText = '상대가 반격하고 있어요...';
    renderApp();

    speakBattleLine(ai.speakLine, sid, () => {
      if (sid !== BATTLE.sessionId || BATTLE.phase === 'ended' || BATTLE.phase === 'paused') return;
      if (BATTLE.autoListen && BATTLE.micSupported && !BATTLE.micDenied) {
        startBattleListening();
      } else {
        BATTLE.phase = 'listening';
        BATTLE.statusText = '내 차례! 마이크를 누르거나 입력해서 반격하세요!';
        renderApp();
      }
    });
  }, 650);
}

function submitBattleTextInput() {
  const inp = document.getElementById('battleTextInput');
  if (!inp) return;
  const val = inp.value.trim();
  if (!val) return;
  inp.value = '';
  // Stop listening/speaking cleanly before processing
  clearTimeout(battleTtsTimer);
  clearTimeout(battleListenTimer);
  if (battleRecognition) {
    try { battleRecognition.onend = null; battleRecognition.abort(); } catch {}
    battleRecognition = null;
  }
  handleBattlePlayerInput(val);
}

function pickBattleHintMove(text) {
  clearTimeout(battleTtsTimer);
  clearTimeout(battleListenTimer);
  if (battleRecognition) {
    try { battleRecognition.onend = null; battleRecognition.abort(); } catch {}
    battleRecognition = null;
  }
  handleBattlePlayerInput(text);
}

function triggerBattleHint(fromVoice = false) {
  SFX.pop();
  BATTLE.showHints = true;
  const hints = getBattleHints();
  if (!hints.length) {
    renderApp();
    return;
  }
  const sid = BATTLE.sessionId;
  const hintSpeech = '힌트! ' + hints.slice(0, 2).map(h => `${h.hunEum} ${h.word}`).join(', 또는 ') + ' 중에서 외쳐봐!';
  if (fromVoice || STATE.soundOn) {
    if (battleRecognition) {
      try { battleRecognition.onend = null; battleRecognition.abort(); } catch {}
      battleRecognition = null;
    }
    BATTLE.phase = 'ai_speaking';
    BATTLE.statusText = '추천 한자를 들려주고 있어요...';
    renderApp();
    speakBattleLine(hintSpeech.replace(/[一-龥()（）]/g, ''), sid, () => {
      if (sid !== BATTLE.sessionId || BATTLE.phase === 'ended' || BATTLE.phase === 'paused') return;
      if (BATTLE.autoListen && BATTLE.micSupported && !BATTLE.micDenied) startBattleListening();
      else { BATTLE.phase = 'listening'; renderApp(); }
    });
  } else {
    renderApp();
  }
}

function repeatBattleAiLine() {
  if (!BATTLE.lastAiSpeak) return;
  SFX.pop();
  if (battleRecognition) {
    try { battleRecognition.onend = null; battleRecognition.abort(); } catch {}
    battleRecognition = null;
  }
  const sid = BATTLE.sessionId;
  BATTLE.phase = 'ai_speaking';
  BATTLE.statusText = '상대 대사를 다시 듣고 있어요...';
  renderApp();
  speakBattleLine(BATTLE.lastAiSpeak, sid, () => {
    if (sid !== BATTLE.sessionId || BATTLE.phase === 'ended' || BATTLE.phase === 'paused') return;
    if (BATTLE.autoListen && BATTLE.micSupported && !BATTLE.micDenied) startBattleListening();
    else { BATTLE.phase = 'listening'; renderApp(); }
  });
}

function pauseBattleGame() {
  SFX.pop();
  stopBattleVoice();
  BATTLE.phase = 'paused';
  BATTLE.statusText = '일시정지 상태예요. 준비되면 이어하기를 누르세요.';
  renderApp();
}

function resumeBattleGame() {
  SFX.pop();
  BATTLE.silenceCount = 0;
  if (BATTLE.micSupported && !BATTLE.micDenied) {
    startBattleListening();
  } else {
    BATTLE.phase = 'listening';
    BATTLE.statusText = '아래 입력창이나 추천 한자로 계속 대결하세요!';
    renderApp();
  }
}

function endBattleGame(reason = 'stopped') {
  stopBattleVoice();
  BATTLE.phase = 'ended';
  BATTLE.resultReason = reason;

  const boss = BATTLE_BOSSES[BATTLE.bossIdx];
  if (reason === 'victory') {
    SFX.battleWin();
    launchConfetti();
    BATTLE.starsEarned += boss.reward;
    STATE.battleBossWins = (STATE.battleBossWins || 0) + 1;
    addStars(boss.reward, `${boss.name} 격파!`);
    speakText(boss.winLine, 'ko-KR', 1.02);
  } else if (reason === 'defeat') {
    SFX.battleLose();
    const consolation = Math.min(10, BATTLE.turn * 2);
    if (consolation > 0) {
      BATTLE.starsEarned += consolation;
      addStars(consolation, '보스전 도전 보너스!');
    }
    speakText(boss.loseLine, 'ko-KR', 1.0);
  } else {
    SFX.fanfare();
    const bonus = Math.min(15, Math.floor(BATTLE.turn / 2) * 2);
    if (bonus > 0) {
      BATTLE.starsEarned += bonus;
      addStars(bonus, `한자 배틀 ${BATTLE.turn}턴 완주!`);
    }
  }
  saveState();
  renderApp();
}

function toggleBattleTextInput() {
  SFX.pop();
  BATTLE.showTextInput = !BATTLE.showTextInput;
  renderApp();
  if (BATTLE.showTextInput) {
    setTimeout(() => {
      const inp = document.getElementById('battleTextInput');
      if (inp) inp.focus();
    }, 50);
  }
}

function toggleBattleLog() {
  SFX.pop();
  BATTLE.showLog = !BATTLE.showLog;
  renderApp();
}

function speakEncounteredCard(hunEum, word) {
  SFX.pop();
  speakText(`${hunEum}, ${word}`, 'ko-KR', 0.96);
}

/* ============================================================
   BATTLE ARENA UI RENDERER (Matches Teen/Tween Dark+Card Design)
   ============================================================ */
function renderBattleScreen() {
  if (BATTLE.phase === 'setup') return renderBattleSetup();
  if (BATTLE.phase === 'ended') return renderBattleSummary();
  return renderBattleArena();
}

function renderBattleSetup() {
  const bestRelay = STATE.battleBestRelay || 0;
  const bossWins = STATE.battleBossWins || 0;
  return `
    <div class="flex items-center justify-between gap-2">
      <button onclick="navigate('home')" class="back-btn">${icon('chevronLeft', 16, 2.5)}<span>홈</span></button>
      <span class="unit-chip">음성 한자 배틀</span>
      <span class="count-chip">최고 ${bestRelay}턴</span>
    </div>

    <!-- Hero Card -->
    <section class="battle-hero">
      <div class="flex items-start justify-between gap-3">
        <div>
          <div class="text-[11px] font-extrabold tracking-widest uppercase text-amber-300">VOICE HANJA BATTLE</div>
          <h2 class="text-2xl font-black text-white mt-1">말로 겨루는 한자 싸움</h2>
          <p class="text-xs sm:text-sm font-semibold text-slate-300 mt-1.5 leading-relaxed">
            "공격!" → "막을 방(防)!" → "충격파!" → "깨뜨릴 파(破)!"<br/>
            음성으로 주거니 받거니 끝없이 이어지는 한자 대결
          </p>
        </div>
        <div class="battle-hero-glyph">戰</div>
      </div>
      <div class="grid grid-cols-2 gap-2.5 mt-4">
        <div class="px-3 py-2 rounded-xl bg-white/10 text-white text-xs font-bold flex items-center justify-between">
          <span class="text-slate-300">릴레이 최고</span><span class="font-black text-amber-300">${bestRelay}턴</span>
        </div>
        <div class="px-3 py-2 rounded-xl bg-white/10 text-white text-xs font-bold flex items-center justify-between">
          <span class="text-slate-300">보스 격파</span><span class="font-black text-emerald-300">${bossWins}승</span>
        </div>
      </div>
    </section>

    <!-- Mode Picker (2-column square-ish cards) -->
    <section class="space-y-2">
      <div class="section-label"><span>배틀 모드 선택</span><small>언제든 전환 가능</small></div>
      <div class="grid grid-cols-2 gap-3">
        <button onclick="setBattleMode('relay')" class="battle-mode-card ${BATTLE.mode === 'relay' ? 'on' : ''}">
          <div class="flex items-center justify-between">
            <span class="text-2xl font-black text-indigo-600">∞</span>
            ${BATTLE.mode === 'relay' ? '<span class="chip-on">선택됨</span>' : ''}
          </div>
          <div>
            <div class="font-black text-slate-900 text-base">무한 릴레이</div>
            <div class="text-xs font-semibold text-slate-500 mt-0.5">HP 제한 없이 계속 주거니 받거니 기록 도전</div>
          </div>
        </button>

        <button onclick="setBattleMode('boss')" class="battle-mode-card ${BATTLE.mode === 'boss' ? 'on' : ''}">
          <div class="flex items-center justify-between">
            <span class="text-2xl font-black text-rose-600">劍</span>
            ${BATTLE.mode === 'boss' ? '<span class="chip-on">선택됨</span>' : ''}
          </div>
          <div>
            <div class="font-black text-slate-900 text-base">보스 배틀</div>
            <div class="text-xs font-semibold text-slate-500 mt-0.5">상성·훈음 크리티컬로 보스 HP 격파!</div>
          </div>
        </button>
      </div>
    </section>

    ${BATTLE.mode === 'boss' ? `
      <section class="space-y-2">
        <div class="section-label"><span>상대 보스 선택</span><small>목표 급수 ${STATE.targetGrade}급</small></div>
        <div class="grid grid-cols-3 gap-2.5">
          ${BATTLE_BOSSES.map((b, i) => `
            <button onclick="setBattleBoss(${i})" class="p-3 rounded-2xl border text-left transition-all flex flex-col justify-between gap-2 ${
              BATTLE.bossIdx === i
                ? 'bg-slate-900 text-white border-indigo-500 ring-2 ring-indigo-400'
                : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
            }">
              <div class="flex items-center justify-between">
                <span class="w-9 h-9 rounded-xl bg-gradient-to-br ${b.accent} text-white font-black text-lg flex items-center justify-center">${b.glyph}</span>
                <span class="text-[11px] font-extrabold ${BATTLE.bossIdx === i ? 'text-amber-300' : 'text-amber-600'}">★+${b.reward}</span>
              </div>
              <div>
                <div class="font-black text-sm leading-tight">${b.name}</div>
                <div class="text-[11px] font-semibold mt-0.5 ${BATTLE.bossIdx === i ? 'text-slate-300' : 'text-slate-500'}">${b.title}</div>
                <div class="text-[11px] font-extrabold mt-1 ${BATTLE.bossIdx === i ? 'text-rose-300' : 'text-rose-600'}">HP ${b.hp}</div>
              </div>
            </button>
          `).join('')}
        </div>
      </section>
    ` : ''}

    <!-- Quick Options -->
    <section class="kid-card p-4 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <div>
          <div class="text-sm font-black text-slate-900">선공 선택</div>
          <div class="text-xs font-semibold text-slate-500">누가 먼저 한자를 외칠까요?</div>
        </div>
        <div class="seg grid-cols-2 w-44">
          <button onclick="setBattleFirstTurn('player')" class="seg-btn seg-sm ${BATTLE.firstTurn === 'player' ? 'on' : ''}">내가 먼저</button>
          <button onclick="setBattleFirstTurn('ai')" class="seg-btn seg-sm ${BATTLE.firstTurn === 'ai' ? 'on' : ''}">AI 선공</button>
        </div>
      </div>
      <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <div>
          <div class="text-sm font-black text-slate-900">연속 음성 자동 진행</div>
          <div class="text-xs font-semibold text-slate-500">상대 반격이 끝나면 자동으로 마이크가 켜져요</div>
        </div>
        <button onclick="toggleBattleAutoListen()" class="px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
          BATTLE.autoListen ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
        }">${BATTLE.autoListen ? 'ON · 자동' : 'OFF · 수동'}</button>
      </div>
      <div class="text-[11.5px] font-semibold text-slate-500 bg-slate-50 rounded-xl px-3 py-2">
        음성 명령어: <b>"힌트"</b>(추천 한자) · <b>"다시"</b>(다시 듣기) · <b>"잠깐"</b>(일시정지) · <b>"그만"</b>(종료)
      </div>
    </section>

    <button onclick="startBattleGame()" class="jelly jelly-blue w-full py-4 text-base font-black flex items-center justify-center gap-2">
      ${icon('mic', 20)}<span>음성 한자 배틀 시작!</span>
    </button>
  `;
}

function renderBattleArena() {
  const boss = BATTLE_BOSSES[BATTLE.bossIdx];
  const aiMove = BATTLE.lastAiMove;
  const pMove = BATTLE.lastPlayerMove;
  const aiType = aiMove ? BATTLE_TYPES[aiMove.type] : null;
  const pType = pMove ? BATTLE_TYPES[pMove.type] : null;
  const isListening = BATTLE.phase === 'listening';
  const micLive = isListening && BATTLE.micSupported && !BATTLE.micDenied && !!battleRecognition;
  const isSpeaking = BATTLE.phase === 'ai_speaking';
  const isPaused = BATTLE.phase === 'paused';
  const hints = BATTLE.showHints ? getBattleHints() : [];

  const bossHpPct = Math.round((BATTLE.bossHp / BATTLE.bossMaxHp) * 100);
  const playerHpPct = Math.round((BATTLE.playerHp / BATTLE.playerMaxHp) * 100);

  return `
    <!-- Top Arena Bar -->
    <div class="flex items-center justify-between gap-1.5">
      <button onclick="endBattleGame('stopped')" class="back-btn shrink-0">${icon('chevronLeft', 16, 2.5)}<span>종료</span></button>
      <div class="flex items-center gap-1.5 min-w-0">
        <span class="px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-extrabold whitespace-nowrap">${BATTLE.mode === 'boss' ? boss.name : '무한 릴레이'}</span>
        <span class="count-chip whitespace-nowrap">${BATTLE.turn}턴${BATTLE.combo >= 2 ? ` · ${BATTLE.combo}연속` : ''}</span>
      </div>
      <button onclick="${isPaused ? 'resumeBattleGame()' : 'pauseBattleGame()'}" class="px-3 py-1.5 rounded-xl bg-white border border-slate-300 text-xs font-extrabold text-slate-700 shrink-0">
        ${isPaused ? '계속' : '일시정지'}
      </button>
    </div>

    <!-- Arena Stage -->
    <section class="battle-stage">
      <!-- Opponent (AI) Side -->
      <div class="battle-side">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-9 h-9 rounded-xl bg-gradient-to-br ${BATTLE.mode === 'boss' ? boss.accent : 'from-indigo-500 to-violet-700'} text-white font-black text-lg flex items-center justify-center shrink-0">
              ${BATTLE.mode === 'boss' ? boss.glyph : '對'}
            </span>
            <div class="min-w-0">
              <div class="text-xs font-black text-white truncate">${BATTLE.mode === 'boss' ? boss.name : '한자 AI 라이벌'}</div>
              ${BATTLE.mode === 'boss'
                ? `<div class="text-[11px] font-bold text-rose-300">HP ${BATTLE.bossHp} / ${BATTLE.bossMaxHp}</div>`
                : `<div class="text-[11px] font-bold text-slate-400">등장 한자 ${BATTLE.encountered.length}자</div>`}
            </div>
          </div>
          ${aiMove ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${aiType.chip}">${aiType.label}${aiMove.grade ? ` · ${aiMove.grade}급` : ''}</span>` : ''}
        </div>

        ${BATTLE.mode === 'boss' ? `
          <div class="hp-track mt-2"><div class="hp-fill boss" style="width:${bossHpPct}%"></div></div>
        ` : ''}

        <div class="mt-3 flex items-center gap-3">
          ${aiMove ? `
            <div class="battle-hanja-tile overflow-hidden bg-gradient-to-br ${aiType.bg} ${isSpeaking ? 'battle-pop' : ''}">
              <div class="${aiMove.hanja.length >= 2 ? 'text-xl' : 'text-3xl sm:text-4xl'} font-black text-white leading-none">${aiMove.hanja}</div>
            </div>
            <div class="min-w-0 flex-1">
              <div class="text-base sm:text-lg font-black text-white leading-tight">${aiMove.hunEum} <span class="text-amber-300 text-sm">(${aiMove.word})</span></div>
              <div class="text-xs sm:text-sm font-semibold text-slate-200 mt-1 leading-snug">"${BATTLE.lastAiLine}"</div>
            </div>
          ` : `
            <div class="w-full py-3 px-3.5 rounded-2xl bg-white/10 text-center text-sm font-bold text-slate-200">
              "${BATTLE.lastAiLine || '먼저 공격할 한자를 외쳐보세요!'}"
            </div>
          `}
        </div>
      </div>

      <!-- Center Clash Banner -->
      <div class="battle-vs-row">
        <span class="battle-vs-badge ${BATTLE.clashInfo && BATTLE.clashInfo.tone === 'crit' ? 'crit' : ''}">
          ${BATTLE.clashInfo
            ? `${BATTLE.clashInfo.verdict}${BATTLE.mode === 'boss' && BATTLE.clashInfo.dmgToBoss ? ` (-${BATTLE.clashInfo.dmgToBoss})` : ''}`
            : 'VS'}
        </span>
        ${BATTLE.clashInfo && BATTLE.clashInfo.bonusText
          ? `<span class="text-[11px] font-extrabold text-amber-300">${BATTLE.clashInfo.bonusText}</span>`
          : ''}
      </div>

      <!-- Player Side -->
      <div class="battle-side player">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white font-black text-sm flex items-center justify-center">나</span>
            <div>
              <div class="text-xs font-black text-white">내 한자</div>
              ${BATTLE.mode === 'boss' ? `<div class="text-[11px] font-bold text-emerald-300">HP ${BATTLE.playerHp} / ${BATTLE.playerMaxHp}</div>` : ''}
            </div>
          </div>
          ${pMove ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${pType.chip}">${pType.label}${pMove.grade ? ` · ${pMove.grade}급` : ''}</span>` : ''}
        </div>

        ${BATTLE.mode === 'boss' ? `
          <div class="hp-track mt-2"><div class="hp-fill player" style="width:${playerHpPct}%"></div></div>
        ` : ''}

        <div class="mt-3 flex items-center gap-3">
          ${pMove ? `
            <div class="battle-hanja-tile overflow-hidden bg-gradient-to-br ${pType.bg} ${BATTLE.phase === 'clash' ? 'battle-pop' : ''}">
              <div class="${pMove.hanja.length >= 2 ? 'text-xl' : 'text-3xl sm:text-4xl'} font-black text-white leading-none">${pMove.hanja}</div>
            </div>
            <div class="min-w-0 flex-1">
              <div class="text-base sm:text-lg font-black text-white leading-tight">${pMove.hunEum} <span class="text-sky-300 text-sm">(${pMove.word})</span></div>
              <div class="text-xs font-semibold text-slate-300 mt-1">내 음성: "${BATTLE.lastSpokenRaw}"</div>
            </div>
          ` : `
            <div class="w-full py-2.5 px-3 rounded-xl bg-white/5 text-center text-xs font-bold text-slate-400">
              예시: "공격!", "막을 방!", "충격파!", "깨뜨릴 파!", "불 화!"
            </div>
          `}
        </div>
      </div>
    </section>

    <!-- Live Voice Controller -->
    <section class="kid-card p-4 space-y-3">
      <div class="flex items-center gap-3">
        <button onclick="${isPaused ? 'resumeBattleGame()' : 'startBattleListening()'}"
          class="relative w-16 h-16 rounded-full shrink-0 flex items-center justify-center text-white shadow-lg transition-transform active:scale-95 ${
            micLive ? 'bg-rose-500' : isSpeaking ? 'bg-indigo-600' : 'bg-slate-800'
          }" aria-label="말하기">
          ${micLive ? '<span class="mic-ring"></span>' : ''}
          ${icon('mic', 28)}
        </button>
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2">
            <span class="text-sm font-black ${micLive ? 'text-rose-600' : isSpeaking ? 'text-indigo-700' : 'text-slate-800'}">
              ${micLive ? '지금 외쳐보세요!' : isSpeaking ? '상대 반격 중 (탭하면 바로 끼어들기)' : isPaused ? '일시정지됨' : (BATTLE.micDenied || !BATTLE.micSupported) ? '입력창·힌트로 대결 (마이크 탭 재시도)' : '마이크를 눌러 말하세요'}
            </span>
          </div>
          <div id="battleLiveTranscript" class="text-xs sm:text-sm font-bold text-slate-600 mt-0.5 truncate">
            ${BATTLE.interimText ? `"${BATTLE.interimText}..."` : BATTLE.statusText}
          </div>
        </div>
      </div>

      <!-- Action Toolbar -->
      <div class="grid grid-cols-4 gap-1.5">
        <button onclick="triggerBattleHint(false)" class="py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-extrabold">힌트</button>
        <button onclick="repeatBattleAiLine()" class="py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 text-xs font-extrabold">다시 듣기</button>
        <button onclick="toggleBattleTextInput()" class="py-2 rounded-xl ${BATTLE.showTextInput ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-100 text-slate-700 border-slate-200'} border text-xs font-extrabold">직접 입력</button>
        <button onclick="toggleBattleLog()" class="py-2 rounded-xl ${BATTLE.showLog ? 'bg-slate-800 text-white border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'} border text-xs font-extrabold">기록 (${BATTLE.history.length})</button>
      </div>

      <!-- Hint Chips (shown when user asks for hint) -->
      ${BATTLE.showHints && hints.length ? `
        <div class="p-3 rounded-2xl bg-amber-50/90 border border-amber-200 space-y-2">
          <div class="text-xs font-extrabold text-amber-900">지금 반격하기 좋은 추천 한자 (말하거나 눌러서 발동!)</div>
          <div class="grid grid-cols-3 gap-2">
            ${hints.map(h => `
              <button onclick="pickBattleHintMove('${escapeQuotes(h.hunEum)}')"
                class="p-2 rounded-xl bg-white border border-amber-300 text-center hover:bg-amber-100 transition-all">
                <div class="text-2xl font-black text-slate-900 leading-none">${h.hanja}</div>
                <div class="text-[11px] font-extrabold text-amber-800 mt-1 truncate">${h.hunEum}</div>
                <div class="text-[10px] font-bold text-slate-500">${h.word}${h.grade ? ` · ${h.grade}급` : ''}</div>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Fallback Direct Text Input -->
      ${BATTLE.showTextInput ? `
        <form onsubmit="event.preventDefault(); submitBattleTextInput();" class="flex gap-2">
          <input id="battleTextInput" type="text" placeholder="예: 공격, 막을 방, 충격파, 파괴, 불 화"
            class="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:outline-none focus:border-indigo-500" />
          <button type="submit" class="jelly jelly-blue px-4 py-2.5 text-xs font-black shrink-0">발동!</button>
        </form>
      ` : ''}

      <!-- Collapsible Battle Turn Log -->
      ${BATTLE.showLog ? `
        <div class="max-h-48 overflow-y-auto space-y-1.5 pt-2 border-t border-slate-100">
          ${BATTLE.history.length ? BATTLE.history.map(item => `
            <div class="px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 ${
              item.who === 'player' ? 'bg-indigo-50 text-indigo-950' : 'bg-slate-100 text-slate-800'
            }">
              <div class="min-w-0">
                <span class="font-black">${item.who === 'player' ? '나' : 'AI'}</span>
                <span class="font-black text-sm mx-1">${item.hanja}</span>
                <span class="font-bold">${item.hunEum} (${item.word})</span>
              </div>
              <span class="text-[10px] font-extrabold shrink-0 text-slate-500">${BATTLE_TYPES[item.type]?.label || ''}</span>
            </div>
          `).join('') : '<div class="text-xs text-slate-400 text-center py-2">아직 대결 기록이 없어요.</div>'}
        </div>
      ` : ''}
    </section>
  `;
}

function renderBattleSummary() {
  const boss = BATTLE_BOSSES[BATTLE.bossIdx];
  const isWin = BATTLE.resultReason === 'victory';
  const isLose = BATTLE.resultReason === 'defeat';
  const headline = isWin
    ? `${boss.name} 격파 성공!`
    : isLose
    ? `${boss.name}에게 아쉽게 패배!`
    : `${BATTLE.turn}턴 한자 배틀 완주!`;

  return `
    <section class="battle-hero text-center space-y-2">
      <div class="text-xs font-extrabold tracking-widest uppercase ${isWin ? 'text-amber-300' : 'text-sky-300'}">
        ${isWin ? 'VICTORY' : isLose ? 'CHALLENGE AGAIN' : 'BATTLE REPORT'}
      </div>
      <h2 class="text-2xl font-black text-white">${headline}</h2>
      <div class="grid grid-cols-3 gap-2 pt-3">
        <div class="p-2.5 rounded-xl bg-white/10">
          <div class="text-[11px] font-bold text-slate-300">총 턴 수</div>
          <div class="text-xl font-black text-white mt-0.5">${BATTLE.turn}턴</div>
        </div>
        <div class="p-2.5 rounded-xl bg-white/10">
          <div class="text-[11px] font-bold text-slate-300">최대 상성 콤보</div>
          <div class="text-xl font-black text-amber-300 mt-0.5">${BATTLE.maxCombo}</div>
        </div>
        <div class="p-2.5 rounded-xl bg-white/10">
          <div class="text-[11px] font-bold text-slate-300">획득한 별</div>
          <div class="text-xl font-black text-emerald-300 mt-0.5">+${BATTLE.starsEarned}</div>
        </div>
      </div>
    </section>

    <section class="kid-card p-4 space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-black text-slate-900">이번 싸움에서 나온 한자 (${BATTLE.encountered.length}자)</h3>
        <span class="text-xs font-bold text-slate-500">누르면 발음 재생</span>
      </div>
      ${BATTLE.encountered.length ? `
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          ${BATTLE.encountered.map(h => {
            const tm = BATTLE_TYPES[h.type] || BATTLE_TYPES.attack;
            return `
              <button onclick="speakEncounteredCard('${escapeQuotes(h.hunEum)}', '${escapeQuotes(h.word)}')"
                class="p-3 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 text-left transition-all flex items-center gap-2.5">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${tm.bg} text-white font-black text-2xl flex items-center justify-center shrink-0">${h.hanja}</div>
                <div class="min-w-0">
                  <div class="font-black text-slate-900 text-sm truncate">${h.hunEum}</div>
                  <div class="text-xs font-bold text-slate-600 truncate">${h.word}</div>
                  <div class="text-[10px] font-extrabold text-slate-400 mt-0.5">${tm.label}${h.grade ? ` · ${h.grade}급` : ''}</div>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      ` : '<p class="text-sm font-semibold text-slate-500">다음 대결에서는 다양한 한자를 외쳐보세요!</p>'}
    </section>

    <div class="grid grid-cols-2 gap-3">
      <button onclick="startBattleGame()" class="jelly jelly-blue py-3.5 text-sm font-black">다시 대결하기</button>
      <button onclick="navigate('home')" class="jelly jelly-white py-3.5 text-sm font-extrabold">홈으로</button>
    </div>
  `;
}
