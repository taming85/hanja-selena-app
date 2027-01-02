/* ============================================================
   한영 스터디 v2.4.0 — 4~1급 심화 시험 유형 데이터베이스
   1. 장단음(長短音) 구별
   2. 약자(略字) ↔ 정자(正字) 매칭
   3. 동음이의어 문맥 구별
   ============================================================ */
window.HANJA_ADVANCED_DB = {
  // 장단음(長短音) 구별 문제 풀
  longShort: [
    {
      word: '雪山', read: '설산', target: '雪', isLong: false,
      pairWord: '說明(설명)', pairChar: '說', pairLong: true,
      explain: '눈 설(雪)은 짧게 [설], 말씀 설(說)은 길게 [설:] 발음합니다.'
    },
    {
      word: '事業', read: '사업', target: '事', isLong: true,
      pairWord: '士氣(사기)', pairChar: '士', pairLong: false,
      explain: '일 사(事)는 길게 [사:], 선비 사(士)는 짧게 [사] 발음합니다.'
    },
    {
      word: '病院', read: '병원', target: '病', isLong: true,
      pairWord: '兵士(병사)', pairChar: '兵', pairLong: false,
      explain: '병 병(病)은 길게 [병:], 군사 병(兵)은 짧게 [병] 발음합니다.'
    },
    {
      word: '夜間', read: '야간', target: '夜', isLong: true,
      pairWord: '野球(야구)', pairChar: '野', pairLong: false,
      explain: '밤 야(夜)는 길게 [야:], 들 야(野)는 짧게 [야] 발음합니다.'
    },
    {
      word: '大會', read: '대회', target: '大', isLong: true,
      pairWord: '代身(대신)', pairChar: '代', pairLong: true,
      explain: '큰 대(大)는 첫음절에서 길게 [대:] 발음합니다 (예: 대:회, 대:한).'
    },
    {
      word: '長點', read: '장점', target: '長', isLong: true,
      pairWord: '場處(장처)', pairChar: '場', pairLong: false,
      explain: '길 장(長)은 길게 [장:] 발음합니다.'
    },
    {
      word: '遠足', read: '원족', target: '遠', isLong: true,
      pairWord: '原因(원인)', pairChar: '原', pairLong: false,
      explain: '멀 원(遠)은 길게 [원:], 근원 원(原)은 짧게 [원] 발음합니다.'
    },
    {
      word: '語學', read: '어학', target: '語', isLong: true,
      pairWord: '魚類(어류)', pairChar: '魚', pairLong: false,
      explain: '말씀 어(語)는 길게 [어:], 물고기 어(魚)는 짧게 [어] 발음합니다.'
    },
    {
      word: '感謝', read: '감사', target: '感', isLong: true,
      pairWord: '監督(감독)', pairChar: '監', pairLong: false,
      explain: '느낄 감(感)은 길게 [감:], 볼 감(監)은 짧게 [감] 발음합니다.'
    },
    {
      word: '敬老', read: '경로', target: '敬', isLong: true,
      pairWord: '競爭(경쟁)', pairChar: '競', pairLong: false,
      explain: '공경할 경(敬)은 길게 [경:], 다툴 경(競)은 짧게 [경] 발음합니다.'
    },
    {
      word: '倍數', read: '배수', target: '倍', isLong: true,
      pairWord: '拜禮(배례)', pairChar: '拜', pairLong: true,
      explain: '곱 배(倍)와 절 배(拜)는 첫음절에서 길게 [배:] 발음합니다.'
    },
    {
      word: '上流', read: '상류', target: '上', isLong: true,
      pairWord: '商店(상점)', pairChar: '商', pairLong: false,
      explain: '위 상(上)은 길게 [상:], 장사 상(商)은 짧게 [상] 발음합니다.'
    },
    {
      word: '下山', read: '하산', target: '下', isLong: true,
      pairWord: '夏節(하절)', pairChar: '夏', pairLong: false,
      explain: '아래 하(下)는 길게 [하:], 여름 하(夏)는 짧게 [하] 발음합니다.'
    },
    {
      word: '多數', read: '다수', target: '多', isLong: false,
      pairWord: '茶菓(다과)', pairChar: '茶', pairLong: false,
      explain: '많을 다(多)는 짧게 [다] 발음합니다.'
    },
    {
      word: '誠實', read: '성실', target: '誠', isLong: true,
      pairWord: '成功(성공)', pairChar: '成', pairLong: false,
      explain: '정성 성(誠)은 길게 [성:], 이룰 성(成)은 짧게 [성] 발음합니다.'
    },
    {
      word: '政黨', read: '정당', target: '政', isLong: true,
      pairWord: '正直(정직)', pairChar: '正', pairLong: true,
      explain: '정사 정(政)과 바를 정(正)은 첫음절에서 길게 [정:] 발음합니다.'
    }
  ],

  // 약자(略字) ↔ 정자(正字) 매칭
  yakja: [
    { yak: '国', jeong: '國', hun: '나라', eum: '국', grade: 7 },
    { yak: '学', jeong: '學', hun: '배울', eum: '학', grade: 8 },
    { yak: '体', jeong: '體', hun: '몸', eum: '체', grade: 6 },
    { yak: '会', jeong: '會', hun: '모일', eum: '회', grade: 6 },
    { yak: '万', jeong: '萬', hun: '일만', eum: '만', grade: 8 },
    { yak: '与', jeong: '與', hun: '줄', eum: '여', grade: 4 },
    { yak: '実', jeong: '實', hun: '열매', eum: '실', grade: 5 },
    { yak: '写', jeong: '寫', hun: '베낄', eum: '사', grade: 4 },
    { yak: '広', jeong: '廣', hun: '넓을', eum: '광', grade: 4 },
    { yak: '応', jeong: '應', hun: '응할', eum: '응', grade: 4 },
    { yak: '転', jeong: '轉', hun: '구를', eum: '전', grade: 4 },
    { yak: '伝', jeong: '傳', hun: '전할', eum: '전', grade: 4 },
    { yak: '団', jeong: '團', hun: '둥글', eum: '단', grade: 4 },
    { yak: '図', jeong: '圖', hun: '그림', eum: '도', grade: 6 },
    { yak: '円', jeong: '圓', hun: '둥글', eum: '원', grade: 4 },
    { yak: '声', jeong: '聲', hun: '소리', eum: '성', grade: 5 },
    { yak: '宝', jeong: '寶', hun: '보배', eum: '보', grade: 4 },
    { yak: '医', jeong: '醫', hun: '의원', eum: '의', grade: 6 },
    { yak: '変', jeong: '變', hun: '변할', eum: '변', grade: 5 },
    { yak: '恋', jeong: '戀', hun: '그리워할', eum: '련', grade: 3 },
    { yak: '辺', jeong: '邊', hun: '가', eum: '변', grade: 4 },
    { yak: '鉄', jeong: '鐵', hun: '쇠', eum: '철', grade: 5 },
    { yak: '独', jeong: '獨', hun: '홀로', eum: '독', grade: 4 },
    { yak: '献', jeong: '獻', hun: '바칠', eum: '헌', grade: 3 },
    { yak: '点', jeong: '點', hun: '점', eum: '점', grade: 5 },
    { yak: '党', jeong: '黨', hun: '무리', eum: '당', grade: 4 },
    { yak: '関', jeong: '關', hun: '빗장', eum: '관', grade: 4 },
    { yak: '双', jeong: '雙', hun: '쌍', eum: '쌍', grade: 3 },
    { yak: '栄', jeong: '榮', hun: '영화', eum: '영', grade: 4 },
    { yak: '労', jeong: '勞', hun: '일할', eum: '로', grade: 5 },
    { yak: '営', jeong: '營', hun: '경영할', eum: '영', grade: 4 }
  ],

  // 동음이의어 문맥 구별
  homonym: [
    {
      sentence: '선수의 (    )가 하늘을 찔렀다.',
      read: '사기',
      ans: '士氣',
      ansMeaning: '씩씩하고 의욕에 찬 기세',
      distractors: [
        { w: '詐欺', m: '남을 속여 이익을 챙김' },
        { w: '史記', m: '역사를 적은 책' },
        { w: '死期', m: '죽을 때' }
      ]
    },
    {
      sentence: '서로의 (    )를 정확히 전달하는 것이 중요하다.',
      read: '의사',
      ans: '意思',
      ansMeaning: '마음속에 품은 생각이나 뜻',
      distractors: [
        { w: '醫師', m: '병을 진찰하고 고치는 사람' },
        { w: '義士', m: '나라를 위해 의로운 일을 한 사람' },
        { w: '擬似', m: '비슷하여 구별하기 어려움' }
      ]
    },
    {
      sentence: '오타를 발견해 보고서를 (    )했다.',
      read: '수정',
      ans: '修正',
      ansMeaning: '바로잡아 고침',
      distractors: [
        { w: '水晶', m: '육각 기둥 모양의 투명한 광물' },
        { w: '受精', m: '정자와 난자가 결합함' },
        { w: '守貞', m: '정절을 지킴' }
      ]
    },
    {
      sentence: '비 때문에 야외 행사가 다음 주로 (    )되었다.',
      read: '연기',
      ans: '延期',
      ansMeaning: '정해진 기한을 뒤로 미룸',
      distractors: [
        { w: '演技', m: '무대나 영화에서 역할을 표현함' },
        { w: '煙氣', m: '불을 피울 때 나는 기체' },
        { w: '緣起', m: '사물의 시작이나 유래' }
      ]
    },
    {
      sentence: '실수를 거울삼아 (    )를 돌아보았다.',
      read: '과거',
      ans: '過去',
      ansMeaning: '지나간 때',
      distractors: [
        { w: '科擧', m: '옛날에 관리를 뽑던 시험' },
        { w: '寡居', m: '홀로 삶' },
        { w: '課擧', m: '일을 나누어 듦' }
      ]
    },
    {
      sentence: '할아버지 댁에 들러 반갑게 (    )를 드렸다.',
      read: '인사',
      ans: '人事',
      ansMeaning: '마주 대할 때 예의를 차림',
      distractors: [
        { w: '人士', m: '사회적 지위나 덕망이 있는 사람' },
        { w: '印史', m: '도장의 역사' },
        { w: '引絲', m: '실을 뽑아냄' }
      ]
    },
    {
      sentence: '화목한 (    )을 이루기 위해 서로 배려한다.',
      read: '가정',
      ans: '家庭',
      ansMeaning: '한 가족이 함께 사는 집안',
      distractors: [
        { w: '假定', m: '임시로 사실이라 정함' },
        { w: '家政', m: '집안 살림을 다스림' },
        { w: '苛政', m: '가혹한 정치' }
      ]
    },
    {
      sentence: '상대 팀의 탄탄한 수비에 막혀 (    )을 면치 못했다.',
      read: '고전',
      ans: '苦戰',
      ansMeaning: '어렵고 힘든 싸움이나 경기',
      distractors: [
        { w: '古典', m: '오래전부터 전해 내려오는 귀중한 책' },
        { w: '古錢', m: '옛날에 쓰던 돈' },
        { w: '高殿', m: '높은 궁전' }
      ]
    },
    {
      sentence: '땀 흘려 일한 만큼 정당한 (    )를 받았다.',
      read: '보수',
      ans: '報酬',
      ansMeaning: '일한 대가로 받는 돈이나 물건',
      distractors: [
        { w: '保守', m: '전통과 기존 질서를 지키려 함' },
        { w: '補修', m: '낡거나 부서진 곳을 고침' },
        { w: '步數', m: '걸음의 수' }
      ]
    },
    {
      sentence: '선조들의 빛나는 문화 (    )을 잘 보존해야 한다.',
      read: '유산',
      ans: '遺産',
      ansMeaning: '앞 세대가 물려준 사물이나 정신',
      distractors: [
        { w: '乳酸', m: '우유 등이 발효될 때 생기는 산' },
        { w: '遊山', m: '산을 구경하며 노닒' },
        { w: '有産', m: '재산이 있음' }
      ]
    },
    {
      sentence: '이웃 나라와 평화로운 (    )의 길을 열었다.',
      read: '화해',
      ans: '和解',
      ansMeaning: '서로 다툼을 풀고 사이좋게 지냄',
      distractors: [
        { w: '火害', m: '불로 인해 입은 피해' },
        { w: '化解', m: '녹아서 풀림' },
        { w: '話解', m: '말로 설명하여 풂' }
      ]
    },
    {
      sentence: '낡은 제도를 현실에 맞게 (    )하였다.',
      read: '개선',
      ans: '改善',
      ansMeaning: '잘못된 것이나 부족한 것을 고쳐 좋게 함',
      distractors: [
        { w: '凱旋', m: '전쟁에서 이기고 돌아옴' },
        { w: '開船', m: '배가 출항함' },
        { w: '蓋扇', m: '덮개와 부채' }
      ]
    },
    {
      sentence: '심판은 어느 편에도 치우치지 않고 (    )하게 판정했다.',
      read: '공정',
      ans: '公正',
      ansMeaning: '공평하고 올바름',
      distractors: [
        { w: '工程', m: '제품을 만드는 작업의 순서와 단계' },
        { w: '公定', m: '국가나 공공기관이 정함' },
        { w: '空庭', m: '빈 뜰' }
      ]
    },
    {
      sentence: '안전 수칙을 지켜 사고를 미리 (    )해야 한다.',
      read: '방지',
      ans: '防止',
      ansMeaning: '나쁜 일이 일어나지 않도록 막음',
      distractors: [
        { w: '方志', m: '지방의 역사와 지리를 기록한 책' },
        { w: '放知', m: '널리 알림' },
        { w: '防地', m: '땅을 지킴' }
      ]
    }
  ]
};
