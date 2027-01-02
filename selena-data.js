/* ============================================================
   한영 스터디 v2.4.0 — SAMSUNG ENGLISH SELENA EXPANSION DATABASE
   30 built-in sentences across Expansion (16), Basic (8), Phonics (6)
   ============================================================ */
window.SELENA_LEVELS = {
  expansion: { label: '문장 확장 ★진도', badge: 'Jump · 초4~중1', desc: '핵심 청크에 장소·함께·시간·이유·조건을 붙여 긴 문장 만들기' },
  basic: { label: '베이직 청크', badge: 'Basic', desc: '일상 필수 청크 2~3개 조합 연습' },
  phonics: { label: '기초 · 파닉스', badge: 'Starter', desc: '짧고 또렷한 소리 조합 문장 읽기' },
  custom: { label: '내 복습 세트', badge: '엄마·아빠 등록', desc: '셀레나 앱/교재에서 배운 오늘의 복습 문장' }
};

window.BUILTIN_SELENA = [
  // === 문장 확장 (Sentence Expansion - 16 rich sets) ===
  {
    id: 'se-1', level: 'expansion', unit: 'Unit 1 · 계획 확장',
    ko: '나는 이번 토요일에 가장 친한 친구와 과학 박물관에 가고 싶어.',
    chunks: [
      { text: 'I want to', role: 'core', ko: '나는 ~하고 싶어' },
      { text: 'visit the science museum', role: 'action', ko: '과학 박물관에 방문하다' },
      { text: 'with my best friend', role: 'where', ko: '가장 친한 친구와' },
      { text: 'this Saturday', role: 'when', ko: '이번 토요일에' }
    ],
    roleplayPrompt: 'What do you want to do this Saturday?',
    roleplayKo: '이번 토요일에 누구와 어디에 가고 싶은지 영어로 말해볼까?',
    blankIdx: 2,
    distractors: ['because of the rain', 'at five o’clock', 'very carefully']
  },
  {
    id: 'se-2', level: 'expansion', unit: 'Unit 1 · 계획 확장',
    ko: '그녀는 오늘 저녁에 가족을 위해 부엌에서 초콜릿 쿠키를 구울 거야.',
    chunks: [
      { text: 'She is going to', role: 'core', ko: '그녀는 ~할 거야' },
      { text: 'bake chocolate cookies', role: 'action', ko: '초콜릿 쿠키를 굽다' },
      { text: 'in the kitchen', role: 'where', ko: '부엌에서' },
      { text: 'for her family tonight', role: 'when', ko: '오늘 밤 가족을 위해' }
    ],
    roleplayPrompt: 'What is she going to make tonight?',
    roleplayKo: '그녀가 오늘 밤 부엌에서 무엇을 만들지 문장을 확장해서 말해줘!',
    blankIdx: 1,
    distractors: ['read a comic book', 'wash the blue car', 'play the piano']
  },
  {
    id: 'se-3', level: 'expansion', unit: 'Unit 1 · 계획 확장',
    ko: '우리는 방과 후에 학교 운동장에서 축구를 하기로 결정했어.',
    chunks: [
      { text: 'We decided to', role: 'core', ko: '우리는 ~하기로 결정했어' },
      { text: 'play soccer together', role: 'action', ko: '함께 축구를 하다' },
      { text: 'on the school playground', role: 'where', ko: '학교 운동장에서' },
      { text: 'after school', role: 'when', ko: '방과 후에' }
    ],
    roleplayPrompt: 'What did you and your friends decide to do after school?',
    roleplayKo: '방과 후에 어디서 무엇을 하기로 결정했는지 말해볼까?',
    blankIdx: 0,
    distractors: ['We forgot to', 'He is afraid to', 'They never want to']
  },
  {
    id: 'se-4', level: 'expansion', unit: 'Unit 2 · 이유 확장',
    ko: '나는 도서관에서 역사책을 읽는 것을 좋아해, 왜냐하면 아주 흥미롭거든.',
    chunks: [
      { text: 'I like to', role: 'core', ko: '나는 ~하는 걸 좋아해' },
      { text: 'read history books', role: 'action', ko: '역사책을 읽다' },
      { text: 'at the quiet library', role: 'where', ko: '조용한 도서관에서' },
      { text: 'because they are exciting', role: 'why', ko: '그것들이 흥미롭기 때문에' }
    ],
    roleplayPrompt: 'Why do you like reading at the library?',
    roleplayKo: '어디서 무엇을 읽는 걸 좋아하고, 그 이유가 뭔지 이어서 말해봐!',
    blankIdx: 3,
    distractors: ['every Monday morning', 'with my little sister', 'under the big tree']
  },
  {
    id: 'se-5', level: 'expansion', unit: 'Unit 2 · 이유 확장',
    ko: '민수는 영어를 유창하게 말하고 싶어서 매일 아침 단어를 연습해.',
    chunks: [
      { text: 'Minsu practices', role: 'core', ko: '민수는 연습해' },
      { text: 'new English words', role: 'action', ko: '새로운 영어 단어를' },
      { text: 'every morning', role: 'when', ko: '매일 아침' },
      { text: 'to speak English fluently', role: 'why', ko: '영어를 유창하게 말하기 위해' }
    ],
    roleplayPrompt: 'Why does Minsu practice English words every morning?',
    roleplayKo: '민수가 매일 아침 왜 단어를 연습하는지 영어로 설명해볼까?',
    blankIdx: 3,
    distractors: ['before going to bed', 'in front of the mirror', 'with his pet puppy']
  },
  {
    id: 'se-6', level: 'expansion', unit: 'Unit 2 · 이유 확장',
    ko: '우리는 비가 많이 내려서 소풍 대신 실내 수영장에 가기로 했어.',
    chunks: [
      { text: 'We chose to go to', role: 'core', ko: '우리는 ~에 가기로 했어' },
      { text: 'the indoor swimming pool', role: 'where', ko: '실내 수영장에' },
      { text: 'instead of a picnic', role: 'action', ko: '소풍 대신에' },
      { text: 'because it rained heavily', role: 'why', ko: '비가 많이 내려서' }
    ],
    roleplayPrompt: 'Why did you go to the indoor pool instead of a picnic?',
    roleplayKo: '날씨 때문에 계획을 바꾼 이유까지 한 문장으로 말해보자!',
    blankIdx: 2,
    distractors: ['with a red umbrella', 'early in the morning', 'at the science fair']
  },
  {
    id: 'se-7', level: 'expansion', unit: 'Unit 3 · 경험 확장',
    ko: '나는 지난여름 제주도에서 가족과 함께 아름다운 일출을 보았어.',
    chunks: [
      { text: 'I saw', role: 'core', ko: '나는 보았어' },
      { text: 'a beautiful sunrise', role: 'action', ko: '아름다운 일출을' },
      { text: 'in Jeju Island', role: 'where', ko: '제주도에서' },
      { text: 'with my family last summer', role: 'when', ko: '지난여름 가족과 함께' }
    ],
    roleplayPrompt: 'What special thing did you see last summer?',
    roleplayKo: '지난여름 어디서 누구와 무엇을 보았는지 확장해서 말해보자!',
    blankIdx: 1,
    distractors: ['a noisy traffic jam', 'a broken bicycle', 'an old homework sheet']
  },
  {
    id: 'se-8', level: 'expansion', unit: 'Unit 3 · 경험 확장',
    ko: '나의 남동생은 어젯밤 거실에서 레고로 커다란 우주선을 만들었어.',
    chunks: [
      { text: 'My little brother', role: 'core', ko: '나의 남동생은' },
      { text: 'built a huge spaceship', role: 'action', ko: '커다란 우주선을 만들었어' },
      { text: 'with LEGO bricks', role: 'why', ko: '레고 블록으로' },
      { text: 'in the living room last night', role: 'where', ko: '어젯밤 거실에서' }
    ],
    roleplayPrompt: 'What did your little brother build last night?',
    roleplayKo: '동생이 어젯밤 무엇으로 무엇을 만들었는지 영어로 말해봐!',
    blankIdx: 2,
    distractors: ['by bus yesterday', 'without any shoes', 'for the math test']
  },
  {
    id: 'se-9', level: 'expansion', unit: 'Unit 3 · 습관 확장',
    ko: '나는 잠자리에 들기 전에 내 방에서 조용히 일기를 쓰는 편이야.',
    chunks: [
      { text: 'I usually write', role: 'core', ko: '나는 보통 써' },
      { text: 'my daily diary', role: 'action', ko: '내 하루 일기를' },
      { text: 'quietly in my room', role: 'where', ko: '내 방에서 조용히' },
      { text: 'before going to bed', role: 'when', ko: '잠자리에 들기 전에' }
    ],
    roleplayPrompt: 'What do you usually do before going to bed?',
    roleplayKo: '자기 전에 방에서 하는 나만의 습관을 영어로 말해볼까?',
    blankIdx: 3,
    distractors: ['during lunch break', 'at the bus stop', 'on the mountain top']
  },
  {
    id: 'se-10', level: 'expansion', unit: 'Unit 3 · 도움 확장',
    ko: '선생님은 우리가 어려운 문제를 풀 수 있도록 친절하게 설명해 주셨어.',
    chunks: [
      { text: 'Our teacher', role: 'core', ko: '우리 선생님은' },
      { text: 'explained the problem kindly', role: 'action', ko: '문제를 친절하게 설명해 주셨어' },
      { text: 'in class today', role: 'where', ko: '오늘 수업 시간에' },
      { text: 'so we could solve it', role: 'why', ko: '우리가 풀 수 있도록' }
    ],
    roleplayPrompt: 'How did your teacher help you in class today?',
    roleplayKo: '선생님이 오늘 수업에서 어떻게 도와주셨는지 말해보자!',
    blankIdx: 1,
    distractors: ['closed the heavy door', 'ate a sweet banana', 'forgot the class rules']
  },
  {
    id: 'se-11', level: 'expansion', unit: 'Unit 4 · 조건 확장',
    ko: '만약 내일 날씨가 화창하면, 우리는 공원에서 자전거를 탈 거야.',
    chunks: [
      { text: 'If the weather is sunny', role: 'why', ko: '만약 날씨가 화창하면' },
      { text: 'tomorrow morning', role: 'when', ko: '내일 아침에' },
      { text: 'we will ride bikes', role: 'action', ko: '우리는 자전거를 탈 거야' },
      { text: 'together in the park', role: 'where', ko: '공원에서 함께' }
    ],
    roleplayPrompt: 'What will you do if it is sunny tomorrow?',
    roleplayKo: '내일 날씨가 좋으면 무엇을 할지 조건문으로 말해보자!',
    blankIdx: 0,
    distractors: ['Because the movie ended', 'While she was sleeping', 'Although I was hungry']
  },
  {
    id: 'se-12', level: 'expansion', unit: 'Unit 4 · 조건 확장',
    ko: '네가 숙제를 일찍 끝내면, 저녁 식사 후에 보드게임을 할 수 있어.',
    chunks: [
      { text: 'If you finish', role: 'core', ko: '만약 네가 끝내면' },
      { text: 'your homework early', role: 'action', ko: '네 숙제를 일찍' },
      { text: 'you can play board games', role: 'where', ko: '너는 보드게임을 할 수 있어' },
      { text: 'after dinner', role: 'when', ko: '저녁 식사 후에' }
    ],
    roleplayPrompt: 'When can I play board games?',
    roleplayKo: '보드게임을 하기 위한 조건을 영어로 말해볼까?',
    blankIdx: 2,
    distractors: ['you must wash the dishes', 'we have to go to sleep', 'he will lose his key']
  },
  {
    id: 'se-13', level: 'expansion', unit: 'Unit 4 · 비교 확장',
    ko: '기차를 타는 것이 차를 운전하는 것보다 훨씬 빠르고 편리해.',
    chunks: [
      { text: 'Taking a train', role: 'core', ko: '기차를 타는 것은' },
      { text: 'is much faster', role: 'action', ko: '훨씬 더 빨라' },
      { text: 'and more comfortable', role: 'why', ko: '그리고 더 편리해' },
      { text: 'than driving a car', role: 'where', ko: '차를 운전하는 것보다' }
    ],
    roleplayPrompt: 'Which is faster, taking a train or driving a car?',
    roleplayKo: '두 가지 교통수단을 비교해서 한 문장으로 말해보자!',
    blankIdx: 3,
    distractors: ['than eating breakfast', 'between two bridges', 'inside the dark tunnel']
  },
  {
    id: 'se-14', level: 'expansion', unit: 'Unit 5 · 미래·꿈 확장',
    ko: '나는 사람들을 돕는 훌륭한 로봇 과학자가 되고 싶어.',
    chunks: [
      { text: 'I dream of becoming', role: 'core', ko: '나는 ~가 되는 것을 꿈꿔' },
      { text: 'a great robot scientist', role: 'action', ko: '훌륭한 로봇 과학자가' },
      { text: 'who helps many people', role: 'why', ko: '많은 사람들을 돕는' },
      { text: 'in the future', role: 'when', ko: '미래에' }
    ],
    roleplayPrompt: 'What is your dream for the future?',
    roleplayKo: '미래에 어떤 사람이 되고 싶은지 이유까지 붙여 말해볼까?',
    blankIdx: 2,
    distractors: ['who sleeps all day', 'under the deep sea', 'every Friday night']
  },
  {
    id: 'se-15', level: 'expansion', unit: 'Unit 5 · 건강 확장',
    ko: '우리는 건강을 유지하기 위해 매일 충분한 물을 마시고 채소를 먹어야 해.',
    chunks: [
      { text: 'We should drink', role: 'core', ko: '우리는 마셔야 해' },
      { text: 'enough water and eat vegetables', role: 'action', ko: '충분한 물과 채소를 먹어야' },
      { text: 'every single day', role: 'when', ko: '매일매일' },
      { text: 'to stay healthy and strong', role: 'why', ko: '건강하고 튼튼하게 지내기 위해' }
    ],
    roleplayPrompt: 'What should we do every day to stay healthy?',
    roleplayKo: '건강을 지키기 위해 매일 해야 할 일을 영어로 말해봐!',
    blankIdx: 3,
    distractors: ['to catch the late train', 'in the empty classroom', 'without a jacket']
  },
  {
    id: 'se-16', level: 'expansion', unit: 'Unit 5 · 감사 확장',
    ko: '나는 생일 파티를 준비해 준 부모님께 감사 편지를 썼어.',
    chunks: [
      { text: 'I wrote a thank-you card', role: 'core', ko: '나는 감사 카드를 썼어' },
      { text: 'to my parents', role: 'where', ko: '부모님께' },
      { text: 'for preparing', role: 'why', ko: '준비해 주신 것에 대해' },
      { text: 'a wonderful birthday party', role: 'action', ko: '멋진 생일 파티를' }
    ],
    roleplayPrompt: 'Why did you write a thank-you card to your parents?',
    roleplayKo: '부모님께 감사 카드를 쓴 이유를 영어로 말해볼까?',
    blankIdx: 2,
    distractors: ['before cleaning', 'instead of buying', 'during the winter']
  },

  // === 베이직 청크 (Basic - 8 sets) ===
  {
    id: 'sb-1', level: 'basic', unit: 'Basic · 일상 루틴',
    ko: '나는 매일 아침 7시에 일어나.',
    chunks: [
      { text: 'I wake up', role: 'core', ko: '나는 일어나' },
      { text: 'at seven o’clock', role: 'when', ko: '7시에' },
      { text: 'every morning', role: 'when', ko: '매일 아침' }
    ],
    roleplayPrompt: 'What time do you wake up?',
    roleplayKo: '아침에 몇 시에 일어나는지 영어로 대답해보자!',
    blankIdx: 1,
    distractors: ['in the library', 'with my dog', 'on Sunday']
  },
  {
    id: 'sb-2', level: 'basic', unit: 'Basic · 좋아하는 것',
    ko: '그녀는 방과 후에 그림 그리는 것을 좋아해.',
    chunks: [
      { text: 'She loves', role: 'core', ko: '그녀는 아주 좋아해' },
      { text: 'drawing pictures', role: 'action', ko: '그림 그리기를' },
      { text: 'after school', role: 'when', ko: '방과 후에' }
    ],
    roleplayPrompt: 'What does she love doing after school?',
    roleplayKo: '그녀가 방과 후에 좋아하는 일을 말해보자!',
    blankIdx: 1,
    distractors: ['washing dishes', 'waiting outside', 'cleaning shoes']
  },
  {
    id: 'sb-3', level: 'basic', unit: 'Basic · 일상 루틴',
    ko: '우리는 점심시간에 급식실에서 함께 밥을 먹어.',
    chunks: [
      { text: 'We eat lunch', role: 'core', ko: '우리는 점심을 먹어' },
      { text: 'together', role: 'action', ko: '함께' },
      { text: 'in the school cafeteria', role: 'where', ko: '학교 급식실에서' }
    ],
    roleplayPrompt: 'Where do you eat lunch?',
    roleplayKo: '어디에서 점심을 먹는지 영어로 대답해보자!',
    blankIdx: 2,
    distractors: ['on the airplane', 'under the bed', 'at the hospital']
  },
  {
    id: 'sb-4', level: 'basic', unit: 'Basic · 취미와 여가',
    ko: '나의 아버지는 주말마다 공원에서 조깅을 하셔.',
    chunks: [
      { text: 'My father', role: 'core', ko: '나의 아버지는' },
      { text: 'goes jogging', role: 'action', ko: '조깅을 하러 가셔' },
      { text: 'in the park on weekends', role: 'where', ko: '주말마다 공원에서' }
    ],
    roleplayPrompt: 'What does your father do on weekends?',
    roleplayKo: '아버지가 주말에 어디서 무엇을 하시는지 말해봐!',
    blankIdx: 1,
    distractors: ['flies a kite', 'cooks spaghetti', 'drives a bus']
  },
  {
    id: 'sb-5', level: 'basic', unit: 'Basic · 날씨와 계절',
    ko: '가을에는 공원 나무의 나뭇잎들이 붉고 노랗게 변해.',
    chunks: [
      { text: 'The leaves turn', role: 'core', ko: '나뭇잎들이 변해' },
      { text: 'red and yellow', role: 'action', ko: '붉고 노랗게' },
      { text: 'in autumn', role: 'when', ko: '가을에' }
    ],
    roleplayPrompt: 'What happens to the leaves in autumn?',
    roleplayKo: '가을에 나뭇잎이 어떻게 변하는지 영어로 말해봐!',
    blankIdx: 1,
    distractors: ['cold and snowy', 'loud and noisy', 'tall and heavy']
  },
  {
    id: 'sb-6', level: 'basic', unit: 'Basic · 학교 생활',
    ko: '나는 매주 수요일에 즐거운 음악 수업이 있어.',
    chunks: [
      { text: 'I have', role: 'core', ko: '나는 있어' },
      { text: 'a fun music class', role: 'action', ko: '즐거운 음악 수업이' },
      { text: 'every Wednesday', role: 'when', ko: '매주 수요일에' }
    ],
    roleplayPrompt: 'When do you have music class?',
    roleplayKo: '음악 수업이 언제 있는지 영어로 대답해보자!',
    blankIdx: 2,
    distractors: ['at midnight', 'last winter', 'in the kitchen']
  },
  {
    id: 'sb-7', level: 'basic', unit: 'Basic · 부탁하기',
    ko: '실례지만, 창문을 조금만 열어 주실 수 있나요?',
    chunks: [
      { text: 'Excuse me,', role: 'core', ko: '실례지만,' },
      { text: 'could you open', role: 'action', ko: '열어 주실 수 있나요' },
      { text: 'the window a little', role: 'where', ko: '창문을 조금만' }
    ],
    roleplayPrompt: 'How do you politely ask someone to open the window?',
    roleplayKo: '창문을 열어 달라고 공손하게 부탁하는 말을 해보자!',
    blankIdx: 1,
    distractors: ['could you break', 'did you eat', 'will you hide']
  },
  {
    id: 'sb-8', level: 'basic', unit: 'Basic · 감상 나누기',
    ko: '그 애니메이션 영화는 정말 재미있고 감동적이었어.',
    chunks: [
      { text: 'That animated movie', role: 'core', ko: '그 애니메이션 영화는' },
      { text: 'was really funny', role: 'action', ko: '정말 재미있었고' },
      { text: 'and touching', role: 'why', ko: '감동적이었어' }
    ],
    roleplayPrompt: 'How was the movie you watched?',
    roleplayKo: '본 영화가 어땠는지 영어로 감상을 말해보자!',
    blankIdx: 2,
    distractors: ['and salty', 'and rainy', 'and sleepy']
  },

  // === 기초 · 파닉스 (Starter - 6 sets) ===
  {
    id: 'sp-1', level: 'phonics', unit: 'Starter · 단모음',
    ko: '큰 고양이가 빨간 모자 위에 앉아 있어.',
    chunks: [
      { text: 'The big cat', role: 'core', ko: '큰 고양이가' },
      { text: 'sits on', role: 'action', ko: '위에 앉아 있어' },
      { text: 'a red hat', role: 'where', ko: '빨간 모자' }
    ],
    roleplayPrompt: 'Where is the big cat sitting?',
    roleplayKo: '고양이가 어디에 앉아 있는지 또박또박 읽어보자!',
    blankIdx: 2,
    distractors: ['a blue cup', 'a green frog', 'a cold snow']
  },
  {
    id: 'sp-2', level: 'phonics', unit: 'Starter · 소리 조합',
    ko: '귀여운 강아지가 빠르게 달릴 수 있어.',
    chunks: [
      { text: 'A cute dog', role: 'core', ko: '귀여운 강아지가' },
      { text: 'can run', role: 'action', ko: '달릴 수 있어' },
      { text: 'very fast', role: 'when', ko: '매우 빠르게' }
    ],
    roleplayPrompt: 'What can the cute dog do?',
    roleplayKo: '강아지가 무엇을 할 수 있는지 소리 내어 읽어봐!',
    blankIdx: 1,
    distractors: ['can fly', 'is cooking', 'has five']
  },
  {
    id: 'sp-3', level: 'phonics', unit: 'Starter · 숫자·복수',
    ko: '나는 달콤한 사과 두 개를 가지고 있어.',
    chunks: [
      { text: 'I have', role: 'core', ko: '나는 가지고 있어' },
      { text: 'two sweet apples', role: 'action', ko: '달콤한 사과 두 개를' },
      { text: 'in my bag', role: 'where', ko: '내 가방 안에' }
    ],
    roleplayPrompt: 'What do you have in your bag?',
    roleplayKo: '가방 안에 무엇이 있는지 영어로 말해봐!',
    blankIdx: 1,
    distractors: ['three big lions', 'one rainy cloud', 'ten long buses']
  },
  {
    id: 'sp-4', level: 'phonics', unit: 'Starter · 장모음 a_e',
    ko: '제이크가 호수 옆에서 연을 날리고 있어.',
    chunks: [
      { text: 'Jake flies', role: 'core', ko: '제이크는 날려' },
      { text: 'a bright kite', role: 'action', ko: '밝은 연을' },
      { text: 'by the lake', role: 'where', ko: '호수 옆에서' }
    ],
    roleplayPrompt: 'Where does Jake fly a kite?',
    roleplayKo: '제이크가 어디서 연을 날리는지 장모음 소리에 주의해 읽어봐!',
    blankIdx: 2,
    distractors: ['in the oven', 'on the desk', 'under the bed']
  },
  {
    id: 'sp-5', level: 'phonics', unit: 'Starter · 이중자음 sh/ch',
    ko: '작은 물고기가 푸른 바다에서 헤엄쳐.',
    chunks: [
      { text: 'A small fish', role: 'core', ko: '작은 물고기가' },
      { text: 'swims happily', role: 'action', ko: '행복하게 헤엄쳐' },
      { text: 'in the blue sea', role: 'where', ko: '푸른 바다에서' }
    ],
    roleplayPrompt: 'Where does the small fish swim?',
    roleplayKo: 'fish의 sh 소리를 살려 문장을 읽어보자!',
    blankIdx: 0,
    distractors: ['A loud train', 'A warm coat', 'A heavy stone']
  },
  {
    id: 'sp-6', level: 'phonics', unit: 'Starter · 형용사',
    ko: '하얀 토끼가 부드러운 풀밭에서 뛰고 있어.',
    chunks: [
      { text: 'A white rabbit', role: 'core', ko: '하얀 토끼가' },
      { text: 'is jumping', role: 'action', ko: '뛰고 있어' },
      { text: 'on the soft grass', role: 'where', ko: '부드러운 풀밭 위에서' }
    ],
    roleplayPrompt: 'What is the white rabbit doing?',
    roleplayKo: '토끼가 어디서 무엇을 하고 있는지 영어로 읽어보자!',
    blankIdx: 1,
    distractors: ['is driving', 'is reading', 'is writing']
  }
];
