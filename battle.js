/* ============================================================
   VOICE HANJA BATTLE ("음성 한자 배틀" — 무한 릴레이 & 보스 배틀)
   v1.4.0: Compound Hanja Words (방어=防禦) + Single Hanja +
           Improved Continuous Voice Capture + 14-Attribute Counter Engine
   ============================================================ */

const BATTLE_TYPES = {
  attack:  { label: '공격',     color: '#B93815', bg: 'from-[#B93815] to-[#7F240D]', chip: 'bg-[#FBF0EC] text-[#8F2A10] border-[#E7C2B6]', glyph: '攻' },
  defense: { label: '방어',     color: '#1E40AF', bg: 'from-[#1E40AF] to-[#172D73]', chip: 'bg-[#EEF2FA] text-[#1E3A8A] border-[#C7D4EC]', glyph: '防' },
  pierce:  { label: '충격·관통', color: '#9A4A0B', bg: 'from-[#B45309] to-[#78350F]', chip: 'bg-[#FBF2E6] text-[#854D0E] border-[#E6CEB2]', glyph: '衝' },
  destroy: { label: '파괴',     color: '#991B1B', bg: 'from-[#991B1B] to-[#611111]', chip: 'bg-[#FBECEC] text-[#7F1D1D] border-[#E5BFC0]', glyph: '破' },
  fire:    { label: '화염',     color: '#C2410C', bg: 'from-[#C2410C] to-[#7C2D12]', chip: 'bg-[#FDF0EA] text-[#9A3412] border-[#E9C5B5]', glyph: '火' },
  water:   { label: '수·빙',    color: '#0E5E7A', bg: 'from-[#0E5E7A] to-[#0B3F52]', chip: 'bg-[#EAF3F6] text-[#0C4A60] border-[#BBD4DE]', glyph: '水' },
  thunder: { label: '번개',     color: '#9A5B06', bg: 'from-[#9A5B06] to-[#6B3E04]', chip: 'bg-[#FBF3E4] text-[#7C4904] border-[#E6D0AB]', glyph: '雷' },
  wind:    { label: '바람',     color: '#0F6B63', bg: 'from-[#0F6B63] to-[#0B4A45]', chip: 'bg-[#EAF4F3] text-[#0D534D] border-[#B8D7D4]', glyph: '風' },
  earth:   { label: '대지·강철', color: '#44403C', bg: 'from-[#57534E] to-[#2E2A27]', chip: 'bg-[#F1EFEC] text-[#3F3A36] border-[#D3CEC7]', glyph: '山' },
  light:   { label: '빛',       color: '#8C6208', bg: 'from-[#A16207] to-[#6B4105]', chip: 'bg-[#FBF4E4] text-[#784A06] border-[#E5D3AD]', glyph: '光' },
  dark:    { label: '어둠',     color: '#1E293B', bg: 'from-[#273142] to-[#11151C]', chip: 'bg-[#ECEFF3] text-[#1E293B] border-[#C8CFD8]', glyph: '暗' },
  control: { label: '봉인·속박', color: '#3F4A59', bg: 'from-[#475569] to-[#1E293B]', chip: 'bg-[#EEF1F5] text-[#334155] border-[#C9D1DC]', glyph: '封' },
  evade:   { label: '회피·반사', color: '#115E59', bg: 'from-[#115E59] to-[#0B3B38]', chip: 'bg-[#E9F3F2] text-[#0F4D49] border-[#B7D4D1]', glyph: '鏡' },
  heal:    { label: '회복·각성', color: '#166534', bg: 'from-[#166534] to-[#0E4022]', chip: 'bg-[#EBF4EE] text-[#14532D] border-[#BBD6C4]', glyph: '生' }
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
    accent: 'from-[#0E5E7A] to-[#0B394A]',
    glyph: '龍',
    intro: '청룡 수호자 등장! 어떤 한자로 덤벼올지 보여줘!',
    winLine: '크윽, 대단한 한자 실력이군! 네 승리다!',
    loseLine: '한자를 조금 더 익힌 뒤 다시 도전해 보세요.'
  },
  {
    id: 'tiger',
    name: '백호 검객',
    title: '추천 · 5급 목표 집중',
    hp: 100,
    reward: 40,
    grades: [6, 5, 4],
    accent: 'from-[#B93815] to-[#7A230C]',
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
    accent: 'from-[#2A303C] to-[#111419]',
    glyph: '魔',
    intro: '흑암 마왕의 영역에 온 걸 환영한다! 최강의 한자를 외쳐보아라!',
    winLine: '이럴 수가! 내 어둠을 한자로 깨뜨리다니, 네가 최강이다!',
    loseLine: '후후, 아직 부족하다! 더 강력한 한자로 다시 도전해라!'
  }
];

/* ============================================================
   COMPOUND HANJA WORDS (2~3자 한자어 + 글자별 훈음 분해)
   e.g. "방어 막을 방 막을 어" -> 防禦 (방어: 막을 방 · 막을 어)
   ============================================================ */
const BATTLE_COMPOUNDS = [
  // Attack
  { id: 'c-atk-1', hanja: '攻擊', word: '공격', grade: 4, type: 'attack', power: 2,
    chars: [{ c: '攻', h: '칠 공' }, { c: '擊', h: '칠 격' }],
    aliases: ['공격', '공겨', '공격해', '맹공', '총공격', '선공'],
    aiLine: '공격! 칠 공, 칠 격! 정면으로 밀고 들어간다!' },
  { id: 'c-atk-2', hanja: '打擊', word: '타격', grade: 4, type: 'attack', power: 2,
    chars: [{ c: '打', h: '칠 타' }, { c: '擊', h: '칠 격' }],
    aliases: ['타격', '타겨', '강타', '일격', '연타', '직격'],
    aiLine: '타격! 칠 타, 칠 격! 번개 같은 강타다!' },
  { id: 'c-atk-3', hanja: '斬擊', word: '참격', grade: 2, type: 'attack', power: 3,
    chars: [{ c: '斬', h: '벨 참' }, { c: '擊', h: '칠 격' }],
    aliases: ['참격', '참겨', '베기', '칼베기', '검격', '검기'],
    aiLine: '참격! 벨 참, 칠 격! 날카롭게 베어버린다!' },
  { id: 'c-atk-4', hanja: '突擊', word: '돌격', grade: 4, type: 'attack', power: 2,
    chars: [{ c: '突', h: '부딪힐 돌' }, { c: '擊', h: '칠 격' }],
    aliases: ['돌격', '돌겨', '돌진공격', '전면돌격'],
    aiLine: '돌격! 부딪힐 돌, 칠 격! 거침없이 돌격한다!' },
  { id: 'c-atk-5', hanja: '奇襲', word: '기습', grade: 3, type: 'attack', power: 2,
    chars: [{ c: '奇', h: '기이할 기' }, { c: '襲', h: '엄습할 습' }],
    aliases: ['기습', '기습공격', '급습', '암습'],
    aiLine: '기습! 빈틈을 파고드는 번개 기습이다!' },
  { id: 'c-atk-6', hanja: '發射', word: '발사', grade: 5, type: 'attack', power: 2,
    chars: [{ c: '發', h: '필 발' }, { c: '射', h: '쏠 사' }],
    aliases: ['발사', '사격', '연사', '난사'],
    aiLine: '발사! 필 발, 쏠 사! 연달아 쏘아 올린다!' },
  { id: 'c-atk-7', hanja: '反擊', word: '반격', grade: 4, type: 'attack', power: 3,
    chars: [{ c: '反', h: '되돌릴 반' }, { c: '擊', h: '칠 격' }],
    aliases: ['반격', '반겨', '역습', '카운터공격'],
    aiLine: '반격! 되돌릴 반, 칠 격! 매서운 반격이다!' },

  // Defense
  { id: 'c-def-1', hanja: '防禦', word: '방어', grade: 5, type: 'defense', power: 2,
    chars: [{ c: '防', h: '막을 방' }, { c: '禦', h: '막을 어' }],
    aliases: ['방어', '방허', '바어', '방어막', '방어벽', '철벽방어', '절대방어', '방어술'],
    aiLine: '방어! 막을 방, 막을 어! 빈틈없는 방어막으로 막아낸다!' },
  { id: 'c-def-2', hanja: '守護', word: '수호', grade: 5, type: 'defense', power: 2,
    chars: [{ c: '守', h: '지킬 수' }, { c: '護', h: '도울 호' }],
    aliases: ['수호', '수비', '보호', '엄호', '수호막', '보호막'],
    aiLine: '수호! 지킬 수, 도울 호! 굳건하게 막아낸다!' },
  { id: 'c-def-3', hanja: '鐵壁', word: '철벽', grade: 5, type: 'defense', power: 3,
    chars: [{ c: '鐵', h: '쇠 철' }, { c: '壁', h: '벽 벽' }],
    aliases: ['철벽', '장벽', '방벽', '성벽', '철벽수비'],
    aiLine: '철벽! 쇠 철, 벽 벽! 강철 장벽으로 완벽히 막아낸다!' },
  { id: 'c-def-4', hanja: '防牌', word: '방패', grade: 4, type: 'defense', power: 2,
    chars: [{ c: '防', h: '막을 방' }, { c: '牌', h: '패 패' }],
    aliases: ['방패', '방페', '방패막', '황금방패', '무적방패', '쉴드', '실드'],
    aiLine: '방패! 단단한 황금 방패로 충격을 튕겨낸다!' },
  { id: 'c-def-5', hanja: '結界', word: '결계', grade: 5, type: 'defense', power: 3,
    chars: [{ c: '結', h: '맺을 결' }, { c: '界', h: '지경 계' }],
    aliases: ['결계', '결게', '배리어', '방어결계', '수호결계'],
    aiLine: '결계! 맺을 결, 지경 계! 사방을 감싸는 결계를 펼친다!' },
  { id: 'c-def-6', hanja: '遮斷', word: '차단', grade: 4, type: 'defense', power: 2,
    chars: [{ c: '遮', h: '가릴 차' }, { c: '斷', h: '끊을 단' }],
    aliases: ['차단', '봉쇄', '저지', '완전차단'],
    aiLine: '차단! 가릴 차, 끊을 단! 공격을 완전히 차단한다!' },

  // Pierce / Shockwave
  { id: 'c-prc-1', hanja: '衝擊波', word: '충격파', grade: 4, type: 'pierce', power: 3,
    chars: [{ c: '衝', h: '부딪힐 충' }, { c: '擊', h: '칠 격' }, { c: '波', h: '물결 파' }],
    aliases: ['충격파', '충겨파', '충격과', '충격', '쇼크웨이브', '파동포'],
    aiLine: '충격파! 부딪힐 충, 칠 격, 물결 파! 방어막을 통째로 밀어버린다!' },
  { id: 'c-prc-2', hanja: '貫通', word: '관통', grade: 4, type: 'pierce', power: 3,
    chars: [{ c: '貫', h: '꿸 관' }, { c: '通', h: '통할 통' }],
    aliases: ['관통', '관동', '간통', '관통탄', '꿰뚫기'],
    aiLine: '관통! 꿸 관, 통할 통! 어떤 방패도 꿰뚫고 지나간다!' },
  { id: 'c-prc-3', hanja: '振動', word: '진동', grade: 4, type: 'pierce', power: 2,
    chars: [{ c: '振', h: '떨칠 진' }, { c: '動', h: '움직일 동' }],
    aliases: ['진동', '진동파', '지진', '대지진', '지진파'],
    aiLine: '진동! 땅을 뒤흔드는 진동파로 균형을 무너뜨린다!' },
  { id: 'c-prc-4', hanja: '波動', word: '파동', grade: 5, type: 'pierce', power: 2,
    chars: [{ c: '波', h: '물결 파' }, { c: '動', h: '움직일 동' }],
    aliases: ['파동', '음파', '초음파', '에너지파', '기공파', '열파'],
    aiLine: '파동! 물결 파, 움직일 동! 거센 에너지 파동이다!' },
  { id: 'c-prc-5', hanja: '突破', word: '돌파', grade: 4, type: 'pierce', power: 3,
    chars: [{ c: '突', h: '부딪힐 돌' }, { c: '破', h: '깨뜨릴 파' }],
    aliases: ['돌파', '정면돌파', '돌진'],
    aiLine: '돌파! 부딪힐 돌, 깨뜨릴 파! 방어선을 정면 돌파한다!' },
  { id: 'c-prc-6', hanja: '砲擊', word: '포격', grade: 3, type: 'pierce', power: 3,
    chars: [{ c: '砲', h: '대포 포' }, { c: '擊', h: '칠 격' }],
    aliases: ['포격', '대포', '포탄', '미사일', '레이저', '광선포', '빔'],
    aiLine: '포격! 대포 포, 칠 격! 초강력 포격을 날린다!' },

  // Destroy
  { id: 'c-dst-1', hanja: '破壞', word: '파괴', grade: 5, type: 'destroy', power: 3,
    chars: [{ c: '破', h: '깨뜨릴 파' }, { c: '壞', h: '무너질 괴' }],
    aliases: ['파괴', '파게', '파개', '완전파괴', '격파', '파괴광선', '파괴해'],
    aiLine: '파괴! 깨뜨릴 파, 무너질 괴! 네 기술을 산산조각 부숴버린다!' },
  { id: 'c-dst-2', hanja: '粉碎', word: '분쇄', grade: 3, type: 'destroy', power: 3,
    chars: [{ c: '粉', h: '가루 분' }, { c: '碎', h: '부술 쇄' }],
    aliases: ['분쇄', '분세', '분새', '파쇄', '완전분쇄', '박살'],
    aiLine: '분쇄! 가루 분, 부술 쇄! 가루가 되도록 완전히 분쇄한다!' },
  { id: 'c-dst-3', hanja: '消滅', word: '소멸', grade: 4, type: 'destroy', power: 3,
    chars: [{ c: '消', h: '사라질 소' }, { c: '滅', h: '멸할 멸' }],
    aliases: ['소멸', '소멜', '멸망', '파멸', '전멸', '섬멸', '삭제'],
    aiLine: '소멸! 사라질 소, 멸할 멸! 흔적도 없이 소멸시켜 주마!' },
  { id: 'c-dst-4', hanja: '切斷', word: '절단', grade: 5, type: 'destroy', power: 2,
    chars: [{ c: '切', h: '끊을 절' }, { c: '斷', h: '끊을 단' }],
    aliases: ['절단', '양단', '일도양단'],
    aiLine: '절단! 끊을 절, 끊을 단! 기세를 단번에 잘라버린다!' },
  { id: 'c-dst-5', hanja: '爆發', word: '폭발', grade: 5, type: 'destroy', power: 3,
    chars: [{ c: '爆', h: '터질 폭' }, { c: '發', h: '필 발' }],
    aliases: ['폭발', '대폭발', '폭파', '폭탄', '빅뱅'],
    aiLine: '폭발! 터질 폭, 필 발! 모든 걸 날려버리는 대폭발이다!' },
  { id: 'c-dst-6', hanja: '崩壞', word: '붕괴', grade: 3, type: 'destroy', power: 2,
    chars: [{ c: '崩', h: '무너질 붕' }, { c: '壞', h: '무너질 괴' }],
    aliases: ['붕괴', '붕게', '완전붕괴'],
    aiLine: '붕괴! 무너질 붕, 무너질 괴! 중심부터 무너뜨린다!' },
  { id: 'c-dst-7', hanja: '解除', word: '해제', grade: 5, type: 'destroy', power: 2,
    chars: [{ c: '解', h: '풀 해' }, { c: '除', h: '덜 제' }],
    aliases: ['해제', '봉인해제', '해체', '분해', '해결'],
    aiLine: '해제! 풀 해, 덜 제! 네 봉인과 술법을 말끔히 풀어버린다!' },

  // Fire
  { id: 'c-fir-1', hanja: '火焰', word: '화염', grade: 4, type: 'fire', power: 3,
    chars: [{ c: '火', h: '불 화' }, { c: '炎', h: '불꽃 염' }],
    aliases: ['화염', '화엄', '하염', '화염구', '화염방사', '화염폭풍', '파이어볼', '불꽃'],
    aiLine: '화염! 불 화, 불꽃 염! 모든 걸 태우는 거대한 화염이다!' },
  { id: 'c-fir-2', hanja: '火山', word: '화산', grade: 8, type: 'fire', power: 3,
    chars: [{ c: '火', h: '불 화' }, { c: '山', h: '뫼 산' }],
    aliases: ['화산', '화산폭발', '용암', '마그마', '불바다'],
    aiLine: '화산! 불 화, 뫼 산! 뜨거운 용암이 뿜어져 나온다!' },
  { id: 'c-fir-3', hanja: '太陽', word: '태양', grade: 6, type: 'fire', power: 3,
    chars: [{ c: '太', h: '클 태' }, { c: '陽', h: '볕 양' }],
    aliases: ['태양', '태양열', '태양광', '폭염', '작열'],
    aiLine: '태양! 클 태, 볕 양! 작열하는 태양의 불꽃이다!' },

  // Water / Ice
  { id: 'c-wat-1', hanja: '氷結', word: '빙결', grade: 5, type: 'water', power: 3,
    chars: [{ c: '氷', h: '얼음 빙' }, { c: '結', h: '맺을 결' }],
    aliases: ['빙결', '빈결', '빙벽', '빙하', '얼음창', '아이스'],
    aiLine: '빙결! 얼음 빙, 맺을 결! 꽁꽁 얼려버린다!' },
  { id: 'c-wat-2', hanja: '凍結', word: '동결', grade: 4, type: 'water', power: 3,
    chars: [{ c: '凍', h: '얼 동' }, { c: '結', h: '맺을 결' }],
    aliases: ['동결', '절대영도', '냉기', '급속냉동'],
    aiLine: '동결! 얼 동, 맺을 결! 움직이지 못하게 얼려버린다!' },
  { id: 'c-wat-3', hanja: '海溢', word: '해일', grade: 6, type: 'water', power: 3,
    chars: [{ c: '海', h: '바다 해' }, { c: '溢', h: '넘칠 일' }],
    aliases: ['해일', '대해일', '쓰나미', '홍수', '물대포', '파도', '폭우'],
    aiLine: '해일! 바다 해, 넘칠 일! 거대한 해일로 불길을 덮어버린다!' },

  // Thunder
  { id: 'c-thd-1', hanja: '落雷', word: '낙뢰', grade: 4, type: 'thunder', power: 3,
    chars: [{ c: '落', h: '떨어질 락' }, { c: '雷', h: '우레 뢰' }],
    aliases: ['낙뢰', '낙레', '천둥', '천둥번개', '벼락', '청천벽력'],
    aiLine: '낙뢰! 떨어질 락, 우레 뢰! 하늘에서 내리꽂히는 벼락이다!' },
  { id: 'c-thd-2', hanja: '電擊', word: '전격', grade: 5, type: 'thunder', power: 3,
    chars: [{ c: '電', h: '번개 전' }, { c: '擊', h: '칠 격' }],
    aliases: ['전격', '번개', '번게', '전기', '감전', '방전', '라이트닝', '썬더', '플라즈마'],
    aiLine: '전격! 번개 전, 칠 격! 백만 볼트 전격으로 받아친다!' },

  // Wind
  { id: 'c-wnd-1', hanja: '颱風', word: '태풍', grade: 6, type: 'wind', power: 3,
    chars: [{ c: '颱', h: '태풍 태' }, { c: '風', h: '바람 풍' }],
    aliases: ['태풍', '폭풍', '회오리', '토네이도', '돌풍', '강풍', '질풍', '칼바람'],
    aiLine: '태풍! 거대한 회오리 바람으로 모두 날려버린다!' },

  // Earth / Metal
  { id: 'c-ert-1', hanja: '鋼鐵', word: '강철', grade: 5, type: 'earth', power: 3,
    chars: [{ c: '鋼', h: '강철 강' }, { c: '鐵', h: '쇠 철' }],
    aliases: ['강철', '강철갑옷', '금강석', '다이아몬드'],
    aiLine: '강철! 강철 강, 쇠 철! 단단한 강철의 힘으로 버텨낸다!' },
  { id: 'c-ert-2', hanja: '岩石', word: '암석', grade: 5, type: 'earth', power: 2,
    chars: [{ c: '岩', h: '바위 암' }, { c: '石', h: '돌 석' }],
    aliases: ['암석', '바위', '운석', '메테오', '낙석', '태산', '대지'],
    aiLine: '암석! 바위 암, 돌 석! 거대한 운석 바위를 떨어뜨린다!' },
  { id: 'c-ert-3', hanja: '重力', word: '중력', grade: 6, type: 'earth', power: 3,
    chars: [{ c: '重', h: '무거울 중' }, { c: '力', h: '힘 력' }],
    aliases: ['중력', '초중력', '인력', '자기장'],
    aiLine: '중력! 무거울 중, 힘 력! 초중력으로 꼼짝 못 하게 누른다!' },

  // Light & Dark
  { id: 'c-lgt-1', hanja: '閃光', word: '섬광', grade: 5, type: 'light', power: 3,
    chars: [{ c: '閃', h: '번쩍일 섬' }, { c: '光', h: '빛 광' }],
    aliases: ['섬광', '섬광탄', '광선', '광명', '별빛', '유성우', '플래시'],
    aiLine: '섬광! 번쩍일 섬, 빛 광! 눈부신 빛으로 어둠을 몰아낸다!' },
  { id: 'c-drk-1', hanja: '暗黑', word: '암흑', grade: 5, type: 'dark', power: 3,
    chars: [{ c: '暗', h: '어두울 암' }, { c: '黑', h: '검을 흑' }],
    aliases: ['암흑', '흑암', '어둠', '블랙홀', '심연', '그림자'],
    aiLine: '암흑! 어두울 암, 검을 흑! 칠흑 같은 어둠으로 삼켜버린다!' },

  // Control / Seal
  { id: 'c-ctl-1', hanja: '封印', word: '봉인', grade: 4, type: 'control', power: 3,
    chars: [{ c: '封', h: '봉할 봉' }, { c: '印', h: '도장 인' }],
    aliases: ['봉인', '봉임', '영원봉인', '봉인술', '밀봉'],
    aiLine: '봉인! 봉할 봉, 도장 인! 네 기술을 한자 결계에 봉인한다!' },
  { id: 'c-ctl-2', hanja: '束縛', word: '속박', grade: 3, type: 'control', power: 2,
    chars: [{ c: '束', h: '묶을 속' }, { c: '縛', h: '묶을 박' }],
    aliases: ['속박', '포박', '구속', '쇠사슬', '감옥', '감금'],
    aiLine: '속박! 묶을 속, 묶을 박! 움직이지 못하게 단단히 묶는다!' },
  { id: 'c-ctl-3', hanja: '停止', word: '정지', grade: 6, type: 'control', power: 3,
    chars: [{ c: '停', h: '머무를 정' }, { c: '止', h: '그칠 지' }],
    aliases: ['정지', '시간정지', '정지술', '금지', '마비', '맹독'],
    aiLine: '정지! 머무를 정, 그칠 지! 시간이 멈춘 듯 그 자리에 멈춘다!' },

  // Evade / Reflect
  { id: 'c-evd-1', hanja: '反射', word: '반사', grade: 5, type: 'evade', power: 3,
    chars: [{ c: '反', h: '되돌릴 반' }, { c: '射', h: '쏠 사' }],
    aliases: ['반사', '반싸', '거울반사', '빛반사', '반사거울', '되받아치기', '카운터'],
    aiLine: '반사! 되돌릴 반, 쏠 사! 네 기술을 그대로 되돌려준다!' },
  { id: 'c-evd-2', hanja: '回避', word: '회피', grade: 4, type: 'evade', power: 2,
    chars: [{ c: '回', h: '돌 회' }, { c: '避', h: '피할 피' }],
    aliases: ['회피', '해피', '순간회피', '순간이동', '텔레포트', '분신', '분신술', '은신', '투명'],
    aiLine: '회피! 돌 회, 피할 피! 눈 깜짝할 사이에 가볍게 피했다!' },
  { id: 'c-evd-3', hanja: '吸收', word: '흡수', grade: 4, type: 'evade', power: 3,
    chars: [{ c: '吸', h: '마실 흡' }, { c: '收', h: '거둘 수' }],
    aliases: ['흡수', '읍수', '에너지흡수', '무효', '무효화'],
    aiLine: '흡수! 마실 흡, 거둘 수! 네 공격 힘을 통째로 흡수한다!' },

  // Heal / Boost
  { id: 'c-hel-1', hanja: '回復', word: '회복', grade: 5, type: 'heal', power: 2,
    chars: [{ c: '回', h: '돌 회' }, { c: '復', h: '회복할 복' }],
    aliases: ['회복', '해복', '복구', '복원', '재생', '초재생', '부활', '시간역행'],
    aiLine: '회복! 돌 회, 회복할 복! 부서진 힘을 순식간에 되살린다!' },
  { id: 'c-hel-2', hanja: '治癒', word: '치유', grade: 5, type: 'heal', power: 2,
    chars: [{ c: '治', h: '다스릴 치' }, { c: '癒', h: '나을 유' }],
    aliases: ['치유', '지유', '치료', '완치', '힐', '힐링'],
    aiLine: '치유! 다스릴 치, 나을 유! 상처를 말끔히 치유한다!' },
  { id: 'c-hel-3', hanja: '强化', word: '강화', grade: 6, type: 'heal', power: 2,
    chars: [{ c: '强', h: '강할 강' }, { c: '化', h: '될 화' }],
    aliases: ['강화', '초강화', '각성', '파워업', '초월', '무적', '천하무적', '필살기', '용소환'],
    aiLine: '강화! 강할 강, 될 화! 전투력을 두 배로 끌어올린다!' }
];

/* ============================================================
   SINGLE HANJA CHARACTERS (1글자 훈음 싸움용: "막을 방!", "불 화!", "깨뜨릴 파!")
   ============================================================ */
const BATTLE_SINGLES = [
  { id: 's-atk-1', hanja: '攻', word: '칠 공', hunEum: '칠 공', grade: 4, type: 'attack', power: 2,
    aliases: ['칠공', '칠궁'], aiLine: '칠 공! 날카로운 정면 공격이다!' },
  { id: 's-atk-2', hanja: '擊', word: '칠 격', hunEum: '칠 격', grade: 4, type: 'attack', power: 2,
    aliases: ['칠격', '칠겨'], aiLine: '칠 격! 번개 같은 일격이다!' },
  { id: 's-atk-3', hanja: '斬', word: '벨 참', hunEum: '벨 참', grade: 2, type: 'attack', power: 3,
    aliases: ['벨참', '칼베기'], aiLine: '벨 참! 단번에 베어버린다!' },
  { id: 's-atk-4', hanja: '劍', word: '칼 검', hunEum: '칼 검', grade: 3, type: 'attack', power: 2,
    aliases: ['칼검', '검', '칼', '대검', '성검'], aiLine: '칼 검! 빛나는 검으로 맞선다!' },
  { id: 's-atk-5', hanja: '矢', word: '화살 시', hunEum: '화살 시', grade: 3, type: 'attack', power: 1,
    aliases: ['화살시', '화살', '활'], aiLine: '화살 시! 빗발치는 화살이다!' },
  { id: 's-atk-6', hanja: '槍', word: '창 창', hunEum: '창 창', grade: 3, type: 'attack', power: 2,
    aliases: ['창창', '창', '찌르기'], aiLine: '창 창! 날카로운 창으로 찔러 들어간다!' },
  { id: 's-atk-7', hanja: '拳', word: '주먹 권', hunEum: '주먹 권', grade: 3, type: 'attack', power: 2,
    aliases: ['주먹권', '주먹', '철권', '펀치'], aiLine: '주먹 권! 묵직한 철권 일격!' },
  { id: 's-atk-8', hanja: '戰', word: '싸울 전', hunEum: '싸울 전', grade: 5, type: 'attack', power: 2,
    aliases: ['싸울전', '전투', '도전'], aiLine: '싸울 전! 물러서지 않고 정면 승부다!' },

  { id: 's-def-1', hanja: '防', word: '막을 방', hunEum: '막을 방', grade: 5, type: 'defense', power: 2,
    aliases: ['막을방', '마글방', '막기', '막아'], aiLine: '막을 방! 철벽처럼 막아낸다!' },
  { id: 's-def-2', hanja: '禦', word: '막을 어', hunEum: '막을 어', grade: 3, type: 'defense', power: 2,
    aliases: ['막을어', '마글어'], aiLine: '막을 어! 단단히 방어해 낸다!' },
  { id: 's-def-3', hanja: '守', word: '지킬 수', hunEum: '지킬 수', grade: 5, type: 'defense', power: 2,
    aliases: ['지킬수', '지키기'], aiLine: '지킬 수! 빈틈없이 지켜낸다!' },
  { id: 's-def-4', hanja: '盾', word: '방패 순', hunEum: '방패 순', grade: 2, type: 'defense', power: 3,
    aliases: ['방패순'], aiLine: '방패 순! 강철 방패로 튕겨낸다!' },
  { id: 's-def-5', hanja: '壁', word: '벽 벽', hunEum: '벽 벽', grade: 4, type: 'defense', power: 2,
    aliases: ['벽벽', '벽'], aiLine: '벽 벽! 거대한 장벽을 세운다!' },
  { id: 's-def-6', hanja: '護', word: '도울 호', hunEum: '도울 호', grade: 5, type: 'defense', power: 2,
    aliases: ['도울호'], aiLine: '도울 호! 수호 결계로 막아낸다!' },
  { id: 's-def-7', hanja: '甲', word: '갑옷 갑', hunEum: '갑옷 갑', grade: 4, type: 'defense', power: 2,
    aliases: ['갑옷갑', '갑옷', '철갑'], aiLine: '갑옷 갑! 강철 갑옷으로 버텨낸다!' },

  { id: 's-prc-1', hanja: '衝', word: '부딪힐 충', hunEum: '부딪힐 충', grade: 4, type: 'pierce', power: 3,
    aliases: ['부딪힐충', '부디칠충', '충돌'], aiLine: '부딪힐 충! 거센 충격으로 밀어버린다!' },
  { id: 's-prc-2', hanja: '貫', word: '꿸 관', hunEum: '꿸 관', grade: 4, type: 'pierce', power: 3,
    aliases: ['꿸관', '뚫을관', '뚫기'], aiLine: '꿸 관! 방어막을 꿰뚫어 버린다!' },
  { id: 's-prc-3', hanja: '震', word: '우레 진', hunEum: '우레 진', grade: 4, type: 'pierce', power: 2,
    aliases: ['우레진'], aiLine: '우레 진! 땅을 흔드는 진동이다!' },
  { id: 's-prc-4', hanja: '波', word: '물결 파', hunEum: '물결 파', grade: 5, type: 'pierce', power: 2,
    aliases: ['물결파'], aiLine: '물결 파! 몰아치는 파동 공격이다!' },

  { id: 's-dst-1', hanja: '破', word: '깨뜨릴 파', hunEum: '깨뜨릴 파', grade: 5, type: 'destroy', power: 3,
    aliases: ['깨뜨릴파', '깨트릴파', '부수기', '깨뜨리기'], aiLine: '깨뜨릴 파! 산산조각 깨뜨려 버린다!' },
  { id: 's-dst-2', hanja: '碎', word: '부술 쇄', hunEum: '부술 쇄', grade: 2, type: 'destroy', power: 3,
    aliases: ['부술쇄', '부술세', '부술새'], aiLine: '부술 쇄! 가루처럼 부숴버린다!' },
  { id: 's-dst-3', hanja: '滅', word: '멸할 멸', hunEum: '멸할 멸', grade: 4, type: 'destroy', power: 3,
    aliases: ['멸할멸', '없애기'], aiLine: '멸할 멸! 흔적도 없이 없애버린다!' },
  { id: 's-dst-4', hanja: '斷', word: '끊을 단', hunEum: '끊을 단', grade: 5, type: 'destroy', power: 2,
    aliases: ['끊을단', '끊기'], aiLine: '끊을 단! 기세를 단번에 끊어버린다!' },
  { id: 's-dst-5', hanja: '爆', word: '터질 폭', hunEum: '터질 폭', grade: 4, type: 'destroy', power: 3,
    aliases: ['터질폭', '터뜨리기'], aiLine: '터질 폭! 강력한 폭발을 일으킨다!' },
  { id: 's-dst-6', hanja: '解', word: '풀 해', hunEum: '풀 해', grade: 5, type: 'destroy', power: 2,
    aliases: ['풀해', '풀기'], aiLine: '풀 해! 묶인 봉인을 말끔히 풀어낸다!' },

  { id: 's-fir-1', hanja: '火', word: '불 화', hunEum: '불 화', grade: 8, type: 'fire', power: 2,
    aliases: ['불화', '불', '파이어', '불기둥', '불덩이'], aiLine: '불 화! 타오르는 거대한 불길이다!' },
  { id: 's-fir-2', hanja: '炎', word: '불꽃 염', hunEum: '불꽃 염', grade: 3, type: 'fire', power: 3,
    aliases: ['불꽃염'], aiLine: '불꽃 염! 맹렬한 불꽃으로 태운다!' },
  { id: 's-fir-3', hanja: '熱', word: '더울 열', hunEum: '더울 열', grade: 6, type: 'fire', power: 2,
    aliases: ['더울열', '열기'], aiLine: '더울 열! 뜨거운 열기로 녹여버린다!' },

  { id: 's-wat-1', hanja: '水', word: '물 수', hunEum: '물 수', grade: 8, type: 'water', power: 2,
    aliases: ['물수', '물', '워터', '물기둥'], aiLine: '물 수! 거대한 물기둥으로 불을 꺼주마!' },
  { id: 's-wat-2', hanja: '氷', word: '얼음 빙', hunEum: '얼음 빙', grade: 6, type: 'water', power: 2,
    aliases: ['얼음빙', '어름빙', '얼음'], aiLine: '얼음 빙! 차가운 얼음으로 얼려버린다!' },
  { id: 's-wat-3', hanja: '凍', word: '얼 동', hunEum: '얼 동', grade: 4, type: 'water', power: 3,
    aliases: ['얼동', '얼리기'], aiLine: '얼 동! 꽁꽁 얼려버린다!' },
  { id: 's-wat-4', hanja: '海', word: '바다 해', hunEum: '바다 해', grade: 7, type: 'water', power: 3,
    aliases: ['바다해', '바다'], aiLine: '바다 해! 거센 바닷물로 덮어버린다!' },
  { id: 's-wat-5', hanja: '雪', word: '눈 설', hunEum: '눈 설', grade: 6, type: 'water', power: 2,
    aliases: ['눈설', '눈보라', '폭설'], aiLine: '눈 설! 거센 눈보라를 부른다!' },
  { id: 's-wat-6', hanja: '雨', word: '비 우', hunEum: '비 우', grade: 7, type: 'water', power: 2,
    aliases: ['비우', '소나기'], aiLine: '비 우! 쏟아지는 비로 불씨를 끈다!' },

  { id: 's-thd-1', hanja: '雷', word: '우레 뢰', hunEum: '우레 뢰', grade: 3, type: 'thunder', power: 3,
    aliases: ['우레뢰', '우레레', '우레'], aiLine: '우레 뢰! 하늘의 천둥이 울린다!' },
  { id: 's-thd-2', hanja: '電', word: '번개 전', hunEum: '번개 전', grade: 7, type: 'thunder', power: 2,
    aliases: ['번개전', '번게전'], aiLine: '번개 전! 짜릿한 번개를 내리꽂는다!' },

  { id: 's-wnd-1', hanja: '風', word: '바람 풍', hunEum: '바람 풍', grade: 7, type: 'wind', power: 2,
    aliases: ['바람풍', '바람', '윈드'], aiLine: '바람 풍! 거센 칼바람을 날린다!' },
  { id: 's-wnd-2', hanja: '空', word: '빌 공', hunEum: '빌 공', grade: 6, type: 'wind', power: 2,
    aliases: ['빌공', '진공', '공기포'], aiLine: '빌 공! 압축된 진공 바람이다!' },

  { id: 's-ert-1', hanja: '土', word: '흙 토', hunEum: '흙 토', grade: 8, type: 'earth', power: 2,
    aliases: ['흙토', '흙', '땅', '모래'], aiLine: '흙 토! 단단한 땅이 번개를 흡수한다!' },
  { id: 's-ert-2', hanja: '山', word: '뫼 산', hunEum: '뫼 산', grade: 8, type: 'earth', power: 2,
    aliases: ['뫼산', '산'], aiLine: '뫼 산! 태산처럼 꿈쩍도 하지 않는다!' },
  { id: 's-ert-3', hanja: '岩', word: '바위 암', hunEum: '바위 암', grade: 4, type: 'earth', power: 2,
    aliases: ['바위암', '돌', '돌석'], aiLine: '바위 암! 거대한 바위로 막아낸다!' },
  { id: 's-ert-4', hanja: '鐵', word: '쇠 철', hunEum: '쇠 철', grade: 5, type: 'earth', power: 3,
    aliases: ['쇠철', '쇠', '철', '쇠금'], aiLine: '쇠 철! 단단한 강철로 버텨낸다!' },

  { id: 's-lgt-1', hanja: '光', word: '빛 광', hunEum: '빛 광', grade: 6, type: 'light', power: 2,
    aliases: ['빛광', '빛'], aiLine: '빛 광! 눈부신 빛으로 어둠을 밝힌다!' },
  { id: 's-lgt-2', hanja: '明', word: '밝을 명', hunEum: '밝을 명', grade: 6, type: 'light', power: 2,
    aliases: ['밝을명'], aiLine: '밝을 명! 환한 빛으로 그림자를 드러낸다!' },
  { id: 's-lgt-3', hanja: '星', word: '별 성', hunEum: '별 성', grade: 6, type: 'light', power: 2,
    aliases: ['별성', '별'], aiLine: '별 성! 밤하늘의 유성을 쏟아붓는다!' },

  { id: 's-drk-1', hanja: '暗', word: '어두울 암', hunEum: '어두울 암', grade: 5, type: 'dark', power: 2,
    aliases: ['어두울암'], aiLine: '어두울 암! 깊은 어둠으로 빛을 가린다!' },
  { id: 's-drk-2', hanja: '影', word: '그림자 영', hunEum: '그림자 영', grade: 4, type: 'dark', power: 2,
    aliases: ['그림자영'], aiLine: '그림자 영! 그림자 속에 몸을 숨긴다!' },
  { id: 's-drk-3', hanja: '黑', word: '검을 흑', hunEum: '검을 흑', grade: 5, type: 'dark', power: 3,
    aliases: ['검을흑'], aiLine: '검을 흑! 모든 빛을 빨아들인다!' },

  { id: 's-ctl-1', hanja: '封', word: '봉할 봉', hunEum: '봉할 봉', grade: 4, type: 'control', power: 3,
    aliases: ['봉할봉'], aiLine: '봉할 봉! 네 힘을 결계에 가둔다!' },
  { id: 's-ctl-2', hanja: '縛', word: '묶을 박', hunEum: '묶을 박', grade: 2, type: 'control', power: 2,
    aliases: ['묶을박', '묶기'], aiLine: '묶을 박! 사슬로 단단히 묶어버린다!' },
  { id: 's-ctl-3', hanja: '止', word: '그칠 지', hunEum: '그칠 지', grade: 6, type: 'control', power: 3,
    aliases: ['그칠지'], aiLine: '그칠 지! 움직임을 딱 멈춘다!' },
  { id: 's-ctl-4', hanja: '禁', word: '금할 금', hunEum: '금할 금', grade: 5, type: 'control', power: 2,
    aliases: ['금할금'], aiLine: '금할 금! 그 기술은 봉쇄다!' },
  { id: 's-ctl-5', hanja: '毒', word: '독 독', hunEum: '독 독', grade: 5, type: 'control', power: 2,
    aliases: ['독독', '독'], aiLine: '독 독! 독안개로 기운을 뺀다!' },

  { id: 's-evd-1', hanja: '鏡', word: '거울 경', hunEum: '거울 경', grade: 4, type: 'evade', power: 3,
    aliases: ['거울경', '거울', '미러'], aiLine: '거울 경! 거울로 공격을 그대로 반사한다!' },
  { id: 's-evd-2', hanja: '反', word: '되돌릴 반', hunEum: '되돌릴 반', grade: 6, type: 'evade', power: 3,
    aliases: ['되돌릴반', '되돌리기'], aiLine: '되돌릴 반! 네 힘을 그대로 되돌려준다!' },
  { id: 's-evd-3', hanja: '避', word: '피할 피', hunEum: '피할 피', grade: 4, type: 'evade', power: 2,
    aliases: ['피할피', '피하기'], aiLine: '피할 피! 재빠르게 피해 버렸다!' },
  { id: 's-evd-4', hanja: '吸', word: '마실 흡', hunEum: '마실 흡', grade: 4, type: 'evade', power: 3,
    aliases: ['마실흡', '빨아들이기'], aiLine: '마실 흡! 에너지를 통째로 흡수한다!' },

  { id: 's-hel-1', hanja: '復', word: '회복할 복', hunEum: '회복할 복', grade: 5, type: 'heal', power: 2,
    aliases: ['회복할복'], aiLine: '회복할 복! 힘을 순식간에 되찾는다!' },
  { id: 's-hel-2', hanja: '治', word: '다스릴 치', hunEum: '다스릴 치', grade: 5, type: 'heal', power: 2,
    aliases: ['다스릴치'], aiLine: '다스릴 치! 상처를 말끔히 다스린다!' },
  { id: 's-hel-3', hanja: '生', word: '날 생', hunEum: '날 생', grade: 7, type: 'heal', power: 2,
    aliases: ['날생', '생명'], aiLine: '날 생! 새 생명의 기운으로 일어난다!' },
  { id: 's-hel-4', hanja: '强', word: '강할 강', hunEum: '강할 강', grade: 6, type: 'heal', power: 2,
    aliases: ['강할강', '힘력'], aiLine: '강할 강! 기운을 모아 강해진다!' },
  { id: 's-hel-5', hanja: '龍', word: '용 룡', hunEum: '용 룡', grade: 4, type: 'heal', power: 3,
    aliases: ['용룡', '용', '드래곤'], aiLine: '용 룡! 거대한 용을 소환한다!' },
  { id: 's-hel-6', hanja: '超', word: '뛰어넘을 초', hunEum: '뛰어넘을 초', grade: 4, type: 'heal', power: 3,
    aliases: ['뛰어넘을초'], aiLine: '뛰어넘을 초! 한계를 뛰어넘는다!' }
];

/* Map existing HANJA_DB characters (8급~1급) to battle types */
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
  const pool = [];
  const seenSingleChar = new Set();

  // 1. Add Compound Hanja Words FIRST (higher semantic specificity!)
  BATTLE_COMPOUNDS.forEach(item => {
    const hunEum = item.chars.map(x => x.h).join(' · ');
    const charCompacts = item.chars.map(x => x.h.replace(/[^가-힣]/g, ''));
    const charPhons = charCompacts.map(c => toKoreanPhonetic(c));
    const allTerms = Array.from(new Set([item.word, ...(item.aliases || [])].filter(Boolean)));
    pool.push({
      ...item,
      isCompound: true,
      hunEum,
      _terms: allTerms,
      _phonetics: allTerms.map(t => toKoreanPhonetic(t)),
      _charCompacts: charCompacts,
      _charPhons: charPhons,
      _hunCompact: charCompacts.join(''),
      _hunPhonetic: toKoreanPhonetic(charCompacts.join(''))
    });
  });

  // 2. Add Single Hanja Characters
  BATTLE_SINGLES.forEach(item => {
    seenSingleChar.add(item.hanja);
    const heCompact = item.hunEum.replace(/[^가-힣]/g, '');
    const allTerms = Array.from(new Set([heCompact, ...(item.aliases || [])].filter(Boolean)));
    pool.push({
      ...item,
      isCompound: false,
      chars: [{ c: item.hanja, h: item.hunEum }],
      _terms: allTerms,
      _phonetics: allTerms.map(t => toKoreanPhonetic(t)),
      _hunCompact: heCompact,
      _hunPhonetic: toKoreanPhonetic(heCompact)
    });
  });

  // 3. Auto-link remaining HANJA_DB_V2 / HANJA_DB study characters (8급~1급)
  const dbSource = (typeof HANJA_DB_V2 !== 'undefined' && Array.isArray(HANJA_DB_V2) && HANJA_DB_V2.length)
    ? HANJA_DB_V2
    : (typeof HANJA_DB !== 'undefined' ? HANJA_DB : []);
  dbSource.forEach(h => {
    if (seenSingleChar.has(h.char)) return;
    const t = HANJA_DB_TYPE_MAP[h.char] || 'attack';
    const he = `${h.hun} ${h.eum}`;
    const heCompact = (h.hun + h.eum).replace(/[^가-힣]/g, '');
    const wordReads = (h.words || []).map(w => w.r).filter(Boolean);
    const primaryWord = wordReads[0] || he;
    // Keep only the single-character hun+eum reading in allTerms so multi-char wordReads
    // (e.g. 통일, 일일) never hijack compound utterances.
    const allTerms = [heCompact].filter(Boolean);
    const typeLabel = BATTLE_TYPES[t].label;
    pool.push({
      id: 'db-' + h.id,
      dbId: h.id,
      isCompound: false,
      hanja: h.char,
      word: primaryWord,
      hunEum: he,
      chars: [{ c: h.char, h: he }],
      grade: h.grade,
      type: t,
      power: h.grade <= 5 ? 2 : 1,
      aliases: allTerms,
      aiLine: `${he}! ${primaryWord}의 ${typeLabel} 기운으로 맞선다!`,
      _terms: allTerms,
      _phonetics: allTerms.map(x => toKoreanPhonetic(x)),
      _hunCompact: heCompact,
      _hunPhonetic: toKoreanPhonetic(heCompact)
    });
  });

  FULL_BATTLE_POOL = pool;
  return FULL_BATTLE_POOL;
}

/* ============================================================
   KOREAN PHONETIC NORMALIZATION (Liaison + STT Error Tolerance)
   e.g. "막을 방" === "마글 방", "막을 어" === "마글 어", "얼음 빙" === "어름 빙"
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
  return out.replace(/ㄸ/g, 'ㅌ').replace(/ㅃ/g, 'ㅍ').replace(/ㅆ/g, 'ㅅ').replace(/ㄲ/g, 'ㄱ');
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

/* Parse spoken/typed Korean: Compound-first + Component 훈음 detection + Fuzzy STT tolerance */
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
  const tokens = trimmed.split(/\s+/).map(t => t.replace(/[^가-힣a-zA-Z0-9]/g, '').toLowerCase()).filter(Boolean);
  const tokenPhons = tokens.map(t => toKoreanPhonetic(t));

  let best = null;
  let bestScore = 0;
  let bestUsedHunEum = false;
  let bestFullRecite = false;

  for (const item of pool) {
    let score = 0;
    let usedHunEum = false;
    let fullRecite = false;

    if (trimmed.includes(item.hanja)) {
      score = Math.max(score, item.isCompound ? 130 : 100);
    }

    if (item.isCompound) {
      // Check how many component character 훈음s were recited (e.g. "막을 방", "막을 어")
      let matchedCharCount = 0;
      for (let ci = 0; ci < item._charCompacts.length; ci++) {
        const cc = item._charCompacts[ci];
        const cp = item._charPhons[ci];
        if (compact.includes(cc) || (cp.length >= 4 && spokenPhon.includes(cp))) {
          matchedCharCount++;
        }
      }

      // Check compound word / aliases match (STRICTLY higher score than single char!)
      let wordMatched = false;
      for (let idx = 0; idx < item._terms.length; idx++) {
        const term = item._terms[idx];
        const tPhon = item._phonetics[idx];
        if (!term) continue;

        if (compact === term) {
          score = Math.max(score, 125);
          wordMatched = true;
        } else if (tPhon && spokenPhon === tPhon && term.length >= 2) {
          score = Math.max(score, 122);
          wordMatched = true;
        } else if (term.length >= 2 && compact.includes(term)) {
          score = Math.max(score, 114 + term.length * 2.5);
          wordMatched = true;
        } else if (tPhon && tPhon.length >= 4 && spokenPhon.includes(tPhon)) {
          score = Math.max(score, 108 + term.length * 2);
          wordMatched = true;
        } else if (tPhon && tPhon.length >= 4) {
          // Check per-token fuzzy match (e.g. "방허 막을방" -> token "방허" ~= "방어"!)
          for (const tp of tokenPhons) {
            if (tp.length >= 4 && Math.abs(tp.length - tPhon.length) <= 1 && editDist(tp, tPhon) <= 1) {
              score = Math.max(score, 104 + term.length);
              wordMatched = true;
              break;
            }
          }
          if (!wordMatched && Math.abs(spokenPhon.length - tPhon.length) <= 1 && editDist(spokenPhon, tPhon) <= 1) {
            score = Math.max(score, 104 + term.length);
            wordMatched = true;
          }
        }
      }

      // If child recited ALL component 훈음s (e.g. "막을 방 막을 어" even without saying "방어"!)
      if (matchedCharCount >= 2) {
        score = Math.max(score, wordMatched ? 145 : 132);
        usedHunEum = true;
        fullRecite = true;
      } else if (wordMatched && matchedCharCount >= 1) {
        score += 12;
        usedHunEum = true;
      }
    } else {
      // Single Hanja Character matching (e.g. "막을 방!", "불 화!", "깨뜨릴 파!")
      if (item._hunCompact && (compact === item._hunCompact || compact.includes(item._hunCompact))) {
        score = Math.max(score, compact === item._hunCompact ? 105 : 94 + item._hunCompact.length);
        usedHunEum = true;
      } else if (item._hunPhonetic && item._hunPhonetic.length >= 4 &&
                 (spokenPhon === item._hunPhonetic || spokenPhon.includes(item._hunPhonetic))) {
        score = Math.max(score, spokenPhon === item._hunPhonetic ? 102 : 91 + item._hunCompact.length);
        usedHunEum = true;
      } else if (item._hunPhonetic && item._hunPhonetic.length >= 5 && editDist(spokenPhon, item._hunPhonetic) <= 1) {
        score = Math.max(score, 88);
        usedHunEum = true;
      }

      for (let idx = 0; idx < item._terms.length; idx++) {
        const term = item._terms[idx];
        const tPhon = item._phonetics[idx];
        if (!term) continue;
        if (compact === term) {
          score = Math.max(score, 98);
        } else if (tPhon && spokenPhon === tPhon && term.length >= 2) {
          score = Math.max(score, 95);
        } else if (term.length >= 2 && compact.includes(term)) {
          score = Math.max(score, 80 + term.length * 2);
        } else if (term.length === 1 && new RegExp(`(^|\\s)${term}(\\s|이야|야|이다|공격|방어|발사|!|$)`).test(trimmed)) {
          score = Math.max(score, 82);
        } else if (tPhon && tPhon.length >= 5 && spokenPhon.includes(tPhon)) {
          score = Math.max(score, 76 + term.length * 2);
        } else if (tPhon && tPhon.length >= 4 && spokenPhon.length <= tPhon.length + 2 && editDist(spokenPhon, tPhon) <= 1) {
          score = Math.max(score, 73);
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      best = item;
      bestUsedHunEum = usedHunEum;
      bestFullRecite = fullRecite;
    }
  }

  if (best && bestScore >= 72) {
    return {
      kind: 'move',
      move: best,
      usedHunEum: bestUsedHunEum,
      fullRecite: bestFullRecite,
      raw: trimmed,
      isCreative: false,
      score: bestScore
    };
  }

  return null;
}

/* ============================================================
   AI COUNTER PICKER & VERDICT EVALUATOR
   ============================================================ */
function evaluatePlayerMove(pMove, usedHunEum, fullRecite, isCreative, prevAiMove) {
  let verdict = '유효 공격!';
  let tone = 'normal';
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

  if (fullRecite) {
    dmgToBoss += 8;
    tone = 'crit';
    bonusNotes.push('한자어+훈음 완창 +8');
  } else if (usedHunEum) {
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

  const candidates = pool
    .filter(m => counterTypes.includes(m.type) && !m.isCreative)
    .map(m => {
      let w = 0;
      const rank = counterTypes.indexOf(m.type);
      w += (3 - rank) * 24;
      // Match compound vs compound or single vs single slightly, preferring curated moves!
      if (!m.id.startsWith('db-')) w += 18;
      if (pMove.isCompound && m.isCompound) w += 12;
      if (!pMove.isCompound && !m.isCompound) w += 8;
      if (preferredGrades.includes(m.grade)) w += 14;
      if (m.grade === STATE.targetGrade) w += 10;
      if (usedSet.has(m.id)) w -= 85;
      w += Math.random() * 12;
      return { m, w };
    })
    .sort((a, b) => b.w - a.w);

  const picked = (candidates[0] && candidates[0].m) || BATTLE_COMPOUNDS[7];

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
  const speakLine = displayLine.replace(/[一-龥()（）]/g, '');

  return { move: picked, displayLine, speakLine };
}

/* Suggest 3 smart counter Hanja chips (mix of compounds & single chars!) */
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
      if (m.isCompound) s += 6;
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
  mode: 'relay',
  bossIdx: 1,
  phase: 'setup',
  autoListen: true,
  firstTurn: 'player',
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
  resultReason: '',
  silenceCount: 0,
  sessionId: 0
};

let battleRecognition = null;
let battleTtsTimer = null;
let battleListenTimer = null;
let battleClashTimer = null;
let battleSpeechDebounce = null;
let battleBufferText = '';

function stopBattleVoice() {
  BATTLE.sessionId += 1;
  clearTimeout(battleTtsTimer);
  clearTimeout(battleListenTimer);
  clearTimeout(battleClashTimer);
  clearTimeout(battleSpeechDebounce);
  battleTtsTimer = battleListenTimer = battleClashTimer = battleSpeechDebounce = null;
  battleBufferText = '';
  if (battleRecognition) {
    try { battleRecognition.onend = null; battleRecognition.onerror = null; battleRecognition.onresult = null; battleRecognition.abort(); } catch {}
    battleRecognition = null;
  }
  if (typeof stopAllCloudSpeech === 'function') {
    stopAllCloudSpeech();
  } else if ('speechSynthesis' in window) {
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

function setBattleMode(mode) { SFX.pop(); BATTLE.mode = mode; renderApp(); }
function setBattleBoss(idx) { SFX.pop(); BATTLE.bossIdx = idx; renderApp(); }
function setBattleFirstTurn(who) { SFX.pop(); BATTLE.firstTurn = who; renderApp(); }
function toggleBattleAutoListen() { SFX.pop(); BATTLE.autoListen = !BATTLE.autoListen; renderApp(); }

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
  // Auto-collect any matching component character in HANJA_DB_V2 / HANJA_DB!
  const dbSource = (typeof HANJA_DB_V2 !== 'undefined' && Array.isArray(HANJA_DB_V2) && HANJA_DB_V2.length)
    ? HANJA_DB_V2
    : (typeof HANJA_DB !== 'undefined' ? HANJA_DB : []);
  if (dbSource.length) {
    for (const ch of move.hanja) {
      const match = dbSource.find(h => h.char === ch);
      if (match && !STATE.collectedHanja.includes(match.id)) {
        STATE.collectedHanja.push(match.id);
        if (!STATE.todayHanjaDone.includes(match.id)) STATE.todayHanjaDone.push(match.id);
        saveState();
      }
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
    const openers = BATTLE_COMPOUNDS.filter(m => ['attack', 'fire', 'pierce'].includes(m.type));
    const opener = openers[Math.floor(Math.random() * openers.length)] || BATTLE_COMPOUNDS[0];
    const fullOpener = buildBattlePool().find(x => x.id === opener.id) || opener;
    BATTLE.usedIds.push(fullOpener.id);
    recordEncounteredHanja(fullOpener);
    BATTLE.lastAiMove = fullOpener;
    const prefix = BATTLE.mode === 'boss' ? `${boss.name} 출격! ` : '내가 먼저 간다! ';
    BATTLE.lastAiLine = `${prefix}${fullOpener.aiLine}`;
    BATTLE.lastAiSpeak = BATTLE.lastAiLine.replace(/[一-龥()（）]/g, '');
    BATTLE.history.unshift({
      who: 'ai', hanja: fullOpener.hanja, word: fullOpener.word, hunEum: fullOpener.hunEum,
      type: fullOpener.type, grade: fullOpener.grade, line: BATTLE.lastAiLine
    });
    BATTLE.phase = 'ai_speaking';
    BATTLE.statusText = '상대가 선공을 외치고 있어요...';
    renderApp();
    speakBattleLine(BATTLE.lastAiSpeak, sid, () => {
      if (sid !== BATTLE.sessionId || BATTLE.phase === 'ended' || BATTLE.phase === 'paused') return;
      if (BATTLE.autoListen && BATTLE.micSupported && !BATTLE.micDenied) startBattleListening();
      else { BATTLE.phase = 'listening'; BATTLE.statusText = '마이크 버튼을 누르거나 입력해서 반격하세요!'; renderApp(); }
    });
  } else {
    const greet = BATTLE.mode === 'boss'
      ? `${boss.intro}`
      : '한자 배틀 시작! 공격할 한자나 한자어를 먼저 외쳐봐!';
    BATTLE.lastAiLine = greet;
    BATTLE.lastAiSpeak = greet;
    BATTLE.phase = 'ai_speaking';
    BATTLE.statusText = '배틀을 시작합니다...';
    renderApp();
    speakBattleLine(greet, sid, () => {
      if (sid !== BATTLE.sessionId || BATTLE.phase === 'ended' || BATTLE.phase === 'paused') return;
      if (BATTLE.autoListen && BATTLE.micSupported && !BATTLE.micDenied) startBattleListening();
      else { BATTLE.phase = 'listening'; BATTLE.statusText = '마이크 버튼을 누르거나 입력해서 공격하세요!'; renderApp(); }
    });
  }
}

function speakBattleLine(text, sid, onDone) {
  clearTimeout(battleTtsTimer);
  const finishOnce = (() => {
    let called = false;
    return () => {
      if (called) return;
      called = true;
      clearTimeout(battleTtsTimer);
      if (sid !== BATTLE.sessionId) return;
      battleListenTimer = setTimeout(() => {
        if (sid !== BATTLE.sessionId) return;
        if (onDone) onDone();
      }, 420);
    };
  })();

  if (!STATE.soundOn) {
    battleTtsTimer = setTimeout(finishOnce, 1100);
    return;
  }

  // Use Hatchuping-style Cloud TTS (Google Cloud HD / Azure Neural / Smart Browser fallback)
  if (typeof cloudSpeakText === 'function') {
    const rate = (typeof TTS_CFG !== 'undefined' && TTS_CFG.koSpeechRate) ? TTS_CFG.koSpeechRate : 1.03;
    const estMs = Math.max(4000, Math.min(13000, text.length * 180 + 3200));
    battleTtsTimer = setTimeout(finishOnce, estMs);
    cloudSpeakText(text, 'ko-KR', rate, finishOnce);
    return;
  }

  if (!('speechSynthesis' in window)) {
    battleTtsTimer = setTimeout(finishOnce, 1100);
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ko-KR';
    u.rate = 1.05;
    u.pitch = 1.02;
    u.onend = finishOnce;
    u.onerror = finishOnce;
    window.speechSynthesis.speak(u);
    const estMs = Math.max(2400, Math.min(9500, text.length * 145 + 1800));
    battleTtsTimer = setTimeout(finishOnce, estMs);
  } catch {
    battleTtsTimer = setTimeout(finishOnce, 1200);
  }
}

/* Flush accumulated speech buffer immediately (called by debounce timer or user tap) */
function flushBattleSpeechBuffer() {
  clearTimeout(battleSpeechDebounce);
  battleSpeechDebounce = null;
  const text = (battleBufferText || BATTLE.interimText || '').trim();
  battleBufferText = '';
  if (!text) return;
  if (battleRecognition) {
    try { battleRecognition.onend = null; battleRecognition.onerror = null; battleRecognition.onresult = null; battleRecognition.stop(); } catch {}
    battleRecognition = null;
  }
  BATTLE.silenceCount = 0;
  handleBattlePlayerInput(text);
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

  clearTimeout(battleTtsTimer);
  clearTimeout(battleListenTimer);
  clearTimeout(battleSpeechDebounce);
  battleBufferText = '';
  if (typeof stopAllCloudSpeech === 'function') {
    stopAllCloudSpeech();
  } else if ('speechSynthesis' in window) {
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
  rec.continuous = true; // Capture multi-part phrases like "방어, 막을 방, 막을 어!" without cutting off!
  rec.maxAlternatives = 5;
  battleRecognition = rec;

  BATTLE.micDenied = false;
  BATTLE.phase = 'listening';
  BATTLE.interimText = '';
  BATTLE.statusText = '듣고 있어요! 예: "방어! 막을 방, 막을 어!"';
  SFX.micStart();
  renderApp();

  let submitted = false;
  let finalChunks = [];
  let latestInterim = '';

  const submitCaptured = (txt) => {
    if (submitted || sid !== BATTLE.sessionId || BATTLE.phase !== 'listening') return;
    const clean = (txt || '').trim();
    if (!clean) return;
    submitted = true;
    clearTimeout(battleSpeechDebounce);
    battleBufferText = '';
    try { rec.onend = null; rec.stop(); } catch {}
    battleRecognition = null;
    BATTLE.silenceCount = 0;
    handleBattlePlayerInput(clean);
  };

  rec.onresult = (e) => {
    if (submitted || sid !== BATTLE.sessionId || BATTLE.phase !== 'listening') return;
    finalChunks = [];
    latestInterim = '';

    for (let i = 0; i < e.results.length; i++) {
      const res = e.results[i];
      if (res.isFinal) {
        // Choose the alternative with the highest battle lexicon score!
        let bestAlt = res[0].transcript;
        let bestAltScore = -1;
        for (let a = 0; a < res.length; a++) {
          const parsed = parseSpokenBattleMove(res[a].transcript);
          const sc = !parsed ? 0 : (parsed.kind === 'cmd' ? 150 : (parsed.kind === 'move' ? (parsed.score || 0) : 0));
          if (sc > bestAltScore) {
            bestAltScore = sc;
            bestAlt = res[a].transcript;
          }
        }
        finalChunks.push(bestAlt.trim());
      } else {
        latestInterim += res[0].transcript;
      }
    }

    const combined = [...finalChunks, latestInterim.trim()].filter(Boolean).join(' ').trim();
    battleBufferText = combined;
    BATTLE.interimText = combined;

    const el = document.getElementById('battleLiveTranscript');
    if (el && combined) el.textContent = `"${combined}"`;
    const flushBtn = document.getElementById('battleFlushBtn');
    if (flushBtn) flushBtn.classList.toggle('hidden', !combined);

    // Quick voice command exit (no need to wait 950ms for "그만" / "힌트")
    if (finalChunks.length && !latestInterim) {
      const quickCmd = parseSpokenBattleMove(combined);
      if (quickCmd && quickCmd.kind === 'cmd') {
        submitCaptured(combined);
        return;
      }
    }

    // Wait 950ms after speech settles so multi-part phrases ("방어! 막을 방, 막을 어!") stay together!
    clearTimeout(battleSpeechDebounce);
    if (combined) {
      battleSpeechDebounce = setTimeout(() => {
        submitCaptured(battleBufferText);
      }, 950);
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
  };

  rec.onend = () => {
    if (sid !== BATTLE.sessionId) return;
    battleRecognition = null;
    if (submitted || BATTLE.phase !== 'listening' || BATTLE.micDenied) return;

    // CRITICAL FIX: If mobile Chrome stopped early while holding interim/final text, DO NOT DROP IT!
    const rescued = (battleBufferText || latestInterim || '').trim();
    if (rescued) {
      submitCaptured(rescued);
      return;
    }

    if (BATTLE.autoListen) {
      BATTLE.silenceCount += 1;
      if (BATTLE.silenceCount <= 2) {
        BATTLE.statusText = '다시 듣고 있어요! 한자를 크게 외쳐보세요!';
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

  // Delay 180ms after SFX.micStart() so the mic NEVER picks up its own start beep!
  battleListenTimer = setTimeout(() => {
    if (sid !== BATTLE.sessionId || BATTLE.phase !== 'listening' || battleRecognition !== rec) return;
    try {
      rec.start();
    } catch {
      battleRecognition = null;
      BATTLE.statusText = '마이크 버튼을 눌러서 말해 주세요!';
      renderApp();
    }
  }, 180);
}

/* Main turn processor */
function handleBattlePlayerInput(rawText) {
  if (BATTLE.phase === 'ended' || BATTLE.phase === 'setup') return;
  const sid = BATTLE.sessionId;
  const parsed = parseSpokenBattleMove(rawText);
  if (!parsed) {
    SFX.wrong();
    BATTLE.lastSpokenRaw = (rawText || '').trim();
    BATTLE.interimText = '';
    BATTLE.statusText = '인식된 한자 또는 한자어가 없습니다. 힌트를 확인하거나 다시 말해보세요.';
    BATTLE.phase = 'listening';
    renderApp();
    if (BATTLE.autoListen && BATTLE.micSupported && !BATTLE.micDenied) {
      clearTimeout(battleListenTimer);
      battleListenTimer = setTimeout(() => {
        if (sid === BATTLE.sessionId && BATTLE.phase === 'listening') startBattleListening();
      }, 900);
    }
    return;
  }
  if (parsed.kind === 'empty') {
    if (BATTLE.autoListen && BATTLE.micSupported && !BATTLE.micDenied) startBattleListening();
    return;
  }

  if (parsed.kind === 'cmd') {
    if (parsed.cmd === 'stop') { endBattleGame('stopped'); return; }
    if (parsed.cmd === 'pause') { pauseBattleGame(); return; }
    if (parsed.cmd === 'hint') { triggerBattleHint(true); return; }
    if (parsed.cmd === 'repeat') { repeatBattleAiLine(); return; }
  }

  const pMove = parsed.move;

  // Duplicate guard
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

  BATTLE.turn += 1;
  BATTLE.showHints = false;
  BATTLE.lastSpokenRaw = parsed.raw;
  BATTLE.lastPlayerMove = pMove;
  if (!parsed.isCreative) {
    BATTLE.usedIds.push(pMove.id);
    recordEncounteredHanja(pMove);
  }

  const evalRes = evaluatePlayerMove(pMove, parsed.usedHunEum, parsed.fullRecite, parsed.isCreative, BATTLE.lastAiMove);
  if (evalRes.tone === 'crit') {
    BATTLE.combo += 1;
    SFX.crit();
  } else {
    BATTLE.combo = evalRes.tone === 'clash' ? BATTLE.combo : Math.max(1, BATTLE.combo);
    SFX.clash();
  }
  BATTLE.maxCombo = Math.max(BATTLE.maxCombo, BATTLE.combo);

  if (BATTLE.mode === 'relay' && BATTLE.turn % 5 === 0) {
    BATTLE.starsEarned += 5;
    addStars(5, `${BATTLE.turn}턴 릴레이 돌파!`);
  }
  if (BATTLE.turn > (STATE.battleBestRelay || 0)) {
    STATE.battleBestRelay = BATTLE.turn;
    saveState();
  }
  STATE.battleTotalTurns = (STATE.battleTotalTurns || 0) + 1;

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

  if (BATTLE.mode === 'boss' && BATTLE.bossHp <= 0) {
    battleClashTimer = setTimeout(() => {
      if (sid !== BATTLE.sessionId) return;
      endBattleGame('victory');
    }, 900);
    return;
  }

  battleClashTimer = setTimeout(() => {
    if (sid !== BATTLE.sessionId || BATTLE.phase === 'ended' || BATTLE.phase === 'paused') return;

    const ai = pickAiCounter(pMove);
    BATTLE.usedIds.push(ai.move.id);
    recordEncounteredHanja(ai.move);
    BATTLE.lastAiMove = ai.move;
    BATTLE.lastAiLine = ai.displayLine;
    BATTLE.lastAiSpeak = ai.speakLine;

    if (BATTLE.mode === 'boss') {
      const bossDmgBase = BATTLE.bossIdx === 0 ? 11 : BATTLE.bossIdx === 1 ? 14 : 17;
      const isPerfectCounter = evalRes.tone === 'crit' || evalRes.tone === 'super';
      const reduced = isPerfectCounter
        ? 0
        : (['defense', 'evade', 'heal'].includes(pMove.type) ? Math.round(bossDmgBase * 0.5) : bossDmgBase);
      BATTLE.playerHp = Math.max(0, BATTLE.playerHp - reduced);
      BATTLE.clashInfo = {
        ...BATTLE.clashInfo,
        aiDmg: reduced,
        perfectGuard: isPerfectCounter,
        bonusText: isPerfectCounter
          ? [BATTLE.clashInfo.bonusText, '완벽 방어 성공'].filter(Boolean).join(' · ')
          : BATTLE.clashInfo.bonusText
      };
      if (isPerfectCounter || ['defense', 'evade'].includes(ai.move.type)) SFX.shield();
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
      if (BATTLE.autoListen && BATTLE.micSupported && !BATTLE.micDenied) startBattleListening();
      else { BATTLE.phase = 'listening'; BATTLE.statusText = '내 차례! 마이크를 누르거나 입력해서 반격하세요!'; renderApp(); }
    });
  }, 650);
}

function submitBattleTextInput() {
  const inp = document.getElementById('battleTextInput');
  if (!inp) return;
  const val = inp.value.trim();
  if (!val) return;
  inp.value = '';
  clearTimeout(battleTtsTimer);
  clearTimeout(battleListenTimer);
  clearTimeout(battleSpeechDebounce);
  battleBufferText = '';
  if (battleRecognition) {
    try { battleRecognition.onend = null; battleRecognition.abort(); } catch {}
    battleRecognition = null;
  }
  handleBattlePlayerInput(val);
}

function pickBattleHintMove(text) {
  clearTimeout(battleTtsTimer);
  clearTimeout(battleListenTimer);
  clearTimeout(battleSpeechDebounce);
  battleBufferText = '';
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
  if (!hints.length) { renderApp(); return; }
  const sid = BATTLE.sessionId;
  const hintSpeech = '힌트! ' + hints.slice(0, 2).map(h => h.isCompound ? `${h.word}, ${h.hunEum}` : h.hunEum).join(', 또는 ') + ' 중에서 외쳐봐!';
  if (fromVoice || STATE.soundOn) {
    clearTimeout(battleSpeechDebounce);
    battleBufferText = '';
    if (battleRecognition) {
      try { battleRecognition.onend = null; battleRecognition.abort(); } catch {}
      battleRecognition = null;
    }
    BATTLE.phase = 'ai_speaking';
    BATTLE.statusText = '추천 한자를 들려주고 있어요...';
    renderApp();
    speakBattleLine(hintSpeech.replace(/[一-龥()（）·]/g, ''), sid, () => {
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
  clearTimeout(battleSpeechDebounce);
  battleBufferText = '';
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
  BATTLE.statusText = '일시정지 상태예요. 준비되면 계속을 누르세요.';
  renderApp();
}

function resumeBattleGame() {
  SFX.pop();
  BATTLE.silenceCount = 0;
  if (BATTLE.micSupported && !BATTLE.micDenied) startBattleListening();
  else { BATTLE.phase = 'listening'; BATTLE.statusText = '아래 입력창이나 추천 한자로 계속 대결하세요!'; renderApp(); }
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
      addStars(bonus, `한자 배틀 ${BATTLE.turn}턴 완료`);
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

function toggleBattleLog() { SFX.pop(); BATTLE.showLog = !BATTLE.showLog; renderApp(); }

function speakEncounteredCard(hunEum, word) {
  SFX.pop();
  speakText(`${word}, ${hunEum.replace(/·/g, ',')}`, 'ko-KR', 0.96);
}

function battleTileFontClass(hanja, compact = false) {
  const len = (hanja || '').length;
  if (compact) {
    if (len >= 3) return 'text-xs leading-tight tracking-tighter';
    if (len === 2) return 'text-base leading-none tracking-tight';
    return 'text-2xl leading-none';
  }
  if (len >= 3) return 'text-base leading-tight tracking-tighter';
  if (len === 2) return 'text-2xl leading-none tracking-tight';
  return 'text-3xl sm:text-4xl leading-none';
}

/* ============================================================
   BATTLE ARENA UI RENDERER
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
      <button onclick="navigate('hanjaHub')" class="back-btn">${icon('chevronLeft', 16, 2.5)}<span>한자</span></button>
      <span class="unit-chip">음성 한자 배틀</span>
      <span class="count-chip tabular-nums">최고 ${bestRelay}턴</span>
    </div>

    <section class="ios-hero-dark space-y-3 anim-screen">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <div class="text-xs font-extrabold text-sky-200 tracking-tight">음성 대결</div>
          <h2 class="text-2xl font-black text-white mt-0.5 leading-tight">말로 겨루는 한자 싸움</h2>
          <p class="text-xs sm:text-sm font-medium text-slate-200/90 mt-2 leading-relaxed">
            한자어와 훈음을 함께 외치면 완창 크리티컬 보너스가 발동됩니다.
          </p>
        </div>
        <div class="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 text-white hanja-serif font-black text-3xl flex items-center justify-center shrink-0">戰</div>
      </div>

      <div class="grid grid-cols-2 gap-2.5">
        <div class="ios-glass-widget !p-3 flex items-center justify-between gap-2">
          <span class="text-xs font-semibold text-slate-300">릴레이 최고</span>
          <span class="text-base font-black text-sky-200 tabular-nums">${bestRelay}턴</span>
        </div>
        <div class="ios-glass-widget !p-3 flex items-center justify-between gap-2">
          <span class="text-xs font-semibold text-slate-300">보스 격파</span>
          <span class="text-base font-black text-emerald-300 tabular-nums">${bossWins}승</span>
        </div>
      </div>
    </section>

    <section class="ios-sheet space-y-5">
      <div class="ios-sheet-handle"></div>

      <!-- 배틀 모드 선택 -->
      <div>
        <div class="ios-sec-head">
          <h3 class="ios-sec-title">배틀 모드 선택</h3>
          <span class="text-xs font-semibold text-slate-500">언제든 전환 가능</span>
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          <button onclick="setBattleMode('relay')" class="p-4 rounded-2xl border text-left transition-all flex flex-col justify-between gap-3 ${
            BATTLE.mode === 'relay'
              ? 'bg-gradient-to-br from-white/95 to-sky-50/90 border-[#007AFF]/45 shadow-[0_8px_22px_-10px_rgba(0,122,255,0.28)]'
              : 'bg-white/65 border-white/90 hover:bg-white/85'
          }">
            <div class="flex items-center justify-between gap-2">
              <span class="w-9 h-9 rounded-xl bg-emerald-500/12 text-[#0F6B63] text-2xl font-black flex items-center justify-center">∞</span>
              ${BATTLE.mode === 'relay' ? '<span class="chip-on">선택됨</span>' : ''}
            </div>
            <div>
              <div class="font-black text-slate-900 text-base">무한 릴레이</div>
              <div class="text-xs font-medium text-slate-600 mt-0.5 leading-snug">HP 제한 없이 계속 기록 도전</div>
            </div>
          </button>

          <button onclick="setBattleMode('boss')" class="p-4 rounded-2xl border text-left transition-all flex flex-col justify-between gap-3 ${
            BATTLE.mode === 'boss'
              ? 'bg-gradient-to-br from-white/95 to-sky-50/90 border-[#007AFF]/45 shadow-[0_8px_22px_-10px_rgba(0,122,255,0.28)]'
              : 'bg-white/65 border-white/90 hover:bg-white/85'
          }">
            <div class="flex items-center justify-between gap-2">
              <span class="w-9 h-9 rounded-xl bg-rose-500/12 text-[#B93815] text-xl hanja-serif font-black flex items-center justify-center">劍</span>
              ${BATTLE.mode === 'boss' ? '<span class="chip-on">선택됨</span>' : ''}
            </div>
            <div>
              <div class="font-black text-slate-900 text-base">보스 배틀</div>
              <div class="text-xs font-medium text-slate-600 mt-0.5 leading-snug">상성 · 훈음으로 보스 격파</div>
            </div>
          </button>
        </div>
      </div>

      ${BATTLE.mode === 'boss' ? `
        <div>
          <div class="ios-sec-head">
            <h3 class="ios-sec-title">상대 보스 선택</h3>
            <span class="text-xs font-semibold text-slate-500">목표 급수 ${STATE.targetGrade}급</span>
          </div>
          <div class="grid grid-cols-3 gap-2">
            ${BATTLE_BOSSES.map((b, i) => `
              <button onclick="setBattleBoss(${i})" class="p-3 rounded-2xl border text-left transition-all flex flex-col justify-between gap-2 ${
                BATTLE.bossIdx === i
                  ? 'bg-gradient-to-br from-white/95 to-sky-50/90 border-[#007AFF]/50 shadow-[0_8px_22px_-10px_rgba(0,122,255,0.26)]'
                  : 'bg-white/65 border-white/90 hover:bg-white/85'
              }">
                <div class="flex items-center justify-between gap-1">
                  <span class="w-9 h-9 rounded-xl bg-gradient-to-br ${b.accent} text-white font-black text-lg hanja-serif flex items-center justify-center shrink-0">${b.glyph}</span>
                  <span class="text-[11px] font-extrabold text-[#9A5B06] tabular-nums">+${b.reward}</span>
                </div>
                <div>
                  <div class="font-black text-slate-900 text-sm leading-tight">${b.name}</div>
                  <div class="text-[11px] font-medium text-slate-500 mt-0.5 leading-tight">${b.title}</div>
                  <div class="text-[11px] font-extrabold text-[#B93815] mt-1 tabular-nums">HP ${b.hp}</div>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- 대결 설정 -->
      <div class="panel-sub p-4 space-y-3.5">
        <div class="flex items-center justify-between gap-3">
          <div>
            <div class="text-sm font-black text-slate-900">선공 선택</div>
            <div class="text-xs text-slate-500">누가 먼저 한자를 외칠까요?</div>
          </div>
          <div class="seg grid-cols-2 w-44 shrink-0">
            <button onclick="setBattleFirstTurn('player')" class="seg-btn seg-sm ${BATTLE.firstTurn === 'player' ? 'on text-[#007AFF]' : ''}">내가 먼저</button>
            <button onclick="setBattleFirstTurn('ai')" class="seg-btn seg-sm ${BATTLE.firstTurn === 'ai' ? 'on text-[#007AFF]' : ''}">AI 선공</button>
          </div>
        </div>

        <div class="flex items-center justify-between gap-3 pt-3 border-t" style="border-color:var(--border-subtle)">
          <div>
            <div class="text-sm font-black text-slate-900">연속 음성 자동 진행</div>
            <div class="text-xs text-slate-500">반격이 끝나면 자동으로 마이크 켜기</div>
          </div>
          <button onclick="toggleBattleAutoListen()" class="btn px-4 py-2 text-xs font-black rounded-full shrink-0 ${
            BATTLE.autoListen ? 'btn-ios' : 'btn-ghost'
          }">${BATTLE.autoListen ? 'ON · 자동' : 'OFF · 수동'}</button>
        </div>

        <div class="pt-3 border-t flex flex-wrap items-center gap-1.5" style="border-color:var(--border-subtle)">
          <span class="text-[11px] font-bold text-slate-500 mr-1">음성 명령</span>
          <span class="meta-chip">"힌트" 추천</span>
          <span class="meta-chip">"다시" 재청취</span>
          <span class="meta-chip">"잠깐" 일시정지</span>
          <span class="meta-chip">"그만" 종료</span>
        </div>
      </div>

      <button onclick="startBattleGame()" class="btn btn-ios w-full py-4 text-base font-black flex items-center justify-center gap-2 rounded-2xl">
        ${icon('mic', 20)}<span>음성 한자 배틀 시작</span>
      </button>
    </section>
  `;
}

function renderBattleMoveMeta(move, accentClass) {
  const title = move.isCompound
    ? `${move.word} <span class="${accentClass} text-sm">(${move.hanja})</span>`
    : `${move.hunEum} <span class="${accentClass} text-sm">(${move.hanja})</span>`;
  const breakdown = (move.chars && move.chars.length >= 2)
    ? `<div class="flex flex-wrap gap-1 mt-1">${move.chars.map(ch =>
        `<span class="px-2 py-0.5 rounded-md bg-white/15 text-[11px] font-extrabold text-white">${ch.c} ${ch.h}</span>`
      ).join('')}</div>`
    : '';
  return `<div class="text-base sm:text-lg font-black text-white leading-tight">${title}</div>${breakdown}`;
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
        <span class="px-2.5 py-1 rounded-full bg-[#FBF0EC] text-[#B93815] text-xs font-extrabold whitespace-nowrap">${BATTLE.mode === 'boss' ? boss.name : '무한 릴레이'}</span>
        <span class="count-chip whitespace-nowrap tabular-nums">${BATTLE.turn}턴${BATTLE.combo >= 2 ? ` · ${BATTLE.combo}연속` : ''}</span>
      </div>
      <button onclick="${isPaused ? 'resumeBattleGame()' : 'pauseBattleGame()'}" class="px-3 py-1.5 rounded-xl bg-white border border-[#DCD8CD] text-xs font-extrabold text-slate-800 shrink-0">
        ${isPaused ? '계속' : '일시정지'}
      </button>
    </div>

    <!-- Arena Stage -->
    <section class="battle-stage${BATTLE.phase === 'clash' ? ' battle-shake' : ''}">
      <!-- Opponent (AI) Side -->
      <div class="battle-side">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-9 h-9 rounded-xl bg-gradient-to-br ${BATTLE.mode === 'boss' ? boss.accent : 'from-[#2A303C] to-[#111419]'} text-white font-black text-lg hanja-serif flex items-center justify-center shrink-0">
              ${BATTLE.mode === 'boss' ? boss.glyph : '對'}
            </span>
            <div class="min-w-0">
              <div class="text-xs font-black text-white truncate">${BATTLE.mode === 'boss' ? boss.name : '한자 AI 라이벌'}</div>
              ${BATTLE.mode === 'boss'
                ? `<div class="text-[11px] font-bold text-[#F2A690] tabular-nums">HP ${BATTLE.bossHp} / ${BATTLE.bossMaxHp}</div>`
                : `<div class="text-[11px] font-bold text-stone-400 tabular-nums">등장 한자 ${BATTLE.encountered.length}개</div>`}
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
              <div class="${battleTileFontClass(aiMove.hanja)} hanja-serif font-black text-white">${aiMove.hanja}</div>
            </div>
            <div class="min-w-0 flex-1">
              ${renderBattleMoveMeta(aiMove, 'text-[#F5C58A]')}
              <div class="text-xs sm:text-sm font-medium text-stone-200 mt-1 leading-snug">"${BATTLE.lastAiLine}"</div>
            </div>
          ` : `
            <div class="w-full py-3 px-3.5 rounded-2xl bg-white/10 text-center text-sm font-bold text-stone-200">
              "${BATTLE.lastAiLine || '먼저 공격할 한자나 한자어를 외쳐보세요!'}"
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
          ? `<span class="text-[11px] font-extrabold text-[#F5C58A]">${BATTLE.clashInfo.bonusText}</span>`
          : ''}
      </div>

      <!-- Player Side -->
      <div class="battle-side player">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="w-8 h-8 rounded-xl bg-[#0F6B63] text-white font-black text-sm flex items-center justify-center">나</span>
            <div>
              <div class="text-xs font-black text-white">내 한자</div>
              ${BATTLE.mode === 'boss' ? `<div class="text-[11px] font-bold text-[#9EE3DB] tabular-nums">HP ${BATTLE.playerHp} / ${BATTLE.playerMaxHp}</div>` : ''}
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
              <div class="${battleTileFontClass(pMove.hanja)} hanja-serif font-black text-white">${pMove.hanja}</div>
            </div>
            <div class="min-w-0 flex-1">
              ${renderBattleMoveMeta(pMove, 'text-[#9EE3DB]')}
              <div class="text-xs font-medium text-stone-300 mt-1">내 음성: "${BATTLE.lastSpokenRaw}"</div>
            </div>
          ` : `
            <div class="w-full py-2.5 px-3 rounded-xl bg-white/5 text-center text-xs font-bold text-stone-400">
              예시: "방어! 막을 방, 막을 어!" · "충격파!" · "파괴!" · "불 화!"
            </div>
          `}
        </div>
      </div>
    </section>

    <!-- Live Voice Controller -->
    <section class="panel p-4 space-y-3">
      <div class="flex items-center gap-3">
        <button onclick="${isPaused ? 'resumeBattleGame()' : 'startBattleListening()'}"
          class="relative w-16 h-16 rounded-full shrink-0 flex items-center justify-center text-white transition-transform active:scale-95 ${
            micLive ? 'bg-[#B93815]' : isSpeaking ? 'bg-[#0F6B63]' : 'bg-[#15181E]'
          }" aria-label="말하기">
          ${micLive ? '<span class="mic-ring"></span>' : ''}
          ${icon('mic', 28)}
        </button>
        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between gap-2">
            <span class="text-sm font-black ${micLive ? 'text-[#B93815]' : isSpeaking ? 'text-[#0F6B63]' : 'text-slate-900'}">
              ${micLive ? '지금 외쳐보세요!' : isSpeaking ? '상대 반격 중 (탭하면 끼어들기)' : isPaused ? '일시정지됨' : (BATTLE.micDenied || !BATTLE.micSupported) ? '입력창·힌트로 대결 (마이크 탭 재시도)' : '마이크를 눌러 말하세요'}
            </span>
            <button id="battleFlushBtn" onclick="flushBattleSpeechBuffer()" class="${BATTLE.interimText ? '' : 'hidden'} px-2.5 py-1 rounded-lg bg-[#B93815] text-white text-[11px] font-black shrink-0">바로 발동</button>
          </div>
          <div id="battleLiveTranscript" class="text-xs sm:text-sm font-bold text-slate-600 mt-0.5 leading-snug break-words">
            ${BATTLE.interimText ? `"${BATTLE.interimText}"` : BATTLE.statusText}
          </div>
        </div>
      </div>

      <div class="grid grid-cols-4 gap-1.5">
        <button onclick="triggerBattleHint(false)" class="py-2 rounded-xl bg-[#FBF4E6] border border-[#E6D2AE] text-[#7C4904] text-xs font-extrabold">힌트</button>
        <button onclick="repeatBattleAiLine()" class="py-2 rounded-xl bg-[#F6F5F0] border border-[#E2DFD6] text-slate-700 text-xs font-extrabold">다시 듣기</button>
        <button onclick="toggleBattleTextInput()" class="py-2 rounded-xl ${BATTLE.showTextInput ? 'bg-[#15181E] text-white border-[#15181E]' : 'bg-[#F6F5F0] text-slate-700 border-[#E2DFD6]'} border text-xs font-extrabold">직접 입력</button>
        <button onclick="toggleBattleLog()" class="py-2 rounded-xl ${BATTLE.showLog ? 'bg-[#15181E] text-white border-[#15181E]' : 'bg-[#F6F5F0] text-slate-700 border-[#E2DFD6]'} border text-xs font-extrabold">기록 (${BATTLE.history.length})</button>
      </div>

      ${BATTLE.showHints && hints.length ? `
        <div class="p-3 rounded-2xl bg-[#FBF4E6] border border-[#E6D2AE] space-y-2">
          <div class="text-xs font-extrabold text-[#7C4904]">지금 반격하기 좋은 추천 한자 (말하거나 눌러서 발동)</div>
          <div class="grid grid-cols-3 gap-2">
            ${hints.map(h => `
              <button onclick="pickBattleHintMove('${escapeQuotes(h.isCompound ? (h.word + ' ' + h.hunEum.replace(/ · /g, ' ')) : h.hunEum)}')"
                class="p-2 rounded-xl bg-white border border-[#E2D0B0] text-center hover:bg-[#FAF1DF] transition-all overflow-hidden">
                <div class="${h.hanja.length >= 3 ? 'text-base' : h.hanja.length === 2 ? 'text-xl' : 'text-2xl'} hanja-serif font-black text-[#15181E] leading-none">${h.hanja}</div>
                <div class="text-[11px] font-extrabold text-[#9A5B06] mt-1 truncate">${h.isCompound ? h.word : h.hunEum}</div>
                <div class="text-[10px] font-bold text-slate-500 truncate">${h.isCompound ? h.hunEum : (h.grade ? h.grade + '급' : '')}</div>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${BATTLE.showTextInput ? `
        <form onsubmit="event.preventDefault(); submitBattleTextInput();" class="flex gap-2">
          <input id="battleTextInput" type="text" placeholder="예: 방어 막을 방 막을 어 / 충격파 / 파괴 / 불 화"
            class="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border border-[#D4CFC3] text-sm font-bold focus:outline-none focus:border-[#15181E]" />
          <button type="submit" class="btn btn-seal px-4 py-2.5 text-xs font-black shrink-0">발동</button>
        </form>
      ` : ''}

      ${BATTLE.showLog ? `
        <div class="max-h-48 overflow-y-auto space-y-1.5 pt-2 border-t border-[#ECE9E1]">
          ${BATTLE.history.length ? BATTLE.history.map(item => `
            <div class="px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 ${
              item.who === 'player' ? 'bg-[#EAF4F3] text-[#0D534D]' : 'bg-[#F3F1EB] text-slate-800'
            }">
              <div class="min-w-0">
                <span class="font-black">${item.who === 'player' ? '나' : 'AI'}</span>
                <span class="font-black text-sm hanja-serif mx-1">${item.hanja}</span>
                <span class="font-bold">${item.word} (${item.hunEum})</span>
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
    ? `${boss.name} 격파 완료`
    : isLose
    ? `${boss.name} 도전 종료`
    : `${BATTLE.turn}턴 한자 배틀 기록`;

  return `
    <section class="battle-hero text-center space-y-2">
      <div class="text-xs font-extrabold ${isWin ? 'text-[#F5C58A]' : 'text-[#9EE3DB]'}">
        ${isWin ? '승리' : isLose ? '재도전' : '대결 결과'}
      </div>
      <h2 class="text-2xl font-black text-white">${headline}</h2>
      <div class="grid grid-cols-3 gap-2 pt-3">
        <div class="p-2.5 rounded-xl bg-white/10">
          <div class="text-[11px] font-bold text-stone-300">총 턴 수</div>
          <div class="text-xl font-black text-white mt-0.5 tabular-nums">${BATTLE.turn}턴</div>
        </div>
        <div class="p-2.5 rounded-xl bg-white/10">
          <div class="text-[11px] font-bold text-stone-300">최대 상성 콤보</div>
          <div class="text-xl font-black text-[#F5C58A] mt-0.5 tabular-nums">${BATTLE.maxCombo}</div>
        </div>
        <div class="p-2.5 rounded-xl bg-white/10">
          <div class="text-[11px] font-bold text-stone-300">획득한 별</div>
          <div class="text-xl font-black text-[#9EE3DB] mt-0.5 tabular-nums">+${BATTLE.starsEarned}</div>
        </div>
      </div>
    </section>

    <section class="panel p-4 space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-black text-slate-900">이번 싸움에서 나온 한자 (${BATTLE.encountered.length}개)</h3>
        <span class="text-xs font-bold text-slate-500">누르면 발음 재생</span>
      </div>
      ${BATTLE.encountered.length ? `
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          ${BATTLE.encountered.map(h => {
            const tm = BATTLE_TYPES[h.type] || BATTLE_TYPES.attack;
            return `
              <button onclick="speakEncounteredCard('${escapeQuotes(h.hunEum)}', '${escapeQuotes(h.word)}')"
                class="p-3 rounded-2xl border border-[#E5E2D9] bg-[#FBFAF6] hover:border-[#B93815]/50 text-left transition-all flex items-center gap-2.5 overflow-hidden">
                <div class="w-12 h-12 rounded-xl overflow-hidden bg-gradient-to-br ${tm.bg} text-white font-black flex items-center justify-center shrink-0 px-0.5 text-center">
                  <span class="${battleTileFontClass(h.hanja, true)} hanja-serif">${h.hanja}</span>
                </div>
                <div class="min-w-0">
                  <div class="font-black text-slate-900 text-sm truncate">${h.word}</div>
                  <div class="text-[11px] font-bold text-slate-600 truncate">${h.hunEum}</div>
                  <div class="text-[10px] font-extrabold text-slate-500 mt-0.5">${tm.label}${h.grade ? ` · ${h.grade}급` : ''}</div>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      ` : '<p class="text-sm font-semibold text-slate-500">다음 대결에서는 다양한 한자를 외쳐보세요.</p>'}
    </section>

    <div class="grid grid-cols-2 gap-3">
      <button onclick="startBattleGame()" class="btn btn-seal py-3.5 text-sm font-black">다시 대결하기</button>
      <button onclick="navigate('hanjaHub')" class="btn btn-ghost py-3.5 text-sm font-extrabold">한자 메뉴로</button>
    </div>
  `;
}
