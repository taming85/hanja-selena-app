/* ============================================================
   한영 스터디 v2.3.0 — 필수 사자성어(四字成語) 모듈
   60 authentic idioms organized by 한국어문회 level (5급~1급)
   Includes literal breakdown, Korean meaning, blank-char quiz & meaning quiz
   ============================================================ */

const IDIOM_DB = [
  /* ===== 5급~4급 기초 필수 (20개) ===== */
  { id: 'id-1',  grade: 5, hanja: '一石二鳥', reading: '일석이조', meaning: '한 가지 일로 두 가지 이익을 얻음', literal: '돌 하나에 새 두 마리', blankIdx: 2 },
  { id: 'id-2',  grade: 5, hanja: '作心三日', reading: '작심삼일', meaning: '굳게 먹은 결심이 사흘을 못 감', literal: '먹은 마음이 사흘', blankIdx: 2 },
  { id: 'id-3',  grade: 5, hanja: '十中八九', reading: '십중팔구', meaning: '거의 틀림없이 열에 여덟이나 아홉', literal: '열 가운데 여덟 아홉', blankIdx: 3 },
  { id: 'id-4',  grade: 5, hanja: '自業自得', reading: '자업자득', meaning: '자기가 저지른 일의 결과를 자신이 받음', literal: '자기 업을 자기가 얻음', blankIdx: 2 },
  { id: 'id-5',  grade: 5, hanja: '百聞不如一見', reading: '백문불여일견', meaning: '백 번 듣는 것보다 한 번 보는 것이 나음', literal: '백 번 듣는 게 한 번 봄만 못함', blankIdx: 4 },
  { id: 'id-6',  grade: 5, hanja: '起死回生', reading: '기사회생', meaning: '거의 죽을 뻔하다가 다시 살아남', literal: '죽음에서 일어나 삶으로 돌아옴', blankIdx: 1 },
  { id: 'id-7',  grade: 5, hanja: '東問西答', reading: '동문서답', meaning: '묻는 말에 엉뚱한 대답을 함', literal: '동쪽 물음에 서쪽 대답', blankIdx: 2 },
  { id: 'id-8',  grade: 5, hanja: '易地思之', reading: '역지사지', meaning: '상대방의 입장에 서서 생각함', literal: '처지를 바꾸어 생각함', blankIdx: 0 },
  { id: 'id-9',  grade: 5, hanja: '有備無患', reading: '유비무환', meaning: '미리 준비가 되어 있으면 걱정이 없음', literal: '준비가 있으면 근심이 없음', blankIdx: 3 },
  { id: 'id-10', grade: 5, hanja: '七顚八起', reading: '칠전팔기', meaning: '여러 번 실패해도 굴하지 않고 다시 일어남', literal: '일곱 번 넘어져도 여덟 번 일어남', blankIdx: 3 },
  { id: 'id-11', grade: 4, hanja: '苦盡甘來', reading: '고진감래', meaning: '고생 끝에 즐거움이 옴', literal: '쓴 것이 다하면 단 것이 옴', blankIdx: 2 },
  { id: 'id-12', grade: 4, hanja: '同苦同樂', reading: '동고동락', meaning: '괴로움과 즐거움을 함께 나눔', literal: '같이 괴롭고 같이 즐거움', blankIdx: 1 },
  { id: 'id-13', grade: 4, hanja: '溫故知新', reading: '온고지신', meaning: '옛것을 익혀 새것을 깨달음', literal: '옛것을 익히고 새것을 앎', blankIdx: 1 },
  { id: 'id-14', grade: 4, hanja: '塞翁之馬', reading: '새옹지마', meaning: '인생의 길흉화복은 예측하기 어려움', literal: '변방 노인의 말', blankIdx: 3 },
  { id: 'id-15', grade: 4, hanja: '雪上加霜', reading: '설상가상', meaning: '어려운 일 위에 더 어려운 일이 겹침', literal: '눈 위에 서리가 더해짐', blankIdx: 2 },
  { id: 'id-16', grade: 4, hanja: '過猶不及', reading: '과유불급', meaning: '지나친 것은 미치지 못한 것과 같음', literal: '지나침은 못 미침과 같음', blankIdx: 0 },
  { id: 'id-17', grade: 4, hanja: '因果應報', reading: '인과응보', meaning: '지은 원인에 따라 결과가 돌아옴', literal: '원인과 결과에 따라 갚음', blankIdx: 1 },
  { id: 'id-18', grade: 4, hanja: '百發百中', reading: '백발백중', meaning: '하는 일이나 예상이 모두 들어맞음', literal: '백 번 쏘아 백 번 맞힘', blankIdx: 3 },
  { id: 'id-19', grade: 4, hanja: '半信半疑', reading: '반신반의', meaning: '조금 믿으면서도 한편으로 의심함', literal: '반은 믿고 반은 의심함', blankIdx: 1 },
  { id: 'id-20', grade: 4, hanja: '千差萬別', reading: '천차만별', meaning: '여러 가지 사물이 모두 다르고 구별됨', literal: '천 가지 차이와 만 가지 구별', blankIdx: 3 },

  /* ===== 3급 핵심 필수 (20개) ===== */
  { id: 'id-21', grade: 3, hanja: '矛盾',     reading: '모순',     meaning: '말이나 행동의 앞뒤가 서로 맞지 않음', literal: '창과 방패', blankIdx: 1 },
  { id: 'id-22', grade: 3, hanja: '大器晩成', reading: '대기만성', meaning: '큰 그릇은 늦게 이루어짐, 크게 될 사람은 늦게 성공함', literal: '큰 그릇은 늦게 완성됨', blankIdx: 2 },
  { id: 'id-23', grade: 3, hanja: '事必歸正', reading: '사필귀정', meaning: '모든 일은 결국 반드시 바른길로 돌아감', literal: '일은 반드시 바름으로 돌아감', blankIdx: 3 },
  { id: 'id-24', grade: 3, hanja: '結草報恩', reading: '결초보은', meaning: '입은 은혜를 끝까지 잊지 않고 갚음', literal: '풀을 묶어 은혜를 갚음', blankIdx: 2 },
  { id: 'id-25', grade: 3, hanja: '刻舟求劍', reading: '각주구검', meaning: '시대가 변했는데도 융통성 없이 고집함', literal: '배에 새겨 칼을 찾음', blankIdx: 3 },
  { id: 'id-26', grade: 3, hanja: '烏飛梨落', reading: '오비이락', meaning: '아무 관계 없는 일이 우연히 겹쳐 의심받음', literal: '까마귀 날자 배 떨어짐', blankIdx: 2 },
  { id: 'id-27', grade: 3, hanja: '漁夫之利', reading: '어부지리', meaning: '둘이 다투는 틈을 타 제삼자가 이익을 얻음', literal: '어부의 이익', blankIdx: 3 },
  { id: 'id-28', grade: 3, hanja: '朝三暮四', reading: '조삼모사', meaning: '간사한 꾀로 남을 속여 농락함', literal: '아침에 셋 저녁에 넷', blankIdx: 2 },
  { id: 'id-29', grade: 3, hanja: '畫龍點睛', reading: '화룡점정', meaning: '가장 중요한 마지막 부분을 마무리해 완성함', literal: '용을 그리고 눈동자를 찍음', blankIdx: 3 },
  { id: 'id-30', grade: 3, hanja: '燈火可親', reading: '등화가친', meaning: '가을밤은 등불 가까이에서 책 읽기 좋음', literal: '등불을 가까이할 만함', blankIdx: 0 },
  { id: 'id-31', grade: 3, hanja: '螢雪之功', reading: '형설지공', meaning: '어려운 환경 속에서 열심히 공부해 얻은 보람', literal: '반딧불과 눈빛의 공적', blankIdx: 1 },
  { id: 'id-32', grade: 3, hanja: '殺身成仁', reading: '살신성인', meaning: '옳은 일을 위해 자신의 목숨을 아끼지 않음', literal: '몸을 희생해 어짊을 이룸', blankIdx: 3 },
  { id: 'id-33', grade: 3, hanja: '臥薪嘗膽', reading: '와신상담', meaning: '목표를 이루기 위해 온갖 어려움을 참아냄', literal: '장작 위에 눕고 쓸개를 맛봄', blankIdx: 2 },
  { id: 'id-34', grade: 3, hanja: '破竹之勢', reading: '파죽지세', meaning: '거침없이 내닫는 아주 거센 기세', literal: '대나무를 쪼개는 기세', blankIdx: 0 },
  { id: 'id-35', grade: 3, hanja: '孟母三遷', reading: '맹모삼천', meaning: '자녀 교육을 위해 환경을 중요하게 여김', literal: '맹자 어머니가 세 번 이사함', blankIdx: 3 },
  { id: 'id-36', grade: 3, hanja: '鶴首苦待', reading: '학수고대', meaning: '학의 목처럼 길게 빼고 애타게 기다림', literal: '학 머리로 간절히 기다림', blankIdx: 1 },
  { id: 'id-37', grade: 3, hanja: '刮目相對', reading: '괄목상대', meaning: '상대의 실력이 크게 늘어 눈을 비비고 다시 봄', literal: '눈을 비비며 서로 대함', blankIdx: 0 },
  { id: 'id-38', grade: 3, hanja: '切磋琢磨', reading: '절차탁마', meaning: '서로 돕고 배우며 학문과 덕을 갈고닦음', literal: '자르고 갈고 쪼고 닦음', blankIdx: 2 },
  { id: 'id-39', grade: 3, hanja: '一網打盡', reading: '일망타진', meaning: '한꺼번에 모조리 잡아들임', literal: '그물 하나로 모두 잡음', blankIdx: 1 },
  { id: 'id-40', grade: 3, hanja: '同床異夢', reading: '동상이몽', meaning: '같은 자리에 있으면서 서로 다른 생각을 함', literal: '같은 침상에 다른 꿈', blankIdx: 2 },

  /* ===== 2급~1급 심화 (20개) ===== */
  { id: 'id-41', grade: 2, hanja: '浩然之氣', reading: '호연지기', meaning: '하늘과 땅에 가득 찬 크고 올바른 기운', literal: '넓고 떳떳한 기운', blankIdx: 0 },
  { id: 'id-42', grade: 2, hanja: '塞耳盜鐘', reading: '새이도종', meaning: '자기 눈과 귀만 가리고 남도 모를 거라 여김', literal: '귀를 막고 종을 훔침', blankIdx: 2 },
  { id: 'id-43', grade: 2, hanja: '拔本塞源', reading: '발본색원', meaning: '잘못이나 폐단의 뿌리를 뽑고 근원을 막음', literal: '뿌리를 뽑고 근원을 막음', blankIdx: 1 },
  { id: 'id-44', grade: 2, hanja: '愚公移山', reading: '우공이산', meaning: '끊임없이 노력하면 불가능해 보이는 일도 해냄', literal: '어리석은 노인이 산을 옮김', blankIdx: 2 },
  { id: 'id-45', grade: 2, hanja: '管鮑之交', reading: '관포지교', meaning: '서로 믿고 변치 않는 아주 깊은 우정', literal: '관중과 포숙의 사귐', blankIdx: 3 },
  { id: 'id-46', grade: 2, hanja: '四面楚歌', reading: '사면초가', meaning: '사방이 적에게 둘러싸여 도움을 받을 데가 없음', literal: '사방에서 초나라 노랫소리', blankIdx: 2 },
  { id: 'id-47', grade: 2, hanja: '背水之陣', reading: '배수진',   meaning: '물러설 곳 없이 끝까지 맞서 싸우는 각오', literal: '강물을 등지고 친 진', blankIdx: 1 },
  { id: 'id-48', grade: 2, hanja: '焦眉之急', reading: '초미지급', meaning: '눈썹에 불이 붙을 만큼 매우 다급한 일', literal: '눈썹을 태우는 급함', blankIdx: 1 },
  { id: 'id-49', grade: 2, hanja: '完璧',     reading: '완벽',     meaning: '흠이나 결점이 전혀 없이 온전함', literal: '구슬을 온전히 돌려줌', blankIdx: 1 },
  { id: 'id-50', grade: 2, hanja: '伯樂一顧', reading: '백락일고', meaning: '숨은 인재를 알아보고 높여 줌', literal: '백락이 한 번 돌아봄', blankIdx: 2 },
  { id: 'id-51', grade: 1, hanja: '曲學阿世', reading: '곡학아세', meaning: '바른 학문을 굽혀 세상의 비위를 맞춤', literal: '학문을 굽혀 세상에 아부함', blankIdx: 2 },
  { id: 'id-52', grade: 1, hanja: '明鏡止水', reading: '명경지수', meaning: '맑은 거울과 고요한 물처럼 깨끗한 마음', literal: '맑은 거울과 멈춘 물', blankIdx: 2 },
  { id: 'id-53', grade: 1, hanja: '水滴石穿', reading: '수적석천', meaning: '작은 힘이라도 꾸준히 계속하면 큰 일을 이룸', literal: '물방울이 돌을 뚫음', blankIdx: 3 },
  { id: 'id-54', grade: 1, hanja: '見危致命', reading: '견위치명', meaning: '위태로움을 보면 목숨을 바쳐 책임을 다함', literal: '위험을 보고 목숨을 바침', blankIdx: 2 },
  { id: 'id-55', grade: 1, hanja: '卷土重來', reading: '권토중래', meaning: '실패 뒤 다시 힘을 길러 재도전함', literal: '흙먼지를 일으키며 다시 옴', blankIdx: 2 },
  { id: 'id-56', grade: 1, hanja: '知己之友', reading: '지기지우', meaning: '자신의 속마음을 깊이 알아주는 참된 친구', literal: '자신을 알아주는 벗', blankIdx: 3 },
  { id: 'id-57', grade: 1, hanja: '一騎當千', reading: '일기당천', meaning: '한 사람이 천 명을 상대할 만큼 뛰어남', literal: '기병 하나가 천 명을 당함', blankIdx: 2 },
  { id: 'id-58', grade: 1, hanja: '鶴立鷄群', reading: '학립계군', meaning: '여럿 가운데 유독 뛰어나고 돋보임', literal: '닭 무리 속에 선 학', blankIdx: 0 },
  { id: 'id-59', grade: 1, hanja: '破鏡重圓', reading: '파경중원', meaning: '갈라졌던 인연이나 사이가 다시 둥글게 합쳐짐', literal: '깨진 거울이 다시 둥글어짐', blankIdx: 2 },
  { id: 'id-60', grade: 1, hanja: '克己復禮', reading: '극기복례', meaning: '사사로운 욕심을 이기고 예의로 돌아감', literal: '자신을 이기고 예를 회복함', blankIdx: 0 }
];

/* ---------- Idiom Screen State & Renderers ---------- */
const IDIOM_VIEW = {
  tab: 'learn', // 'learn' | 'quiz'
  gradeFilter: 0, // 0 = all, 5, 4, 3, 2, 1
  idx: 0,
  quiz: null
};

function getFilteredIdioms() {
  if (!IDIOM_VIEW.gradeFilter) return IDIOM_DB;
  return IDIOM_DB.filter(x => x.grade === IDIOM_VIEW.gradeFilter);
}

function openIdioms(tab = 'learn') {
  if (typeof SFX !== 'undefined') SFX.pop();
  if (typeof stopRecognition === 'function') stopRecognition();
  if (typeof clearQuizLockTimer === 'function') clearQuizLockTimer();
  IDIOM_VIEW.tab = tab;
  IDIOM_VIEW.idx = 0;
  if (tab === 'quiz') startIdiomQuiz();
  VIEW.screen = 'idioms';
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setIdiomFilter(g) {
  SFX.pop();
  IDIOM_VIEW.gradeFilter = g;
  IDIOM_VIEW.idx = 0;
  if (IDIOM_VIEW.tab === 'quiz') startIdiomQuiz();
  renderApp();
}

function switchIdiomTab(tab) {
  SFX.pop();
  clearQuizLockTimer();
  IDIOM_VIEW.tab = tab;
  if (tab === 'quiz') startIdiomQuiz();
  renderApp();
}

function moveIdiom(delta) {
  const list = getFilteredIdioms();
  if (!list.length) return;
  SFX.pop();
  IDIOM_VIEW.idx = (IDIOM_VIEW.idx + delta + list.length) % list.length;
  renderApp();
}

function startIdiomQuiz() {
  clearQuizLockTimer();
  const pool = getFilteredIdioms();
  const item = pool[Math.floor(Math.random() * pool.length)] || IDIOM_DB[0];
  const isMeaning = Math.random() < 0.5 || item.hanja.length < 4;
  if (isMeaning) {
    const distractors = IDIOM_DB.filter(x => x.id !== item.id)
      .sort(() => Math.random() - 0.5).slice(0, 3);
    const opts = [item, ...distractors].sort(() => Math.random() - 0.5).map(o => ({
      id: o.id,
      label: o.meaning
    }));
    IDIOM_VIEW.quiz = {
      item,
      mode: 'meaning',
      display: item.hanja,
      prompt: '이 사자성어의 속뜻을 고르세요.',
      options: opts,
      answerId: item.id,
      answered: null,
      lockLeft: 0
    };
  } else {
    const targetChar = item.hanja[item.blankIdx] || item.hanja[0];
    const masked = item.hanja.split('').map((c, i) => (i === item.blankIdx ? '( )' : c)).join('');
    const poolChars = Array.from(new Set(IDIOM_DB.flatMap(x => x.hanja.split('')).filter(c => c !== targetChar)));
    const distractors = poolChars.sort(() => Math.random() - 0.5).slice(0, 3);
    const opts = [targetChar, ...distractors].sort(() => Math.random() - 0.5).map((c, i) => ({
      id: c === targetChar ? 'ok' : `d-${i}`,
      label: c,
      big: true
    }));
    IDIOM_VIEW.quiz = {
      item,
      mode: 'blank',
      display: masked,
      prompt: `「${item.meaning}」 — 빈칸에 들어갈 한자를 고르세요.`,
      options: opts,
      answerId: 'ok',
      answered: null,
      lockLeft: 0
    };
  }
}

function answerIdiomQuiz(optId) {
  const q = IDIOM_VIEW.quiz;
  if (!q || q.answered) return;
  const isRight = optId === q.answerId;
  q.answered = optId;
  if (typeof recordSrsAttempt === 'function') recordSrsAttempt(STATE, `idiom:${q.item.id}`, isRight, isRight ? 'blank' : 'huneum');
  if (isRight) {
    SFX.correct();
    addStars(3, '사자성어 정답');
  } else {
    SFX.wrong();
    saveState();
  }
  startQuizNextLock(q, 'idiomNextBtn', '다음 문제');
  renderApp();
}

function nextIdiomQuiz() {
  if (!IDIOM_VIEW.quiz || (IDIOM_VIEW.quiz.lockLeft || 0) > 0) return;
  SFX.pop();
  startIdiomQuiz();
  renderApp();
}

function renderIdiomsScreen() {
  const list = getFilteredIdioms();
  if (IDIOM_VIEW.idx >= list.length) IDIOM_VIEW.idx = 0;
  const item = list[IDIOM_VIEW.idx] || IDIOM_DB[0];
  const grades = [
    { v: 0, label: '전체' }, { v: 5, label: '5급' }, { v: 4, label: '4급' },
    { v: 3, label: '3급' }, { v: 2, label: '2급' }, { v: 1, label: '1급' }
  ];

  let bodyHTML = '';
  if (IDIOM_VIEW.tab === 'learn') {
    bodyHTML = `
      <div class="panel p-5 sm:p-6 space-y-5 text-center">
        <div class="flex items-center justify-between">
          <span class="meta-chip chip-seal">${item.grade}급 필수</span>
          <span class="text-xs font-bold tabular-nums" style="color:var(--ink-3)">${IDIOM_VIEW.idx + 1} / ${list.length}</span>
        </div>
        <div class="py-7 px-4 rounded-2xl bg-[#FBFAF6] border border-[#DDD8CD]">
          <div class="text-4xl sm:text-5xl hanja-serif font-black tracking-widest text-[#15181E]">${item.hanja}</div>
          <div class="text-xl font-extrabold text-[#B93815] mt-3">${item.reading}</div>
        </div>
        <div class="space-y-2 text-left p-4 rounded-xl border" style="background:var(--surface-sub);border-color:var(--border)">
          <div class="text-sm font-extrabold" style="color:var(--ink)">속뜻: ${item.meaning}</div>
          <div class="text-xs font-medium" style="color:var(--ink-2)">겉뜻: ${item.literal}</div>
        </div>
        <div class="grid grid-cols-3 gap-2 pt-2">
          <button onclick="moveIdiom(-1)" class="btn btn-ghost py-3 text-xs">이전</button>
          <button onclick="speakText('${item.reading}. ${item.meaning}', 'ko-KR', 0.95)" class="btn btn-primary py-3 text-xs">${icon('volume', 15)}<span>듣기</span></button>
          <button onclick="moveIdiom(1)" class="btn btn-ghost py-3 text-xs">다음</button>
        </div>
      </div>
    `;
  } else {
    const q = IDIOM_VIEW.quiz || (startIdiomQuiz(), IDIOM_VIEW.quiz);
    const locked = (q.lockLeft || 0) > 0;
    const isRight = q.answered === q.answerId;
    bodyHTML = `
      <div class="panel p-5 sm:p-6 space-y-5 text-center">
        <div class="flex items-center justify-between">
          <span class="meta-chip chip-celadon">${q.mode === 'meaning' ? '속뜻 선택' : '빈칸 한자'}</span>
          <span class="meta-chip">${q.item.grade}급</span>
        </div>
        <p class="text-sm sm:text-base font-extrabold" style="color:var(--ink)">${q.prompt}</p>
        <div class="py-6 px-4 rounded-2xl bg-[#FBFAF6] border border-[#DDD8CD]">
          <div class="text-4xl sm:text-5xl hanja-serif font-black tracking-widest text-[#15181E]">${q.display}</div>
        </div>
        <div class="grid ${q.mode === 'blank' ? 'grid-cols-2' : 'grid-cols-1'} gap-2.5">
          ${q.options.map(o => {
            let cls = 'opt-btn';
            if (q.answered) {
              if (o.id === q.answerId) cls += ' is-right';
              else if (o.id === q.answered) cls += ' is-wrong';
              else cls += ' is-dim';
            }
            return `<button onclick="answerIdiomQuiz('${o.id}')" ${q.answered ? 'disabled' : ''} class="${cls} ${o.big ? 'text-4xl hanja-serif' : 'text-sm text-left px-4'}">${o.label}</button>`;
          }).join('')}
        </div>
        ${q.answered ? `
          <div class="text-left p-4 rounded-xl border space-y-1.5" style="background:var(--surface-sub);border-color:var(--border)">
            <div class="text-sm font-black" style="color:${isRight ? 'var(--p-celadon-600)' : 'var(--p-seal-600)'}">${isRight ? '정답입니다.' : '오답입니다. 아래 풀이를 확인하세요.'}</div>
            <div class="text-sm font-extrabold" style="color:var(--ink)"><span class="hanja-serif">${q.item.hanja}</span> (${q.item.reading})</div>
            <div class="text-xs font-medium" style="color:var(--ink-2)">속뜻: ${q.item.meaning} · 겉뜻: ${q.item.literal}</div>
          </div>
          <button id="idiomNextBtn" onclick="nextIdiomQuiz()" ${locked ? 'disabled' : ''} class="btn ${locked ? 'btn-ghost' : 'btn-primary'} w-full sm:w-auto px-8 py-3 text-sm">
            ${locked ? `해설을 읽어보세요 (${q.lockLeft}초)` : '다음 문제'}
          </button>
        ` : ''}
      </div>
    `;
  }

  return `
    <div class="flex items-center justify-between gap-2">
      <button onclick="navigate('hanjaHub')" class="back-btn">${icon('chevronLeft', 16, 2.5)}<span>한자</span></button>
      <span class="meta-chip">필수 사자성어 ${IDIOM_DB.length}선</span>
      <span></span>
    </div>

    <div class="seg grid-cols-2">
      <button onclick="switchIdiomTab('learn')" class="seg-btn ${IDIOM_VIEW.tab === 'learn' ? 'on' : ''}">사자성어 학습</button>
      <button onclick="switchIdiomTab('quiz')" class="seg-btn ${IDIOM_VIEW.tab === 'quiz' ? 'on' : ''}">빈칸 · 속뜻 퀴즈</button>
    </div>

    <div class="flex flex-wrap gap-1.5">
      ${grades.map(gr => `<button onclick="setIdiomFilter(${gr.v})" class="px-3 py-1.5 rounded-full text-xs font-bold border ${IDIOM_VIEW.gradeFilter === gr.v ? 'bg-[#15181E] text-white border-[#15181E]' : 'bg-white text-slate-700 border-[#DDD8CD]'}">${gr.label}</button>`).join('')}
    </div>

    ${bodyHTML}
  `;
}
