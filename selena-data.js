/* ============================================================
   한영 스터디 v2.4.0 — SAMSUNG ENGLISH SELENA EXPANSION DATABASE
   520 built-in sentences across Phonics (50), Basic (70), Expansion (80), Daily (100), Business (120), Native (100)
   ============================================================ */
window.SELENA_LEVELS = {
  phonics: { label: '기초 · 파닉스', badge: 'Starter', desc: '짧고 또렷한 소리 조합 문장 읽기' },
  basic: { label: '베이직 청크', badge: 'Basic', desc: '일상 필수 청크 2~3개 조합 연습' },
  expansion: { label: '문장 확장 ★진도', badge: 'Jump · 초4~중1', desc: '핵심 청크에 장소·함께·시간·이유·조건을 붙여 긴 문장 만들기' },
  daily: { label: '생활영어', badge: 'Daily', desc: '카페·여행·쇼핑·병원·대화 실전 필수 문장' },
  business: { label: '비즈니스 영어', badge: 'Business', desc: '이메일·회의·일정·보고·협상·사과 실무 핵심 표현' },
  native: { label: 'NATIVE 표현', badge: 'US · UK', desc: '미국·영국 원어민이 실제로 줄여 쓰는 축약·사투리·리얼 구어' },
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
  },
  {
    id: 'sp-7', level: 'phonics', unit: "Starter · 단모음 a/e",
    ko: "작은 개미가 붉은 침대 위에 있어.",
    chunks: [
      { text: "A small ant", role: 'core', ko: "작은 개미가" },
      { text: "is sitting", role: 'action', ko: "앉아 있어" },
      { text: "on the red bed", role: 'where', ko: "붉은 침대 위에" }
    ],
    roleplayPrompt: "Where is the small ant?",
    roleplayKo: "개미가 어디에 있는지 읽어보자!",
    blankIdx: 2,
    distractors: ["in the blue box", "on the wet mat", "under the van"]
  },
  {
    id: 'sp-8', level: 'phonics', unit: "Starter · 단모음 i/o",
    ko: "뚱뚱한 돼지가 진흙 구덩이에서 자고 있어.",
    chunks: [
      { text: "The fat pig", role: 'core', ko: "뚱뚱한 돼지가" },
      { text: "sleeps quietly", role: 'action', ko: "조용히 자고 있어" },
      { text: "in the mud pit", role: 'where', ko: "진흙 구덩이 안에서" }
    ],
    roleplayPrompt: "Where does the fat pig sleep?",
    roleplayKo: "돼지가 어디서 자는지 말해볼까?",
    blankIdx: 0,
    distractors: ["The thin fox", "The wet hen", "The red bug"]
  },
  {
    id: 'sp-9', level: 'phonics', unit: "Starter · 단모음 u",
    ko: "귀여운 강아지가 따뜻한 해 아래서 달려.",
    chunks: [
      { text: "My little pup", role: 'core', ko: "내 작은 강아지가" },
      { text: "runs fast", role: 'action', ko: "빠르게 달려" },
      { text: "in the warm sun", role: 'where', ko: "따뜻한 햇살 아래에서" }
    ],
    roleplayPrompt: "Where does your pup run?",
    roleplayKo: "강아지가 어디서 달리는지 말해봐!",
    blankIdx: 1,
    distractors: ["eats cake", "reads books", "sings loud"]
  },
  {
    id: 'sp-10', level: 'phonics', unit: "Starter · 단모음 e",
    ko: "열 마리 암탉이 커다란 그물 옆에 서 있어.",
    chunks: [
      { text: "Ten brown hens", role: 'core', ko: "열 마리 갈색 암탉이" },
      { text: "stand together", role: 'action', ko: "함께 서 있어" },
      { text: "by the big net", role: 'where', ko: "커다란 그물 옆에" }
    ],
    roleplayPrompt: "Where are the ten hens?",
    roleplayKo: "암탉들이 어디에 서 있는지 읽어보자!",
    blankIdx: 2,
    distractors: ["on the top hill", "in the cold tub", "at the bus stop"]
  },
  {
    id: 'sp-11', level: 'phonics', unit: "Starter · 단모음 o",
    ko: "뜨거운 냄비가 나무 상자 위에 놓여 있어.",
    chunks: [
      { text: "The hot pot", role: 'core', ko: "뜨거운 냄비가" },
      { text: "sits safely", role: 'action', ko: "안전하게 놓여 있어" },
      { text: "on the top box", role: 'where', ko: "위쪽 상자 위에" }
    ],
    roleplayPrompt: "Where is the hot pot?",
    roleplayKo: "냄비가 어디에 있는지 말해볼까?",
    blankIdx: 1,
    distractors: ["jumps high", "runs home", "flies away"]
  },
  {
    id: 'sp-12', level: 'phonics', unit: "Starter · 단모음 a",
    ko: "아빠가 검은 가방에 지도를 넣으셔.",
    chunks: [
      { text: "Dad puts", role: 'core', ko: "아빠가 넣어" },
      { text: "a folded map", role: 'action', ko: "접은 지도를" },
      { text: "in his black bag", role: 'where', ko: "검은 가방 안에" }
    ],
    roleplayPrompt: "What does Dad put in his bag?",
    roleplayKo: "아빠가 가방에 뭘 넣으시는지 읽어봐!",
    blankIdx: 1,
    distractors: ["a cold cup", "a red hat", "a tiny bat"]
  },
  {
    id: 'sp-13', level: 'phonics', unit: "Starter · 장모음 a_e",
    ko: "케이트가 오늘 오후에 달콤한 케이크를 만들어.",
    chunks: [
      { text: "Kate makes", role: 'core', ko: "케이트가 만들어" },
      { text: "a sweet cake", role: 'action', ko: "달콤한 케이크를" },
      { text: "for the class party", role: 'where', ko: "반 파티를 위해" }
    ],
    roleplayPrompt: "What does Kate make?",
    roleplayKo: "케이트가 무엇을 만드는지 말해볼까?",
    blankIdx: 1,
    distractors: ["a paper kite", "a green bike", "a blue boat"]
  },
  {
    id: 'sp-14', level: 'phonics', unit: "Starter · 장모음 a_e",
    ko: "우리는 호수 옆에서 즐거운 게임을 해.",
    chunks: [
      { text: "We play", role: 'core', ko: "우리는 해" },
      { text: "a fun game", role: 'action', ko: "재미있는 게임을" },
      { text: "near the calm lake", role: 'where', ko: "잔잔한 호수 가까이에서" }
    ],
    roleplayPrompt: "Where do you play the game?",
    roleplayKo: "어디서 게임을 하는지 읽어보자!",
    blankIdx: 2,
    distractors: ["inside the cave", "behind the gate", "under the desk"]
  },
  {
    id: 'sp-15', level: 'phonics', unit: "Starter · 장모음 i_e",
    ko: "마이크가 언덕 위에서 높은 연을 날려.",
    chunks: [
      { text: "Mike flies", role: 'core', ko: "마이크가 날려" },
      { text: "his red kite", role: 'action', ko: "빨간 연을" },
      { text: "over the green hill", role: 'where', ko: "초록 언덕 위로" }
    ],
    roleplayPrompt: "What does Mike fly?",
    roleplayKo: "마이크가 무엇을 날리는지 말해볼까?",
    blankIdx: 1,
    distractors: ["his old bike", "his warm coat", "his fat cat"]
  },
  {
    id: 'sp-16', level: 'phonics', unit: "Starter · 장모음 i_e",
    ko: "나는 매일 공원에서 새 자전거를 타.",
    chunks: [
      { text: "I ride", role: 'core', ko: "나는 타" },
      { text: "my shiny bike", role: 'action', ko: "반짝이는 자전거를" },
      { text: "in the park daily", role: 'when', ko: "매일 공원에서" }
    ],
    roleplayPrompt: "What do you ride every day?",
    roleplayKo: "매일 무엇을 타는지 영어로 말해봐!",
    blankIdx: 0,
    distractors: ["I wash", "I bake", "I hide"]
  },
  {
    id: 'sp-17', level: 'phonics', unit: "Starter · 장모음 o_e",
    ko: "강아지가 마당에서 하얀 뼈다귀를 찾아.",
    chunks: [
      { text: "The dog finds", role: 'core', ko: "강아지가 찾아" },
      { text: "a big bone", role: 'action', ko: "큰 뼈다귀를" },
      { text: "near the back home", role: 'where', ko: "집 뒤쪽 가까이에서" }
    ],
    roleplayPrompt: "What does the dog find?",
    roleplayKo: "강아지가 뭘 찾는지 읽어보자!",
    blankIdx: 1,
    distractors: ["a pink rose", "a flat stone", "a jump rope"]
  },
  {
    id: 'sp-18', level: 'phonics', unit: "Starter · 장모음 o_e",
    ko: "엄마가 정원에서 붉은 장미를 가꾸셔.",
    chunks: [
      { text: "Mom waters", role: 'core', ko: "엄마가 물을 줘" },
      { text: "a pretty rose", role: 'action', ko: "예쁜 장미에" },
      { text: "in the sunny yard", role: 'where', ko: "햇살 가득한 마당에서" }
    ],
    roleplayPrompt: "What does Mom water?",
    roleplayKo: "엄마가 무엇에 물을 주시는지 말해볼까?",
    blankIdx: 1,
    distractors: ["a wooden pole", "a glass bowl", "a green frog"]
  },
  {
    id: 'sp-19', level: 'phonics', unit: "Starter · 장모음 u_e",
    ko: "준이 학교에서 신나는 노래를 불러.",
    chunks: [
      { text: "June sings", role: 'core', ko: "준이 불러" },
      { text: "a cute tune", role: 'action', ko: "귀여운 가락을" },
      { text: "with her best friend", role: 'where', ko: "가장 친한 친구와" }
    ],
    roleplayPrompt: "What does June sing?",
    roleplayKo: "준이 어떤 노래를 부르는지 읽어보자!",
    blankIdx: 1,
    distractors: ["a huge cube", "a blue tube", "a long mule"]
  },
  {
    id: 'sp-20', level: 'phonics', unit: "Starter · 장모음 ee/ea",
    ko: "초록 개구리가 깊은 연못에서 노래해.",
    chunks: [
      { text: "A green frog", role: 'core', ko: "초록 개구리가" },
      { text: "sings a song", role: 'action', ko: "노래를 불러" },
      { text: "by the deep stream", role: 'where', ko: "깊은 시냇물 옆에서" }
    ],
    roleplayPrompt: "Where does the green frog sing?",
    roleplayKo: "개구리가 어디서 노래하는지 말해봐!",
    blankIdx: 2,
    distractors: ["on the warm sand", "in the dry tree", "near the big seat"]
  },
  {
    id: 'sp-21', level: 'phonics', unit: "Starter · 장모음 ee/ea",
    ko: "우리는 소풍에서 달콤한 복숭아를 먹어.",
    chunks: [
      { text: "We eat", role: 'core', ko: "우리는 먹어" },
      { text: "sweet fresh peaches", role: 'action', ko: "달콤하고 신선한 복숭아를" },
      { text: "at the sunny beach", role: 'where', ko: "햇볕 드는 해변에서" }
    ],
    roleplayPrompt: "What do you eat at the beach?",
    roleplayKo: "해변에서 무엇을 먹는지 말해볼까?",
    blankIdx: 1,
    distractors: ["green sour leaves", "hot salty beans", "cold white cheese"]
  },
  {
    id: 'sp-22', level: 'phonics', unit: "Starter · 이중자음 sh",
    ko: "작은 양이 가게 앞에서 조용히 걸어.",
    chunks: [
      { text: "A white sheep", role: 'core', ko: "하얀 양이" },
      { text: "walks slowly", role: 'action', ko: "천천히 걸어" },
      { text: "past the toy shop", role: 'where', ko: "장난감 가게 옆을 지나" }
    ],
    roleplayPrompt: "Where does the sheep walk?",
    roleplayKo: "양이 어디를 지나가는지 읽어보자!",
    blankIdx: 0,
    distractors: ["A gray shark", "A wet shell", "A blue ship"]
  },
  {
    id: 'sp-23', level: 'phonics', unit: "Starter · 이중자음 ch",
    ko: "아이들이 나무 의자에 앉아 점심을 먹어.",
    chunks: [
      { text: "The children eat", role: 'core', ko: "아이들이 먹어" },
      { text: "warm chicken lunch", role: 'action', ko: "따뜻한 치킨 점심을" },
      { text: "on wooden chairs", role: 'where', ko: "나무 의자 위에서" }
    ],
    roleplayPrompt: "What do the children eat?",
    roleplayKo: "아이들이 뭘 먹는지 영어로 말해봐!",
    blankIdx: 1,
    distractors: ["cold ice chips", "green raw beans", "sweet pink cherries"]
  },
  {
    id: 'sp-24', level: 'phonics', unit: "Starter · 이중자음 th",
    ko: "그들은 길 위에서 세 마리 오리를 봐.",
    chunks: [
      { text: "They see", role: 'core', ko: "그들은 봐" },
      { text: "three happy ducks", role: 'action', ko: "세 마리 행복한 오리를" },
      { text: "along the path", role: 'where', ko: "오솔길을 따라서" }
    ],
    roleplayPrompt: "How many ducks do they see?",
    roleplayKo: "오리가 몇 마리인지 말해볼까?",
    blankIdx: 1,
    distractors: ["two noisy frogs", "five tiny moths", "four thin bats"]
  },
  {
    id: 'sp-25', level: 'phonics', unit: "Starter · 이중자음 wh",
    ko: "큰 고래가 푸른 파도 위로 뛰어올라.",
    chunks: [
      { text: "A huge whale", role: 'core', ko: "거대한 고래가" },
      { text: "jumps up high", role: 'action', ko: "높이 뛰어올라" },
      { text: "above the white waves", role: 'where', ko: "하얀 파도 위로" }
    ],
    roleplayPrompt: "What jumps above the waves?",
    roleplayKo: "파도 위로 뭐가 뛰는지 읽어보자!",
    blankIdx: 0,
    distractors: ["A tiny wheel", "A red whistle", "A brown fox"]
  },
  {
    id: 'sp-26', level: 'phonics', unit: "Starter · 이중모음 oo",
    ko: "나는 자기 전에 재미있는 책을 읽어.",
    chunks: [
      { text: "I read", role: 'core', ko: "나는 읽어" },
      { text: "a cool storybook", role: 'action', ko: "멋진 이야기책을" },
      { text: "in my cozy room", role: 'where', ko: "아늑한 내 방에서" }
    ],
    roleplayPrompt: "Where do you read your book?",
    roleplayKo: "어디서 책을 읽는지 말해볼까?",
    blankIdx: 2,
    distractors: ["at the blue pool", "near the tall moon", "by the big zoo"]
  },
  {
    id: 'sp-27', level: 'phonics', unit: "Starter · 이중모음 oo",
    ko: "우리는 일요일에 동물원을 구경해.",
    chunks: [
      { text: "We visit", role: 'core', ko: "우리는 방문해" },
      { text: "the city zoo", role: 'where', ko: "도시 동물원에" },
      { text: "on a sunny noon", role: 'when', ko: "맑은 정오에" }
    ],
    roleplayPrompt: "When do you visit the zoo?",
    roleplayKo: "언제 동물원에 가는지 말해봐!",
    blankIdx: 2,
    distractors: ["on a cold roof", "inside the boot", "under the spoon"]
  },
  {
    id: 'sp-28', level: 'phonics', unit: "Starter · 이중모음 oa/ow",
    ko: "염소가 노란 배를 타고 강을 건너.",
    chunks: [
      { text: "The brown goat", role: 'core', ko: "갈색 염소가" },
      { text: "rides safely", role: 'action', ko: "안전하게 타" },
      { text: "in a yellow boat", role: 'where', ko: "노란 배 안에서" }
    ],
    roleplayPrompt: "What does the goat ride in?",
    roleplayKo: "염소가 무엇을 타는지 읽어보자!",
    blankIdx: 2,
    distractors: ["on a wet road", "in a snowy coat", "by a slow toad"]
  },
  {
    id: 'sp-29', level: 'phonics', unit: "Starter · 이중모음 ai/ay",
    ko: "비가 온 뒤에 기차가 빨리 달려.",
    chunks: [
      { text: "The blue train", role: 'core', ko: "파란 기차가" },
      { text: "moves quickly", role: 'action', ko: "빠르게 움직여" },
      { text: "after the light rain", role: 'when', ko: "가벼운 비가 온 뒤에" }
    ],
    roleplayPrompt: "When does the train move quickly?",
    roleplayKo: "기차가 언제 빨리 달리는지 말해봐!",
    blankIdx: 2,
    distractors: ["before the gray day", "with a heavy pail", "near the long tail"]
  },
  {
    id: 'sp-30', level: 'phonics', unit: "Starter · 이중모음 ow",
    ko: "작은 부엉이가 창문 밖에서 달을 봐.",
    chunks: [
      { text: "A wise owl", role: 'core', ko: "지혜로운 부엉이가" },
      { text: "watches the moon", role: 'action', ko: "달을 바라봐" },
      { text: "outside the window", role: 'where', ko: "창문 밖에서" }
    ],
    roleplayPrompt: "What does the owl watch?",
    roleplayKo: "부엉이가 뭘 바라보는지 읽어보자!",
    blankIdx: 1,
    distractors: ["chases the cow", "counts the flowers", "paints the town"]
  },
  {
    id: 'sb-9', level: 'basic', unit: "Basic · 일상 루틴",
    ko: "나는 매일 아침 양치하고 세수해.",
    chunks: [
      { text: "I brush my teeth", role: 'core', ko: "나는 양치해" },
      { text: "and wash my face", role: 'action', ko: "그리고 세수해" },
      { text: "every morning", role: 'when', ko: "매일 아침" }
    ],
    roleplayPrompt: "What do you do every morning?",
    roleplayKo: "매일 아침 무엇을 하는지 말해볼까?",
    blankIdx: 1,
    distractors: ["and play soccer", "and go to bed", "and watch TV"]
  },
  {
    id: 'sb-10', level: 'basic', unit: "Basic · 일상 루틴",
    ko: "아빠는 저녁마다 거실에서 뉴스를 보셔.",
    chunks: [
      { text: "My dad watches", role: 'core', ko: "아빠는 보셔" },
      { text: "the evening news", role: 'action', ko: "저녁 뉴스를" },
      { text: "in the living room", role: 'where', ko: "거실에서" }
    ],
    roleplayPrompt: "Where does your dad watch the news?",
    roleplayKo: "아빠가 어디서 뉴스를 보시는지 말해봐!",
    blankIdx: 2,
    distractors: ["under the bed", "at the bus stop", "in the bathroom"]
  },
  {
    id: 'sb-11', level: 'basic', unit: "Basic · 일상 루틴",
    ko: "우리는 8시에 함께 아침을 먹어.",
    chunks: [
      { text: "We eat breakfast", role: 'core', ko: "우리는 아침을 먹어" },
      { text: "together happily", role: 'action', ko: "함께 즐겁게" },
      { text: "at eight o’clock", role: 'when', ko: "8시에" }
    ],
    roleplayPrompt: "What time do you eat breakfast?",
    roleplayKo: "몇 시에 아침을 먹는지 말해볼까?",
    blankIdx: 2,
    distractors: ["at midnight", "last winter", "in ten years"]
  },
  {
    id: 'sb-12', level: 'basic', unit: "Basic · 일상 루틴",
    ko: "나는 잠자리에 들기 전에 일기를 써.",
    chunks: [
      { text: "I write", role: 'core', ko: "나는 써" },
      { text: "in my diary", role: 'action', ko: "내 일기장에" },
      { text: "before going to bed", role: 'when', ko: "잠자리에 들기 전에" }
    ],
    roleplayPrompt: "When do you write in your diary?",
    roleplayKo: "언제 일기를 쓰는지 영어로 말해봐!",
    blankIdx: 2,
    distractors: ["during PE class", "on the playground", "at lunch time"]
  },
  {
    id: 'sb-13', level: 'basic', unit: "Basic · 취미와 재능",
    ko: "민지는 피아노를 아주 잘 칠 수 있어.",
    chunks: [
      { text: "Minji can play", role: 'core', ko: "민지는 연주할 수 있어" },
      { text: "the piano beautifully", role: 'action', ko: "피아노를 아름답게" },
      { text: "for her family", role: 'where', ko: "가족을 위해" }
    ],
    roleplayPrompt: "What can Minji play well?",
    roleplayKo: "민지가 무엇을 잘 치는지 말해볼까?",
    blankIdx: 1,
    distractors: ["the big window", "the school bus", "the math quiz"]
  },
  {
    id: 'sb-14', level: 'basic', unit: "Basic · 취미와 재능",
    ko: "나는 주말에 친구들과 보드게임을 해.",
    chunks: [
      { text: "I play board games", role: 'core', ko: "나는 보드게임을 해" },
      { text: "with my friends", role: 'where', ko: "내 친구들과" },
      { text: "on the weekend", role: 'when', ko: "주말에" }
    ],
    roleplayPrompt: "Who do you play board games with?",
    roleplayKo: "누구와 보드게임을 하는지 말해봐!",
    blankIdx: 1,
    distractors: ["with my umbrella", "in the refrigerator", "under the clouds"]
  },
  {
    id: 'sb-15', level: 'basic', unit: "Basic · 취미와 재능",
    ko: "그는 매일 방과 후에 자전거를 타는 걸 즐겨.",
    chunks: [
      { text: "He enjoys", role: 'core', ko: "그는 즐겨" },
      { text: "riding his bicycle", role: 'action', ko: "자전거 타는 것을" },
      { text: "after school", role: 'when', ko: "방과 후에" }
    ],
    roleplayPrompt: "What does he enjoy after school?",
    roleplayKo: "방과 후에 무엇을 즐기는지 말해볼까?",
    blankIdx: 1,
    distractors: ["forgetting his bag", "losing his shoes", "breaking his pencil"]
  },
  {
    id: 'sb-16', level: 'basic', unit: "Basic · 취미와 재능",
    ko: "우리 형은 부엌에서 라면을 맛있게 끓여.",
    chunks: [
      { text: "My brother cooks", role: 'core', ko: "우리 형은 요리해" },
      { text: "delicious noodles", role: 'action', ko: "맛있는 국수를" },
      { text: "for us tonight", role: 'when', ko: "오늘 밤 우리를 위해" }
    ],
    roleplayPrompt: "What does your brother cook?",
    roleplayKo: "형이 무엇을 요리하는지 말해봐!",
    blankIdx: 1,
    distractors: ["cold snowballs", "heavy rocks", "paper planes"]
  },
  {
    id: 'sb-17', level: 'basic', unit: "Basic · 학교와 친구",
    ko: "우리는 교실에서 선생님의 말씀을 잘 들어.",
    chunks: [
      { text: "We listen carefully", role: 'core', ko: "우리는 주의 깊게 들어" },
      { text: "to our teacher", role: 'action', ko: "선생님 말씀을" },
      { text: "in the classroom", role: 'where', ko: "교실에서" }
    ],
    roleplayPrompt: "Who do you listen to in class?",
    roleplayKo: "교실에서 누구 말씀을 듣는지 말해볼까?",
    blankIdx: 1,
    distractors: ["to the sleepy dog", "to the loud train", "to the rain coat"]
  },
  {
    id: 'sb-18', level: 'basic', unit: "Basic · 학교와 친구",
    ko: "나의 가장 친한 친구는 수학을 도와줘.",
    chunks: [
      { text: "My best friend", role: 'core', ko: "내 가장 친한 친구가" },
      { text: "helps me study", role: 'action', ko: "공부하도록 도와줘" },
      { text: "hard math problems", role: 'where', ko: "어려운 수학 문제를" }
    ],
    roleplayPrompt: "How does your best friend help you?",
    roleplayKo: "친구가 무엇을 도와주는지 말해봐!",
    blankIdx: 1,
    distractors: ["hides my ruler", "eats my lunch", "closes the window"]
  },
  {
    id: 'sb-19', level: 'basic', unit: "Basic · 학교와 친구",
    ko: "수업이 끝나면 우리는 체육관에서 뛰어.",
    chunks: [
      { text: "We run around", role: 'core', ko: "우리는 뛰어다녀" },
      { text: "inside the gym", role: 'where', ko: "체육관 안에서" },
      { text: "after music class", role: 'when', ko: "음악 수업 후에" }
    ],
    roleplayPrompt: "Where do you run after class?",
    roleplayKo: "수업 후 어디서 뛰는지 말해볼까?",
    blankIdx: 1,
    distractors: ["on the teacher’s desk", "in the library shelf", "inside the backpack"]
  },
  {
    id: 'sb-20', level: 'basic', unit: "Basic · 학교와 친구",
    ko: "점심시간에 나는 급식실에서 빵과 우유를 먹어.",
    chunks: [
      { text: "I eat bread and milk", role: 'core', ko: "나는 빵과 우유를 먹어" },
      { text: "in the cafeteria", role: 'where', ko: "급식실에서" },
      { text: "at lunch time", role: 'when', ko: "점심시간에" }
    ],
    roleplayPrompt: "Where do you eat lunch?",
    roleplayKo: "점심을 어디서 먹는지 영어로 말해봐!",
    blankIdx: 1,
    distractors: ["in the swimming pool", "on the bus roof", "under the tree"]
  },
  {
    id: 'sb-21', level: 'basic', unit: "Basic · 학교와 친구",
    ko: "내일은 영어 단어 시험이 있어.",
    chunks: [
      { text: "We are going to have", role: 'core', ko: "우리는 볼 예정이야" },
      { text: "an English word test", role: 'action', ko: "영어 단어 시험을" },
      { text: "tomorrow morning", role: 'when', ko: "내일 아침에" }
    ],
    roleplayPrompt: "When is the English word test?",
    roleplayKo: "영어 시험이 언제인지 말해볼까?",
    blankIdx: 2,
    distractors: ["last Monday", "three weeks ago", "two years ago"]
  },
  {
    id: 'sb-22', level: 'basic', unit: "Basic · 학교와 친구",
    ko: "책상 위에 연필 세 자루와 공책이 있어.",
    chunks: [
      { text: "There are", role: 'core', ko: "있어" },
      { text: "three sharp pencils", role: 'action', ko: "뾰족한 연필 세 자루가" },
      { text: "on my desk", role: 'where', ko: "내 책상 위에" }
    ],
    roleplayPrompt: "What is on your desk?",
    roleplayKo: "책상 위에 무엇이 있는지 말해봐!",
    blankIdx: 1,
    distractors: ["two big elephants", "four cold mountains", "five tall trees"]
  },
  {
    id: 'sb-23', level: 'basic', unit: "Basic · 감정과 날씨",
    ko: "오늘은 하늘이 맑고 바람이 시원해.",
    chunks: [
      { text: "The sky is clear", role: 'core', ko: "하늘이 맑고" },
      { text: "and the wind feels cool", role: 'action', ko: "바람이 시원하게 느껴져" },
      { text: "this afternoon", role: 'when', ko: "오늘 오후에" }
    ],
    roleplayPrompt: "How is the weather today?",
    roleplayKo: "오늘 날씨가 어떤지 영어로 말해볼까?",
    blankIdx: 0,
    distractors: ["The soup is salty", "The road is noisy", "The chair is broken"]
  },
  {
    id: 'sb-24', level: 'basic', unit: "Basic · 감정과 날씨",
    ko: "시험에 합격해서 나는 정말 신이 나.",
    chunks: [
      { text: "I feel very excited", role: 'core', ko: "나는 정말 신이 나" },
      { text: "about my good grade", role: 'why', ko: "좋은 성적 때문에" },
      { text: "today", role: 'when', ko: "오늘" }
    ],
    roleplayPrompt: "How do you feel about your grade?",
    roleplayKo: "성적 때문에 기분이 어떤지 말해봐!",
    blankIdx: 0,
    distractors: ["I feel very sleepy", "I feel really cold", "I feel quite hungry"]
  },
  {
    id: 'sb-25', level: 'basic', unit: "Basic · 감정과 날씨",
    ko: "눈이 많이 와서 밖이 아주 추워.",
    chunks: [
      { text: "It is snowing heavily", role: 'core', ko: "눈이 많이 내리고 있어" },
      { text: "outside the house", role: 'where', ko: "집 밖에" },
      { text: "all morning", role: 'when', ko: "아침 내내" }
    ],
    roleplayPrompt: "What is the weather like outside?",
    roleplayKo: "밖의 날씨가 어떤지 말해볼까?",
    blankIdx: 0,
    distractors: ["The car is washing", "The cake is barking", "The clock is smiling"]
  },
  {
    id: 'sb-26', level: 'basic', unit: "Basic · 감정과 날씨",
    ko: "나는 따뜻한 코코아를 마시면 기분이 좋아져.",
    chunks: [
      { text: "I feel warm and happy", role: 'core', ko: "나는 따뜻하고 행복해" },
      { text: "when I drink", role: 'when', ko: "내가 마실 때" },
      { text: "hot cocoa", role: 'action', ko: "뜨거운 코코아를" }
    ],
    roleplayPrompt: "When do you feel warm and happy?",
    roleplayKo: "언제 따뜻하고 행복한지 말해봐!",
    blankIdx: 2,
    distractors: ["cold rain", "spicy pepper", "sour vinegar"]
  },
  {
    id: 'sb-27', level: 'basic', unit: "Basic · 건강과 습관",
    ko: "감기에 걸리지 않도록 손을 자주 씻어.",
    chunks: [
      { text: "I wash my hands", role: 'core', ko: "나는 손을 씻어" },
      { text: "with warm soap", role: 'action', ko: "따뜻한 비누로" },
      { text: "before every meal", role: 'when', ko: "매 식사 전에" }
    ],
    roleplayPrompt: "When do you wash your hands?",
    roleplayKo: "언제 손을 씻는지 영어로 말해봐!",
    blankIdx: 2,
    distractors: ["after midnight", "once a year", "inside my bed"]
  },
  {
    id: 'sb-28', level: 'basic', unit: "Basic · 건강과 습관",
    ko: "건강을 위해 물을 하루에 여섯 잔 마셔.",
    chunks: [
      { text: "I try to drink", role: 'core', ko: "나는 마시려고 노력해" },
      { text: "plenty of clean water", role: 'action', ko: "충분한 깨끗한 물을" },
      { text: "every single day", role: 'when', ko: "매일" }
    ],
    roleplayPrompt: "What do you drink for your health?",
    roleplayKo: "건강을 위해 무엇을 마시는지 말해봐!",
    blankIdx: 1,
    distractors: ["lots of sweet soda", "cold melted butter", "salty ocean water"]
  },
  {
    id: 'sb-29', level: 'basic', unit: "Basic · 건강과 습관",
    ko: "오늘 밤에는 일찍 잠자리에 들어야 해.",
    chunks: [
      { text: "You should go", role: 'core', ko: "너는 가야 해" },
      { text: "to bed early", role: 'action', ko: "일찍 자러" },
      { text: "tonight", role: 'when', ko: "오늘 밤에" }
    ],
    roleplayPrompt: "What should you do tonight?",
    roleplayKo: "오늘 밤에 무엇을 해야 할까?",
    blankIdx: 1,
    distractors: ["to school late", "to swim outside", "to run far away"]
  },
  {
    id: 'sb-30', level: 'basic', unit: "Basic · 건강과 습관",
    ko: "치통이 있어서 내일 치과에 갈 거야.",
    chunks: [
      { text: "I am going to visit", role: 'core', ko: "나는 갈 거야" },
      { text: "the friendly dentist", role: 'where', ko: "친절한 치과 의사에게" },
      { text: "tomorrow afternoon", role: 'when', ko: "내일 오후에" }
    ],
    roleplayPrompt: "Where are you going tomorrow?",
    roleplayKo: "내일 어디에 갈 건지 말해볼까?",
    blankIdx: 1,
    distractors: ["the toy factory", "the dark cave", "the movie star"]
  },
  {
    id: 'sb-31', level: 'basic', unit: "Basic · 위치와 길찾기",
    ko: "서점은 우체국 바로 옆에 있어.",
    chunks: [
      { text: "The bookstore is", role: 'core', ko: "서점은 있어" },
      { text: "right next to", role: 'where', ko: "바로 옆에" },
      { text: "the post office", role: 'where', ko: "우체국" }
    ],
    roleplayPrompt: "Where is the bookstore?",
    roleplayKo: "서점이 어디에 있는지 영어로 말해봐!",
    blankIdx: 1,
    distractors: ["deep inside", "far above", "lost behind"]
  },
  {
    id: 'sb-32', level: 'basic', unit: "Basic · 위치와 길찾기",
    ko: "지하철역까지 걸어서 10분 걸려.",
    chunks: [
      { text: "It takes ten minutes", role: 'core', ko: "10분이 걸려" },
      { text: "to walk there", role: 'action', ko: "그곳까지 걸어가는데" },
      { text: "from my house", role: 'where', ko: "우리 집에서" }
    ],
    roleplayPrompt: "How long does it take to walk?",
    roleplayKo: "걸어서 얼마나 걸리는지 말해볼까?",
    blankIdx: 0,
    distractors: ["It rains three hours", "It eats five apples", "It looks very tall"]
  },
  {
    id: 'sb-33', level: 'basic', unit: "Basic · 위치와 길찾기",
    ko: "고양이가 큰 소파 아래에 숨어 있어.",
    chunks: [
      { text: "Our shy cat", role: 'core', ko: "우리 수줍은 고양이가" },
      { text: "is hiding quietly", role: 'action', ko: "조용히 숨어 있어" },
      { text: "under the big sofa", role: 'where', ko: "큰 소파 아래에" }
    ],
    roleplayPrompt: "Where is the cat hiding?",
    roleplayKo: "고양이가 어디에 숨어 있는지 말해봐!",
    blankIdx: 2,
    distractors: ["above the clouds", "inside the spoon", "across the bridge"]
  },
  {
    id: 'sb-34', level: 'basic', unit: "Basic · 위치와 길찾기",
    ko: "모퉁이를 돌아서 왼쪽으로 가세요.",
    chunks: [
      { text: "Please go straight", role: 'core', ko: "곧장 가세요" },
      { text: "and turn left", role: 'action', ko: "그리고 왼쪽으로 도세요" },
      { text: "at the first corner", role: 'where', ko: "첫 번째 모퉁이에서" }
    ],
    roleplayPrompt: "Where should I turn left?",
    roleplayKo: "어디서 왼쪽으로 돌아야 하는지 말해봐!",
    blankIdx: 2,
    distractors: ["inside the elevator", "above the roof", "under the river"]
  },
  {
    id: 'sb-35', level: 'basic', unit: "Basic · 쇼핑과 음식",
    ko: "이 빨간 사과는 얼마예요?",
    chunks: [
      { text: "I want to buy", role: 'core', ko: "나는 사고 싶어" },
      { text: "five fresh apples", role: 'action', ko: "신선한 사과 다섯 개를" },
      { text: "at this fruit market", role: 'where', ko: "이 과일 시장에서" }
    ],
    roleplayPrompt: "What do you want to buy?",
    roleplayKo: "무엇을 사고 싶은지 말해볼까?",
    blankIdx: 1,
    distractors: ["five tiny clouds", "ten heavy desks", "two green rivers"]
  },
  {
    id: 'sb-36', level: 'basic', unit: "Basic · 쇼핑과 음식",
    ko: "나는 매운 음식보다 달콤한 빵을 좋아해.",
    chunks: [
      { text: "I prefer sweet bread", role: 'core', ko: "나는 달콤한 빵을 더 좋아해" },
      { text: "to spicy soup", role: 'action', ko: "매운 국보다" },
      { text: "for my snack", role: 'when', ko: "내 간식으로" }
    ],
    roleplayPrompt: "Which do you prefer for a snack?",
    roleplayKo: "간식으로 무엇을 더 좋아하는지 말해봐!",
    blankIdx: 0,
    distractors: ["I sleep very loudly", "I drop my glass", "I jump very slow"]
  },
  {
    id: 'sb-37', level: 'basic', unit: "Basic · 쇼핑과 음식",
    ko: "엄마가 내 생일에 큰 딸기 케이크를 주문하셨어.",
    chunks: [
      { text: "Mom ordered", role: 'core', ko: "엄마가 주문하셨어" },
      { text: "a big strawberry cake", role: 'action', ko: "큰 딸기 케이크를" },
      { text: "for my birthday", role: 'when', ko: "내 생일을 위해" }
    ],
    roleplayPrompt: "What did Mom order for your birthday?",
    roleplayKo: "생일에 엄마가 뭘 주문하셨는지 말해봐!",
    blankIdx: 1,
    distractors: ["a broken umbrella", "a heavy winter coat", "a rusty bicycle"]
  },
  {
    id: 'sb-38', level: 'basic', unit: "Basic · 계획과 미래",
    ko: "이번 주말에 우리는 할머니 댁을 방문할 거야.",
    chunks: [
      { text: "We will visit", role: 'core', ko: "우리는 방문할 거야" },
      { text: "our grandmother’s house", role: 'where', ko: "할머니 댁을" },
      { text: "this coming weekend", role: 'when', ko: "다가오는 이번 주말에" }
    ],
    roleplayPrompt: "Where will you go this weekend?",
    roleplayKo: "이번 주말에 어디에 갈지 말해봐!",
    blankIdx: 1,
    distractors: ["the cold ocean floor", "the old school gym", "the empty parking lot"]
  },
  {
    id: 'sb-39', level: 'basic', unit: "Basic · 계획과 미래",
    ko: "방학 동안 나는 수영을 배우고 싶어.",
    chunks: [
      { text: "I want to learn", role: 'core', ko: "나는 배우고 싶어" },
      { text: "how to swim fast", role: 'action', ko: "빠르게 수영하는 법을" },
      { text: "during summer break", role: 'when', ko: "여름 방학 동안" }
    ],
    roleplayPrompt: "What do you want to learn?",
    roleplayKo: "방학 동안 무엇을 배우고 싶은지 말해봐!",
    blankIdx: 1,
    distractors: ["how to sleep late", "how to lose keys", "how to spill milk"]
  },
  {
    id: 'sb-40', level: 'basic', unit: "Basic · 계획과 미래",
    ko: "오늘 오후에 공원에서 강아지를 산책시킬 거야.",
    chunks: [
      { text: "I am going to walk", role: 'core', ko: "나는 산책시킬 거야" },
      { text: "my cute puppy", role: 'action', ko: "내 귀여운 강아지를" },
      { text: "at the sunny park", role: 'where', ko: "햇살 좋은 공원에서" }
    ],
    roleplayPrompt: "What are you going to do today?",
    roleplayKo: "오늘 무엇을 할 예정인지 말해볼까?",
    blankIdx: 0,
    distractors: ["I forgot to wash", "I never liked to", "I stopped trying to"]
  },
  {
    id: 'se-17', level: 'expansion', unit: "Unit 1 · 계획 확장",
    ko: "우리는 내일 아침 일찍 기차역에서 만나서 부산에 갈 예정이야.",
    chunks: [
      { text: "We are going to", role: 'core', ko: "우리는 ~할 예정이야" },
      { text: "meet at the station", role: 'where', ko: "기차역에서 만나다" },
      { text: "early tomorrow morning", role: 'when', ko: "내일 아침 일찍" },
      { text: "to travel to Busan", role: 'why', ko: "부산으로 여행하기 위해" }
    ],
    roleplayPrompt: "Where and why will you meet tomorrow?",
    roleplayKo: "내일 언제 어디서 왜 만날지 길게 말해볼까?",
    blankIdx: 3,
    distractors: ["to fix the kitchen sink", "to buy a winter hat", "to clean the old desk"]
  },
  {
    id: 'se-18', level: 'expansion', unit: "Unit 1 · 계획 확장",
    ko: "아빠는 이번 여름에 가족과 함께 제주도에서 자전거를 타고 싶어 하셔.",
    chunks: [
      { text: "My dad wants to", role: 'core', ko: "아빠는 ~하고 싶어 하셔" },
      { text: "ride bikes along the beach", role: 'action', ko: "해변을 따라 자전거 타다" },
      { text: "with our whole family", role: 'where', ko: "온 가족과 함께" },
      { text: "during summer vacation", role: 'when', ko: "여름 방학 동안" }
    ],
    roleplayPrompt: "What does your dad want to do this summer?",
    roleplayKo: "아빠가 여름에 누구와 무엇을 하고 싶으신지 말해봐!",
    blankIdx: 1,
    distractors: ["sleep inside the closet", "paint the tall ceiling", "study history alone"]
  },
  {
    id: 'se-19', level: 'expansion', unit: "Unit 1 · 계획 확장",
    ko: "나는 시험이 끝난 뒤에 친구들과 시내 서점에 가서 만화책을 고를 거야.",
    chunks: [
      { text: "After the final test", role: 'when', ko: "기말시험이 끝난 후에" },
      { text: "I plan to visit", role: 'core', ko: "나는 방문할 계획이야" },
      { text: "the big downtown bookstore", role: 'where', ko: "큰 시내 서점을" },
      { text: "to pick new comic books", role: 'why', ko: "새 만화책을 고르기 위해" }
    ],
    roleplayPrompt: "What is your plan after the final test?",
    roleplayKo: "시험 후에 어디 가서 무엇을 할지 확장해 말해봐!",
    blankIdx: 2,
    distractors: ["the cold empty freezer", "the noisy bus garage", "the tiny dark basement"]
  },
  {
    id: 'se-20', level: 'expansion', unit: "Unit 1 · 계획 확장",
    ko: "우리 반은 다음 주 금요일에 운동장에서 환경 보호 캠페인을 열기로 했어.",
    chunks: [
      { text: "Our class decided to", role: 'core', ko: "우리 반은 결정했어" },
      { text: "hold a green campaign", role: 'action', ko: "환경 캠페인을 열다" },
      { text: "on the school yard", role: 'where', ko: "학교 운동장에서" },
      { text: "next Friday afternoon", role: 'when', ko: "다음 주 금요일 오후에" }
    ],
    roleplayPrompt: "What did your class decide to do?",
    roleplayKo: "반 친구들과 언제 어디서 뭘 하기로 했는지 말해봐!",
    blankIdx: 1,
    distractors: ["sleep under the desks", "throw away all books", "cancel every lunch"]
  },
  {
    id: 'se-21', level: 'expansion', unit: "Unit 1 · 계획 확장",
    ko: "지수는 생일 선물로 받은 새 기타를 집에서 매일 저녁 연습하려고 해.",
    chunks: [
      { text: "Jisu is planning to", role: 'core', ko: "지수는 계획 중이야" },
      { text: "practice her new guitar", role: 'action', ko: "새 기타를 연습하다" },
      { text: "in her quiet room", role: 'where', ko: "조용한 방에서" },
      { text: "every evening after dinner", role: 'when', ko: "매일 저녁 식사 후에" }
    ],
    roleplayPrompt: "When and where will Jisu practice guitar?",
    roleplayKo: "지수가 언제 어디서 기타를 연습할지 말해봐!",
    blankIdx: 3,
    distractors: ["during math class", "inside the subway", "on top of the roof"]
  },
  {
    id: 'se-22', level: 'expansion', unit: "Unit 1 · 계획 확장",
    ko: "나는 내일 도서관에 가서 과학 프로젝트에 필요한 자료를 찾아볼 거야.",
    chunks: [
      { text: "I will go to", role: 'core', ko: "나는 갈 거야" },
      { text: "the neighborhood library", role: 'where', ko: "동네 도서관에" },
      { text: "right after school", role: 'when', ko: "방과 후 바로" },
      { text: "to find science project facts", role: 'why', ko: "과학 과제 자료를 찾기 위해" }
    ],
    roleplayPrompt: "Why are you going to the library?",
    roleplayKo: "방과 후 도서관에 가는 이유를 이어서 말해봐!",
    blankIdx: 3,
    distractors: ["to play loud drums", "to fry fresh eggs", "to wash my dirty car"]
  },
  {
    id: 'se-23', level: 'expansion', unit: "Unit 1 · 계획 확장",
    ko: "우리는 할머니를 기쁘게 해드리기 위해 일요일에 정원을 깨끗이 정리할 거야.",
    chunks: [
      { text: "We are going to", role: 'core', ko: "우리는 ~할 거야" },
      { text: "clean the front garden", role: 'action', ko: "앞마당 정원을 정리하다" },
      { text: "on Sunday morning", role: 'when', ko: "일요일 아침에" },
      { text: "to make Grandma smile", role: 'why', ko: "할머니를 미소 짓게 하기 위해" }
    ],
    roleplayPrompt: "Why will you clean the garden on Sunday?",
    roleplayKo: "정원을 정리하는 이유까지 말해보자!",
    blankIdx: 3,
    distractors: ["to break the flower pots", "to hide our shoes", "to wake up the cat"]
  },
  {
    id: 'se-24', level: 'expansion', unit: "Unit 1 · 계획 확장",
    ko: "엄마는 건강을 챙기기 위해 아침마다 공원에서 친구와 함께 빠르게 걸으셔.",
    chunks: [
      { text: "My mom walks fast", role: 'core', ko: "엄마는 빠르게 걸으셔" },
      { text: "with her close friend", role: 'where', ko: "가까운 친구와 함께" },
      { text: "around the neighborhood park", role: 'where', ko: "동네 공원 주변을" },
      { text: "to stay strong and healthy", role: 'why', ko: "건강하고 튼튼하게 지내기 위해" }
    ],
    roleplayPrompt: "Why does your mom walk around the park?",
    roleplayKo: "엄마가 누구와 왜 걷는지 영어로 설명해봐!",
    blankIdx: 0,
    distractors: ["My mom sleeps late", "My mom drives slowly", "My mom reads quietly"]
  },
  {
    id: 'se-25', level: 'expansion', unit: "Unit 2 · 이유 확장",
    ko: "나는 일찍 자려고 노력해, 왜냐하면 내일 아침에 중요한 발표가 있거든.",
    chunks: [
      { text: "I try to sleep early", role: 'core', ko: "나는 일찍 자려고 해" },
      { text: "every weekday night", role: 'when', ko: "평일 밤마다" },
      { text: "because I have", role: 'why', ko: "왜냐하면 나에게 있어서" },
      { text: "an important presentation tomorrow", role: 'action', ko: "내일 중요한 발표가" }
    ],
    roleplayPrompt: "Why do you try to sleep early?",
    roleplayKo: "일찍 자는 이유를 because 청크로 말해봐!",
    blankIdx: 3,
    distractors: ["a broken bike tire", "two dirty socks", "a heavy stone box"]
  },
  {
    id: 'se-26', level: 'expansion', unit: "Unit 2 · 이유 확장",
    ko: "그는 영어 만화를 매일 봐서 자연스럽게 새로운 표현을 많이 배워.",
    chunks: [
      { text: "He watches English cartoons", role: 'core', ko: "그는 영어 만화를 봐" },
      { text: "after doing homework", role: 'when', ko: "숙제를 끝낸 후에" },
      { text: "so he learns", role: 'why', ko: "그래서 그는 배워" },
      { text: "many natural expressions easily", role: 'action', ko: "많은 자연스러운 표현을 쉽게" }
    ],
    roleplayPrompt: "What does he learn by watching cartoons?",
    roleplayKo: "만화를 봐서 무엇을 배우는지 이어서 말해봐!",
    blankIdx: 2,
    distractors: ["because he loses", "while he forgets", "before he sleeps"]
  },
  {
    id: 'se-27', level: 'expansion', unit: "Unit 2 · 이유 확장",
    ko: "비가 갑자기 쏟아져서 우리는 밖에서 하려던 배드민턴 경기를 취소했어.",
    chunks: [
      { text: "Because heavy rain", role: 'why', ko: "폭우 때문에" },
      { text: "suddenly started falling", role: 'when', ko: "갑자기 내리기 시작해서" },
      { text: "we canceled", role: 'core', ko: "우리는 취소했어" },
      { text: "our outdoor badminton match", role: 'action', ko: "야외 배드민턴 경기를" }
    ],
    roleplayPrompt: "Why did you cancel the badminton match?",
    roleplayKo: "경기를 취소한 이유를 먼저 말해보자!",
    blankIdx: 3,
    distractors: ["our warm dinner soup", "our math homework", "our quiet reading time"]
  },
  {
    id: 'se-28', level: 'expansion', unit: "Unit 2 · 이유 확장",
    ko: "나는 실수를 두려워하지 않아, 왜냐하면 실수를 통해 더 빨리 배우기 때문이야.",
    chunks: [
      { text: "I am not afraid", role: 'core', ko: "나는 두렵지 않아" },
      { text: "of making small mistakes", role: 'action', ko: "작은 실수를 하는 것이" },
      { text: "because they help me", role: 'why', ko: "그것이 나를 돕기 때문에" },
      { text: "learn much faster", role: 'action', ko: "훨씬 더 빨리 배우도록" }
    ],
    roleplayPrompt: "Why are you not afraid of mistakes?",
    roleplayKo: "실수를 두려워하지 않는 이유를 말해봐!",
    blankIdx: 2,
    distractors: ["although they stop me", "unless they hide me", "before they wake me"]
  },
  {
    id: 'se-29', level: 'expansion', unit: "Unit 2 · 이유 확장",
    ko: "우리 팀은 서로를 믿고 열심히 연습했기 때문에 대회에서 우승했어.",
    chunks: [
      { text: "Our team won", role: 'core', ko: "우리 팀이 이겼어" },
      { text: "the school relay race", role: 'action', ko: "학교 계주 경기에서" },
      { text: "because everyone practiced", role: 'why', ko: "모두가 연습했기 때문에" },
      { text: "and trusted each other", role: 'action', ko: "그리고 서로를 믿었기 때문에" }
    ],
    roleplayPrompt: "How did your team win the race?",
    roleplayKo: "팀이 이긴 이유 두 가지를 이어 말해봐!",
    blankIdx: 3,
    distractors: ["and forgot the baton", "and went home early", "and stopped running"]
  },
  {
    id: 'se-30', level: 'expansion', unit: "Unit 2 · 이유 확장",
    ko: "나는 지하철에서 이어폰을 껴, 왜냐하면 조용히 영어 듣기를 하고 싶거든.",
    chunks: [
      { text: "I wear my headphones", role: 'core', ko: "나는 헤드폰을 써" },
      { text: "on the crowded subway", role: 'where', ko: "붐비는 지하철에서" },
      { text: "because I want to", role: 'why', ko: "하고 싶기 때문에" },
      { text: "listen to English stories", role: 'action', ko: "영어 이야기를 듣다" }
    ],
    roleplayPrompt: "Why do you wear headphones on the subway?",
    roleplayKo: "지하철에서 이어폰을 쓰는 이유를 말해봐!",
    blankIdx: 3,
    distractors: ["bake a sweet cake", "wash my thick coat", "climb a steep hill"]
  },
  {
    id: 'se-31', level: 'expansion', unit: "Unit 2 · 이유 확장",
    ko: "길이 너무 미끄러워서 운전자들은 눈 오는 날에 천천히 운전해야 해.",
    chunks: [
      { text: "Drivers must drive slowly", role: 'core', ko: "운전자들은 천천히 운전해야 해" },
      { text: "on snowy winter roads", role: 'where', ko: "눈 오는 겨울 도로에서" },
      { text: "because the icy ground", role: 'why', ko: "얼어붙은 땅이" },
      { text: "can be very slippery", role: 'action', ko: "매우 미끄러울 수 있어" }
    ],
    roleplayPrompt: "Why must drivers drive slowly in winter?",
    roleplayKo: "눈 오는 날 천천히 운전해야 하는 이유를 말해봐!",
    blankIdx: 3,
    distractors: ["can taste very sweet", "can sound very loud", "can look very tall"]
  },
  {
    id: 'se-32', level: 'expansion', unit: "Unit 2 · 이유 확장",
    ko: "수민이는 친구들을 잘 웃게 만들어서 반에서 인기가 정말 많아.",
    chunks: [
      { text: "Sumin is very popular", role: 'core', ko: "수민이는 정말 인기가 많아" },
      { text: "with all her classmates", role: 'where', ko: "모든 반 친구들에게" },
      { text: "because she always tells", role: 'why', ko: "늘 들려주기 때문에" },
      { text: "kind and funny stories", role: 'action', ko: "친절하고 재미있는 이야기를" }
    ],
    roleplayPrompt: "Why is Sumin popular in her class?",
    roleplayKo: "수민이가 인기 많은 이유를 문장으로 말해봐!",
    blankIdx: 0,
    distractors: ["Sumin feels very tired", "Sumin arrives too late", "Sumin walks very fast"]
  },
  {
    id: 'se-33', level: 'expansion', unit: "Unit 3 · 조건과 시간",
    ko: "만약 내일 날씨가 좋다면 우리는 한강 공원에서 자전거를 탈 거야.",
    chunks: [
      { text: "If the weather is sunny", role: 'when', ko: "만약 날씨가 맑다면" },
      { text: "tomorrow afternoon", role: 'when', ko: "내일 오후에" },
      { text: "we will ride bikes", role: 'core', ko: "우리는 자전거를 탈 거야" },
      { text: "along the Han River", role: 'where', ko: "한강을 따라서" }
    ],
    roleplayPrompt: "What will you do if it is sunny tomorrow?",
    roleplayKo: "if 조건절을 써서 계획을 길게 말해볼까?",
    blankIdx: 0,
    distractors: ["If the soup is salty", "If my shoe is wet", "If the bell is loud"]
  },
  {
    id: 'se-34', level: 'expansion', unit: "Unit 3 · 조건과 시간",
    ko: "숙제를 모두 끝낸 후에 나는 거실에서 좋아하는 영화를 볼 수 있어.",
    chunks: [
      { text: "After I finish", role: 'when', ko: "내가 끝낸 후에" },
      { text: "all my school homework", role: 'action', ko: "모든 학교 숙제를" },
      { text: "I can relax and watch", role: 'core', ko: "나는 편히 볼 수 있어" },
      { text: "my favorite movie", role: 'action', ko: "가장 좋아하는 영화를" }
    ],
    roleplayPrompt: "When can you watch your favorite movie?",
    roleplayKo: "after 절로 순서를 밝혀 말해보자!",
    blankIdx: 1,
    distractors: ["all my breakfast toast", "all my dirty dishes", "all my rainy clouds"]
  },
  {
    id: 'se-35', level: 'expansion', unit: "Unit 3 · 조건과 시간",
    ko: "내가 어렸을 때 할아버지께서는 밤마다 재미있는 옛날이야기를 들려주셨어.",
    chunks: [
      { text: "When I was younger", role: 'when', ko: "내가 더 어렸을 때" },
      { text: "my grandfather told me", role: 'core', ko: "할아버지께서 들려주셨어" },
      { text: "wonderful old stories", role: 'action', ko: "멋진 옛날이야기를" },
      { text: "before I fell asleep", role: 'when', ko: "잠들기 전에" }
    ],
    roleplayPrompt: "What did your grandfather do when you were young?",
    roleplayKo: "어렸을 때 기억을 문장으로 확장해 말해봐!",
    blankIdx: 3,
    distractors: ["after I rode the bus", "while I played soccer", "during math class"]
  },
  {
    id: 'se-36', level: 'expansion', unit: "Unit 3 · 조건과 시간",
    ko: "시험을 보기 전에 너는 모르는 한자들을 한 번 더 복습해야 해.",
    chunks: [
      { text: "Before you take", role: 'when', ko: "네가 치르기 전에" },
      { text: "the final Hanja exam", role: 'action', ko: "최종 한자 시험을" },
      { text: "you should review", role: 'core', ko: "너는 복습해야 해" },
      { text: "the tricky characters again", role: 'action', ko: "헷갈리는 글자들을 다시" }
    ],
    roleplayPrompt: "What should you do before the Hanja exam?",
    roleplayKo: "시험 전에 할 일을 before 절로 말해봐!",
    blankIdx: 3,
    distractors: ["your noisy alarm clock", "your cold lunch box", "your tiny toy train"]
  },
  {
    id: 'se-37', level: 'expansion', unit: "Unit 3 · 조건과 시간",
    ko: "만약 모르는 단어가 나오면 두려워하지 말고 먼저 문장 뜻을 추측해 봐.",
    chunks: [
      { text: "If you meet", role: 'when', ko: "만약 네가 만난다면" },
      { text: "an unfamiliar English word", role: 'action', ko: "낯선 영어 단어를" },
      { text: "try to guess its meaning", role: 'core', ko: "뜻을 추측해 봐" },
      { text: "from the whole sentence", role: 'where', ko: "전체 문장에서" }
    ],
    roleplayPrompt: "What should you do if you see a new word?",
    roleplayKo: "모르는 단어를 만났을 때 대처법을 말해봐!",
    blankIdx: 2,
    distractors: ["try to close your book", "try to leave the room", "try to skip the class"]
  },
  {
    id: 'se-38', level: 'expansion', unit: "Unit 3 · 조건과 시간",
    ko: "엄마가 저녁을 준비하는 동안 나는 거실 바닥을 깨끗이 청소했어.",
    chunks: [
      { text: "While Mom was cooking", role: 'when', ko: "엄마가 요리하는 동안" },
      { text: "delicious warm dinner", role: 'action', ko: "맛있는 따뜻한 저녁을" },
      { text: "I swept the floor", role: 'core', ko: "나는 바닥을 쓸었어" },
      { text: "to help her out", role: 'why', ko: "엄마를 돕기 위해" }
    ],
    roleplayPrompt: "What did you do while Mom was cooking?",
    roleplayKo: "while 절을 사용해 동시에 일어난 일을 말해봐!",
    blankIdx: 2,
    distractors: ["I threw my socks", "I lost my pencil", "I broke the lamp"]
  },
  {
    id: 'se-39', level: 'expansion', unit: "Unit 3 · 조건과 시간",
    ko: "버스에서 내리자마자 나는 우산을 펴고 집으로 빠르게 걸어갔어.",
    chunks: [
      { text: "As soon as I got off", role: 'when', ko: "내리자마자" },
      { text: "the crowded evening bus", role: 'where', ko: "붐비는 저녁 버스에서" },
      { text: "I opened my umbrella", role: 'core', ko: "나는 우산을 폈어" },
      { text: "and hurried straight home", role: 'action', ko: "그리고 곧장 집으로 서둘렀어" }
    ],
    roleplayPrompt: "What did you do after getting off the bus?",
    roleplayKo: "버스에서 내리자마자 한 행동을 말해봐!",
    blankIdx: 2,
    distractors: ["I dropped my lunch", "I forgot my jacket", "I climbed a tree"]
  },
  {
    id: 'se-40', level: 'expansion', unit: "Unit 3 · 조건과 시간",
    ko: "매일 조금씩 소리 내어 연습하지 않으면 영어를 자연스럽게 말하기 어려워.",
    chunks: [
      { text: "Unless you practice", role: 'when', ko: "네가 연습하지 않으면" },
      { text: "speaking out loud daily", role: 'action', ko: "매일 큰 소리로 말하기를" },
      { text: "it is hard to", role: 'core', ko: "어려워" },
      { text: "speak English naturally", role: 'action', ko: "영어를 자연스럽게 말하기가" }
    ],
    roleplayPrompt: "What happens unless you practice daily?",
    roleplayKo: "unless 조건절로 연습의 중요성을 말해봐!",
    blankIdx: 3,
    distractors: ["wash the heavy car", "eat a spicy apple", "count the tall clouds"]
  },
  {
    id: 'se-41', level: 'expansion', unit: "Unit 4 · 비교와 경험",
    ko: "나는 하루에 두 시간 공부하는 것보다 집중해서 30분 공부하는 게 더 낫다고 생각해.",
    chunks: [
      { text: "I think that", role: 'core', ko: "나는 ~라고 생각해" },
      { text: "studying with full focus", role: 'action', ko: "온전히 집중해서 공부하는 게" },
      { text: "for thirty minutes", role: 'when', ko: "30분 동안" },
      { text: "is better than rushing", role: 'why', ko: "서두르는 것보다 낫다" }
    ],
    roleplayPrompt: "What do you think about focused study?",
    roleplayKo: "비교 구문을 써서 내 생각을 말해볼까?",
    blankIdx: 3,
    distractors: ["is colder than snow", "is darker than night", "is slower than ice"]
  },
  {
    id: 'se-42', level: 'expansion', unit: "Unit 4 · 비교와 경험",
    ko: "이 책은 내가 지난여름에 읽었던 소설보다 훨씬 더 흥미롭고 감동적이야.",
    chunks: [
      { text: "This science book", role: 'core', ko: "이 과학책은" },
      { text: "is much more exciting", role: 'action', ko: "훨씬 더 흥미진진해" },
      { text: "than the old novel", role: 'where', ko: "그 오래된 소설보다" },
      { text: "I read last summer", role: 'when', ko: "지난여름에 내가 읽은" }
    ],
    roleplayPrompt: "How is this book compared to the old one?",
    roleplayKo: "지난여름 책과 비교해서 설명해봐!",
    blankIdx: 1,
    distractors: ["is much less hungry", "is much more sleepy", "is much more rainy"]
  },
  {
    id: 'se-43', level: 'expansion', unit: "Unit 4 · 비교와 경험",
    ko: "내 인생에서 가장 기억에 남는 여행은 가족과 함께 갔던 경주 여행이야.",
    chunks: [
      { text: "The best trip", role: 'core', ko: "가장 좋은 여행은" },
      { text: "I have ever taken", role: 'action', ko: "내가 지금까지 다녀온" },
      { text: "was our autumn visit", role: 'when', ko: "우리의 가을 방문이었어" },
      { text: "to historic Gyeongju", role: 'where', ko: "역사 깊은 경주로" }
    ],
    roleplayPrompt: "What is the best trip you have ever taken?",
    roleplayKo: "가장 기억에 남는 여행을 소개해볼까?",
    blankIdx: 0,
    distractors: ["The longest test", "The coldest soup", "The tiniest shoe"]
  },
  {
    id: 'se-44', level: 'expansion', unit: "Unit 4 · 비교와 경험",
    ko: "비록 처음에는 조금 어려웠지만 매일 연습하니 이제는 훨씬 쉬워졌어.",
    chunks: [
      { text: "Although English chunks", role: 'when', ko: "비록 영어 청크가" },
      { text: "felt hard at first", role: 'action', ko: "처음엔 어렵게 느껴졌지만" },
      { text: "they became much easier", role: 'core', ko: "훨씬 더 쉬워졌어" },
      { text: "after daily practice", role: 'when', ko: "매일 연습한 후에" }
    ],
    roleplayPrompt: "How did English chunks feel after practice?",
    roleplayKo: "although 양보절로 변화를 설명해봐!",
    blankIdx: 2,
    distractors: ["they tasted very sour", "they sounded too small", "they looked very heavy"]
  },
  {
    id: 'se-45', level: 'expansion', unit: "Unit 4 · 비교와 경험",
    ko: "친구의 의견을 존중하는 것은 문제를 빠르게 해결하는 가장 좋은 방법이야.",
    chunks: [
      { text: "Respecting your friend’s idea", role: 'core', ko: "친구 생각을 존중하는 것은" },
      { text: "is the smartest way", role: 'action', ko: "가장 현명한 방법이야" },
      { text: "to solve group problems", role: 'why', ko: "모둠 문제를 해결하는" },
      { text: "without any fighting", role: 'when', ko: "다툼 없이" }
    ],
    roleplayPrompt: "What is the smartest way to solve problems?",
    roleplayKo: "친구를 존중하는 태도를 영어로 말해봐!",
    blankIdx: 1,
    distractors: ["is the fastest train", "is the warmest coat", "is the loudest bell"]
  },
  {
    id: 'se-46', level: 'expansion', unit: "Unit 4 · 비교와 경험",
    ko: "나는 우리 동네에서 가장 큰 도서관에 매주 토요일마다 동생과 가 본 적이 있어.",
    chunks: [
      { text: "I have visited", role: 'core', ko: "나는 방문해 본 적이 있어" },
      { text: "the biggest city library", role: 'where', ko: "가장 큰 시립 도서관을" },
      { text: "with my younger brother", role: 'where', ko: "남동생과 함께" },
      { text: "many times this year", role: 'when', ko: "올해 여러 번" }
    ],
    roleplayPrompt: "Where have you visited many times this year?",
    roleplayKo: "현재완료(have visited)로 경험을 말해봐!",
    blankIdx: 0,
    distractors: ["I forgot to wash", "I stopped talking to", "I refused to buy"]
  },
  {
    id: 'se-47', level: 'expansion', unit: "Unit 4 · 비교와 경험",
    ko: "아침을 든든히 먹는 학생이 수업 시간에 더 잘 집중할 수 있다고 들었어.",
    chunks: [
      { text: "I heard that", role: 'core', ko: "나는 ~라고 들었어" },
      { text: "students who eat breakfast", role: 'action', ko: "아침을 먹는 학생들이" },
      { text: "can focus much better", role: 'action', ko: "훨씬 더 잘 집중할 수 있다" },
      { text: "during morning classes", role: 'when', ko: "오전 수업 시간 동안" }
    ],
    roleplayPrompt: "What did you hear about eating breakfast?",
    roleplayKo: "아침 식사의 효과를 전달하는 문장을 말해봐!",
    blankIdx: 2,
    distractors: ["can sleep on buses", "can swim in winter", "can run up walls"]
  },
  {
    id: 'se-48', level: 'expansion', unit: "Unit 4 · 비교와 경험",
    ko: "시간이 부족하더라도 매일 10분만 투자하면 큰 변화가 생길 거야.",
    chunks: [
      { text: "Even if you are busy", role: 'when', ko: "설령 바쁘더라도" },
      { text: "spending just ten minutes", role: 'action', ko: "딱 10분을 쓰는 것이" },
      { text: "will make a big difference", role: 'core', ko: "큰 차이를 만들 거야" },
      { text: "in your confidence", role: 'where', ko: "너의 자신감에" }
    ],
    roleplayPrompt: "What can just ten minutes a day do?",
    roleplayKo: "매일 10분의 힘을 even if 절로 말해봐!",
    blankIdx: 2,
    distractors: ["will break your phone", "will hide your cap", "will melt the snow"]
  },
  {
    id: 'se-49', level: 'expansion', unit: "Unit 4 · 비교와 경험",
    ko: "우리가 함께 만든 발표 자료가 선생님과 친구들 모두에게 칭찬을 받았어.",
    chunks: [
      { text: "The presentation slide", role: 'core', ko: "그 발표 자료는" },
      { text: "that we created together", role: 'action', ko: "우리가 함께 만든" },
      { text: "received warm praise", role: 'action', ko: "따뜻한 칭찬을 받았어" },
      { text: "from our whole class", role: 'where', ko: "우리 반 전체로부터" }
    ],
    roleplayPrompt: "What happened to the slide you created?",
    roleplayKo: "관계대명사 that을 써서 문장을 길게 말해봐!",
    blankIdx: 2,
    distractors: ["fell into the pond", "turned into ice", "ran out the door"]
  },
  {
    id: 'se-50', level: 'expansion', unit: "Unit 4 · 비교와 경험",
    ko: "나는 언젠가 영어로 전 세계 사람들에게 한국의 문화를 소개하고 싶어.",
    chunks: [
      { text: "Someday I dream of", role: 'core', ko: "언젠가 나는 꿈꿔" },
      { text: "introducing Korean culture", role: 'action', ko: "한국 문화를 소개하는 것을" },
      { text: "to people worldwide", role: 'where', ko: "전 세계 사람들에게" },
      { text: "in fluent English", role: 'action', ko: "유창한 영어로" }
    ],
    roleplayPrompt: "What do you dream of doing someday?",
    roleplayKo: "미래의 꿈을 문장 확장으로 멋지게 말해봐!",
    blankIdx: 1,
    distractors: ["forgetting my homework", "dropping my backpack", "closing the library"]
  },
  {
    id: 'sp-31', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "고양이가 따뜻한 의자 위에서 낮잠을 자.",
    chunks: [
      { text: "The gray cat", role: 'core', ko: "회색 고양이가" },
      { text: "takes a nap", role: 'action', ko: "낮잠을 자" },
      { text: "on the warm chair", role: 'where', ko: "따뜻한 의자 위에서" }
    ],
    roleplayPrompt: "What is the gray cat doing?",
    roleplayKo: "고양이가 따뜻한 의자 위에서 낮잠을 자.",
    blankIdx: 1,
    distractors: ["bakes a pie", "rides a bus", "reads a map"]
  },
  {
    id: 'sp-32', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "우리는 공원에서 빨간 공을 차며 놀아.",
    chunks: [
      { text: "We kick", role: 'core', ko: "우리는 차" },
      { text: "the big red ball", role: 'action', ko: "큰 빨간 공을" },
      { text: "at the green park", role: 'where', ko: "초록 공원에서" }
    ],
    roleplayPrompt: "What do you kick at the park?",
    roleplayKo: "우리는 공원에서 빨간 공을 차며 놀아.",
    blankIdx: 1,
    distractors: ["the cold blue cup", "the hot soup bowl", "the tall white door"]
  },
  {
    id: 'sp-33', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "아기가 노란 컵으로 우유를 마셔.",
    chunks: [
      { text: "The baby drinks", role: 'core', ko: "아기가 마셔" },
      { text: "fresh white milk", role: 'action', ko: "신선한 흰 우유를" },
      { text: "from a yellow cup", role: 'where', ko: "노란 컵으로" }
    ],
    roleplayPrompt: "What does the baby drink from?",
    roleplayKo: "아기가 노란 컵으로 우유를 마셔.",
    blankIdx: 2,
    distractors: ["from a wooden shoe", "from a paper hat", "from a wet box"]
  },
  {
    id: 'sp-34', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "오빠가 빗속에서 파란 우산을 들고 걸어.",
    chunks: [
      { text: "My brother walks", role: 'core', ko: "오빠가 걸어" },
      { text: "in the cool rain", role: 'where', ko: "시원한 빗속에서" },
      { text: "with a blue umbrella", role: 'action', ko: "파란 우산을 들고" }
    ],
    roleplayPrompt: "What does your brother carry?",
    roleplayKo: "오빠가 빗속에서 파란 우산을 들고 걸어.",
    blankIdx: 2,
    distractors: ["with a tiny fork", "with a soft pillow", "with a green frog"]
  },
  {
    id: 'sp-35', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "새가 높은 나무에서 달콤한 노래를 불러.",
    chunks: [
      { text: "A little bird", role: 'core', ko: "작은 새가" },
      { text: "sings a sweet song", role: 'action', ko: "달콤한 노래를 불러" },
      { text: "in the tall tree", role: 'where', ko: "높은 나무 위에서" }
    ],
    roleplayPrompt: "What does the little bird do?",
    roleplayKo: "새가 높은 나무에서 달콤한 노래를 불러.",
    blankIdx: 1,
    distractors: ["cooks a hot lunch", "drives a fast van", "writes a long note"]
  },
  {
    id: 'sp-36', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "나는 부엌에서 달콤한 사과를 씻어.",
    chunks: [
      { text: "I wash", role: 'core', ko: "나는 씻어" },
      { text: "a shiny red apple", role: 'action', ko: "반짝이는 빨간 사과를" },
      { text: "at the kitchen sink", role: 'where', ko: "부엌 싱크대에서" }
    ],
    roleplayPrompt: "What do you wash at the sink?",
    roleplayKo: "나는 부엌에서 달콤한 사과를 씻어.",
    blankIdx: 1,
    distractors: ["a noisy toy drum", "a fuzzy gray bear", "a thick math book"]
  },
  {
    id: 'sp-37', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "아빠가 차고에서 은색 차를 닦으셔.",
    chunks: [
      { text: "Dad cleans", role: 'core', ko: "아빠가 닦으셔" },
      { text: "our silver car", role: 'action', ko: "우리 은색 차를" },
      { text: "in the wide garage", role: 'where', ko: "넓은 차고에서" }
    ],
    roleplayPrompt: "What does Dad clean?",
    roleplayKo: "아빠가 차고에서 은색 차를 닦으셔.",
    blankIdx: 1,
    distractors: ["our purple sock", "our soft cloud", "our sweet cookie"]
  },
  {
    id: 'sp-38', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "토끼가 바구니에서 긴 당근을 꺼내.",
    chunks: [
      { text: "The white rabbit", role: 'core', ko: "하얀 토끼가" },
      { text: "eats a fresh carrot", role: 'action', ko: "신선한 당근을 먹어" },
      { text: "by the wicker basket", role: 'where', ko: "바구니 옆에서" }
    ],
    roleplayPrompt: "What does the rabbit eat?",
    roleplayKo: "토끼가 바구니에서 긴 당근을 꺼내.",
    blankIdx: 1,
    distractors: ["fixes the clock", "reads the poster", "paints the door"]
  },
  {
    id: 'sp-39', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "물고기가 맑은 어항 속에서 헤엄쳐.",
    chunks: [
      { text: "Three gold fish", role: 'core', ko: "세 마리 금붕어가" },
      { text: "swim in circles", role: 'action', ko: "빙글빙글 헤엄쳐" },
      { text: "in the clean tank", role: 'where', ko: "깨끗한 어항 속에서" }
    ],
    roleplayPrompt: "Where do the fish swim?",
    roleplayKo: "물고기가 맑은 어항 속에서 헤엄쳐.",
    blankIdx: 1,
    distractors: ["jump on beds", "bake warm bread", "sit on chairs"]
  },
  {
    id: 'sp-40', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "나는 밤마다 밝은 스탠드 불을 켜.",
    chunks: [
      { text: "I turn on", role: 'core', ko: "나는 켜" },
      { text: "my bright desk lamp", role: 'action', ko: "밝은 책상 스탠드를" },
      { text: "every night at eight", role: 'when', ko: "매일 밤 8시에" }
    ],
    roleplayPrompt: "What do you turn on at eight?",
    roleplayKo: "나는 밤마다 밝은 스탠드 불을 켜.",
    blankIdx: 0,
    distractors: ["I hide under", "I jump over", "I throw away"]
  },
  {
    id: 'sp-41', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "곰이 겨울 동안 동굴 안에서 잠을 자.",
    chunks: [
      { text: "The big brown bear", role: 'core', ko: "큰 갈색 곰이" },
      { text: "sleeps deeply", role: 'action', ko: "깊이 잠들어" },
      { text: "in the dark cave", role: 'where', ko: "어두운 동굴 안에서" }
    ],
    roleplayPrompt: "Where does the bear sleep?",
    roleplayKo: "곰이 겨울 동안 동굴 안에서 잠을 자.",
    blankIdx: 2,
    distractors: ["on the tiny boat", "under the thin mat", "near the toy shop"]
  },
  {
    id: 'sp-42', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "엄마가 식탁에 따뜻한 빵을 놓으셔.",
    chunks: [
      { text: "Mom puts", role: 'core', ko: "엄마가 놓으셔" },
      { text: "warm sliced bread", role: 'action', ko: "따뜻한 식빵을" },
      { text: "on the wooden table", role: 'where', ko: "나무 식탁 위에" }
    ],
    roleplayPrompt: "What does Mom put on the table?",
    roleplayKo: "엄마가 식탁에 따뜻한 빵을 놓으셔.",
    blankIdx: 1,
    distractors: ["cold wet shoes", "loud brass bells", "sharp blue scissors"]
  },
  {
    id: 'sp-43', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "나는 아침에 시원한 주스를 한 잔 마셔.",
    chunks: [
      { text: "I drink", role: 'core', ko: "나는 마셔" },
      { text: "a glass of juice", role: 'action', ko: "주스 한 잔을" },
      { text: "with my morning toast", role: 'when', ko: "아침 토스트와 함께" }
    ],
    roleplayPrompt: "What do you drink in the morning?",
    roleplayKo: "나는 아침에 시원한 주스를 한 잔 마셔.",
    blankIdx: 1,
    distractors: ["a box of chalk", "a pair of socks", "a bag of nails"]
  },
  {
    id: 'sp-44', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "학생들이 문 앞에 가방을 나란히 둬.",
    chunks: [
      { text: "The students leave", role: 'core', ko: "학생들이 놓아둬" },
      { text: "their heavy bags", role: 'action', ko: "무거운 가방들을" },
      { text: "by the front door", role: 'where', ko: "앞문 옆에" }
    ],
    roleplayPrompt: "Where do the students leave their bags?",
    roleplayKo: "학생들이 문 앞에 가방을 나란히 둬.",
    blankIdx: 2,
    distractors: ["on the hot stove", "in the tall tree", "under the river"]
  },
  {
    id: 'sp-45', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "강아지가 문 앞에서 꼬리를 흔들어.",
    chunks: [
      { text: "The happy dog", role: 'core', ko: "행복한 강아지가" },
      { text: "wags its tail", role: 'action', ko: "꼬리를 흔들어" },
      { text: "by the front gate", role: 'where', ko: "대문 앞에서" }
    ],
    roleplayPrompt: "What does the happy dog do?",
    roleplayKo: "강아지가 문 앞에서 꼬리를 흔들어.",
    blankIdx: 1,
    distractors: ["reads the sign", "folds the sheet", "cuts the cake"]
  },
  {
    id: 'sp-46', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "나는 책상에 파란 필통을 챙겨 둬.",
    chunks: [
      { text: "I keep", role: 'core', ko: "나는 두어" },
      { text: "my blue pencil case", role: 'action', ko: "파란 필통을" },
      { text: "inside my backpack", role: 'where', ko: "내 책가방 안에" }
    ],
    roleplayPrompt: "Where do you keep your pencil case?",
    roleplayKo: "나는 책상에 파란 필통을 챙겨 둬.",
    blankIdx: 2,
    distractors: ["inside the fridge", "inside the soup", "on the bus roof"]
  },
  {
    id: 'sp-47', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "시계가 거실 벽에서 똑딱똑딱 소리를 내.",
    chunks: [
      { text: "The round clock", role: 'core', ko: "둥근 시계가" },
      { text: "ticks very loudly", role: 'action', ko: "아주 크게 똑딱거려" },
      { text: "on the white wall", role: 'where', ko: "하얀 벽 위에서" }
    ],
    roleplayPrompt: "Where is the round clock?",
    roleplayKo: "시계가 거실 벽에서 똑딱똑딱 소리를 내.",
    blankIdx: 2,
    distractors: ["in the deep sea", "under the soft rug", "inside the cup"]
  },
  {
    id: 'sp-48', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "우리는 밤하늘에서 반짝이는 별을 세어.",
    chunks: [
      { text: "We count", role: 'core', ko: "우리는 세어" },
      { text: "the shining stars", role: 'action', ko: "반짝이는 별들을" },
      { text: "in the dark sky", role: 'where', ko: "어두운 하늘에서" }
    ],
    roleplayPrompt: "What do you count in the sky?",
    roleplayKo: "우리는 밤하늘에서 반짝이는 별을 세어.",
    blankIdx: 1,
    distractors: ["the loud shoes", "the wet chairs", "the cold forks"]
  },
  {
    id: 'sp-49', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "작은 배가 잔잔한 강 위를 미끄러져.",
    chunks: [
      { text: "A small boat", role: 'core', ko: "작은 배가" },
      { text: "floats gently", role: 'action', ko: "부드럽게 떠가" },
      { text: "on the calm river", role: 'where', ko: "잔잔한 강 위를" }
    ],
    roleplayPrompt: "Where does the boat float?",
    roleplayKo: "작은 배가 잔잔한 강 위를 미끄러져.",
    blankIdx: 1,
    distractors: ["barks loudly", "sleeps inside", "draws circles"]
  },
  {
    id: 'sp-50', level: 'phonics', unit: "Starter · 일상 소리",
    ko: "바람이 불면 나뭇잎이 마당에 떨어져.",
    chunks: [
      { text: "Dry yellow leaves", role: 'core', ko: "마른 노란 잎들이" },
      { text: "fall slowly down", role: 'action', ko: "천천히 떨어져" },
      { text: "in the cool wind", role: 'when', ko: "시원한 바람 속에서" }
    ],
    roleplayPrompt: "What falls in the cool wind?",
    roleplayKo: "바람이 불면 나뭇잎이 마당에 떨어져.",
    blankIdx: 0,
    distractors: ["Cold milk cups", "Big glass doors", "Fast red cars"]
  },
  {
    id: 'sb-41', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "잠깐만 기다려 줄래?",
    chunks: [
      { text: "Could you wait", role: 'core', ko: "기다려 줄 수 있어?" },
      { text: "for just a second", role: 'when', ko: "잠깐만" },
      { text: "near the door", role: 'where', ko: "문 근처에서" }
    ],
    roleplayPrompt: "Can you ask someone to wait briefly?",
    roleplayKo: "잠깐만 기다려 줄래?",
    blankIdx: 1,
    distractors: ["for ten years", "last Friday", "two miles back"]
  },
  {
    id: 'sb-42', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "지금 몇 시인지 알려 줄 수 있어?",
    chunks: [
      { text: "Can you tell me", role: 'core', ko: "말해 줄 수 있어?" },
      { text: "what time it is", role: 'action', ko: "지금 몇 시인지" },
      { text: "right now", role: 'when', ko: "지금 당장" }
    ],
    roleplayPrompt: "How do you ask for the time?",
    roleplayKo: "지금 몇 시인지 알려 줄 수 있어?",
    blankIdx: 1,
    distractors: ["where the moon sleeps", "how cold soup tastes", "why frogs jump high"]
  },
  {
    id: 'sb-43', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "그 말 정말 좋은 생각이야!",
    chunks: [
      { text: "That sounds like", role: 'core', ko: "그것은 ~처럼 들려" },
      { text: "a really great idea", role: 'action', ko: "정말 좋은 생각" },
      { text: "for our weekend", role: 'when', ko: "우리 주말을 위해" }
    ],
    roleplayPrompt: "How do you agree enthusiastically?",
    roleplayKo: "그 말 정말 좋은 생각이야!",
    blankIdx: 1,
    distractors: ["a broken window", "a rainy Monday", "a heavy backpack"]
  },
  {
    id: 'sb-44', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "오늘 점심으로 뭐 먹을래?",
    chunks: [
      { text: "What do you want", role: 'core', ko: "무엇을 원해?" },
      { text: "to eat for lunch", role: 'action', ko: "점심으로 먹을" },
      { text: "today", role: 'when', ko: "오늘" }
    ],
    roleplayPrompt: "How do you ask about lunch plans?",
    roleplayKo: "오늘 점심으로 뭐 먹을래?",
    blankIdx: 1,
    distractors: ["to break on Friday", "to hide in class", "to wash last night"]
  },
  {
    id: 'sb-45', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "나는 조금 늦을 것 같아, 미안해.",
    chunks: [
      { text: "I am afraid", role: 'core', ko: "유감이지만" },
      { text: "I might be late", role: 'action', ko: "내가 조금 늦을 것 같아" },
      { text: "by ten minutes", role: 'when', ko: "10분 정도" }
    ],
    roleplayPrompt: "How do you say you'll be late?",
    roleplayKo: "나는 조금 늦을 것 같아, 미안해.",
    blankIdx: 1,
    distractors: ["I ate a shoe", "I lost the sun", "I grew a wing"]
  },
  {
    id: 'sb-46', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "다시 한 번만 천천히 말해 줄래?",
    chunks: [
      { text: "Please say that", role: 'core', ko: "그걸 말해 줘" },
      { text: "one more time", role: 'when', ko: "한 번 더" },
      { text: "a little more slowly", role: 'action', ko: "조금 더 천천히" }
    ],
    roleplayPrompt: "How do you ask someone to repeat slowly?",
    roleplayKo: "다시 한 번만 천천히 말해 줄래?",
    blankIdx: 2,
    distractors: ["a bit louder now", "three times faster", "in another city"]
  },
  {
    id: 'sb-47', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "이거 도와줘서 정말 고마워.",
    chunks: [
      { text: "Thank you so much", role: 'core', ko: "정말 고마워" },
      { text: "for helping me out", role: 'why', ko: "나를 도와줘서" },
      { text: "with this heavy box", role: 'action', ko: "이 무거운 상자 옮기는 걸" }
    ],
    roleplayPrompt: "How do you thank someone for help?",
    roleplayKo: "이거 도와줘서 정말 고마워.",
    blankIdx: 1,
    distractors: ["for closing early", "for leaving quickly", "for forgetting keys"]
  },
  {
    id: 'sb-48', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "화장실이 어디 있는지 아세요?",
    chunks: [
      { text: "Excuse me", role: 'core', ko: "실례지만" },
      { text: "do you know where", role: 'where', ko: "어디 있는지 아세요?" },
      { text: "the restroom is", role: 'where', ko: "화장실이" }
    ],
    roleplayPrompt: "How do you ask where the restroom is?",
    roleplayKo: "화장실이 어디 있는지 아세요?",
    blankIdx: 2,
    distractors: ["the airplane sits", "the cold snow goes", "the loud clock hides"]
  },
  {
    id: 'sb-49', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "저는 오늘 조금 피곤해요.",
    chunks: [
      { text: "I feel a bit", role: 'core', ko: "나는 조금 ~해" },
      { text: "tired and sleepy", role: 'action', ko: "피곤하고 졸려" },
      { text: "after the long walk", role: 'when', ko: "긴 산책 후에" }
    ],
    roleplayPrompt: "How do you say you feel tired?",
    roleplayKo: "저는 오늘 조금 피곤해요.",
    blankIdx: 1,
    distractors: ["angry at soup", "excited for rain", "cold in summer"]
  },
  {
    id: 'sb-50', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "걱정하지 마, 다 잘될 거야.",
    chunks: [
      { text: "Don’t worry too much", role: 'core', ko: "너무 걱정하지 마" },
      { text: "everything will work out", role: 'action', ko: "모든 게 잘 풀릴 거야" },
      { text: "in the end", role: 'when', ko: "결국에는" }
    ],
    roleplayPrompt: "How do you comfort a friend?",
    roleplayKo: "걱정하지 마, 다 잘될 거야.",
    blankIdx: 1,
    distractors: ["everything will freeze", "nothing will shine", "nobody will wake"]
  },
  {
    id: 'sb-51', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "내 휴대폰 충전기 혹시 봤어?",
    chunks: [
      { text: "Have you seen", role: 'core', ko: "혹시 봤어?" },
      { text: "my phone charger", role: 'action', ko: "내 휴대폰 충전기를" },
      { text: "anywhere in the house", role: 'where', ko: "집 안 어디에선가" }
    ],
    roleplayPrompt: "How do you ask if someone saw your charger?",
    roleplayKo: "내 휴대폰 충전기 혹시 봤어?",
    blankIdx: 1,
    distractors: ["my neighbor’s cloud", "my wet lunch soup", "my old winter sky"]
  },
  {
    id: 'sb-52', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "창문 좀 열어 줄 수 있어?",
    chunks: [
      { text: "Could you please", role: 'core', ko: "해 줄 수 있어?" },
      { text: "open the window", role: 'action', ko: "창문을 열어" },
      { text: "for some fresh air", role: 'why', ko: "신선한 공기를 좀 마시게" }
    ],
    roleplayPrompt: "How do you ask to open the window?",
    roleplayKo: "창문 좀 열어 줄 수 있어?",
    blankIdx: 1,
    distractors: ["cook the window", "paint the bread", "hide the street"]
  },
  {
    id: 'sb-53', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "이번 주 토요일에 시간 있어?",
    chunks: [
      { text: "Are you free", role: 'core', ko: "시간 있어?" },
      { text: "this Saturday afternoon", role: 'when', ko: "이번 주 토요일 오후에" },
      { text: "to grab some coffee", role: 'why', ko: "커피 한 잔 하러" }
    ],
    roleplayPrompt: "How do you ask if someone is free?",
    roleplayKo: "이번 주 토요일에 시간 있어?",
    blankIdx: 0,
    distractors: ["Are you tall", "Are you green", "Are you cold"]
  },
  {
    id: 'sb-54', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "나는 지금 집에 가는 중이야.",
    chunks: [
      { text: "I am on my way", role: 'core', ko: "나는 가는 중이야" },
      { text: "back home now", role: 'where', ko: "지금 집으로" },
      { text: "by subway", role: 'action', ko: "지하철을 타고" }
    ],
    roleplayPrompt: "How do you say you're heading home?",
    roleplayKo: "나는 지금 집에 가는 중이야.",
    blankIdx: 0,
    distractors: ["I lost my way", "I left my way", "I slept my way"]
  },
  {
    id: 'sb-55', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "무슨 일이야? 괜찮아?",
    chunks: [
      { text: "What happened", role: 'core', ko: "무슨 일이 있었어?" },
      { text: "you look upset", role: 'action', ko: "속상해 보여" },
      { text: "are you okay", role: 'why', ko: "괜찮은 거야?" }
    ],
    roleplayPrompt: "How do you check on a friend?",
    roleplayKo: "무슨 일이야? 괜찮아?",
    blankIdx: 1,
    distractors: ["you look yellow", "you smell salty", "you taste sweet"]
  },
  {
    id: 'sb-56', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "내 생각에는 그게 맞는 것 같아.",
    chunks: [
      { text: "I think you are", role: 'core', ko: "내 생각엔 네가" },
      { text: "totally right", role: 'action', ko: "완전히 맞아" },
      { text: "about that plan", role: 'where', ko: "그 계획에 대해" }
    ],
    roleplayPrompt: "How do you agree with someone?",
    roleplayKo: "내 생각에는 그게 맞는 것 같아.",
    blankIdx: 1,
    distractors: ["very flat", "quite square", "too rainy"]
  },
  {
    id: 'sb-57', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "나한테 나중에 문자 보내 줘.",
    chunks: [
      { text: "Please text me", role: 'core', ko: "내게 문자 보내 줘" },
      { text: "when you get home", role: 'when', ko: "집에 도착하면" },
      { text: "safely tonight", role: 'when', ko: "오늘 밤 안전하게" }
    ],
    roleplayPrompt: "How do you ask someone to text you?",
    roleplayKo: "나한테 나중에 문자 보내 줘.",
    blankIdx: 1,
    distractors: ["when you see clouds", "when milk turns cold", "when birds fly south"]
  },
  {
    id: 'sb-58', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "여기 자리 비어 있어요?",
    chunks: [
      { text: "Excuse me", role: 'core', ko: "실례지만" },
      { text: "is this seat", role: 'where', ko: "이 자리" },
      { text: "taken right now", role: 'action', ko: "지금 누가 앉았나요?" }
    ],
    roleplayPrompt: "How do you ask if a seat is available?",
    roleplayKo: "여기 자리 비어 있어요?",
    blankIdx: 2,
    distractors: ["broken this week", "washed yesterday", "painted yellow"]
  },
  {
    id: 'sb-59', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "오늘 정말 재미있었어!",
    chunks: [
      { text: "I had a lot of fun", role: 'core', ko: "정말 재미있었어" },
      { text: "hanging out with you", role: 'where', ko: "너와 함께 놀아서" },
      { text: "all afternoon", role: 'when', ko: "오후 내내" }
    ],
    roleplayPrompt: "How do you say you had fun?",
    roleplayKo: "오늘 정말 재미있었어!",
    blankIdx: 0,
    distractors: ["I dropped a cup", "I lost a hat", "I woke up late"]
  },
  {
    id: 'sb-60', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "이거 영어로 뭐라고 불러요?",
    chunks: [
      { text: "How do you say", role: 'core', ko: "뭐라고 말해요?" },
      { text: "this useful word", role: 'action', ko: "이 유용한 단어를" },
      { text: "in natural English", role: 'where', ko: "자연스러운 영어로" }
    ],
    roleplayPrompt: "How do you ask how to say something in English?",
    roleplayKo: "이거 영어로 뭐라고 불러요?",
    blankIdx: 2,
    distractors: ["in cold water", "under the desk", "with a red pen"]
  },
  {
    id: 'sb-61', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "잠깐만요, 계산서 좀 주세요.",
    chunks: [
      { text: "Could we have", role: 'core', ko: "주실 수 있나요?" },
      { text: "the check, please", role: 'action', ko: "계산서를" },
      { text: "when you have time", role: 'when', ko: "시간 되실 때" }
    ],
    roleplayPrompt: "How do you ask for the check?",
    roleplayKo: "잠깐만요, 계산서 좀 주세요.",
    blankIdx: 1,
    distractors: ["the roof, please", "the bus, please", "the rain, please"]
  },
  {
    id: 'sb-62', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "그건 내 잘못이 아니었어.",
    chunks: [
      { text: "It was not", role: 'core', ko: "그건 아니었어" },
      { text: "my fault at all", role: 'action', ko: "전혀 내 잘못이" },
      { text: "this time", role: 'when', ko: "이번에는" }
    ],
    roleplayPrompt: "How do you say it wasn't your fault?",
    roleplayKo: "그건 내 잘못이 아니었어.",
    blankIdx: 1,
    distractors: ["my lunch today", "my tall chair", "my green book"]
  },
  {
    id: 'sb-63', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "오늘 저녁은 내가 살게.",
    chunks: [
      { text: "Dinner is on me", role: 'core', ko: "저녁은 내가 살게" },
      { text: "this evening", role: 'when', ko: "오늘 저녁에" },
      { text: "so order anything", role: 'action', ko: "그러니 뭐든 시켜" }
    ],
    roleplayPrompt: "How do you offer to pay for dinner?",
    roleplayKo: "오늘 저녁은 내가 살게.",
    blankIdx: 0,
    distractors: ["Rain is on me", "Math is on me", "Snow is on me"]
  },
  {
    id: 'sb-64', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "내일 몇 시에 만날까?",
    chunks: [
      { text: "What time should we", role: 'core', ko: "몇 시에 우리가" },
      { text: "meet up tomorrow", role: 'action', ko: "내일 만날까?" },
      { text: "at the station exit", role: 'where', ko: "역 출구에서" }
    ],
    roleplayPrompt: "How do you ask what time to meet?",
    roleplayKo: "내일 몇 시에 만날까?",
    blankIdx: 1,
    distractors: ["sleep on Monday", "lose our shoes", "freeze the soup"]
  },
  {
    id: 'sb-65', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "이 사진 좀 찍어 주실 수 있나요?",
    chunks: [
      { text: "Could you take", role: 'core', ko: "찍어 주실 수 있나요?" },
      { text: "a quick photo of us", role: 'action', ko: "우리 사진 한 장을" },
      { text: "in front of the tower", role: 'where', ko: "타워 앞에서" }
    ],
    roleplayPrompt: "How do you ask someone to take a photo?",
    roleplayKo: "이 사진 좀 찍어 주실 수 있나요?",
    blankIdx: 1,
    distractors: ["a cold bath here", "a long nap now", "a hot bus home"]
  },
  {
    id: 'sb-66', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "와, 정말 잘 어울린다!",
    chunks: [
      { text: "Wow, that jacket", role: 'core', ko: "와, 그 재킷" },
      { text: "looks amazing on you", role: 'action', ko: "너한테 정말 잘 어울린다" },
      { text: "in that color", role: 'where', ko: "그 색깔로" }
    ],
    roleplayPrompt: "How do you compliment someone's outfit?",
    roleplayKo: "와, 정말 잘 어울린다!",
    blankIdx: 1,
    distractors: ["smells very loud", "runs very fast", "reads very slow"]
  },
  {
    id: 'sb-67', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "불 좀 꺼 줄래? 너무 밝아.",
    chunks: [
      { text: "Could you turn off", role: 'core', ko: "꺼 줄 수 있어?" },
      { text: "the bright ceiling light", role: 'action', ko: "밝은 천장 불을" },
      { text: "before we sleep", role: 'when', ko: "우리가 자기 전에" }
    ],
    roleplayPrompt: "How do you ask to turn off the light?",
    roleplayKo: "불 좀 꺼 줄래? 너무 밝아.",
    blankIdx: 0,
    distractors: ["Could you eat", "Could you fold", "Could you wash"]
  },
  {
    id: 'sb-68', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "조심해! 바닥이 젖어 있어.",
    chunks: [
      { text: "Be careful", role: 'core', ko: "조심해!" },
      { text: "the floor is wet", role: 'action', ko: "바닥이 젖어 있어" },
      { text: "near the entrance", role: 'where', ko: "입구 근처가" }
    ],
    roleplayPrompt: "How do you warn someone about a wet floor?",
    roleplayKo: "조심해! 바닥이 젖어 있어.",
    blankIdx: 1,
    distractors: ["the sky is flat", "the book is sweet", "the clock is dry"]
  },
  {
    id: 'sb-69', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "먼저 가도 돼, 난 조금 더 있을게.",
    chunks: [
      { text: "You can go ahead", role: 'core', ko: "먼저 가도 돼" },
      { text: "without waiting for me", role: 'action', ko: "나 기다리지 말고" },
      { text: "I will follow soon", role: 'when', ko: "금방 따라갈게" }
    ],
    roleplayPrompt: "How do you tell someone to go ahead?",
    roleplayKo: "먼저 가도 돼, 난 조금 더 있을게.",
    blankIdx: 0,
    distractors: ["You can fall asleep", "You can close down", "You can drop off"]
  },
  {
    id: 'sb-70', level: 'basic', unit: "Basic · 실생활 기초",
    ko: "요즘 어떻게 지내?",
    chunks: [
      { text: "How have you been", role: 'core', ko: "어떻게 지냈어?" },
      { text: "doing these days", role: 'when', ko: "요즘에" },
      { text: "since we last met", role: 'when', ko: "마지막으로 본 이후로" }
    ],
    roleplayPrompt: "How do you ask how someone has been?",
    roleplayKo: "요즘 어떻게 지내?",
    blankIdx: 0,
    distractors: ["Where did you buy", "What did you cook", "Who did you lose"]
  },
  {
    id: 'se-51', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "어제 친구가 추천해 준 카페에 갔는데 분위기가 정말 좋았어.",
    chunks: [
      { text: "I visited the cafe", role: 'core', ko: "나는 카페에 갔어" },
      { text: "my friend recommended", role: 'action', ko: "친구가 추천해 준" },
      { text: "yesterday afternoon", role: 'when', ko: "어제 오후에" },
      { text: "and loved the vibe", role: 'why', ko: "그리고 분위기가 좋았어" }
    ],
    roleplayPrompt: "How was the cafe your friend recommended?",
    roleplayKo: "어제 친구가 추천해 준 카페에 갔는데 분위기가 정말 좋았어.",
    blankIdx: 1,
    distractors: ["my dog painted", "my shoe dropped", "my clock ate"]
  },
  {
    id: 'se-52', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "비행기가 지연될 수도 있으니 미리 출발하는 게 좋을 것 같아.",
    chunks: [
      { text: "We had better leave", role: 'core', ko: "출발하는 게 낫겠어" },
      { text: "earlier than planned", role: 'when', ko: "계획보다 일찍" },
      { text: "in case the flight", role: 'why', ko: "비행기가 혹시" },
      { text: "gets delayed tonight", role: 'action', ko: "오늘 밤 지연될까 봐" }
    ],
    roleplayPrompt: "Why should we leave early?",
    roleplayKo: "비행기가 지연될 수도 있으니 미리 출발하는 게 좋을 것 같아.",
    blankIdx: 2,
    distractors: ["because the shoe", "unless the plate", "while the bread"]
  },
  {
    id: 'se-53', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "바빠서 잊어버리기 전에 지금 바로 일정에 적어 둘게.",
    chunks: [
      { text: "I will write it down", role: 'core', ko: "지금 바로 적어 둘게" },
      { text: "in my calendar app", role: 'where', ko: "캘린더 앱에" },
      { text: "before I get busy", role: 'when', ko: "바빠지기 전에" },
      { text: "and forget about it", role: 'action', ko: "그리고 잊어버리기 전에" }
    ],
    roleplayPrompt: "What will you do before getting busy?",
    roleplayKo: "바빠서 잊어버리기 전에 지금 바로 일정에 적어 둘게.",
    blankIdx: 1,
    distractors: ["in my wet pocket", "in my soup bowl", "in my blue shoe"]
  },
  {
    id: 'se-54', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "그 사람은 겉으론 조용해 보이지만 실제로는 아주 친절하고 재미있어.",
    chunks: [
      { text: "Even though he looks", role: 'when', ko: "비록 그가 보여도" },
      { text: "a little quiet at first", role: 'action', ko: "처음엔 조금 조용하게" },
      { text: "he is actually very kind", role: 'core', ko: "실제로는 아주 친절하고" },
      { text: "and fun to talk with", role: 'action', ko: "이야기하기 재미있어" }
    ],
    roleplayPrompt: "What is he really like?",
    roleplayKo: "그 사람은 겉으론 조용해 보이지만 실제로는 아주 친절하고 재미있어.",
    blankIdx: 2,
    distractors: ["he is always asleep", "he never wakes up", "he loses his keys"]
  },
  {
    id: 'se-55', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "운동을 꾸준히 하다 보니 요즘 아침에 일어나는 게 훨씬 덜 피곤해.",
    chunks: [
      { text: "Since I started", role: 'when', ko: "시작한 이후로" },
      { text: "working out regularly", role: 'action', ko: "규칙적으로 운동하는 걸" },
      { text: "waking up in the morning", role: 'core', ko: "아침에 일어나는 게" },
      { text: "feels much less tiring", role: 'action', ko: "훨씬 덜 피곤하게 느껴져" }
    ],
    roleplayPrompt: "How do you feel since starting exercise?",
    roleplayKo: "운동을 꾸준히 하다 보니 요즘 아침에 일어나는 게 훨씬 덜 피곤해.",
    blankIdx: 3,
    distractors: ["tastes much too salty", "looks very broken", "sounds quite heavy"]
  },
  {
    id: 'se-56', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "만약 내가 너라면 결정을 내리기 전에 하루만 더 생각해 볼 것 같아.",
    chunks: [
      { text: "If I were you", role: 'when', ko: "내가 너라면" },
      { text: "I would think about it", role: 'core', ko: "그걸 생각해 볼 거야" },
      { text: "for one more day", role: 'when', ko: "하루만 더" },
      { text: "before making a choice", role: 'action', ko: "결정하기 전에" }
    ],
    roleplayPrompt: "What advice would you give?",
    roleplayKo: "만약 내가 너라면 결정을 내리기 전에 하루만 더 생각해 볼 것 같아.",
    blankIdx: 0,
    distractors: ["When I ate soup", "Until I ran home", "While I slept late"]
  },
  {
    id: 'se-57', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "이 문제를 혼자 해결하기 힘들면 언제든 나한테 편하게 물어봐.",
    chunks: [
      { text: "Feel free to ask me", role: 'core', ko: "편하게 나에게 물어봐" },
      { text: "anytime you need help", role: 'when', ko: "도움이 필요할 때 언제든" },
      { text: "if this problem feels", role: 'when', ko: "이 문제가 느껴지면" },
      { text: "too hard to solve alone", role: 'action', ko: "혼자 풀기 너무 어렵게" }
    ],
    roleplayPrompt: "What should I do if it is hard?",
    roleplayKo: "이 문제를 혼자 해결하기 힘들면 언제든 나한테 편하게 물어봐.",
    blankIdx: 0,
    distractors: ["Refuse to tell me", "Forget to wake me", "Avoid helping me"]
  },
  {
    id: 'se-58', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "우리는 지난주에 배운 표현들을 실제 대화에서 써 보기로 약속했어.",
    chunks: [
      { text: "We promised to use", role: 'core', ko: "우리는 써 보기로 약속했어" },
      { text: "the expressions we learned", role: 'action', ko: "우리가 배운 표현들을" },
      { text: "last week in class", role: 'when', ko: "지난주 수업에서" },
      { text: "during real conversations", role: 'where', ko: "실제 대화 속에서" }
    ],
    roleplayPrompt: "How will you practice new expressions?",
    roleplayKo: "우리는 지난주에 배운 표현들을 실제 대화에서 써 보기로 약속했어.",
    blankIdx: 3,
    distractors: ["during loud storms", "under cold water", "inside empty boxes"]
  },
  {
    id: 'se-59', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "처음 방문한 도시라 길을 좀 헤맸지만 친절한 분이 도와주셔서 잘 찾았어.",
    chunks: [
      { text: "I got a little lost", role: 'core', ko: "길을 조금 헤맸어" },
      { text: "in the new city", role: 'where', ko: "새로운 도시에서" },
      { text: "but a kind local", role: 'action', ko: "하지만 친절한 현지인이" },
      { text: "showed me the right way", role: 'why', ko: "올바른 길을 알려 주셨어" }
    ],
    roleplayPrompt: "How did you find your way?",
    roleplayKo: "처음 방문한 도시라 길을 좀 헤맸지만 친절한 분이 도와주셔서 잘 찾았어.",
    blankIdx: 3,
    distractors: ["hid my phone away", "closed the station", "ate my ticket"]
  },
  {
    id: 'se-60', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "돈을 아끼기 위해 이번 달부터는 배달 음식 대신 집에서 요리해 먹기로 했어.",
    chunks: [
      { text: "To save some money", role: 'why', ko: "돈을 좀 아끼기 위해" },
      { text: "I decided to cook", role: 'core', ko: "요리하기로 결정했어" },
      { text: "simple meals at home", role: 'where', ko: "집에서 간단한 식사를" },
      { text: "instead of ordering delivery", role: 'action', ko: "배달시키는 것 대신에" }
    ],
    roleplayPrompt: "What did you decide to save money?",
    roleplayKo: "돈을 아끼기 위해 이번 달부터는 배달 음식 대신 집에서 요리해 먹기로 했어.",
    blankIdx: 3,
    distractors: ["instead of sleeping", "instead of breathing", "instead of blinking"]
  },
  {
    id: 'se-61', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "그 영화를 보고 나니 생각보다 여운이 길게 남아서 친구에게도 추천했어.",
    chunks: [
      { text: "That movie left", role: 'core', ko: "그 영화는 남겼어" },
      { text: "such a lasting impression", role: 'action', ko: "아주 오래 남는 인상을" },
      { text: "that I recommended it", role: 'why', ko: "그래서 추천했어" },
      { text: "to my best friend right away", role: 'where', ko: "절친에게 바로" }
    ],
    roleplayPrompt: "Why did you recommend the movie?",
    roleplayKo: "그 영화를 보고 나니 생각보다 여운이 길게 남아서 친구에게도 추천했어.",
    blankIdx: 1,
    distractors: ["such a salty taste", "such a wet floor", "such a loud horn"]
  },
  {
    id: 'se-62', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "약속 시간에 늦지 않으려면 지금 바로 집에서 나가는 게 좋겠어.",
    chunks: [
      { text: "We should head out", role: 'core', ko: "우리는 나서야 해" },
      { text: "from the house right now", role: 'where', ko: "지금 당장 집에서" },
      { text: "so that we won’t be late", role: 'why', ko: "늦지 않기 위해서" },
      { text: "for the six o’clock dinner", role: 'when', ko: "6시 저녁 약속에" }
    ],
    roleplayPrompt: "When should we leave for dinner?",
    roleplayKo: "약속 시간에 늦지 않으려면 지금 바로 집에서 나가는 게 좋겠어.",
    blankIdx: 2,
    distractors: ["so we drop our bags", "so we lose our way", "so we break the clock"]
  },
  {
    id: 'se-63', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "날씨가 갑자기 쌀쌀해졌으니 외출할 때 얇은 겉옷 하나 챙기는 게 어때?",
    chunks: [
      { text: "Since the weather turned", role: 'when', ko: "날씨가 변했으니까" },
      { text: "suddenly chilly today", role: 'action', ko: "오늘 갑자기 쌀쌀하게" },
      { text: "why don’t you bring", role: 'core', ko: "챙기는 게 어때?" },
      { text: "a light jacket with you", role: 'action', ko: "얇은 재킷 하나를" }
    ],
    roleplayPrompt: "What should I bring today?",
    roleplayKo: "날씨가 갑자기 쌀쌀해졌으니 외출할 때 얇은 겉옷 하나 챙기는 게 어때?",
    blankIdx: 3,
    distractors: ["a wet umbrella now", "a heavy desk chair", "a cold ice cream"]
  },
  {
    id: 'se-64', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "혼자서 연습하는 것보다 파트너와 주고받으며 말하면 실력이 훨씬 빨리 늘어.",
    chunks: [
      { text: "Speaking back and forth", role: 'core', ko: "주고받으며 말하는 것이" },
      { text: "with a study partner", role: 'where', ko: "스터디 파트너와" },
      { text: "helps you improve faster", role: 'action', ko: "더 빨리 늘도록 도와줘" },
      { text: "than practicing silently alone", role: 'why', ko: "혼자 조용히 하는 것보다" }
    ],
    roleplayPrompt: "How do you improve speaking faster?",
    roleplayKo: "혼자서 연습하는 것보다 파트너와 주고받으며 말하면 실력이 훨씬 빨리 늘어.",
    blankIdx: 2,
    distractors: ["makes you sleep earlier", "helps you drop plates", "keeps you very cold"]
  },
  {
    id: 'se-65', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "어제 밤늦게까지 일해서 오늘은 점심시간에 잠깐 눈을 붙이고 싶어.",
    chunks: [
      { text: "Because I worked late", role: 'why', ko: "늦게까지 일했기 때문에" },
      { text: "at the office last night", role: 'when', ko: "어젯밤 사무실에서" },
      { text: "I really want to take", role: 'core', ko: "정말 ~하고 싶어" },
      { text: "a short nap after lunch", role: 'action', ko: "점심 후 짧은 낮잠을" }
    ],
    roleplayPrompt: "What do you want to do after lunch?",
    roleplayKo: "어제 밤늦게까지 일해서 오늘은 점심시간에 잠깐 눈을 붙이고 싶어.",
    blankIdx: 3,
    distractors: ["a cold swim outside", "a long hike alone", "a loud drum solo"]
  },
  {
    id: 'se-66', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "그 소식을 듣자마자 너무 기뻐서 가족들에게 바로 전화를 걸었어.",
    chunks: [
      { text: "As soon as I heard", role: 'when', ko: "듣자마자" },
      { text: "the wonderful good news", role: 'action', ko: "그 멋진 좋은 소식을" },
      { text: "I called my family", role: 'core', ko: "가족에게 전화했어" },
      { text: "to share the excitement", role: 'why', ko: "그 기쁨을 나누기 위해" }
    ],
    roleplayPrompt: "What did you do when you heard the news?",
    roleplayKo: "그 소식을 듣자마자 너무 기뻐서 가족들에게 바로 전화를 걸었어.",
    blankIdx: 0,
    distractors: ["While I forgot", "Unless I missed", "Before I dropped"]
  },
  {
    id: 'se-67', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "실패를 경험해 본 사람일수록 다음 기회를 훨씬 더 잘 준비할 수 있어.",
    chunks: [
      { text: "People who have learned", role: 'core', ko: "배운 적이 있는 사람들은" },
      { text: "from past failures", role: 'why', ko: "과거의 실패로부터" },
      { text: "usually prepare much better", role: 'action', ko: "보통 훨씬 잘 준비해" },
      { text: "for the next big chance", role: 'when', ko: "다음 큰 기회를 위해" }
    ],
    roleplayPrompt: "What helps people prepare better?",
    roleplayKo: "실패를 경험해 본 사람일수록 다음 기회를 훨씬 더 잘 준비할 수 있어.",
    blankIdx: 1,
    distractors: ["from heavy soup", "from wet socks", "from tiny ants"]
  },
  {
    id: 'se-68', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "우리가 서로 다른 의견을 가지고 있더라도 끝까지 존중하며 대화하면 돼.",
    chunks: [
      { text: "Even if we hold", role: 'when', ko: "비록 우리가 가져도" },
      { text: "different opinions right now", role: 'action', ko: "지금 서로 다른 의견을" },
      { text: "we can talk calmly", role: 'core', ko: "차분히 대화할 수 있어" },
      { text: "with respect for each other", role: 'where', ko: "서로를 존중하며" }
    ],
    roleplayPrompt: "How should we discuss different ideas?",
    roleplayKo: "우리가 서로 다른 의견을 가지고 있더라도 끝까지 존중하며 대화하면 돼.",
    blankIdx: 3,
    distractors: ["while shouting loudly", "before walking away", "without listening"]
  },
  {
    id: 'se-69', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "새로 옮긴 회사가 집에서 가까워서 출퇴근 시간이 절반으로 줄었어.",
    chunks: [
      { text: "My new workplace is", role: 'core', ko: "내 새 직장은" },
      { text: "much closer to home", role: 'where', ko: "집에서 훨씬 가까워서" },
      { text: "so my daily commute", role: 'why', ko: "매일 출퇴근 시간이" },
      { text: "was cut right in half", role: 'action', ko: "딱 절반으로 줄었어" }
    ],
    roleplayPrompt: "How did your commute change?",
    roleplayKo: "새로 옮긴 회사가 집에서 가까워서 출퇴근 시간이 절반으로 줄었어.",
    blankIdx: 3,
    distractors: ["grew into a tree", "turned very blue", "fell on the desk"]
  },
  {
    id: 'se-70', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "가까운 친구라도 고마운 마음은 말로 표현해야 오래 좋은 사이가 유지돼.",
    chunks: [
      { text: "Even with close friends", role: 'where', ko: "가까운 친구 사이에도" },
      { text: "expressing your gratitude", role: 'core', ko: "고마움을 표현하는 것이" },
      { text: "clearly in words", role: 'action', ko: "분명하게 말로" },
      { text: "keeps the relationship strong", role: 'why', ko: "관계를 튼튼하게 유지해" }
    ],
    roleplayPrompt: "What keeps friendships strong?",
    roleplayKo: "가까운 친구라도 고마운 마음은 말로 표현해야 오래 좋은 사이가 유지돼.",
    blankIdx: 1,
    distractors: ["hiding your phone", "losing your wallet", "forgetting birthdays"]
  },
  {
    id: 'se-71', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "나는 여행을 떠나기 전에 항상 그 나라의 기본 인사말 몇 마디는 배워 둬.",
    chunks: [
      { text: "Before I travel abroad", role: 'when', ko: "해외여행 가기 전에" },
      { text: "I always try to learn", role: 'core', ko: "나는 항상 배우려 해" },
      { text: "a few basic greetings", role: 'action', ko: "기본 인사말 몇 마디를" },
      { text: "in the local language", role: 'where', ko: "현지 언어로" }
    ],
    roleplayPrompt: "What do you learn before traveling?",
    roleplayKo: "나는 여행을 떠나기 전에 항상 그 나라의 기본 인사말 몇 마디는 배워 둬.",
    blankIdx: 2,
    distractors: ["a hundred old rules", "a bag of dry rice", "a box of cold chalk"]
  },
  {
    id: 'se-72', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "오늘 배운 내용 중 가장 헷갈리는 부분을 표시해 뒀다가 내일 다시 볼 거야.",
    chunks: [
      { text: "I will mark the parts", role: 'core', ko: "그 부분을 표시해 둘 거야" },
      { text: "that confused me most", role: 'action', ko: "가장 헷갈렸던" },
      { text: "in today’s lesson", role: 'when', ko: "오늘 수업에서" },
      { text: "and review them tomorrow", role: 'when', ko: "그리고 내일 다시 복습할 거야" }
    ],
    roleplayPrompt: "What will you do with confusing parts?",
    roleplayKo: "오늘 배운 내용 중 가장 헷갈리는 부분을 표시해 뒀다가 내일 다시 볼 거야.",
    blankIdx: 3,
    distractors: ["and throw them out", "and forget them all", "and wash them away"]
  },
  {
    id: 'se-73', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "중요한 결정을 서둘러 내리지 말고 장단점을 차분히 비교해 보는 게 좋아.",
    chunks: [
      { text: "Instead of rushing into", role: 'when', ko: "서두르는 것 대신에" },
      { text: "a major life decision", role: 'action', ko: "중요한 인생 결정에" },
      { text: "compare the pros and cons", role: 'core', ko: "장단점을 비교해 봐" },
      { text: "carefully on paper", role: 'where', ko: "종이에 차분하게" }
    ],
    roleplayPrompt: "How should we make big decisions?",
    roleplayKo: "중요한 결정을 서둘러 내리지 말고 장단점을 차분히 비교해 보는 게 좋아.",
    blankIdx: 2,
    distractors: ["toss a rusty coin", "close both eyes", "run out the door"]
  },
  {
    id: 'se-74', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "친구가 힘든 시간을 보내고 있을 때는 조언보다 진심으로 들어 주는 게 더 큰 힘이 돼.",
    chunks: [
      { text: "When a friend struggles", role: 'when', ko: "친구가 힘들어할 때" },
      { text: "listening with your heart", role: 'core', ko: "마음으로 들어 주는 게" },
      { text: "often helps much more", role: 'action', ko: "종종 훨씬 더 도움이 돼" },
      { text: "than giving quick advice", role: 'why', ko: "성급한 조언을 하는 것보다" }
    ],
    roleplayPrompt: "What helps a struggling friend most?",
    roleplayKo: "친구가 힘든 시간을 보내고 있을 때는 조언보다 진심으로 들어 주는 게 더 큰 힘이 돼.",
    blankIdx: 1,
    distractors: ["leaving the room", "checking your phone", "yelling very loud"]
  },
  {
    id: 'se-75', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "완벽하게 준비될 때까지 기다리기보다 지금 할 수 있는 작은 일부터 시작해 봐.",
    chunks: [
      { text: "Rather than waiting until", role: 'when', ko: "기다리는 것보다" },
      { text: "everything feels perfect", role: 'action', ko: "모든 게 완벽하게 느껴질 때까지" },
      { text: "start with one small step", role: 'core', ko: "작은 한 걸음부터 시작해" },
      { text: "that you can take today", role: 'when', ko: "오늘 할 수 있는" }
    ],
    roleplayPrompt: "What is better than waiting for perfection?",
    roleplayKo: "완벽하게 준비될 때까지 기다리기보다 지금 할 수 있는 작은 일부터 시작해 봐.",
    blankIdx: 2,
    distractors: ["stop trying forever", "sleep through winter", "hide under blankets"]
  },
  {
    id: 'se-76', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "매일 같은 시간에 공부하는 습관을 들이면 의지력이 덜 필요해져.",
    chunks: [
      { text: "When you build a habit", role: 'when', ko: "습관을 만들면" },
      { text: "of studying at the same time", role: 'action', ko: "같은 시간에 공부하는" },
      { text: "it takes far less effort", role: 'core', ko: "훨씬 적은 힘이 들어" },
      { text: "to stay consistent daily", role: 'why', ko: "매일 꾸준히 유지하는 데" }
    ],
    roleplayPrompt: "Why are habits helpful?",
    roleplayKo: "매일 같은 시간에 공부하는 습관을 들이면 의지력이 덜 필요해져.",
    blankIdx: 2,
    distractors: ["it takes ten hours", "it costs lots of gold", "it breaks every chair"]
  },
  {
    id: 'se-77', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "새로운 환경에 적응하는 데는 시간이 걸리지만 곧 익숙해질 거야.",
    chunks: [
      { text: "Getting used to", role: 'core', ko: "익숙해지는 것은" },
      { text: "a brand new environment", role: 'where', ko: "완전히 새로운 환경에" },
      { text: "takes a little time", role: 'action', ko: "시간이 조금 걸리지만" },
      { text: "yet it gets easier soon", role: 'when', ko: "곧 더 쉬워질 거야" }
    ],
    roleplayPrompt: "What happens when you adjust to new places?",
    roleplayKo: "새로운 환경에 적응하는 데는 시간이 걸리지만 곧 익숙해질 거야.",
    blankIdx: 3,
    distractors: ["but it tastes sour", "so it falls apart", "and it stops rain"]
  },
  {
    id: 'se-78', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "모르는 게 있으면 부끄러워하지 말고 질문하는 게 가장 빠른 성장 방법이야.",
    chunks: [
      { text: "Asking honest questions", role: 'core', ko: "솔직하게 질문하는 건" },
      { text: "without feeling shy", role: 'action', ko: "부끄러워하지 않고" },
      { text: "is actually the fastest way", role: 'why', ko: "실제로 가장 빠른 방법이야" },
      { text: "to grow your real skills", role: 'action', ko: "진짜 실력을 키우는" }
    ],
    roleplayPrompt: "What is the fastest way to grow?",
    roleplayKo: "모르는 게 있으면 부끄러워하지 말고 질문하는 게 가장 빠른 성장 방법이야.",
    blankIdx: 0,
    distractors: ["Pretending to know", "Hiding your notes", "Skipping every quiz"]
  },
  {
    id: 'se-79', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "바깥바람을 잠깐 쐬고 오니까 머리가 훨씬 맑아지고 집중이 잘 돼.",
    chunks: [
      { text: "Stepping outside briefly", role: 'action', ko: "잠깐 밖에 나갔다 오니" },
      { text: "for some cool fresh air", role: 'why', ko: "시원한 공기를 좀 쐬러" },
      { text: "really cleared my mind", role: 'core', ko: "머리가 정말 맑아졌고" },
      { text: "and boosted my focus", role: 'action', ko: "집중력이 높아졌어" }
    ],
    roleplayPrompt: "How did fresh air help you?",
    roleplayKo: "바깥바람을 잠깐 쐬고 오니까 머리가 훨씬 맑아지고 집중이 잘 돼.",
    blankIdx: 2,
    distractors: ["made my socks wet", "broke my desk lamp", "lost my bus pass"]
  },
  {
    id: 'se-80', level: 'expansion', unit: "Unit 5 · 실전 확장",
    ko: "돌이켜 생각해 보면 그때 그 경험이 지금의 나를 만드는 데 큰 도움이 됐어.",
    chunks: [
      { text: "Looking back now", role: 'when', ko: "지금 돌이켜 보면" },
      { text: "that tough experience", role: 'action', ko: "그 힘들었던 경험이" },
      { text: "played a huge role", role: 'core', ko: "아주 큰 역할을 했어" },
      { text: "in shaping who I am", role: 'why', ko: "지금의 나를 만드는 데" }
    ],
    roleplayPrompt: "How do you view that past experience?",
    roleplayKo: "돌이켜 생각해 보면 그때 그 경험이 지금의 나를 만드는 데 큰 도움이 됐어.",
    blankIdx: 2,
    distractors: ["melted like butter", "drove down the road", "closed the window"]
  },
  {
    id: 'sd-1', level: 'daily', unit: "생활 · 카페·식당",
    ko: "아이스 아메리카노 톨 사이즈 한 잔 주세요.",
    chunks: [
      { text: "Can I get", role: 'core', ko: "주실 수 있나요?" },
      { text: "a tall iced Americano", role: 'action', ko: "톨 사이즈 아이스 아메리카노 한 잔을" },
      { text: "to go, please", role: 'where', ko: "포장으로 부탁해요" }
    ],
    roleplayPrompt: "What would you like to order?",
    roleplayKo: "아이스 아메리카노 톨 사이즈 한 잔 주세요.",
    blankIdx: 1,
    distractors: ["still waiting on", "a sore throat and fever", "credit cards"]
  },
  {
    id: 'sd-2', level: 'daily', unit: "생활 · 카페·식당",
    ko: "여기서 먹고 갈 거예요, 아니면 포장인가요?",
    chunks: [
      { text: "Will that be", role: 'core', ko: "그것은" },
      { text: "for here or to go", role: 'where', ko: "드시고 가시나요, 포장이신가요?" },
      { text: "today", role: 'when', ko: "오늘" }
    ],
    roleplayPrompt: "For here or to go?",
    roleplayKo: "여기서 먹고 갈 거예요, 아니면 포장인가요?",
    blankIdx: 1,
    distractors: ["on the ice", "throughout the day", "to get to the airport"]
  },
  {
    id: 'sd-3', level: 'daily', unit: "생활 · 카페·식당",
    ko: "얼음은 적게 넣어 주실 수 있나요?",
    chunks: [
      { text: "Could you go light", role: 'core', ko: "적게 넣어 주실 수 있나요?" },
      { text: "on the ice", role: 'action', ko: "얼음을" },
      { text: "in my drink", role: 'where', ko: "제 음료에" }
    ],
    roleplayPrompt: "Any special requests for your drink?",
    roleplayKo: "얼음은 적게 넣어 주실 수 있나요?",
    blankIdx: 1,
    distractors: ["on the main bridge", "you feel much better", "as a birthday gift"]
  },
  {
    id: 'sd-4', level: 'daily', unit: "생활 · 카페·식당",
    ko: "오트 밀크로 바꿀 수 있을까요?",
    chunks: [
      { text: "Can I substitute", role: 'core', ko: "바꿀 수 있을까요?" },
      { text: "regular milk", role: 'action', ko: "일반 우유를" },
      { text: "for oat milk, please", role: 'where', ko: "오트 밀크로" }
    ],
    roleplayPrompt: "Any milk preference?",
    roleplayKo: "오트 밀크로 바꿀 수 있을까요?",
    blankIdx: 1,
    distractors: ["on the main bridge", "as a birthday gift", "the nearest subway station"]
  },
  {
    id: 'sd-5', level: 'daily', unit: "생활 · 카페·식당",
    ko: "두 명 자리 있나요?",
    chunks: [
      { text: "Do you have", role: 'core', ko: "있나요?" },
      { text: "a table for two", role: 'where', ko: "두 명짜리 테이블이" },
      { text: "available right now", role: 'when', ko: "지금 바로" }
    ],
    roleplayPrompt: "How many people in your party?",
    roleplayKo: "두 명 자리 있나요?",
    blankIdx: 1,
    distractors: ["my mind today", "a shopping bag", "breakfast served"]
  },
  {
    id: 'sd-6', level: 'daily', unit: "생활 · 카페·식당",
    ko: "주문할 준비가 거의 됐어요.",
    chunks: [
      { text: "We are almost ready", role: 'core', ko: "거의 준비됐어요" },
      { text: "to place our order", role: 'action', ko: "주문을 하기에" },
      { text: "in just a minute", role: 'when', ko: "1분 뒤에" }
    ],
    roleplayPrompt: "Are you ready to order?",
    roleplayKo: "주문할 준비가 거의 됐어요.",
    blankIdx: 1,
    distractors: ["the Wi-Fi password", "the wrong item", "I really can’t wait"]
  },
  {
    id: 'sd-7', level: 'daily', unit: "생활 · 카페·식당",
    ko: "이 메뉴에서 가장 인기 있는 게 뭐예요?",
    chunks: [
      { text: "What is", role: 'core', ko: "무엇인가요?" },
      { text: "the most popular dish", role: 'action', ko: "가장 인기 있는 요리가" },
      { text: "on the menu here", role: 'where', ko: "여기 메뉴 중에서" }
    ],
    roleplayPrompt: "What do you recommend?",
    roleplayKo: "이 메뉴에서 가장 인기 있는 게 뭐예요?",
    blankIdx: 1,
    distractors: ["to split the bill", "I got off work early", "to push our plans"]
  },
  {
    id: 'sd-8', level: 'daily', unit: "생활 · 카페·식당",
    ko: "고수는 빼 주실 수 있나요?",
    chunks: [
      { text: "Could you leave out", role: 'core', ko: "빼 주실 수 있나요?" },
      { text: "the cilantro", role: 'action', ko: "고수를" },
      { text: "on the side, please", role: 'where', ko: "따로 주시거나 빼 주세요" }
    ],
    roleplayPrompt: "Any allergies or dislikes?",
    roleplayKo: "고수는 빼 주실 수 있나요?",
    blankIdx: 1,
    distractors: ["a great local restaurant", "at the front desk", "a few extra napkins"]
  },
  {
    id: 'sd-9', level: 'daily', unit: "생활 · 카페·식당",
    ko: "물 한 잔 리필해 주실 수 있나요?",
    chunks: [
      { text: "Could I get", role: 'core', ko: "받을 수 있을까요?" },
      { text: "a quick water refill", role: 'action', ko: "물 리필 좀" },
      { text: "when you have a chance", role: 'when', ko: "괜찮으실 때" }
    ],
    roleplayPrompt: "Need anything else?",
    roleplayKo: "물 한 잔 리필해 주실 수 있나요?",
    blankIdx: 1,
    distractors: ["missing my connection", "out of fresh milk", "throughout the day"]
  },
  {
    id: 'sd-10', level: 'daily', unit: "생활 · 카페·식당",
    ko: "여기 냅킨 몇 장 더 주실래요?",
    chunks: [
      { text: "May we have", role: 'core', ko: "받을 수 있을까요?" },
      { text: "a few extra napkins", role: 'action', ko: "여분 냅킨 몇 장을" },
      { text: "at our table", role: 'where', ko: "우리 테이블에" }
    ],
    roleplayPrompt: "Anything else for the table?",
    roleplayKo: "여기 냅킨 몇 장 더 주실래요?",
    blankIdx: 1,
    distractors: ["missing my connection", "my transit card", "to the lost and found"]
  },
  {
    id: 'sd-11', level: 'daily', unit: "생활 · 카페·식당",
    ko: "따로 계산할 수 있을까요?",
    chunks: [
      { text: "Is it possible", role: 'core', ko: "가능할까요?" },
      { text: "to split the bill", role: 'action', ko: "계산서를 나누는 게" },
      { text: "between the two of us", role: 'where', ko: "우리 둘이서" }
    ],
    roleplayPrompt: "How would you like to pay?",
    roleplayKo: "따로 계산할 수 있을까요?",
    blankIdx: 1,
    distractors: ["to walk to the gate", "return and exchange policy", "just one episode"]
  },
  {
    id: 'sd-12', level: 'daily', unit: "생활 · 카페·식당",
    ko: "카드 결제 되나요?",
    chunks: [
      { text: "Do you accept", role: 'core', ko: "받으시나요?" },
      { text: "credit cards", role: 'action', ko: "신용카드를" },
      { text: "or only cash here", role: 'where', ko: "아니면 현금만 되나요?" }
    ],
    roleplayPrompt: "Can I pay by card?",
    roleplayKo: "카드 결제 되나요?",
    blankIdx: 1,
    distractors: ["a great local restaurant", "the nearest subway station", "my phone to pay"]
  },
  {
    id: 'sd-13', level: 'daily', unit: "생활 · 카페·식당",
    ko: "남은 음식 포장해 주실 수 있나요?",
    chunks: [
      { text: "Could I get a box", role: 'core', ko: "포장 용기 하나 주실래요?" },
      { text: "for these leftovers", role: 'action', ko: "남은 음식 담게" },
      { text: "to take home", role: 'where', ko: "집에 가져가게" }
    ],
    roleplayPrompt: "Would you like a box?",
    roleplayKo: "남은 음식 포장해 주실 수 있나요?",
    blankIdx: 1,
    distractors: ["right at this corner", "and take a right", "two stops away"]
  },
  {
    id: 'sd-14', level: 'daily', unit: "생활 · 카페·식당",
    ko: "음식이 정말 맛있었어요, 감사합니다!",
    chunks: [
      { text: "Everything tasted", role: 'core', ko: "모든 음식이" },
      { text: "absolutely wonderful", role: 'action', ko: "정말 환상적이었어요" },
      { text: "thank you so much", role: 'why', ko: "정말 감사합니다" }
    ],
    roleplayPrompt: "How was your meal?",
    roleplayKo: "음식이 정말 맛있었어요, 감사합니다!",
    blankIdx: 1,
    distractors: ["return and exchange policy", "a sore throat and fever", "at the very next stop"]
  },
  {
    id: 'sd-15', level: 'daily', unit: "생활 · 카페·식당",
    ko: "저희가 시킨 메뉴 중 하나가 아직 안 나왔어요.",
    chunks: [
      { text: "Excuse me, we are", role: 'core', ko: "실례지만 저희가" },
      { text: "still waiting on", role: 'action', ko: "아직 기다리고 있어요" },
      { text: "one of our dishes", role: 'where', ko: "주문한 메뉴 중 하나를" }
    ],
    roleplayPrompt: "Is everything okay?",
    roleplayKo: "저희가 시킨 메뉴 중 하나가 아직 안 나왔어요.",
    blankIdx: 1,
    distractors: ["ourselves instead", "two extra towels", "I really can’t wait"]
  },
  {
    id: 'sd-16', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "그냥 둘러보는 중이에요, 감사합니다.",
    chunks: [
      { text: "I am just looking", role: 'core', ko: "그냥 둘러보는 중이에요" },
      { text: "around the store", role: 'where', ko: "매장 안을" },
      { text: "thanks for asking", role: 'why', ko: "물어봐 주셔서 감사해요" }
    ],
    roleplayPrompt: "Can I help you find anything?",
    roleplayKo: "그냥 둘러보는 중이에요, 감사합니다.",
    blankIdx: 1,
    distractors: ["in a larger size", "worth every penny", "a tax-free form"]
  },
  {
    id: 'sd-17', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "이거 한 치수 더 큰 거 있나요?",
    chunks: [
      { text: "Do you have this", role: 'core', ko: "이거 있나요?" },
      { text: "in a larger size", role: 'where', ko: "더 큰 사이즈로" },
      { text: "in the back", role: 'where', ko: "창고에" }
    ],
    roleplayPrompt: "How does it fit?",
    roleplayKo: "이거 한 치수 더 큰 거 있나요?",
    blankIdx: 1,
    distractors: ["the cilantro", "to get to the airport", "something gentle"]
  },
  {
    id: 'sd-18', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "피팅룸에서 이거 입어 봐도 될까요?",
    chunks: [
      { text: "Could I try this on", role: 'core', ko: "이거 입어 봐도 될까요?" },
      { text: "in the fitting room", role: 'where', ko: "탈의실에서" },
      { text: "over there", role: 'where', ko: "저쪽에 있는" }
    ],
    roleplayPrompt: "Where is the fitting room?",
    roleplayKo: "피팅룸에서 이거 입어 봐도 될까요?",
    blankIdx: 1,
    distractors: ["never came out", "that is open right now", "for these leftovers"]
  },
  {
    id: 'sd-19', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "다른 색깔로도 나오나요?",
    chunks: [
      { text: "Does this shirt come", role: 'core', ko: "이 셔츠 나오나요?" },
      { text: "in any other colors", role: 'where', ko: "다른 색상으로도" },
      { text: "besides black", role: 'where', ko: "검정 말고" }
    ],
    roleplayPrompt: "What color are you looking for?",
    roleplayKo: "다른 색깔로도 나오나요?",
    blankIdx: 1,
    distractors: ["breakfast served", "more time to think", "right behind the building"]
  },
  {
    id: 'sd-20', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "이거 할인되는 상품인가요?",
    chunks: [
      { text: "Is this item", role: 'core', ko: "이 상품은" },
      { text: "currently on sale", role: 'action', ko: "현재 할인 중인가요?" },
      { text: "this weekend", role: 'when', ko: "이번 주말에" }
    ],
    roleplayPrompt: "How much is this?",
    roleplayKo: "이거 할인되는 상품인가요?",
    blankIdx: 1,
    distractors: ["to this address", "since we caught up", "credit cards"]
  },
  {
    id: 'sd-21', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "영수증 꼭 챙겨 주시겠어요?",
    chunks: [
      { text: "Could I please get", role: 'core', ko: "받을 수 있을까요?" },
      { text: "a printed receipt", role: 'action', ko: "종이 영수증을" },
      { text: "for my records", role: 'why', ko: "기록용으로" }
    ],
    roleplayPrompt: "Do you need a receipt?",
    roleplayKo: "영수증 꼭 챙겨 주시겠어요?",
    blankIdx: 1,
    distractors: ["more time to think", "a shopping bag", "check in under"]
  },
  {
    id: 'sd-22', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "반품 규정이 어떻게 되나요?",
    chunks: [
      { text: "What is your", role: 'core', ko: "어떻게 되나요?" },
      { text: "return and exchange policy", role: 'action', ko: "반품 및 교환 규정이" },
      { text: "on sale items", role: 'where', ko: "할인 상품에 대해" }
    ],
    roleplayPrompt: "Can I return this?",
    roleplayKo: "반품 규정이 어떻게 되나요?",
    blankIdx: 1,
    distractors: ["to read the message", "a few extra napkins", "to split the bill"]
  },
  {
    id: 'sd-23', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "어제 산 이걸 환불받고 싶어요.",
    chunks: [
      { text: "I would like to", role: 'core', ko: "하고 싶어요" },
      { text: "return this item", role: 'action', ko: "이 상품을 반품" },
      { text: "I bought yesterday", role: 'when', ko: "어제 구매한" }
    ],
    roleplayPrompt: "How can I help you today?",
    roleplayKo: "어제 산 이걸 환불받고 싶어요.",
    blankIdx: 1,
    distractors: ["grab a meal together", "I really can’t wait", "just the usual routine"]
  },
  {
    id: 'sd-24', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "포장 가방 하나 필요해요.",
    chunks: [
      { text: "Could I have", role: 'core', ko: "주실 수 있나요?" },
      { text: "a shopping bag", role: 'action', ko: "쇼핑백 하나를" },
      { text: "for these items", role: 'where', ko: "이 물건들 담게" }
    ],
    roleplayPrompt: "Do you need a bag?",
    roleplayKo: "포장 가방 하나 필요해요.",
    blankIdx: 1,
    distractors: ["two separate alarms", "worth every penny", "to the lost and found"]
  },
  {
    id: 'sd-25', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "이거 선물용으로 포장해 주실 수 있나요?",
    chunks: [
      { text: "Could you wrap this", role: 'core', ko: "이거 포장해 주실래요?" },
      { text: "as a birthday gift", role: 'where', ko: "생일 선물로" },
      { text: "if possible", role: 'when', ko: "가능하다면" }
    ],
    roleplayPrompt: "Is this a gift?",
    roleplayKo: "이거 선물용으로 포장해 주실 수 있나요?",
    blankIdx: 1,
    distractors: ["right behind the building", "a quick water refill", "allergy to peanuts"]
  },
  {
    id: 'sd-26', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "세금 환급 서류를 받을 수 있을까요?",
    chunks: [
      { text: "Can I get", role: 'core', ko: "받을 수 있을까요?" },
      { text: "a tax-free form", role: 'action', ko: "택스프리 서류를" },
      { text: "with my passport", role: 'action', ko: "제 여권으로" }
    ],
    roleplayPrompt: "Do you offer tax refund?",
    roleplayKo: "세금 환급 서류를 받을 수 있을까요?",
    blankIdx: 1,
    distractors: ["to walk to the gate", "this will be back", "a table for two"]
  },
  {
    id: 'sd-27', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "이거 조금 더 저렴한 모델은 없나요?",
    chunks: [
      { text: "Do you carry", role: 'core', ko: "취급하시나요?" },
      { text: "a more affordable option", role: 'action', ko: "조금 더 저렴한 제품을" },
      { text: "with similar quality", role: 'where', ko: "비슷한 품질로" }
    ],
    roleplayPrompt: "What is your budget?",
    roleplayKo: "이거 조금 더 저렴한 모델은 없나요?",
    blankIdx: 1,
    distractors: ["still waiting on", "at the front desk", "to read the message"]
  },
  {
    id: 'sd-28', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "보증 기간이 얼마나 되나요?",
    chunks: [
      { text: "How long does", role: 'core', ko: "얼마나 되나요?" },
      { text: "the warranty last", role: 'action', ko: "보증 기간이" },
      { text: "on this device", role: 'where', ko: "이 기기에 대해" }
    ],
    roleplayPrompt: "Does it have a warranty?",
    roleplayKo: "보증 기간이 얼마나 되나요?",
    blankIdx: 1,
    distractors: ["you feel much better", "out of fresh milk", "to the lost and found"]
  },
  {
    id: 'sd-29', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "재고가 언제 다시 들어오는지 아세요?",
    chunks: [
      { text: "Do you know when", role: 'core', ko: "언제인지 아시나요?" },
      { text: "this will be back", role: 'action', ko: "이게 다시 들어올지" },
      { text: "in stock again", role: 'where', ko: "재고로" }
    ],
    roleplayPrompt: "Is it sold out?",
    roleplayKo: "재고가 언제 다시 들어오는지 아세요?",
    blankIdx: 1,
    distractors: ["to push our plans", "credit cards", "a doctor’s note"]
  },
  {
    id: 'sd-30', level: 'daily', unit: "생활 · 쇼핑·결제",
    ko: "비접촉 결제(탭)로 계산할게요.",
    chunks: [
      { text: "I will just tap", role: 'core', ko: "그냥 탭해서 결제할게요" },
      { text: "my phone to pay", role: 'action', ko: "내 휴대폰으로" },
      { text: "if that works", role: 'when', ko: "가능하다면" }
    ],
    roleplayPrompt: "Ready to pay?",
    roleplayKo: "비접촉 결제(탭)로 계산할게요.",
    blankIdx: 1,
    distractors: ["regular milk", "I will call you back", "you feel much better"]
  },
  {
    id: 'sd-31', level: 'daily', unit: "생활 · 여행·공항",
    ko: "탑승구까지 걸어서 얼마나 걸리나요?",
    chunks: [
      { text: "How long does it take", role: 'core', ko: "얼마나 걸리나요?" },
      { text: "to walk to the gate", role: 'where', ko: "탑승구까지 걸어가는데" },
      { text: "from security", role: 'where', ko: "보안검색대에서" }
    ],
    roleplayPrompt: "Where is Gate 14?",
    roleplayKo: "탑승구까지 걸어서 얼마나 걸리나요?",
    blankIdx: 1,
    distractors: ["around the store", "I really can’t wait", "in a larger size"]
  },
  {
    id: 'sd-32', level: 'daily', unit: "생활 · 여행·공항",
    ko: "창가 자리로 부탁드릴 수 있을까요?",
    chunks: [
      { text: "Could I please have", role: 'core', ko: "부탁드릴 수 있을까요?" },
      { text: "a window seat", role: 'where', ko: "창가 좌석으로" },
      { text: "if one is open", role: 'when', ko: "빈 자리가 있다면" }
    ],
    roleplayPrompt: "Window or aisle seat?",
    roleplayKo: "창가 자리로 부탁드릴 수 있을까요?",
    blankIdx: 1,
    distractors: ["a great local restaurant", "which subway exit", "for here or to go"]
  },
  {
    id: 'sd-33', level: 'daily', unit: "생활 · 여행·공항",
    ko: "이 가방은 기내에 들고 타도 되나요?",
    chunks: [
      { text: "Is this bag okay", role: 'core', ko: "이 가방 괜찮나요?" },
      { text: "as a carry-on", role: 'where', ko: "기내 수하물로" },
      { text: "for this flight", role: 'when', ko: "이 항공편에" }
    ],
    roleplayPrompt: "Are you checking any bags?",
    roleplayKo: "이 가방은 기내에 들고 타도 되나요?",
    blankIdx: 1,
    distractors: ["in a larger size", "regular milk", "a tall iced Americano"]
  },
  {
    id: 'sd-34', level: 'daily', unit: "생활 · 여행·공항",
    ko: "연결편을 놓칠까 봐 조금 걱정돼요.",
    chunks: [
      { text: "I am worried about", role: 'core', ko: "걱정하고 있어요" },
      { text: "missing my connection", role: 'action', ko: "연결편을 놓치는 것을" },
      { text: "because of the delay", role: 'why', ko: "지연 때문에" }
    ],
    roleplayPrompt: "When is your next flight?",
    roleplayKo: "연결편을 놓칠까 봐 조금 걱정돼요.",
    blankIdx: 1,
    distractors: ["you feel much better", "for us right now", "I got off work early"]
  },
  {
    id: 'sd-35', level: 'daily', unit: "생활 · 여행·공항",
    ko: "제 짐이 수하물 벨트에 안 나왔어요.",
    chunks: [
      { text: "Excuse me, my luggage", role: 'core', ko: "실례지만 제 짐이" },
      { text: "never came out", role: 'action', ko: "나오지 않았어요" },
      { text: "on the carousel", role: 'where', ko: "수하물 벨트에" }
    ],
    roleplayPrompt: "Where is baggage claim?",
    roleplayKo: "제 짐이 수하물 벨트에 안 나왔어요.",
    blankIdx: 1,
    distractors: ["at the very next stop", "right away", "the Wi-Fi password"]
  },
  {
    id: 'sd-36', level: 'daily', unit: "생활 · 여행·공항",
    ko: "예약한 이름으로 체크인하려고 합니다.",
    chunks: [
      { text: "I would like to", role: 'core', ko: "하고 싶습니다" },
      { text: "check in under", role: 'action', ko: "체크인" },
      { text: "my reservation name", role: 'where', ko: "제 예약 이름으로" }
    ],
    roleplayPrompt: "Checking in today?",
    roleplayKo: "예약한 이름으로 체크인하려고 합니다.",
    blankIdx: 1,
    distractors: ["to the lost and found", "to this address", "this medicine after meals"]
  },
  {
    id: 'sd-37', level: 'daily', unit: "생활 · 여행·공항",
    ko: "조식 시간이 몇 시부터 몇 시까지인가요?",
    chunks: [
      { text: "What time is", role: 'core', ko: "몇 시인가요?" },
      { text: "breakfast served", role: 'action', ko: "조식이 제공되는 시간이" },
      { text: "tomorrow morning", role: 'when', ko: "내일 아침에" }
    ],
    roleplayPrompt: "When is breakfast?",
    roleplayKo: "조식 시간이 몇 시부터 몇 시까지인가요?",
    blankIdx: 1,
    distractors: ["a sore throat and fever", "a more affordable option", "two stops away"]
  },
  {
    id: 'sd-38', level: 'daily', unit: "생활 · 여행·공항",
    ko: "방 와이파이 비밀번호 알려 주시겠어요?",
    chunks: [
      { text: "Could you tell me", role: 'core', ko: "알려 주시겠어요?" },
      { text: "the Wi-Fi password", role: 'action', ko: "와이파이 비밀번호를" },
      { text: "for the guest room", role: 'where', ko: "객실용" }
    ],
    roleplayPrompt: "How do I connect to Wi-Fi?",
    roleplayKo: "방 와이파이 비밀번호 알려 주시겠어요?",
    blankIdx: 1,
    distractors: ["a sore throat and fever", "a shopping bag", "this medicine after meals"]
  },
  {
    id: 'sd-39', level: 'daily', unit: "생활 · 여행·공항",
    ko: "체크아웃 시간을 한 시간만 늦출 수 있을까요?",
    chunks: [
      { text: "Is it possible to get", role: 'core', ko: "가능할까요?" },
      { text: "a late check-out", role: 'action', ko: "레이트 체크아웃을" },
      { text: "by one hour tomorrow", role: 'when', ko: "내일 한 시간 정도" }
    ],
    roleplayPrompt: "When is check-out?",
    roleplayKo: "체크아웃 시간을 한 시간만 늦출 수 있을까요?",
    blankIdx: 1,
    distractors: ["never came out", "to walk to the gate", "it happens to everyone"]
  },
  {
    id: 'sd-40', level: 'daily', unit: "생활 · 여행·공항",
    ko: "체크아웃 전에 짐을 잠시 맡길 수 있나요?",
    chunks: [
      { text: "Can we store our bags", role: 'core', ko: "짐을 맡길 수 있나요?" },
      { text: "at the front desk", role: 'where', ko: "프런트 데스크에" },
      { text: "until this afternoon", role: 'when', ko: "오늘 오후까지" }
    ],
    roleplayPrompt: "Can you hold our luggage?",
    roleplayKo: "체크아웃 전에 짐을 잠시 맡길 수 있나요?",
    blankIdx: 1,
    distractors: ["regular milk", "this medicine after meals", "by the side gate"]
  },
  {
    id: 'sd-41', level: 'daily', unit: "생활 · 여행·공항",
    ko: "방 에어컨이 제대로 작동하지 않는 것 같아요.",
    chunks: [
      { text: "The air conditioner", role: 'core', ko: "에어컨이" },
      { text: "doesn’t seem to work", role: 'action', ko: "작동하지 않는 것 같아요" },
      { text: "in room 402", role: 'where', ko: "402호 방에서" }
    ],
    roleplayPrompt: "Is everything okay with your room?",
    roleplayKo: "방 에어컨이 제대로 작동하지 않는 것 같아요.",
    blankIdx: 1,
    distractors: ["missing my connection", "I got off work early", "and should arrive"]
  },
  {
    id: 'sd-42', level: 'daily', unit: "생활 · 여행·공항",
    ko: "수건 두 장만 더 올려 보내 주실 수 있나요?",
    chunks: [
      { text: "Could you send up", role: 'core', ko: "올려 보내 주실래요?" },
      { text: "two extra towels", role: 'action', ko: "여분 수건 두 장을" },
      { text: "when you get a minute", role: 'when', ko: "잠시 시간 될 때" }
    ],
    roleplayPrompt: "Need housekeeping?",
    roleplayKo: "수건 두 장만 더 올려 보내 주실 수 있나요?",
    blankIdx: 1,
    distractors: ["to read the message", "just the usual routine", "currently on sale"]
  },
  {
    id: 'sd-43', level: 'daily', unit: "생활 · 여행·공항",
    ko: "공항으로 가는 가장 빠른 교통편이 뭐예요?",
    chunks: [
      { text: "What is the fastest way", role: 'core', ko: "가장 빠른 방법이 뭐예요?" },
      { text: "to get to the airport", role: 'where', ko: "공항에 가는" },
      { text: "from this hotel", role: 'where', ko: "이 호텔에서" }
    ],
    roleplayPrompt: "How do I reach the airport?",
    roleplayKo: "공항으로 가는 가장 빠른 교통편이 뭐예요?",
    blankIdx: 1,
    distractors: ["the warranty last", "where we are now", "two separate alarms"]
  },
  {
    id: 'sd-44', level: 'daily', unit: "생활 · 여행·공항",
    ko: "택시 한 대만 불러 주실 수 있을까요?",
    chunks: [
      { text: "Could you call a taxi", role: 'core', ko: "택시 한 대 불러 주실래요?" },
      { text: "for us right now", role: 'when', ko: "지금 저희를 위해" },
      { text: "out front", role: 'where', ko: "정문 앞으로" }
    ],
    roleplayPrompt: "Need a ride?",
    roleplayKo: "택시 한 대만 불러 주실 수 있을까요?",
    blankIdx: 1,
    distractors: ["to push our plans", "my phone to pay", "for these leftovers"]
  },
  {
    id: 'sd-45', level: 'daily', unit: "생활 · 여행·공항",
    ko: "관광객에게 인기 있는 동네 맛집 추천해 주세요.",
    chunks: [
      { text: "Could you recommend", role: 'core', ko: "추천해 주실래요?" },
      { text: "a great local restaurant", role: 'where', ko: "좋은 현지 식당을" },
      { text: "within walking distance", role: 'where', ko: "걸어갈 수 있는 거리에" }
    ],
    roleplayPrompt: "Any good food nearby?",
    roleplayKo: "관광객에게 인기 있는 동네 맛집 추천해 주세요.",
    blankIdx: 1,
    distractors: ["credit cards", "at the front desk", "my brown wallet"]
  },
  {
    id: 'sd-46', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "여기서 가장 가까운 지하철역이 어디예요?",
    chunks: [
      { text: "Excuse me, where is", role: 'core', ko: "실례지만 어디 있나요?" },
      { text: "the nearest subway station", role: 'where', ko: "가장 가까운 지하철역이" },
      { text: "around here", role: 'where', ko: "이 근처에" }
    ],
    roleplayPrompt: "How do I find the subway?",
    roleplayKo: "여기서 가장 가까운 지하철역이 어디예요?",
    blankIdx: 1,
    distractors: ["my transit card", "in the fitting room", "and should arrive"]
  },
  {
    id: 'sd-47', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "이 버스 시청 앞으로 가나요?",
    chunks: [
      { text: "Does this bus go", role: 'core', ko: "이 버스 가나요?" },
      { text: "straight to City Hall", role: 'where', ko: "시청으로 바로" },
      { text: "or should I transfer", role: 'action', ko: "아니면 갈아타야 하나요?" }
    ],
    roleplayPrompt: "Which bus goes downtown?",
    roleplayKo: "이 버스 시청 앞으로 가나요?",
    blankIdx: 1,
    distractors: ["as a carry-on", "we could just walk", "ourselves instead"]
  },
  {
    id: 'sd-48', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "지도에서 지금 저희 위치 좀 짚어 주실 수 있어요?",
    chunks: [
      { text: "Could you point out", role: 'core', ko: "짚어 주실 수 있나요?" },
      { text: "where we are now", role: 'where', ko: "지금 저희 위치를" },
      { text: "on this map", role: 'where', ko: "이 지도에서" }
    ],
    roleplayPrompt: "Where am I on the map?",
    roleplayKo: "지도에서 지금 저희 위치 좀 짚어 주실 수 있어요?",
    blankIdx: 1,
    distractors: ["in the fitting room", "as a carry-on", "that I end up using it"]
  },
  {
    id: 'sd-49', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "다음 정거장에서 내려야 해요.",
    chunks: [
      { text: "I need to get off", role: 'core', ko: "내려야 해요" },
      { text: "at the very next stop", role: 'where', ko: "바로 다음 정거장에서" },
      { text: "excuse me", role: 'why', ko: "실례합니다" }
    ],
    roleplayPrompt: "Is this your stop?",
    roleplayKo: "다음 정거장에서 내려야 해요.",
    blankIdx: 1,
    distractors: ["it happens to everyone", "my transit card", "never came out"]
  },
  {
    id: 'sd-50', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "여기서 두 정거장만 더 가면 돼요.",
    chunks: [
      { text: "It is only", role: 'core', ko: "겨우 ~뿐이에요" },
      { text: "two stops away", role: 'where', ko: "두 정거장 거리" },
      { text: "on the green line", role: 'where', ko: "2호선(초록선)으로" }
    ],
    roleplayPrompt: "How far is it?",
    roleplayKo: "여기서 두 정거장만 더 가면 돼요.",
    blankIdx: 1,
    distractors: ["the nearest subway station", "to walk to the gate", "I think I am losing"]
  },
  {
    id: 'sd-51', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "죄송한데, 이 주소로 가 주시겠어요?",
    chunks: [
      { text: "Hi, could you take me", role: 'core', ko: "안녕하세요, 가 주실래요?" },
      { text: "to this address", role: 'where', ko: "이 주소로" },
      { text: "as quickly as possible", role: 'action', ko: "가능한 한 빨리" }
    ],
    roleplayPrompt: "Where are you headed?",
    roleplayKo: "죄송한데, 이 주소로 가 주시겠어요?",
    blankIdx: 1,
    distractors: ["that is open right now", "further down this road", "throughout the day"]
  },
  {
    id: 'sd-52', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "여기서 바로 내려 주시면 됩니다.",
    chunks: [
      { text: "You can drop me off", role: 'core', ko: "내려 주셔도 됩니다" },
      { text: "right at this corner", role: 'where', ko: "바로 이 모퉁이에서" },
      { text: "thank you", role: 'why', ko: "감사합니다" }
    ],
    roleplayPrompt: "Is right here okay?",
    roleplayKo: "여기서 바로 내려 주시면 됩니다.",
    blankIdx: 1,
    distractors: ["may I sit down", "regular milk", "two separate alarms"]
  },
  {
    id: 'sd-53', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "차가 많이 막혀서 조금 늦을 것 같아요.",
    chunks: [
      { text: "Traffic is really heavy", role: 'core', ko: "차가 정말 막혀서" },
      { text: "on the main bridge", role: 'where', ko: "큰 다리 위에서" },
      { text: "so I may arrive late", role: 'when', ko: "조금 늦게 도착할 것 같아요" }
    ],
    roleplayPrompt: "Where are you now?",
    roleplayKo: "차가 많이 막혀서 조금 늦을 것 같아요.",
    blankIdx: 1,
    distractors: ["a tax-free form", "a sore throat and fever", "in the fitting room"]
  },
  {
    id: 'sd-54', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "주유소가 이 길 따라 쭉 가면 있나요?",
    chunks: [
      { text: "Is there a gas station", role: 'core', ko: "주유소가 있나요?" },
      { text: "further down this road", role: 'where', ko: "이 길 따라 더 가면" },
      { text: "on the right side", role: 'where', ko: "오른쪽에" }
    ],
    roleplayPrompt: "Where can I get gas?",
    roleplayKo: "주유소가 이 길 따라 쭉 가면 있나요?",
    blankIdx: 1,
    distractors: ["throughout the day", "the Wi-Fi password", "return and exchange policy"]
  },
  {
    id: 'sd-55', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "주차장이 입구 뒤쪽에 있나요?",
    chunks: [
      { text: "Is the parking lot", role: 'core', ko: "주차장이 있나요?" },
      { text: "right behind the building", role: 'where', ko: "건물 바로 뒤쪽에" },
      { text: "or underground", role: 'where', ko: "아니면 지하에" }
    ],
    roleplayPrompt: "Where can I park?",
    roleplayKo: "주차장이 입구 뒤쪽에 있나요?",
    blankIdx: 1,
    distractors: ["currently on sale", "to this address", "to read the message"]
  },
  {
    id: 'sd-56', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "교통카드 어디서 충전할 수 있어요?",
    chunks: [
      { text: "Where can I reload", role: 'core', ko: "어디서 충전할 수 있나요?" },
      { text: "my transit card", role: 'action', ko: "제 교통카드를" },
      { text: "with cash", role: 'action', ko: "현금으로" }
    ],
    roleplayPrompt: "Need to top up your card?",
    roleplayKo: "교통카드 어디서 충전할 수 있어요?",
    blankIdx: 1,
    distractors: ["a late check-out", "a more affordable option", "as a carry-on"]
  },
  {
    id: 'sd-57', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "반대편 플랫폼으로 건너가야 해요.",
    chunks: [
      { text: "You need to cross over", role: 'core', ko: "건너가야 해요" },
      { text: "to the opposite platform", role: 'where', ko: "반대쪽 승강장으로" },
      { text: "for the airport train", role: 'why', ko: "공항철도를 타려면" }
    ],
    roleplayPrompt: "Wrong platform?",
    roleplayKo: "반대편 플랫폼으로 건너가야 해요.",
    blankIdx: 1,
    distractors: ["the nearest subway station", "I will call you back", "as a birthday gift"]
  },
  {
    id: 'sd-58', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "오늘 날씨가 좋아서 그냥 걸어가도 되겠어요.",
    chunks: [
      { text: "Since it is so nice", role: 'when', ko: "날씨가 아주 좋으니까" },
      { text: "we could just walk", role: 'core', ko: "그냥 걸어가도 돼요" },
      { text: "instead of taking a cab", role: 'action', ko: "택시 타는 대신에" }
    ],
    roleplayPrompt: "Should we walk or drive?",
    roleplayKo: "오늘 날씨가 좋아서 그냥 걸어가도 되겠어요.",
    blankIdx: 1,
    distractors: ["I really can’t wait", "two stops away", "as a carry-on"]
  },
  {
    id: 'sd-59', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "출구가 몇 번인지 다시 확인해 볼게요.",
    chunks: [
      { text: "Let me double check", role: 'core', ko: "다시 확인해 볼게요" },
      { text: "which subway exit", role: 'where', ko: "몇 번 지하철 출구가" },
      { text: "is closest to the cafe", role: 'where', ko: "카페와 가장 가까운지" }
    ],
    roleplayPrompt: "Which exit do we take?",
    roleplayKo: "출구가 몇 번인지 다시 확인해 볼게요.",
    blankIdx: 1,
    distractors: ["the wrong item", "the Wi-Fi password", "never came out"]
  },
  {
    id: 'sd-60', level: 'daily', unit: "생활 · 길찾기·교통",
    ko: "여기서 신호등 건너고 오른쪽으로 도세요.",
    chunks: [
      { text: "Cross the crosswalk", role: 'core', ko: "횡단보도를 건너고" },
      { text: "and take a right", role: 'action', ko: "오른쪽으로 도세요" },
      { text: "right past the bank", role: 'where', ko: "은행 바로 지나서" }
    ],
    roleplayPrompt: "Can you give directions?",
    roleplayKo: "여기서 신호등 건너고 오른쪽으로 도세요.",
    blankIdx: 1,
    distractors: ["as a birthday gift", "absolutely wonderful", "this will be back"]
  },
  {
    id: 'sd-61', level: 'daily', unit: "생활 · 병원·위급",
    ko: "어젯밤부터 목이 아프고 열이 조금 나요.",
    chunks: [
      { text: "I have had", role: 'core', ko: "있었어요" },
      { text: "a sore throat and fever", role: 'action', ko: "목 통증과 열이" },
      { text: "since last night", role: 'when', ko: "어젯밤부터" }
    ],
    roleplayPrompt: "What are your symptoms?",
    roleplayKo: "어젯밤부터 목이 아프고 열이 조금 나요.",
    blankIdx: 1,
    distractors: ["as a carry-on", "on the main bridge", "credit cards"]
  },
  {
    id: 'sd-62', level: 'daily', unit: "생활 · 병원·위급",
    ko: "감기약 좀 추천해 주실 수 있을까요?",
    chunks: [
      { text: "Could you recommend", role: 'core', ko: "추천해 주실 수 있나요?" },
      { text: "something gentle", role: 'action', ko: "순한 약을" },
      { text: "for a bad cold", role: 'why', ko: "심한 감기에" }
    ],
    roleplayPrompt: "How can I help at the pharmacy?",
    roleplayKo: "감기약 좀 추천해 주실 수 있을까요?",
    blankIdx: 1,
    distractors: ["for here or to go", "and take a right", "to place our order"]
  },
  {
    id: 'sd-63', level: 'daily', unit: "생활 · 병원·위급",
    ko: "이 약은 식후에 먹어야 하나요?",
    chunks: [
      { text: "Should I take", role: 'core', ko: "먹어야 하나요?" },
      { text: "this medicine after meals", role: 'when', ko: "이 약을 식사 후에" },
      { text: "twice a day", role: 'when', ko: "하루에 두 번" }
    ],
    roleplayPrompt: "How do I take this?",
    roleplayKo: "이 약은 식후에 먹어야 하나요?",
    blankIdx: 1,
    distractors: ["more time to think", "two separate alarms", "in the fitting room"]
  },
  {
    id: 'sd-64', level: 'daily', unit: "생활 · 병원·위급",
    ko: "저는 땅콩 알레르기가 심하게 있어요.",
    chunks: [
      { text: "I have a severe", role: 'core', ko: "심한 ~가 있어요" },
      { text: "allergy to peanuts", role: 'action', ko: "땅콩 알레르기가" },
      { text: "so please be careful", role: 'why', ko: "그러니 조심해 주세요" }
    ],
    roleplayPrompt: "Any allergies?",
    roleplayKo: "저는 땅콩 알레르기가 심하게 있어요.",
    blankIdx: 1,
    distractors: ["for here or to go", "right at this corner", "and should arrive"]
  },
  {
    id: 'sd-65', level: 'daily', unit: "생활 · 병원·위급",
    ko: "제 지갑을 어디에 두고 온 것 같아요.",
    chunks: [
      { text: "I think I left", role: 'core', ko: "두고 온 것 같아요" },
      { text: "my brown wallet", role: 'action', ko: "제 갈색 지갑을" },
      { text: "somewhere on the train", role: 'where', ko: "기차 안 어딘가에" }
    ],
    roleplayPrompt: "What did you lose?",
    roleplayKo: "제 지갑을 어디에 두고 온 것 같아요.",
    blankIdx: 1,
    distractors: ["I will call you back", "the warranty last", "at the front desk"]
  },
  {
    id: 'sd-66', level: 'daily', unit: "생활 · 병원·위급",
    ko: "분실물 센터가 어디 있는지 알려 주세요.",
    chunks: [
      { text: "Could you direct me", role: 'core', ko: "안내해 주실래요?" },
      { text: "to the lost and found", role: 'where', ko: "분실물 센터로" },
      { text: "in this building", role: 'where', ko: "이 건물 안에 있는" }
    ],
    roleplayPrompt: "Where is lost and found?",
    roleplayKo: "분실물 센터가 어디 있는지 알려 주세요.",
    blankIdx: 1,
    distractors: ["I think I am losing", "never came out", "a doctor’s note"]
  },
  {
    id: 'sd-67', level: 'daily', unit: "생활 · 병원·위급",
    ko: "제발 경찰에 연락해 주실 수 있나요?",
    chunks: [
      { text: "Please call the police", role: 'core', ko: "경찰을 불러 주세요" },
      { text: "right away", role: 'when', ko: "지금 당장" },
      { text: "it is an emergency", role: 'why', ko: "긴급 상황이에요" }
    ],
    roleplayPrompt: "Do you need help?",
    roleplayKo: "제발 경찰에 연락해 주실 수 있나요?",
    blankIdx: 1,
    distractors: ["right at this corner", "around the store", "throughout the day"]
  },
  {
    id: 'sd-68', level: 'daily', unit: "생활 · 병원·위급",
    ko: "잠깐 어지러워서 여기 좀 앉아도 될까요?",
    chunks: [
      { text: "I feel a little dizzy", role: 'core', ko: "조금 어지러워서요" },
      { text: "may I sit down", role: 'action', ko: "앉아도 될까요?" },
      { text: "for a few minutes", role: 'when', ko: "몇 분만" }
    ],
    roleplayPrompt: "Are you feeling okay?",
    roleplayKo: "잠깐 어지러워서 여기 좀 앉아도 될까요?",
    blankIdx: 1,
    distractors: ["to split the bill", "very well lately", "further down this road"]
  },
  {
    id: 'sd-69', level: 'daily', unit: "생활 · 병원·위급",
    ko: "근처에 지금 문 연 약국이 있나요?",
    chunks: [
      { text: "Is there a pharmacy", role: 'core', ko: "약국이 있나요?" },
      { text: "that is open right now", role: 'when', ko: "지금 문 열려 있는" },
      { text: "near this station", role: 'where', ko: "이 역 근처에" }
    ],
    roleplayPrompt: "Need a pharmacy?",
    roleplayKo: "근처에 지금 문 연 약국이 있나요?",
    blankIdx: 1,
    distractors: ["as a carry-on", "a quick water refill", "a tax-free form"]
  },
  {
    id: 'sd-70', level: 'daily', unit: "생활 · 병원·위급",
    ko: "진료 확인서 한 장 발급받을 수 있을까요?",
    chunks: [
      { text: "Could I get", role: 'core', ko: "발급받을 수 있을까요?" },
      { text: "a doctor’s note", role: 'action', ko: "진단서/진료확인서를" },
      { text: "for my insurance claim", role: 'why', ko: "보험 청구용으로" }
    ],
    roleplayPrompt: "Need any paperwork?",
    roleplayKo: "진료 확인서 한 장 발급받을 수 있을까요?",
    blankIdx: 1,
    distractors: ["two stops away", "may I sit down", "since we caught up"]
  },
  {
    id: 'sd-71', level: 'daily', unit: "생활 · 일상 대화",
    ko: "요즘 잠을 잘 못 자서 계속 졸려.",
    chunks: [
      { text: "I haven’t been sleeping", role: 'core', ko: "잘 못 잤어" },
      { text: "very well lately", role: 'when', ko: "요즘 들어" },
      { text: "so I feel exhausted", role: 'why', ko: "그래서 너무 피곤해" }
    ],
    roleplayPrompt: "You look tired today.",
    roleplayKo: "요즘 잠을 잘 못 자서 계속 졸려.",
    blankIdx: 1,
    distractors: ["doesn’t seem to work", "throughout the day", "as a birthday gift"]
  },
  {
    id: 'sd-72', level: 'daily', unit: "생활 · 일상 대화",
    ko: "주말 푹 쉬었어? 뭐 하면서 보냈어?",
    chunks: [
      { text: "Did you get to rest", role: 'core', ko: "푹 쉬었어?" },
      { text: "over the weekend", role: 'when', ko: "주말 동안" },
      { text: "and do anything fun", role: 'action', ko: "재미있는 거 했어?" }
    ],
    roleplayPrompt: "How was your weekend?",
    roleplayKo: "주말 푹 쉬었어? 뭐 하면서 보냈어?",
    blankIdx: 1,
    distractors: ["in any other colors", "to split the bill", "I really can’t wait"]
  },
  {
    id: 'sd-73', level: 'daily', unit: "생활 · 일상 대화",
    ko: "별일 없었어, 그냥 평소랑 비슷하게 지냈어.",
    chunks: [
      { text: "Not much really", role: 'core', ko: "별일 없었어" },
      { text: "just the usual routine", role: 'action', ko: "그냥 평소처럼" },
      { text: "all week long", role: 'when', ko: "일주일 내내" }
    ],
    roleplayPrompt: "What is new with you?",
    roleplayKo: "별일 없었어, 그냥 평소랑 비슷하게 지냈어.",
    blankIdx: 1,
    distractors: ["return and exchange policy", "throughout the day", "to get to the airport"]
  },
  {
    id: 'sd-74', level: 'daily', unit: "생활 · 일상 대화",
    ko: "오랜만이야! 진짜 반갑다!",
    chunks: [
      { text: "It has been ages", role: 'core', ko: "정말 오랜만이야" },
      { text: "since we caught up", role: 'when', ko: "우리가 안부 나눈 지" },
      { text: "it’s great to see you", role: 'why', ko: "만나서 정말 반가워" }
    ],
    roleplayPrompt: "Long time no see!",
    roleplayKo: "오랜만이야! 진짜 반갑다!",
    blankIdx: 1,
    distractors: ["further down this road", "at the very next stop", "that I end up using it"]
  },
  {
    id: 'sd-75', level: 'daily', unit: "생활 · 일상 대화",
    ko: "잠깐만요, 전화 끊어지려 해요.",
    chunks: [
      { text: "Hold on a second", role: 'core', ko: "잠깐만 기다려" },
      { text: "I think I am losing", role: 'action', ko: "끊길 것 같아" },
      { text: "my phone signal here", role: 'where', ko: "여기 전화 신호가" }
    ],
    roleplayPrompt: "Can you hear me?",
    roleplayKo: "잠깐만요, 전화 끊어지려 해요.",
    blankIdx: 1,
    distractors: ["in the fitting room", "by the side gate", "the most popular dish"]
  },
  {
    id: 'sd-76', level: 'daily', unit: "생활 · 일상 대화",
    ko: "지금 통화가 어렵고 10분 뒤에 다시 걸게.",
    chunks: [
      { text: "I can’t talk right now", role: 'core', ko: "지금 통화가 어려워" },
      { text: "I will call you back", role: 'action', ko: "다시 전화할게" },
      { text: "in about ten minutes", role: 'when', ko: "10분 정도 뒤에" }
    ],
    roleplayPrompt: "Good time to talk?",
    roleplayKo: "지금 통화가 어렵고 10분 뒤에 다시 걸게.",
    blankIdx: 1,
    distractors: ["a shopping bag", "for here or to go", "since we caught up"]
  },
  {
    id: 'sd-77', level: 'daily', unit: "생활 · 일상 대화",
    ko: "조금 전에 문자 보냈는데 확인했어?",
    chunks: [
      { text: "Did you get a chance", role: 'core', ko: "시간 됐어?" },
      { text: "to read the message", role: 'action', ko: "문자 읽어 볼" },
      { text: "I sent earlier", role: 'when', ko: "아까 내가 보낸" }
    ],
    roleplayPrompt: "Did you see my text?",
    roleplayKo: "조금 전에 문자 보냈는데 확인했어?",
    blankIdx: 1,
    distractors: ["to the opposite platform", "so I need to reset it", "my brown wallet"]
  },
  {
    id: 'sd-78', level: 'daily', unit: "생활 · 일상 대화",
    ko: "나 그거 완전히 깜빡했어, 진짜 미안!",
    chunks: [
      { text: "That totally slipped", role: 'core', ko: "완전히 깜빡했어" },
      { text: "my mind today", role: 'when', ko: "오늘 내 머릿속에서" },
      { text: "I am really sorry", role: 'why', ko: "정말 미안해" }
    ],
    roleplayPrompt: "Did you remember?",
    roleplayKo: "나 그거 완전히 깜빡했어, 진짜 미안!",
    blankIdx: 1,
    distractors: ["to get to the airport", "a tax-free form", "return this item"]
  },
  {
    id: 'sd-79', level: 'daily', unit: "생활 · 일상 대화",
    ko: "괜찮아, 누구든 그럴 수 있지 뭐.",
    chunks: [
      { text: "No worries at all", role: 'core', ko: "전혀 걱정하지 마" },
      { text: "it happens to everyone", role: 'action', ko: "누구에게나 있는 일이야" },
      { text: "don’t stress about it", role: 'why', ko: "스트레스 받지 마" }
    ],
    roleplayPrompt: "Sorry about that!",
    roleplayKo: "괜찮아, 누구든 그럴 수 있지 뭐.",
    blankIdx: 1,
    distractors: ["more time to think", "breakfast served", "for these leftovers"]
  },
  {
    id: 'sd-80', level: 'daily', unit: "생활 · 일상 대화",
    ko: "듣기만 해도 벌써 기대된다!",
    chunks: [
      { text: "That sounds so exciting", role: 'core', ko: "정말 신난다" },
      { text: "I really can’t wait", role: 'action', ko: "진짜 기다려져" },
      { text: "to try it out", role: 'why', ko: "한번 해 보고 싶어" }
    ],
    roleplayPrompt: "Are you excited?",
    roleplayKo: "듣기만 해도 벌써 기대된다!",
    blankIdx: 1,
    distractors: ["a more affordable option", "and take a right", "as a birthday gift"]
  },
  {
    id: 'sd-81', level: 'daily', unit: "생활 · 일상 대화",
    ko: "내 말 무슨 뜻인지 이해되지?",
    chunks: [
      { text: "Does that make sense", role: 'core', ko: "이해가 돼?" },
      { text: "the way I explained it", role: 'action', ko: "내가 설명한 방식대로" },
      { text: "just now", role: 'when', ko: "방금" }
    ],
    roleplayPrompt: "Do you follow me?",
    roleplayKo: "내 말 무슨 뜻인지 이해되지?",
    blankIdx: 1,
    distractors: ["that I end up using it", "to walk to the gate", "a few extra napkins"]
  },
  {
    id: 'sd-82', level: 'daily', unit: "생활 · 일상 대화",
    ko: "기분이 좀 나아졌으면 좋겠어.",
    chunks: [
      { text: "I really hope", role: 'core', ko: "정말 바라" },
      { text: "you feel much better", role: 'action', ko: "기분이 훨씬 나아지길" },
      { text: "really soon", role: 'when', ko: "아주 곧" }
    ],
    roleplayPrompt: "How are you holding up?",
    roleplayKo: "기분이 좀 나아졌으면 좋겠어.",
    blankIdx: 1,
    distractors: ["to get to the airport", "as a birthday gift", "for these leftovers"]
  },
  {
    id: 'sd-83', level: 'daily', unit: "생활 · 일상 대화",
    ko: "오늘 일찍 퇴근해서 다행이야.",
    chunks: [
      { text: "I am so glad", role: 'core', ko: "정말 다행이야" },
      { text: "I got off work early", role: 'action', ko: "오늘 일찍 퇴근해서" },
      { text: "for a change", role: 'when', ko: "모처럼" }
    ],
    roleplayPrompt: "Home early today?",
    roleplayKo: "오늘 일찍 퇴근해서 다행이야.",
    blankIdx: 1,
    distractors: ["a shopping bag", "a sore throat and fever", "just the usual routine"]
  },
  {
    id: 'sd-84', level: 'daily', unit: "생활 · 일상 대화",
    ko: "언제 시간 맞춰서 밥 한 번 먹자.",
    chunks: [
      { text: "We should definitely", role: 'core', ko: "우리 꼭 ~하자" },
      { text: "grab a meal together", role: 'action', ko: "같이 밥 한 끼 먹자" },
      { text: "sometime next week", role: 'when', ko: "다음 주 중 언제" }
    ],
    roleplayPrompt: "Let's catch up soon!",
    roleplayKo: "언제 시간 맞춰서 밥 한 번 먹자.",
    blankIdx: 1,
    distractors: ["in any other colors", "so I need to reset it", "right away"]
  },
  {
    id: 'sd-85', level: 'daily', unit: "생활 · 일상 대화",
    ko: "오늘 진짜 고생 많았어, 푹 쉬어.",
    chunks: [
      { text: "You worked so hard", role: 'core', ko: "정말 고생 많았어" },
      { text: "throughout the day", role: 'when', ko: "하루 종일" },
      { text: "get some good rest", role: 'action', ko: "푹 쉬도록 해" }
    ],
    roleplayPrompt: "Have a good night!",
    roleplayKo: "오늘 진짜 고생 많았어, 푹 쉬어.",
    blankIdx: 1,
    distractors: ["in a larger size", "allergy to peanuts", "a few extra napkins"]
  },
  {
    id: 'sd-86', level: 'daily', unit: "생활 · 약속·일상",
    ko: "혹시 오늘 약속을 내일로 미룰 수 있을까?",
    chunks: [
      { text: "Would it be okay", role: 'core', ko: "괜찮을까?" },
      { text: "to push our plans", role: 'action', ko: "우리 약속을 미뤄도" },
      { text: "until tomorrow evening", role: 'when', ko: "내일 저녁으로" }
    ],
    roleplayPrompt: "Can we reschedule?",
    roleplayKo: "혹시 오늘 약속을 내일로 미룰 수 있을까?",
    blankIdx: 1,
    distractors: ["two stops away", "a window seat", "my brown wallet"]
  },
  {
    id: 'sd-87', level: 'daily', unit: "생활 · 약속·일상",
    ko: "나 5분 뒤에 도착할 것 같아.",
    chunks: [
      { text: "I am almost there", role: 'core', ko: "거의 다 왔어" },
      { text: "and should arrive", role: 'action', ko: "도착할 것 같아" },
      { text: "in about five minutes", role: 'when', ko: "5분 정도 뒤에" }
    ],
    roleplayPrompt: "What is your ETA?",
    roleplayKo: "나 5분 뒤에 도착할 것 같아.",
    blankIdx: 1,
    distractors: ["you feel much better", "that is open right now", "the cilantro"]
  },
  {
    id: 'sd-88', level: 'daily', unit: "생활 · 약속·일상",
    ko: "집 문 앞에 택배를 놓아 주세요.",
    chunks: [
      { text: "Please leave the package", role: 'core', ko: "택배를 놓아 주세요" },
      { text: "by the front door", role: 'where', ko: "현관문 앞에" },
      { text: "without knocking", role: 'action', ko: "노크하지 마시고" }
    ],
    roleplayPrompt: "Delivery instructions?",
    roleplayKo: "집 문 앞에 택배를 놓아 주세요.",
    blankIdx: 1,
    distractors: ["which subway exit", "in any other colors", "return and exchange policy"]
  },
  {
    id: 'sd-89', level: 'daily', unit: "생활 · 약속·일상",
    ko: "주문이 잘못 배송된 것 같아요.",
    chunks: [
      { text: "I think I received", role: 'core', ko: "제가 받은 것 같아요" },
      { text: "the wrong item", role: 'action', ko: "잘못된 상품을" },
      { text: "in my delivery box", role: 'where', ko: "배송 상자 안에" }
    ],
    roleplayPrompt: "Issue with your order?",
    roleplayKo: "주문이 잘못 배송된 것 같아요.",
    blankIdx: 1,
    distractors: ["which subway exit", "something gentle", "as a birthday gift"]
  },
  {
    id: 'sd-90', level: 'daily', unit: "생활 · 약속·일상",
    ko: "인터넷이 자꾸 끊겨서 답답하네.",
    chunks: [
      { text: "My home internet", role: 'core', ko: "우리 집 인터넷이" },
      { text: "keeps dropping out", role: 'action', ko: "자꾸 끊겨" },
      { text: "all afternoon long", role: 'when', ko: "오후 내내" }
    ],
    roleplayPrompt: "How is your connection?",
    roleplayKo: "인터넷이 자꾸 끊겨서 답답하네.",
    blankIdx: 1,
    distractors: ["I got off work early", "credit cards", "the warranty last"]
  },
  {
    id: 'sd-91', level: 'daily', unit: "생활 · 약속·일상",
    ko: "재활용 쓰레기는 매주 수요일에 버려.",
    chunks: [
      { text: "We put out recycling", role: 'core', ko: "재활용품을 내놔" },
      { text: "by the side gate", role: 'where', ko: "옆문 앞에" },
      { text: "every Wednesday night", role: 'when', ko: "매주 수요일 밤에" }
    ],
    roleplayPrompt: "When is trash day?",
    roleplayKo: "재활용 쓰레기는 매주 수요일에 버려.",
    blankIdx: 1,
    distractors: ["that I end up using it", "just the usual routine", "grab a meal together"]
  },
  {
    id: 'sd-92', level: 'daily', unit: "생활 · 약속·일상",
    ko: "이 앱 진짜 편해서 매일 쓰고 있어.",
    chunks: [
      { text: "This app is so handy", role: 'core', ko: "이 앱이 정말 편리해서" },
      { text: "that I end up using it", role: 'action', ko: "결국 쓰게 돼" },
      { text: "every single day", role: 'when', ko: "매일" }
    ],
    roleplayPrompt: "Do you recommend that app?",
    roleplayKo: "이 앱 진짜 편해서 매일 쓰고 있어.",
    blankIdx: 1,
    distractors: ["the Wi-Fi password", "right away", "a quick water refill"]
  },
  {
    id: 'sd-93', level: 'daily', unit: "생활 · 약속·일상",
    ko: "비밀번호가 기억이 안 나서 재설정해야 해.",
    chunks: [
      { text: "I forgot my password", role: 'core', ko: "비밀번호를 잊어버려서" },
      { text: "so I need to reset it", role: 'action', ko: "재설정해야 해" },
      { text: "with my email", role: 'where', ko: "내 이메일로" }
    ],
    roleplayPrompt: "Trouble logging in?",
    roleplayKo: "비밀번호가 기억이 안 나서 재설정해야 해.",
    blankIdx: 1,
    distractors: ["this will be back", "a more affordable option", "just the usual routine"]
  },
  {
    id: 'sd-94', level: 'daily', unit: "생활 · 약속·일상",
    ko: "그 링크 나한테도 공유해 줄 수 있어?",
    chunks: [
      { text: "Could you share", role: 'core', ko: "공유해 줄 수 있어?" },
      { text: "that helpful link", role: 'action', ko: "그 유용한 링크를" },
      { text: "with me too, please", role: 'where', ko: "나한테도" }
    ],
    roleplayPrompt: "Where did you find that?",
    roleplayKo: "그 링크 나한테도 공유해 줄 수 있어?",
    blankIdx: 1,
    distractors: ["by the front door", "and take a right", "on the ice"]
  },
  {
    id: 'sd-95', level: 'daily', unit: "생활 · 약속·일상",
    ko: "오늘 밤에 드라마 한 편만 보고 잘 거야.",
    chunks: [
      { text: "I will watch", role: 'core', ko: "볼 거야" },
      { text: "just one episode", role: 'action', ko: "딱 한 편만" },
      { text: "before turning in", role: 'when', ko: "자기 전에" }
    ],
    roleplayPrompt: "Plans for tonight?",
    roleplayKo: "오늘 밤에 드라마 한 편만 보고 잘 거야.",
    blankIdx: 1,
    distractors: ["return and exchange policy", "two stops away", "that helpful link"]
  },
  {
    id: 'sd-96', level: 'daily', unit: "생활 · 약속·일상",
    ko: "배달비 아까우니까 직접 가서 픽업하자.",
    chunks: [
      { text: "Let’s pick it up", role: 'core', ko: "직접 가지러 가자" },
      { text: "ourselves instead", role: 'action', ko: "대신 우리가" },
      { text: "to save the delivery fee", role: 'why', ko: "배달비를 아끼려고" }
    ],
    roleplayPrompt: "Delivery or pickup?",
    roleplayKo: "배달비 아까우니까 직접 가서 픽업하자.",
    blankIdx: 1,
    distractors: ["I think I am losing", "just the usual routine", "the Wi-Fi password"]
  },
  {
    id: 'sd-97', level: 'daily', unit: "생활 · 약속·일상",
    ko: "내일은 꼭 알람 두 개 맞춰 놓고 자야지.",
    chunks: [
      { text: "I need to set", role: 'core', ko: "맞춰 둬야겠어" },
      { text: "two separate alarms", role: 'action', ko: "알람 두 개를" },
      { text: "so I don’t oversleep", role: 'why', ko: "늦잠 안 자게" }
    ],
    roleplayPrompt: "Worried about waking up?",
    roleplayKo: "내일은 꼭 알람 두 개 맞춰 놓고 자야지.",
    blankIdx: 1,
    distractors: ["we could just walk", "out of fresh milk", "the most popular dish"]
  },
  {
    id: 'sd-98', level: 'daily', unit: "생활 · 약속·일상",
    ko: "냉장고에 우유가 다 떨어졌어.",
    chunks: [
      { text: "We are completely", role: 'core', ko: "우리는 완전히" },
      { text: "out of fresh milk", role: 'action', ko: "우유가 다 떨어졌어" },
      { text: "in the fridge", role: 'where', ko: "냉장고에" }
    ],
    roleplayPrompt: "What do we need to buy?",
    roleplayKo: "냉장고에 우유가 다 떨어졌어.",
    blankIdx: 1,
    distractors: ["keeps dropping out", "as a birthday gift", "two stops away"]
  },
  {
    id: 'sd-99', level: 'daily', unit: "생활 · 약속·일상",
    ko: "조금만 더 생각할 시간을 줘.",
    chunks: [
      { text: "Give me a little", role: 'core', ko: "조금만 줘" },
      { text: "more time to think", role: 'action', ko: "더 생각할 시간을" },
      { text: "before I answer", role: 'when', ko: "내가 답하기 전에" }
    ],
    roleplayPrompt: "Have you decided yet?",
    roleplayKo: "조금만 더 생각할 시간을 줘.",
    blankIdx: 1,
    distractors: ["I got off work early", "a printed receipt", "just the usual routine"]
  },
  {
    id: 'sd-100', level: 'daily', unit: "생활 · 약속·일상",
    ko: "그건 정말 가성비가 최고인 것 같아.",
    chunks: [
      { text: "That is definitely", role: 'core', ko: "그건 분명히" },
      { text: "worth every penny", role: 'action', ko: "돈값을 충분히 해" },
      { text: "for what you get", role: 'why', ko: "얻는 거에 비하면" }
    ],
    roleplayPrompt: "Was it worth buying?",
    roleplayKo: "그건 정말 가성비가 최고인 것 같아.",
    blankIdx: 1,
    distractors: ["I think I am losing", "as a birthday gift", "missing my connection"]
  },
  {
    id: 'sbu-1', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "요청하신 자료를 본 이메일에 첨부합니다.",
    chunks: [
      { text: "Please find attached", role: 'core', ko: "첨부해 드립니다" },
      { text: "the requested report", role: 'action', ko: "요청하신 보고서를" },
      { text: "for your review", role: 'why', ko: "검토 부탁드리며" }
    ],
    roleplayPrompt: "Did you send the report?",
    roleplayKo: "요청하신 자료를 본 이메일에 첨부합니다.",
    blankIdx: 1,
    distractors: ["of our team manager", "any concerns or questions", "on my previous email"]
  },
  {
    id: 'sbu-2', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "빠른 회신 진심으로 감사드립니다.",
    chunks: [
      { text: "Thank you very much", role: 'core', ko: "진심으로 감사드립니다" },
      { text: "for your prompt reply", role: 'why', ko: "신속한 회신에" },
      { text: "earlier today", role: 'when', ko: "오늘 앞서" }
    ],
    roleplayPrompt: "How do you thank for a quick reply?",
    roleplayKo: "빠른 회신 진심으로 감사드립니다.",
    blankIdx: 1,
    distractors: ["by twelve percent", "your continued support", "I will be offline"]
  },
  {
    id: 'sbu-3', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "이메일을 잘 받았고 확인 중입니다.",
    chunks: [
      { text: "I confirm receipt", role: 'core', ko: "수신 확인합니다" },
      { text: "of your latest email", role: 'action', ko: "최근 이메일을" },
      { text: "and am reviewing it now", role: 'when', ko: "지금 검토 중입니다" }
    ],
    roleplayPrompt: "How do you acknowledge an email?",
    roleplayKo: "이메일을 잘 받았고 확인 중입니다.",
    blankIdx: 1,
    distractors: ["were super helpful", "let’s just tighten", "a concrete example"]
  },
  {
    id: 'sbu-4', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "가능하시면 금요일까지 피드백 부탁드립니다.",
    chunks: [
      { text: "Could you please share", role: 'core', ko: "공유해 주실 수 있을까요?" },
      { text: "your feedback with us", role: 'action', ko: "피드백을" },
      { text: "by this Friday at the latest", role: 'when', ko: "늦어도 이번 금요일까지" }
    ],
    roleplayPrompt: "When do you need feedback?",
    roleplayKo: "가능하시면 금요일까지 피드백 부탁드립니다.",
    blankIdx: 1,
    distractors: ["a concrete example", "so I need to reschedule", "whether this includes"]
  },
  {
    id: 'sbu-5', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "추가 질문 있으시면 언제든 말씀해 주세요.",
    chunks: [
      { text: "Please feel free", role: 'core', ko: "언제든 편하게" },
      { text: "to reach out anytime", role: 'when', ko: "연락 주세요" },
      { text: "if you have any questions", role: 'why', ko: "질문 있으시면" }
    ],
    roleplayPrompt: "Any closing phrase?",
    roleplayKo: "추가 질문 있으시면 언제든 말씀해 주세요.",
    blankIdx: 1,
    distractors: ["three key strategies", "between our two teams", "with full details"]
  },
  {
    id: 'sbu-6', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "이 건에 대해 담당자를 참조에 추가했습니다.",
    chunks: [
      { text: "I have looped in", role: 'core', ko: "참조에 추가했습니다" },
      { text: "our project lead", role: 'action', ko: "프로젝트 리더를" },
      { text: "on this email thread", role: 'where', ko: "이 이메일 스레드에" }
    ],
    roleplayPrompt: "Who else should be CC'd?",
    roleplayKo: "이 건에 대해 담당자를 참조에 추가했습니다.",
    blankIdx: 1,
    distractors: ["my shared screen", "your continued support", "directly on chat"]
  },
  {
    id: 'sbu-7', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "지난번 요청 건에 대해 다시 한 번 리마인드드립니다.",
    chunks: [
      { text: "I am just following up", role: 'core', ko: "다시 팔로업 드립니다" },
      { text: "on my previous email", role: 'where', ko: "이전 이메일에 대해" },
      { text: "sent last Tuesday", role: 'when', ko: "지난 화요일에 보낸" }
    ],
    roleplayPrompt: "How do you politely follow up?",
    roleplayKo: "지난번 요청 건에 대해 다시 한 번 리마인드드립니다.",
    blankIdx: 1,
    distractors: ["favorably for a long-term", "be flexible here", "on net thirty"]
  },
  {
    id: 'sbu-8', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "해당 파일에 접근 권한을 열어 주실 수 있을까요?",
    chunks: [
      { text: "Could you grant me", role: 'core', ko: "권한을 주실 수 있을까요?" },
      { text: "edit access", role: 'action', ko: "편집 권한을" },
      { text: "to the shared document", role: 'where', ko: "공유 문서에 대해" }
    ],
    roleplayPrompt: "Need access to the file?",
    roleplayKo: "해당 파일에 접근 권한을 열어 주실 수 있을까요?",
    blankIdx: 1,
    distractors: ["we will catch up", "of your latest email", "the updated numbers"]
  },
  {
    id: 'sbu-9', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "최종 승인 전에 이 내용 한 번만 더 확인 부탁드립니다.",
    chunks: [
      { text: "Please double check", role: 'core', ko: "한 번 더 확인 부탁드립니다" },
      { text: "the updated numbers", role: 'action', ko: "업데이트된 수치를" },
      { text: "before final approval", role: 'when', ko: "최종 승인 전에" }
    ],
    roleplayPrompt: "Can you verify the figures?",
    roleplayKo: "최종 승인 전에 이 내용 한 번만 더 확인 부탁드립니다.",
    blankIdx: 1,
    distractors: ["to reach out anytime", "wrapping up the launch", "I will be offline"]
  },
  {
    id: 'sbu-10', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "혹시 관련 참고 자료를 보내 주실 수 있나요?",
    chunks: [
      { text: "Would you mind sending", role: 'core', ko: "보내 주실 수 있을까요?" },
      { text: "the reference deck", role: 'action', ko: "참고 자료를" },
      { text: "whenever convenient", role: 'when', ko: "편하실 때" }
    ],
    roleplayPrompt: "Need reference slides?",
    roleplayKo: "혹시 관련 참고 자료를 보내 주실 수 있나요?",
    blankIdx: 1,
    distractors: ["were still on mute", "for any inconvenience", "be flexible here"]
  },
  {
    id: 'sbu-11', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "내부 확인이 끝나면 바로 업데이트드리겠습니다.",
    chunks: [
      { text: "I will keep you posted", role: 'core', ko: "계속 공유드리겠습니다" },
      { text: "as soon as we finish", role: 'when', ko: "우리가 마치는 즉시" },
      { text: "our internal review", role: 'action', ko: "내부 검토를" }
    ],
    roleplayPrompt: "When will I hear back?",
    roleplayKo: "내부 확인이 끝나면 바로 업데이트드리겠습니다.",
    blankIdx: 1,
    distractors: ["this requested feature", "the cracks on our side", "this early on"]
  },
  {
    id: 'sbu-12', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "현재 담당자가 휴가 중이라 제가 대신 답변드립니다.",
    chunks: [
      { text: "I am replying on behalf", role: 'core', ko: "대신 답변드립니다" },
      { text: "of our team manager", role: 'where', ko: "팀 매니저를 대신해" },
      { text: "while she is away", role: 'when', ko: "자리 비우신 동안" }
    ],
    roleplayPrompt: "Covering for a colleague?",
    roleplayKo: "현재 담당자가 휴가 중이라 제가 대신 답변드립니다.",
    blankIdx: 1,
    distractors: ["two pending items", "teaming up with Jihun", "whether this includes"]
  },
  {
    id: 'sbu-13', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "제목란을 보시고 바로 내용 파악하실 수 있게 정리했습니다.",
    chunks: [
      { text: "I summarized the key points", role: 'core', ko: "핵심 내용을 요약했습니다" },
      { text: "at the top of this note", role: 'where', ko: "이 글 상단에" },
      { text: "to save your time", role: 'why', ko: "시간을 아껴 드리고자" }
    ],
    roleplayPrompt: "How do you keep emails concise?",
    roleplayKo: "제목란을 보시고 바로 내용 파악하실 수 있게 정리했습니다.",
    blankIdx: 1,
    distractors: ["we will move forward", "we prepared a backup", "the cracks on our side"]
  },
  {
    id: 'sbu-14', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "승인해 주셔서 감사합니다, 바로 진행하겠습니다.",
    chunks: [
      { text: "Thank you for approving", role: 'core', ko: "승인해 주셔서 감사합니다" },
      { text: "we will move forward", role: 'action', ko: "바로 진행하겠습니다" },
      { text: "starting this afternoon", role: 'when', ko: "오늘 오후부터" }
    ],
    roleplayPrompt: "Ready to proceed?",
    roleplayKo: "승인해 주셔서 감사합니다, 바로 진행하겠습니다.",
    blankIdx: 1,
    distractors: ["we avoided a bigger", "let’s get started", "any concerns or questions"]
  },
  {
    id: 'sbu-15', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "죄송하지만 첨부 파일이 누락된 것 같습니다.",
    chunks: [
      { text: "It looks like the file", role: 'core', ko: "파일이 ~인 것 같습니다" },
      { text: "was not attached", role: 'action', ko: "첨부되지 않았습니다" },
      { text: "to your previous message", role: 'where', ko: "이전 메일에" }
    ],
    roleplayPrompt: "Missing an attachment?",
    roleplayKo: "죄송하지만 첨부 파일이 누락된 것 같습니다.",
    blankIdx: 1,
    distractors: ["operating costs slightly", "for just a second", "after we review"]
  },
  {
    id: 'sbu-16', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "번거로우시겠지만 청구서 사본 한 부만 다시 보내 주세요.",
    chunks: [
      { text: "Could you resend", role: 'core', ko: "다시 보내 주실래요?" },
      { text: "a copy of the invoice", role: 'action', ko: "청구서 사본을" },
      { text: "for our finance team", role: 'why', ko: "재무팀 전달용으로" }
    ],
    roleplayPrompt: "Need the invoice again?",
    roleplayKo: "번거로우시겠지만 청구서 사본 한 부만 다시 보내 주세요.",
    blankIdx: 1,
    distractors: ["is roughly eighty percent", "well in advance", "the root cause now"]
  },
  {
    id: 'sbu-17', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "중요한 안건이니 우선적으로 검토 부탁드립니다.",
    chunks: [
      { text: "We would appreciate", role: 'core', ko: "감사하겠습니다" },
      { text: "your urgent attention", role: 'action', ko: "긴급한 검토를" },
      { text: "on this matter", role: 'where', ko: "이 사안에 대해" }
    ],
    roleplayPrompt: "Is this urgent?",
    roleplayKo: "중요한 안건이니 우선적으로 검토 부탁드립니다.",
    blankIdx: 1,
    distractors: ["the unit price slightly", "we are on the same page", "open time slots"]
  },
  {
    id: 'sbu-18', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "최종 확정된 일정을 캘린더 초대로 발송하겠습니다.",
    chunks: [
      { text: "I will send out", role: 'core', ko: "발송하겠습니다" },
      { text: "a calendar invite", role: 'action', ko: "캘린더 초대를" },
      { text: "once we lock the time", role: 'when', ko: "시간이 확정되는 대로" }
    ],
    roleplayPrompt: "How will we confirm the slot?",
    roleplayKo: "최종 확정된 일정을 캘린더 초대로 발송하겠습니다.",
    blankIdx: 1,
    distractors: ["after we review", "we are updating", "for just a second"]
  },
  {
    id: 'sbu-19', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "그 부분에 대해서는 별도 메일로 자세히 안내드리겠습니다.",
    chunks: [
      { text: "I will send a separate note", role: 'core', ko: "별도 메일을 드리겠습니다" },
      { text: "with full details", role: 'action', ko: "상세 내용과 함께" },
      { text: "later this afternoon", role: 'when', ko: "오늘 오후 늦게" }
    ],
    roleplayPrompt: "Will you share details separately?",
    roleplayKo: "그 부분에 대해서는 별도 메일로 자세히 안내드리겠습니다.",
    blankIdx: 1,
    distractors: ["without your support", "for making the time", "I archived old drafts"]
  },
  {
    id: 'sbu-20', level: 'business', unit: "비즈니스 · 이메일·요청",
    ko: "협조해 주셔서 늘 깊이 감사드립니다.",
    chunks: [
      { text: "We truly appreciate", role: 'core', ko: "진심으로 감사드립니다" },
      { text: "your continued support", role: 'action', ko: "지속적인 협조에" },
      { text: "on this partnership", role: 'where', ko: "이번 파트너십에 대해" }
    ],
    roleplayPrompt: "How do you close a client email?",
    roleplayKo: "협조해 주셔서 늘 깊이 감사드립니다.",
    blankIdx: 1,
    distractors: ["favorably for a long-term", "the root cause now", "in this bar chart"]
  },
  {
    id: 'sbu-21', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "다들 오셨으니 이제 회의를 시작하겠습니다.",
    chunks: [
      { text: "Since everyone is here", role: 'when', ko: "모두 오셨으니" },
      { text: "let’s get started", role: 'core', ko: "시작하겠습니다" },
      { text: "with today’s agenda", role: 'where', ko: "오늘 안건으로" }
    ],
    roleplayPrompt: "Shall we start the meeting?",
    roleplayKo: "다들 오셨으니 이제 회의를 시작하겠습니다.",
    blankIdx: 1,
    distractors: ["for a quick sync", "edit access", "the updated numbers"]
  },
  {
    id: 'sbu-22', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "제 화면 잘 보이시나요?",
    chunks: [
      { text: "Can everyone see", role: 'core', ko: "모두 잘 보이시나요?" },
      { text: "my shared screen", role: 'action', ko: "제가 공유한 화면이" },
      { text: "clearly right now", role: 'when', ko: "지금 선명하게" }
    ],
    roleplayPrompt: "Starting a video call?",
    roleplayKo: "제 화면 잘 보이시나요?",
    blankIdx: 1,
    distractors: ["between ten and noon", "any concerns or questions", "at the moment"]
  },
  {
    id: 'sbu-23', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "잠시 음소거가 되어 있어서 말씀이 안 들렸어요.",
    chunks: [
      { text: "Sorry, I think you", role: 'core', ko: "죄송하지만" },
      { text: "were still on mute", role: 'action', ko: "음소거 상태셨어요" },
      { text: "could you repeat that", role: 'why', ko: "다시 말씀해 주시겠어요?" }
    ],
    roleplayPrompt: "Unable to hear a speaker?",
    roleplayKo: "잠시 음소거가 되어 있어서 말씀이 안 들렸어요.",
    blankIdx: 1,
    distractors: ["at the moment", "to the next slide", "to reach out anytime"]
  },
  {
    id: 'sbu-24', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "오늘 회의의 핵심 목표는 우선순위를 정하는 것입니다.",
    chunks: [
      { text: "Our main goal today", role: 'core', ko: "오늘 핵심 목표는" },
      { text: "is to align", role: 'action', ko: "의견을 맞추는 것입니다" },
      { text: "on Q2 priorities", role: 'where', ko: "2분기 우선순위에 대해" }
    ],
    roleplayPrompt: "What is the meeting objective?",
    roleplayKo: "오늘 회의의 핵심 목표는 우선순위를 정하는 것입니다.",
    blankIdx: 1,
    distractors: ["we could move this up", "we will catch up", "sorry for the confusion"]
  },
  {
    id: 'sbu-25', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "잠깐 덧붙여 말씀드려도 될까요?",
    chunks: [
      { text: "If I may jump in", role: 'when', ko: "잠시 끼어들자면" },
      { text: "for just a second", role: 'when', ko: "잠깐만" },
      { text: "I agree with that point", role: 'core', ko: "그 의견에 동의합니다" }
    ],
    roleplayPrompt: "Adding a quick thought?",
    roleplayKo: "잠깐 덧붙여 말씀드려도 될까요?",
    blankIdx: 1,
    distractors: ["my shared screen", "so I need to reschedule", "thank you for your patience"]
  },
  {
    id: 'sbu-26', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "그 부분은 일단 다음 주로 미루고 계속 진행하죠.",
    chunks: [
      { text: "Let’s table that topic", role: 'core', ko: "그 안건은 일단 보류하고" },
      { text: "for next week’s call", role: 'when', ko: "다음 주 회의까지" },
      { text: "and move to item two", role: 'action', ko: "2번 안건으로 넘어가죠" }
    ],
    roleplayPrompt: "Running short on time?",
    roleplayKo: "그 부분은 일단 다음 주로 미루고 계속 진행하죠.",
    blankIdx: 1,
    distractors: ["our initial forecast", "so let’s wrap up", "the unit price slightly"]
  },
  {
    id: 'sbu-27', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "방금 말씀하신 내용을 제가 맞게 이해했는지 확인하겠습니다.",
    chunks: [
      { text: "Just to make sure", role: 'core', ko: "확인 차원에서" },
      { text: "we are on the same page", role: 'action', ko: "같은 이해인지 볼게요" },
      { text: "we ship on Monday", role: 'when', ko: "월요일 출시가 맞나요?" }
    ],
    roleplayPrompt: "Confirming alignment?",
    roleplayKo: "방금 말씀하신 내용을 제가 맞게 이해했는지 확인하겠습니다.",
    blankIdx: 1,
    distractors: ["at the moment", "be flexible here", "so I need to reschedule"]
  },
  {
    id: 'sbu-28', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "시간이 거의 다 돼서 핵심만 정리하고 마치겠습니다.",
    chunks: [
      { text: "We are running short", role: 'core', ko: "시간이 부족하네요" },
      { text: "so let’s wrap up", role: 'action', ko: "마무리하겠습니다" },
      { text: "with the action items", role: 'where', ko: "액션 아이템과 함께" }
    ],
    roleplayPrompt: "Wrapping up the meeting?",
    roleplayKo: "시간이 거의 다 돼서 핵심만 정리하고 마치겠습니다.",
    blankIdx: 1,
    distractors: ["that is nine AM", "we refined the layout", "in this bar chart"]
  },
  {
    id: 'sbu-29', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "회의 끝나고 바로 요약본과 할 일을 공유하겠습니다.",
    chunks: [
      { text: "I will share the notes", role: 'core', ko: "회의록을 공유하겠습니다" },
      { text: "and clear next steps", role: 'action', ko: "명확한 다음 단계를" },
      { text: "right after this call", role: 'when', ko: "이 통화 직후에" }
    ],
    roleplayPrompt: "Who takes meeting notes?",
    roleplayKo: "회의 끝나고 바로 요약본과 할 일을 공유하겠습니다.",
    blankIdx: 1,
    distractors: ["agree on the direction", "our department head", "well in advance"]
  },
  {
    id: 'sbu-30', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "개인적으로는 단계별로 출시하는 게 더 안전해 보입니다.",
    chunks: [
      { text: "From my perspective", role: 'core', ko: "제 관점에서는" },
      { text: "a phased rollout", role: 'action', ko: "단계적 출시가" },
      { text: "looks much safer", role: 'action', ko: "훨씬 안전해 보입니다" }
    ],
    roleplayPrompt: "Sharing an opinion?",
    roleplayKo: "개인적으로는 단계별로 출시하는 게 더 안전해 보입니다.",
    blankIdx: 1,
    distractors: ["tomorrow’s meeting", "a fair middle ground", "a copy of the invoice"]
  },
  {
    id: 'sbu-31', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "데이터상으로 보면 그 가설이 꽤 설득력이 있습니다.",
    chunks: [
      { text: "Looking at the data", role: 'when', ko: "데이터를 보면" },
      { text: "that approach makes", role: 'core', ko: "그 접근법은" },
      { text: "a lot of sense", role: 'action', ko: "매우 타당합니다" }
    ],
    roleplayPrompt: "Supporting with data?",
    roleplayKo: "데이터상으로 보면 그 가설이 꽤 설득력이 있습니다.",
    blankIdx: 1,
    distractors: ["on net thirty", "of our team manager", "to reach out anytime"]
  },
  {
    id: 'sbu-32', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "좋은 지적 감사합니다, 리스크도 함께 검토하겠습니다.",
    chunks: [
      { text: "That is a fair point", role: 'core', ko: "타당한 지적입니다" },
      { text: "we will factor in", role: 'action', ko: "함께 반영하겠습니다" },
      { text: "that risk in the plan", role: 'where', ko: "그 리스크를 계획에" }
    ],
    roleplayPrompt: "Handling feedback in a meeting?",
    roleplayKo: "좋은 지적 감사합니다, 리스크도 함께 검토하겠습니다.",
    blankIdx: 1,
    distractors: ["as soon as we finish", "in close touch", "a copy of the invoice"]
  },
  {
    id: 'sbu-33', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "실무팀의 의견도 먼저 들어 보고 싶습니다.",
    chunks: [
      { text: "I would love to hear", role: 'core', ko: "듣고 싶습니다" },
      { text: "the engineering team’s", role: 'where', ko: "개발팀의" },
      { text: "thoughts on this timeline", role: 'action', ko: "이 일정에 대한 생각을" }
    ],
    roleplayPrompt: "Inviting another team's input?",
    roleplayKo: "실무팀의 의견도 먼저 들어 보고 싶습니다.",
    blankIdx: 1,
    distractors: ["to the next slide", "I am Minsu Kim", "in this bar chart"]
  },
  {
    id: 'sbu-34', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "다른 의견이나 우려 사항 있으신 분 계신가요?",
    chunks: [
      { text: "Does anyone else have", role: 'core', ko: "다른 분 중 있으신가요?" },
      { text: "any concerns or questions", role: 'action', ko: "우려나 질문이" },
      { text: "before we decide", role: 'when', ko: "결정하기 전에" }
    ],
    roleplayPrompt: "Checking for objections?",
    roleplayKo: "다른 의견이나 우려 사항 있으신 분 계신가요?",
    blankIdx: 1,
    distractors: ["as soon as we finish", "favorably for a long-term", "the raw data breakdown"]
  },
  {
    id: 'sbu-35', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "방금 논의한 대로 담당자를 지정하겠습니다.",
    chunks: [
      { text: "As we just discussed", role: 'when', ko: "방금 논의한 대로" },
      { text: "let’s assign an owner", role: 'core', ko: "담당자를 지정합시다" },
      { text: "for each deliverable", role: 'where', ko: "각 산출물마다" }
    ],
    roleplayPrompt: "Assigning ownership?",
    roleplayKo: "방금 논의한 대로 담당자를 지정하겠습니다.",
    blankIdx: 1,
    distractors: ["for next week’s call", "we refined the layout", "to normal operation"]
  },
  {
    id: 'sbu-36', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "좀 더 구체적인 예시를 들어 주실 수 있을까요?",
    chunks: [
      { text: "Could you walk us through", role: 'core', ko: "설명해 주실 수 있을까요?" },
      { text: "a concrete example", role: 'action', ko: "구체적인 예시를" },
      { text: "of how that works", role: 'why', ko: "어떻게 작동하는지" }
    ],
    roleplayPrompt: "Asking for clarification?",
    roleplayKo: "좀 더 구체적인 예시를 들어 주실 수 있을까요?",
    blankIdx: 1,
    distractors: ["is roughly eighty percent", "on net thirty", "for your prompt reply"]
  },
  {
    id: 'sbu-37', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "큰 틀의 방향성은 이미 합의된 것 같습니다.",
    chunks: [
      { text: "It sounds like we", role: 'core', ko: "우리 모두가 ~인 것 같네요" },
      { text: "agree on the direction", role: 'action', ko: "방향성에 합의한" },
      { text: "and just need details", role: 'action', ko: "세부사항만 남았네요" }
    ],
    roleplayPrompt: "Recognizing consensus?",
    roleplayKo: "큰 틀의 방향성은 이미 합의된 것 같습니다.",
    blankIdx: 1,
    distractors: ["in the Slack channel", "the reference deck", "we prepared a backup"]
  },
  {
    id: 'sbu-38', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "다음 주 월요일에 진행 상황 다시 점검하겠습니다.",
    chunks: [
      { text: "Let’s reconnect", role: 'core', ko: "다시 만나 확인합시다" },
      { text: "next Monday morning", role: 'when', ko: "다음 주 월요일 오전에" },
      { text: "to track our progress", role: 'why', ko: "진행 상황을 점검하기 위해" }
    ],
    roleplayPrompt: "Scheduling a check-in?",
    roleplayKo: "다음 주 월요일에 진행 상황 다시 점검하겠습니다.",
    blankIdx: 1,
    distractors: ["is to align", "for making the time", "the unit price slightly"]
  },
  {
    id: 'sbu-39', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "이 건은 두 팀이 따로 논의하는 게 더 효율적이겠어요.",
    chunks: [
      { text: "Let’s take this offline", role: 'core', ko: "이건 따로 논의합시다" },
      { text: "between our two teams", role: 'where', ko: "우리 두 팀끼리" },
      { text: "after the main meeting", role: 'when', ko: "본 회의 후에" }
    ],
    roleplayPrompt: "Moving a side topic offline?",
    roleplayKo: "이 건은 두 팀이 따로 논의하는 게 더 효율적이겠어요.",
    blankIdx: 1,
    distractors: ["be flexible here", "to normal operation", "this early on"]
  },
  {
    id: 'sbu-40', level: 'business', unit: "비즈니스 · 회의·진행",
    ko: "바쁘신 와중에도 참석해 주셔서 모두 감사합니다.",
    chunks: [
      { text: "Thank you everyone", role: 'core', ko: "모두 감사드립니다" },
      { text: "for making the time", role: 'why', ko: "시간 내 주셔서" },
      { text: "to join this session", role: 'where', ko: "이 회의에 참석해 주셔서" }
    ],
    roleplayPrompt: "Thanking attendees?",
    roleplayKo: "바쁘신 와중에도 참석해 주셔서 모두 감사합니다.",
    blankIdx: 1,
    distractors: ["let’s assign an owner", "and book the room", "the cracks on our side"]
  },
  {
    id: 'sbu-41', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "이번 주 목요일 오후 2시는 어떠세요?",
    chunks: [
      { text: "Would Thursday afternoon", role: 'when', ko: "목요일 오후" },
      { text: "at two o’clock", role: 'when', ko: "2시는" },
      { text: "work on your end", role: 'core', ko: "괜찮으실까요?" }
    ],
    roleplayPrompt: "Proposing a meeting time?",
    roleplayKo: "이번 주 목요일 오후 2시는 어떠세요?",
    blankIdx: 1,
    distractors: ["in the Slack channel", "wrapping up the launch", "for making the time"]
  },
  {
    id: 'sbu-42', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "죄송하지만 그때는 선약이 있습니다.",
    chunks: [
      { text: "Unfortunately, I already", role: 'core', ko: "죄송하지만 저는 이미" },
      { text: "have a conflict then", role: 'action', ko: "그 시간에 선약이 있습니다" },
      { text: "could we try Friday", role: 'when', ko: "금요일은 어떠세요?" }
    ],
    roleplayPrompt: "Declining a time politely?",
    roleplayKo: "죄송하지만 그때는 선약이 있습니다.",
    blankIdx: 1,
    distractors: ["for making the time", "we will catch up", "for our entire team"]
  },
  {
    id: 'sbu-43', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "가능하신 시간대 두세 개만 알려 주시면 맞출게요.",
    chunks: [
      { text: "Please share a few", role: 'core', ko: "몇 가지만 알려 주세요" },
      { text: "open time slots", role: 'action', ko: "가능하신 시간대를" },
      { text: "and I will adjust", role: 'why', ko: "제가 맞추겠습니다" }
    ],
    roleplayPrompt: "Asking for availability?",
    roleplayKo: "가능하신 시간대 두세 개만 알려 주시면 맞출게요.",
    blankIdx: 1,
    distractors: ["the updated numbers", "well in advance", "comfortably within"]
  },
  {
    id: 'sbu-44', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "미팅을 하루만 앞당길 수 있을까요?",
    chunks: [
      { text: "Is there any chance", role: 'core', ko: "가능성이 있을까요?" },
      { text: "we could move this up", role: 'action', ko: "이걸 앞당길" },
      { text: "by one day", role: 'when', ko: "하루만" }
    ],
    roleplayPrompt: "Moving a meeting earlier?",
    roleplayKo: "미팅을 하루만 앞당길 수 있을까요?",
    blankIdx: 1,
    distractors: ["are now live", "teaming up with Jihun", "by twelve percent"]
  },
  {
    id: 'sbu-45', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "내일 미팅을 30분만 늦춰야 할 것 같습니다.",
    chunks: [
      { text: "I need to push back", role: 'core', ko: "미뤄야 할 것 같습니다" },
      { text: "tomorrow’s meeting", role: 'action', ko: "내일 미팅을" },
      { text: "by thirty minutes", role: 'when', ko: "30분만" }
    ],
    roleplayPrompt: "Pushing back a meeting?",
    roleplayKo: "내일 미팅을 30분만 늦춰야 할 것 같습니다.",
    blankIdx: 1,
    distractors: ["between ten and noon", "would be ideal", "in the Slack channel"]
  },
  {
    id: 'sbu-46', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "오전 10시부터 12시 사이는 비어 있습니다.",
    chunks: [
      { text: "I am completely open", role: 'core', ko: "완전히 비어 있습니다" },
      { text: "between ten and noon", role: 'when', ko: "10시에서 정오 사이는" },
      { text: "this Wednesday", role: 'when', ko: "이번 주 수요일에" }
    ],
    roleplayPrompt: "Sharing open hours?",
    roleplayKo: "오전 10시부터 12시 사이는 비어 있습니다.",
    blankIdx: 1,
    distractors: ["have a relaxing evening", "without your support", "would be ideal"]
  },
  {
    id: 'sbu-47', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "한국 시간 기준으로 다시 확인 부탁드립니다.",
    chunks: [
      { text: "Just to confirm", role: 'core', ko: "확인 차원에서" },
      { text: "that is nine AM", role: 'when', ko: "오전 9시가 맞나요?" },
      { text: "Korean Standard Time", role: 'where', ko: "한국 표준시 기준" }
    ],
    roleplayPrompt: "Clarifying time zones?",
    roleplayKo: "한국 시간 기준으로 다시 확인 부탁드립니다.",
    blankIdx: 1,
    distractors: ["an unexpected technical bug", "the engineering team’s", "our project lead"]
  },
  {
    id: 'sbu-48', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "일정이 변경되는 대로 미리 알려 드리겠습니다.",
    chunks: [
      { text: "I will notify you", role: 'core', ko: "미리 알려 드리겠습니다" },
      { text: "well in advance", role: 'when', ko: "충분히 미리" },
      { text: "if anything shifts", role: 'why', ko: "변동 사항이 생기면" }
    ],
    roleplayPrompt: "Promising early notice?",
    roleplayKo: "일정이 변경되는 대로 미리 알려 드리겠습니다.",
    blankIdx: 1,
    distractors: ["directly on chat", "your urgent attention", "for a quick phone call"]
  },
  {
    id: 'sbu-49', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "짧게 15분 정도 싱크 미팅 가능하실까요?",
    chunks: [
      { text: "Do you have time", role: 'core', ko: "시간 되실까요?" },
      { text: "for a quick sync", role: 'action', ko: "짧은 싱크 미팅을 위한" },
      { text: "sometime this afternoon", role: 'when', ko: "오늘 오후 중 언제" }
    ],
    roleplayPrompt: "Requesting a short sync?",
    roleplayKo: "짧게 15분 정도 싱크 미팅 가능하실까요?",
    blankIdx: 1,
    distractors: ["operating costs slightly", "between ten and noon", "favorably for a long-term"]
  },
  {
    id: 'sbu-50', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "그 날짜는 확정해서 진행하면 되겠습니다.",
    chunks: [
      { text: "That date works well", role: 'core', ko: "그 날짜 아주 좋습니다" },
      { text: "for our entire team", role: 'where', ko: "우리 팀 전체에게" },
      { text: "let’s lock it in", role: 'action', ko: "확정하도록 하죠" }
    ],
    roleplayPrompt: "Confirming a date?",
    roleplayKo: "그 날짜는 확정해서 진행하면 되겠습니다.",
    blankIdx: 1,
    distractors: ["thank you so much", "of our team manager", "well in advance"]
  },
  {
    id: 'sbu-51', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "다음 달 초에 출장 일정이 잡혀 있습니다.",
    chunks: [
      { text: "I will be traveling", role: 'core', ko: "출장 중일 예정입니다" },
      { text: "for a client visit", role: 'why', ko: "고객사 방문차" },
      { text: "early next month", role: 'when', ko: "다음 달 초에" }
    ],
    roleplayPrompt: "Sharing travel dates?",
    roleplayKo: "다음 달 초에 출장 일정이 잡혀 있습니다.",
    blankIdx: 1,
    distractors: ["is a bit challenging", "let’s just tighten", "we will catch up"]
  },
  {
    id: 'sbu-52', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "점심시간 직후에 뵙는 게 가장 좋을 것 같습니다.",
    chunks: [
      { text: "Right after lunch", role: 'when', ko: "점심 직후가" },
      { text: "would be ideal", role: 'core', ko: "가장 이상적이겠습니다" },
      { text: "if you are free", role: 'when', ko: "시간이 되신다면" }
    ],
    roleplayPrompt: "Suggesting right after lunch?",
    roleplayKo: "점심시간 직후에 뵙는 게 가장 좋을 것 같습니다.",
    blankIdx: 1,
    distractors: ["we will catch up", "the requested report", "the cracks on our side"]
  },
  {
    id: 'sbu-53', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "회의실 예약은 제가 미리 잡아 두겠습니다.",
    chunks: [
      { text: "I will go ahead", role: 'core', ko: "제가 미리 해 두겠습니다" },
      { text: "and book the room", role: 'action', ko: "회의실 예약을" },
      { text: "for one full hour", role: 'when', ko: "한 시간 꽉 채워서" }
    ],
    roleplayPrompt: "Booking a meeting room?",
    roleplayKo: "회의실 예약은 제가 미리 잡아 두겠습니다.",
    blankIdx: 1,
    distractors: ["the cracks on our side", "our initial forecast", "our department head"]
  },
  {
    id: 'sbu-54', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "오늘 오후에 갑자기 급한 건이 생겨 일정 조정이 필요합니다.",
    chunks: [
      { text: "An urgent issue came up", role: 'why', ko: "급한 이슈가 생겨서" },
      { text: "so I need to reschedule", role: 'core', ko: "일정을 조정해야 합니다" },
      { text: "our three o’clock call", role: 'when', ko: "3시 통화를" }
    ],
    roleplayPrompt: "Rescheduling due to urgency?",
    roleplayKo: "오늘 오후에 갑자기 급한 건이 생겨 일정 조정이 필요합니다.",
    blankIdx: 1,
    distractors: ["by twelve percent", "a calendar invite", "is live right now"]
  },
  {
    id: 'sbu-55', level: 'business', unit: "비즈니스 · 일정 조율",
    ko: "다음 주 화요일 10시로 일정 변경하겠습니다.",
    chunks: [
      { text: "I have updated", role: 'core', ko: "변경 완료했습니다" },
      { text: "the meeting invite", role: 'action', ko: "미팅 초대를" },
      { text: "to next Tuesday at ten", role: 'when', ko: "다음 주 화요일 10시로" }
    ],
    roleplayPrompt: "Confirming updated invite?",
    roleplayKo: "다음 주 화요일 10시로 일정 변경하겠습니다.",
    blankIdx: 1,
    distractors: ["of your latest email", "at the top of this note", "our department head"]
  },
  {
    id: 'sbu-56', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "이번 주 진행 상황은 계획대로 순조롭게 진행 중입니다.",
    chunks: [
      { text: "Everything is currently", role: 'core', ko: "현재 모든 것이" },
      { text: "right on track", role: 'action', ko: "계획대로 순조롭습니다" },
      { text: "for next week’s launch", role: 'when', ko: "다음 주 출시를 향해" }
    ],
    roleplayPrompt: "Project status update?",
    roleplayKo: "이번 주 진행 상황은 계획대로 순조롭게 진행 중입니다.",
    blankIdx: 1,
    distractors: ["at the top of this note", "the raw data breakdown", "this requested feature"]
  },
  {
    id: 'sbu-57', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "전반적으로 매출이 지난 분기 대비 12% 상승했습니다.",
    chunks: [
      { text: "Overall revenue grew", role: 'core', ko: "전체 매출이 성장했습니다" },
      { text: "by twelve percent", role: 'action', ko: "12%만큼" },
      { text: "compared to last quarter", role: 'when', ko: "지난 분기 대비" }
    ],
    roleplayPrompt: "Sharing quarterly growth?",
    roleplayKo: "전반적으로 매출이 지난 분기 대비 12% 상승했습니다.",
    blankIdx: 1,
    distractors: ["a calendar invite", "were still on mute", "the raw data breakdown"]
  },
  {
    id: 'sbu-58', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "다음 슬라이드로 넘어가서 주요 수치를 보겠습니다.",
    chunks: [
      { text: "Let’s move on", role: 'core', ko: "다음으로 넘어가겠습니다" },
      { text: "to the next slide", role: 'where', ko: "다음 슬라이드로" },
      { text: "to review the metrics", role: 'why', ko: "핵심 수치를 보려" }
    ],
    roleplayPrompt: "Transitioning slides?",
    roleplayKo: "다음 슬라이드로 넘어가서 주요 수치를 보겠습니다.",
    blankIdx: 1,
    distractors: ["we will factor in", "operating costs slightly", "on net thirty"]
  },
  {
    id: 'sbu-59', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "여기 보시는 그래프가 최근 사용자 추이를 보여 줍니다.",
    chunks: [
      { text: "As you can see", role: 'core', ko: "보시는 바와 같이" },
      { text: "in this bar chart", role: 'where', ko: "이 막대그래프에서" },
      { text: "user growth is steady", role: 'action', ko: "성장이 꾸준합니다" }
    ],
    roleplayPrompt: "Explaining a chart?",
    roleplayKo: "여기 보시는 그래프가 최근 사용자 추이를 보여 줍니다.",
    blankIdx: 1,
    distractors: ["once legal completes", "a copy of the invoice", "operating costs slightly"]
  },
  {
    id: 'sbu-60', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "현재 가장 큰 병목 구간은 외부 검수 단계입니다.",
    chunks: [
      { text: "Our biggest bottleneck", role: 'core', ko: "가장 큰 병목은" },
      { text: "at the moment", role: 'when', ko: "현재 시점에서" },
      { text: "is external approval", role: 'action', ko: "외부 승인 단계입니다" }
    ],
    roleplayPrompt: "Identifying a blocker?",
    roleplayKo: "현재 가장 큰 병목 구간은 외부 검수 단계입니다.",
    blankIdx: 1,
    distractors: ["a fair middle ground", "the cracks on our side", "at the top of this note"]
  },
  {
    id: 'sbu-61', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "결론부터 말씀드리면 일정 준수가 가능합니다.",
    chunks: [
      { text: "To cut to the chase", role: 'core', ko: "결론부터 말하면" },
      { text: "we can still hit", role: 'action', ko: "여전히 맞출 수 있습니다" },
      { text: "the original deadline", role: 'when', ko: "원래 마감일을" }
    ],
    roleplayPrompt: "Giving the bottom line?",
    roleplayKo: "결론부터 말씀드리면 일정 준수가 가능합니다.",
    blankIdx: 1,
    distractors: ["that is nine AM", "the unit price slightly", "your feedback with us"]
  },
  {
    id: 'sbu-62', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "지금부터 세 가지 핵심 전략을 차례대로 설명드리겠습니다.",
    chunks: [
      { text: "I will walk you through", role: 'core', ko: "차례대로 설명하겠습니다" },
      { text: "three key strategies", role: 'action', ko: "세 가지 핵심 전략을" },
      { text: "over the next ten minutes", role: 'when', ko: "앞으로 10분 동안" }
    ],
    roleplayPrompt: "Opening a presentation?",
    roleplayKo: "지금부터 세 가지 핵심 전략을 차례대로 설명드리겠습니다.",
    blankIdx: 1,
    distractors: ["for a quick sync", "our initial forecast", "an unexpected technical bug"]
  },
  {
    id: 'sbu-63', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "초안 작업은 약 80% 완료된 상태입니다.",
    chunks: [
      { text: "The first draft", role: 'core', ko: "1차 초안은" },
      { text: "is roughly eighty percent", role: 'action', ko: "약 80%" },
      { text: "complete as of today", role: 'when', ko: "오늘 기준으로 완료됨" }
    ],
    roleplayPrompt: "Draft completion status?",
    roleplayKo: "초안 작업은 약 80% 완료된 상태입니다.",
    blankIdx: 1,
    distractors: ["the requested report", "we are updating", "we refined the layout"]
  },
  {
    id: 'sbu-64', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "고객 피드백을 반영해 디자인을 일부 수정했습니다.",
    chunks: [
      { text: "Based on user feedback", role: 'why', ko: "사용자 피드백을 바탕으로" },
      { text: "we refined the layout", role: 'core', ko: "레이아웃을 개선했습니다" },
      { text: "for better readability", role: 'why', ko: "더 나은 가독성을 위해" }
    ],
    roleplayPrompt: "Explaining a revision?",
    roleplayKo: "고객 피드백을 반영해 디자인을 일부 수정했습니다.",
    blankIdx: 1,
    distractors: ["my shared screen", "sometime next week", "tomorrow’s meeting"]
  },
  {
    id: 'sbu-65', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "요약하자면 비용은 줄이면서 효율은 높였습니다.",
    chunks: [
      { text: "In short, we reduced", role: 'core', ko: "요약하면 줄였습니다" },
      { text: "operating costs slightly", role: 'action', ko: "운영 비용을 소폭" },
      { text: "while boosting speed", role: 'why', ko: "속도는 높이면서" }
    ],
    roleplayPrompt: "Summarizing results?",
    roleplayKo: "요약하자면 비용은 줄이면서 효율은 높였습니다.",
    blankIdx: 1,
    distractors: ["open and clear", "the cracks on our side", "I am Minsu Kim"]
  },
  {
    id: 'sbu-66', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "이 숫자는 예상치를 꽤 크게 웃도는 결과입니다.",
    chunks: [
      { text: "These numbers exceeded", role: 'core', ko: "이 수치들은 초과했습니다" },
      { text: "our initial forecast", role: 'action', ko: "초기 예상치를" },
      { text: "by a wide margin", role: 'action', ko: "큰 폭으로" }
    ],
    roleplayPrompt: "Beating expectations?",
    roleplayKo: "이 숫자는 예상치를 꽤 크게 웃도는 결과입니다.",
    blankIdx: 1,
    distractors: ["I archived old drafts", "I am Minsu Kim", "by twelve percent"]
  },
  {
    id: 'sbu-67', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "아직 테스트 중인 항목이 두 건 남아 있습니다.",
    chunks: [
      { text: "We still have", role: 'core', ko: "아직 남아 있습니다" },
      { text: "two pending items", role: 'action', ko: "보류 중인 항목 두 건이" },
      { text: "in quality testing", role: 'where', ko: "품질 테스트 단계에" }
    ],
    roleplayPrompt: "Mentioning pending QA?",
    roleplayKo: "아직 테스트 중인 항목이 두 건 남아 있습니다.",
    blankIdx: 1,
    distractors: ["that is nine AM", "your urgent attention", "directly on chat"]
  },
  {
    id: 'sbu-68', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "상세 데이터는 별첨 시트에서 확인하실 수 있습니다.",
    chunks: [
      { text: "You can find", role: 'core', ko: "확인하실 수 있습니다" },
      { text: "the raw data breakdown", role: 'action', ko: "상세 로우 데이터를" },
      { text: "in the appendix sheet", role: 'where', ko: "별첨 시트에서" }
    ],
    roleplayPrompt: "Pointing to appendix?",
    roleplayKo: "상세 데이터는 별첨 시트에서 확인하실 수 있습니다.",
    blankIdx: 1,
    distractors: ["three key strategies", "have a relaxing evening", "let’s just tighten"]
  },
  {
    id: 'sbu-69', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "이 리스크를 줄이기 위해 대안도 준비해 두었습니다.",
    chunks: [
      { text: "To mitigate this risk", role: 'why', ko: "이 리스크를 줄이기 위해" },
      { text: "we prepared a backup", role: 'core', ko: "대안을 준비했습니다" },
      { text: "just in case", role: 'when', ko: "만약을 대비해" }
    ],
    roleplayPrompt: "Presenting a backup plan?",
    roleplayKo: "이 리스크를 줄이기 위해 대안도 준비해 두었습니다.",
    blankIdx: 1,
    distractors: ["our initial forecast", "for next week’s call", "is roughly eighty percent"]
  },
  {
    id: 'sbu-70', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "예산 범위 내에서 충분히 실행 가능한 방안입니다.",
    chunks: [
      { text: "This proposal fits", role: 'core', ko: "이 제안은 맞습니다" },
      { text: "comfortably within", role: 'where', ko: "여유롭게 안에" },
      { text: "our approved budget", role: 'where', ko: "승인된 예산" }
    ],
    roleplayPrompt: "Confirming budget fit?",
    roleplayKo: "예산 범위 내에서 충분히 실행 가능한 방안입니다.",
    blankIdx: 1,
    distractors: ["were still on mute", "directly on chat", "are now live"]
  },
  {
    id: 'sbu-71', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "최종 런칭 전까지 남은 과제는 다음과 같습니다.",
    chunks: [
      { text: "Here are the key tasks", role: 'core', ko: "핵심 과제는 다음과 같습니다" },
      { text: "left to complete", role: 'action', ko: "마무리할" },
      { text: "before our launch date", role: 'when', ko: "출시일 전까지" }
    ],
    roleplayPrompt: "Listing remaining tasks?",
    roleplayKo: "최종 런칭 전까지 남은 과제는 다음과 같습니다.",
    blankIdx: 1,
    distractors: ["are now live", "we will catch up", "right on track"]
  },
  {
    id: 'sbu-72', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "관련 지표는 실시간 대시보드에 연동해 두었습니다.",
    chunks: [
      { text: "All tracking metrics", role: 'core', ko: "모든 추적 지표는" },
      { text: "are now live", role: 'action', ko: "현재 실시간 연동됨" },
      { text: "on our shared dashboard", role: 'where', ko: "공유 대시보드에" }
    ],
    roleplayPrompt: "Sharing dashboard link?",
    roleplayKo: "관련 지표는 실시간 대시보드에 연동해 두었습니다.",
    blankIdx: 1,
    distractors: ["after we review", "was not attached", "your feedback with us"]
  },
  {
    id: 'sbu-73', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "이 부분은 다음 분기 로드맵에 포함시킬 예정입니다.",
    chunks: [
      { text: "We plan to include", role: 'core', ko: "포함시킬 계획입니다" },
      { text: "this requested feature", role: 'action', ko: "요청된 이 기능을" },
      { text: "in next quarter’s roadmap", role: 'when', ko: "다음 분기 로드맵에" }
    ],
    roleplayPrompt: "Roadmap planning?",
    roleplayKo: "이 부분은 다음 분기 로드맵에 포함시킬 예정입니다.",
    blankIdx: 1,
    distractors: ["at the moment", "we are updating", "two pending items"]
  },
  {
    id: 'sbu-74', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "질문 있으시면 마지막에 한꺼번에 받겠습니다.",
    chunks: [
      { text: "Please hold your questions", role: 'core', ko: "질문은 잠시 모아 두시고" },
      { text: "until the very end", role: 'when', ko: "가장 마지막에 해 주세요" },
      { text: "of the presentation", role: 'where', ko: "발표의" }
    ],
    roleplayPrompt: "Managing Q&A?",
    roleplayKo: "질문 있으시면 마지막에 한꺼번에 받겠습니다.",
    blankIdx: 1,
    distractors: ["in this bar chart", "a one-day extension", "the root cause now"]
  },
  {
    id: 'sbu-75', level: 'business', unit: "비즈니스 · 보고·발표",
    ko: "이상으로 발표를 마치겠습니다, 경청해 주셔서 감사합니다.",
    chunks: [
      { text: "That concludes my update", role: 'core', ko: "이상으로 보고를 마칩니다" },
      { text: "thank you so much", role: 'why', ko: "정말 감사합니다" },
      { text: "for your time and focus", role: 'why', ko: "시간 내어 경청해 주셔서" }
    ],
    roleplayPrompt: "Closing a presentation?",
    roleplayKo: "이상으로 발표를 마치겠습니다, 경청해 주셔서 감사합니다.",
    blankIdx: 1,
    distractors: ["the main terms here", "favorably for a long-term", "we will catch up"]
  },
  {
    id: 'sbu-76', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "그 조건은 저희 쪽에서 조금 부담스럽습니다.",
    chunks: [
      { text: "That specific term", role: 'core', ko: "그 특정 조건은" },
      { text: "is a bit challenging", role: 'action', ko: "조금 어렵습니다" },
      { text: "for us right now", role: 'when', ko: "현재 저희 쪽에서" }
    ],
    roleplayPrompt: "Pushing back politely?",
    roleplayKo: "그 조건은 저희 쪽에서 조금 부담스럽습니다.",
    blankIdx: 1,
    distractors: ["the raw data breakdown", "to working closely", "for a quick phone call"]
  },
  {
    id: 'sbu-77', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "양쪽 모두 만족할 만한 중간 지점을 찾아보죠.",
    chunks: [
      { text: "Let’s try to find", role: 'core', ko: "찾아보도록 합시다" },
      { text: "a fair middle ground", role: 'action', ko: "공정한 중간 지점을" },
      { text: "that works for both sides", role: 'why', ko: "양측 모두에게 맞는" }
    ],
    roleplayPrompt: "Seeking compromise?",
    roleplayKo: "양쪽 모두 만족할 만한 중간 지점을 찾아보죠.",
    blankIdx: 1,
    distractors: ["the cracks on our side", "point of contact", "favorably for a long-term"]
  },
  {
    id: 'sbu-78', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "단가를 조금 조정해 주시면 물량을 늘릴 수 있습니다.",
    chunks: [
      { text: "If you can lower", role: 'when', ko: "낮춰 주실 수 있다면" },
      { text: "the unit price slightly", role: 'action', ko: "단가를 조금" },
      { text: "we can increase volume", role: 'core', ko: "물량을 늘릴 수 있습니다" }
    ],
    roleplayPrompt: "Negotiating volume discount?",
    roleplayKo: "단가를 조금 조정해 주시면 물량을 늘릴 수 있습니다.",
    blankIdx: 1,
    distractors: ["for just a second", "until the very end", "teaming up with Jihun"]
  },
  {
    id: 'sbu-79', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "방향성은 아주 좋지만 문구를 조금 더 간결하게 다듬어 주세요.",
    chunks: [
      { text: "The direction looks great", role: 'core', ko: "방향은 아주 좋습니다" },
      { text: "let’s just tighten", role: 'action', ko: "조금만 다듬어 봅시다" },
      { text: "the wording a bit", role: 'action', ko: "문구를 약간" }
    ],
    roleplayPrompt: "Giving constructive feedback?",
    roleplayKo: "방향성은 아주 좋지만 문구를 조금 더 간결하게 다듬어 주세요.",
    blankIdx: 1,
    distractors: ["I am Minsu Kim", "would be ideal", "for our entire team"]
  },
  {
    id: 'sbu-80', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "솔직한 피드백 감사드리며 바로 반영하겠습니다.",
    chunks: [
      { text: "I appreciate your honesty", role: 'core', ko: "솔직한 의견 감사드립니다" },
      { text: "and will update it", role: 'action', ko: "바로 수정하겠습니다" },
      { text: "right away today", role: 'when', ko: "오늘 바로" }
    ],
    roleplayPrompt: "Accepting feedback gracefully?",
    roleplayKo: "솔직한 피드백 감사드리며 바로 반영하겠습니다.",
    blankIdx: 1,
    distractors: ["for a client visit", "we refined the layout", "this early on"]
  },
  {
    id: 'sbu-81', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "우선 이번 범위에만 집중하고 추가 건은 2차에 진행하죠.",
    chunks: [
      { text: "Let’s focus on", role: 'core', ko: "집중합시다" },
      { text: "the current scope first", role: 'where', ko: "현재 범위에 먼저" },
      { text: "and save extras for phase two", role: 'when', ko: "추가는 2차로 남깁시다" }
    ],
    roleplayPrompt: "Managing scope creep?",
    roleplayKo: "우선 이번 범위에만 집중하고 추가 건은 2차에 진행하죠.",
    blankIdx: 1,
    distractors: ["teaming up with Jihun", "for a quick sync", "at two o’clock"]
  },
  {
    id: 'sbu-82', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "최종 계약서 검토가 끝나야 사인할 수 있습니다.",
    chunks: [
      { text: "We can sign off", role: 'core', ko: "최종 서명할 수 있습니다" },
      { text: "once legal completes", role: 'when', ko: "법무팀이 완료하면" },
      { text: "the contract review", role: 'action', ko: "계약서 검토를" }
    ],
    roleplayPrompt: "Pending legal review?",
    roleplayKo: "최종 계약서 검토가 끝나야 사인할 수 있습니다.",
    blankIdx: 1,
    distractors: ["open time slots", "of your latest email", "left to complete"]
  },
  {
    id: 'sbu-83', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "이번 건은 특별히 저희 쪽에서 양보하겠습니다.",
    chunks: [
      { text: "We are willing to", role: 'core', ko: "기꺼이 ~하겠습니다" },
      { text: "be flexible here", role: 'action', ko: "여기서 유연하게 대처" },
      { text: "as a goodwill gesture", role: 'why', ko: "호의의 표시로" }
    ],
    roleplayPrompt: "Making a concession?",
    roleplayKo: "이번 건은 특별히 저희 쪽에서 양보하겠습니다.",
    blankIdx: 1,
    distractors: ["our project lead", "let’s get started", "once legal completes"]
  },
  {
    id: 'sbu-84', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "정확한 견적서를 받아 본 뒤 최종 결정하겠습니다.",
    chunks: [
      { text: "We will decide", role: 'core', ko: "결정하겠습니다" },
      { text: "after we review", role: 'when', ko: "검토한 이후에" },
      { text: "your formal quote", role: 'action', ko: "공식 견적서를" }
    ],
    roleplayPrompt: "Waiting for a quote?",
    roleplayKo: "정확한 견적서를 받아 본 뒤 최종 결정하겠습니다.",
    blankIdx: 1,
    distractors: ["I archived old drafts", "the raw data breakdown", "would be ideal"]
  },
  {
    id: 'sbu-85', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "추가 비용이 발생하는지 먼저 확인하고 싶습니다.",
    chunks: [
      { text: "I want to clarify", role: 'core', ko: "명확히 하고 싶습니다" },
      { text: "whether this includes", role: 'action', ko: "여기에 포함되는지" },
      { text: "any extra fees", role: 'action', ko: "추가 비용이" }
    ],
    roleplayPrompt: "Checking hidden costs?",
    roleplayKo: "추가 비용이 발생하는지 먼저 확인하고 싶습니다.",
    blankIdx: 1,
    distractors: ["sometime next week", "sorry for the confusion", "so let’s wrap up"]
  },
  {
    id: 'sbu-86', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "장기적인 파트너십 관점에서 긍정적으로 검토 중입니다.",
    chunks: [
      { text: "We are looking at this", role: 'core', ko: "이것을 보고 있습니다" },
      { text: "favorably for a long-term", role: 'why', ko: "장기적인" },
      { text: "strategic partnership", role: 'where', ko: "전략적 파트너십으로" }
    ],
    roleplayPrompt: "Expressing long-term interest?",
    roleplayKo: "장기적인 파트너십 관점에서 긍정적으로 검토 중입니다.",
    blankIdx: 1,
    distractors: ["that approach makes", "and will update it", "on my previous email"]
  },
  {
    id: 'sbu-87', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "그 제안은 팀 리더와 상의한 뒤 답변드리겠습니다.",
    chunks: [
      { text: "Let me run this by", role: 'core', ko: "상의해 보겠습니다" },
      { text: "our department head", role: 'where', ko: "부서장님과" },
      { text: "and get back to you", role: 'when', ko: "그리고 회신드리겠습니다" }
    ],
    roleplayPrompt: "Checking with manager?",
    roleplayKo: "그 제안은 팀 리더와 상의한 뒤 답변드리겠습니다.",
    blankIdx: 1,
    distractors: ["would be ideal", "point of contact", "whether this includes"]
  },
  {
    id: 'sbu-88', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "지급 조건을 30일로 맞출 수 있을까요?",
    chunks: [
      { text: "Could we align", role: 'core', ko: "맞출 수 있을까요?" },
      { text: "on net thirty", role: 'action', ko: "결제 조건 30일로" },
      { text: "for payment terms", role: 'where', ko: "대금 지급에 대해" }
    ],
    roleplayPrompt: "Negotiating payment terms?",
    roleplayKo: "지급 조건을 30일로 맞출 수 있을까요?",
    blankIdx: 1,
    distractors: ["is a bit challenging", "we can still hit", "three key strategies"]
  },
  {
    id: 'sbu-89', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "핵심 조건에는 이견이 없으니 세부 문구만 조율하면 됩니다.",
    chunks: [
      { text: "We agree on", role: 'core', ko: "동의합니다" },
      { text: "the main terms here", role: 'where', ko: "주요 조건들에" },
      { text: "just need final wording", role: 'action', ko: "최종 문구만 조율하면 돼요" }
    ],
    roleplayPrompt: "Finalizing agreement?",
    roleplayKo: "핵심 조건에는 이견이 없으니 세부 문구만 조율하면 됩니다.",
    blankIdx: 1,
    distractors: ["we are updating", "is roughly eighty percent", "for our entire team"]
  },
  {
    id: 'sbu-90', level: 'business', unit: "비즈니스 · 협상·피드백",
    ko: "앞으로 더 나은 결과를 위해 서로 자주 소통합시다.",
    chunks: [
      { text: "Let’s keep communication", role: 'core', ko: "소통을 계속합시다" },
      { text: "open and clear", role: 'action', ko: "열리고 명확하게" },
      { text: "throughout this project", role: 'when', ko: "프로젝트 내내" }
    ],
    roleplayPrompt: "Encouraging communication?",
    roleplayKo: "앞으로 더 나은 결과를 위해 서로 자주 소통합시다.",
    blankIdx: 1,
    distractors: ["we will move forward", "our initial forecast", "the main terms here"]
  },
  {
    id: 'sbu-91', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "불편을 끼쳐 드려 진심으로 사과드립니다.",
    chunks: [
      { text: "We sincerely apologize", role: 'core', ko: "진심으로 사과드립니다" },
      { text: "for any inconvenience", role: 'why', ko: "불편을 끼쳐 드린 점" },
      { text: "this may have caused", role: 'when', ko: "이로 인해 발생했을" }
    ],
    roleplayPrompt: "Formal apology?",
    roleplayKo: "불편을 끼쳐 드려 진심으로 사과드립니다.",
    blankIdx: 1,
    distractors: ["the unit price slightly", "until the very end", "for your prompt reply"]
  },
  {
    id: 'sbu-92', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "예상치 못한 기술 오류로 작업이 지연되고 있습니다.",
    chunks: [
      { text: "We ran into", role: 'core', ko: "마주쳤습니다" },
      { text: "an unexpected technical bug", role: 'action', ko: "예상치 못한 기술 버그에" },
      { text: "that caused a delay", role: 'why', ko: "지연을 초래한" }
    ],
    roleplayPrompt: "Explaining a delay?",
    roleplayKo: "예상치 못한 기술 오류로 작업이 지연되고 있습니다.",
    blankIdx: 1,
    distractors: ["teaming up with Jihun", "we refined the layout", "I am Minsu Kim"]
  },
  {
    id: 'sbu-93', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "원인을 파악하는 대로 즉시 복구하겠습니다.",
    chunks: [
      { text: "We are identifying", role: 'core', ko: "파악 중입니다" },
      { text: "the root cause now", role: 'action', ko: "근본 원인을 지금" },
      { text: "to fix it immediately", role: 'why', ko: "즉시 해결하기 위해" }
    ],
    roleplayPrompt: "Working on a fix?",
    roleplayKo: "원인을 파악하는 대로 즉시 복구하겠습니다.",
    blankIdx: 1,
    distractors: ["is a bit challenging", "a fair middle ground", "for next week’s call"]
  },
  {
    id: 'sbu-94', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "마감 기한을 하루만 연장해 주실 수 있을까요?",
    chunks: [
      { text: "Could we request", role: 'core', ko: "요청드릴 수 있을까요?" },
      { text: "a one-day extension", role: 'action', ko: "하루 연장을" },
      { text: "to ensure top quality", role: 'why', ko: "최상의 품질을 위해" }
    ],
    roleplayPrompt: "Asking for an extension?",
    roleplayKo: "마감 기한을 하루만 연장해 주실 수 있을까요?",
    blankIdx: 1,
    distractors: ["left to complete", "your feedback with us", "two pending items"]
  },
  {
    id: 'sbu-95', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "제 실수로 혼선을 드려 죄송합니다.",
    chunks: [
      { text: "My mistake on that", role: 'core', ko: "그 부분은 제 실수입니다" },
      { text: "sorry for the confusion", role: 'why', ko: "혼선을 드려 죄송합니다" },
      { text: "here is the correct file", role: 'action', ko: "올바른 파일 보내드립니다" }
    ],
    roleplayPrompt: "Owning a mistake?",
    roleplayKo: "제 실수로 혼선을 드려 죄송합니다.",
    blankIdx: 1,
    distractors: ["the requested report", "for a quick phone call", "for our entire team"]
  },
  {
    id: 'sbu-96', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "재발 방지를 위해 체크리스트를 보완하겠습니다.",
    chunks: [
      { text: "To prevent this again", role: 'why', ko: "재발을 막기 위해" },
      { text: "we are updating", role: 'core', ko: "보완하고 있습니다" },
      { text: "our QA checklist today", role: 'action', ko: "오늘 QA 체크리스트를" }
    ],
    roleplayPrompt: "Preventing repeat issues?",
    roleplayKo: "재발 방지를 위해 체크리스트를 보완하겠습니다.",
    blankIdx: 1,
    distractors: ["were super helpful", "thank you so much", "the reference deck"]
  },
  {
    id: 'sbu-97', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "현재 우선순위 1순위로 처리 중입니다.",
    chunks: [
      { text: "This issue is now", role: 'core', ko: "이 이슈는 현재" },
      { text: "our top priority", role: 'action', ko: "최우선 순위입니다" },
      { text: "for the entire team", role: 'where', ko: "팀 전체에게" }
    ],
    roleplayPrompt: "Escalating priority?",
    roleplayKo: "현재 우선순위 1순위로 처리 중입니다.",
    blankIdx: 1,
    distractors: ["left to complete", "I will be offline", "directly on chat"]
  },
  {
    id: 'sbu-98', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "빠른 대처 덕분에 큰 문제로 번지지 않았습니다.",
    chunks: [
      { text: "Thanks to quick action", role: 'why', ko: "빠른 대처 덕분에" },
      { text: "we avoided a bigger", role: 'core', ko: "더 큰 문제를 피했습니다" },
      { text: "impact on customers", role: 'where', ko: "고객에게 미치는" }
    ],
    roleplayPrompt: "Crediting fast response?",
    roleplayKo: "빠른 대처 덕분에 큰 문제로 번지지 않았습니다.",
    blankIdx: 1,
    distractors: ["we will move forward", "agree on the direction", "our initial forecast"]
  },
  {
    id: 'sbu-99', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "시스템 점검이 끝나면 정상 이용 가능합니다.",
    chunks: [
      { text: "Service will return", role: 'core', ko: "서비스가 복구됩니다" },
      { text: "to normal operation", role: 'action', ko: "정상 운영으로" },
      { text: "after brief maintenance", role: 'when', ko: "짧은 점검 이후에" }
    ],
    roleplayPrompt: "Announcing maintenance?",
    roleplayKo: "시스템 점검이 끝나면 정상 이용 가능합니다.",
    blankIdx: 1,
    distractors: ["your urgent attention", "open time slots", "your continued support"]
  },
  {
    id: 'sbu-100', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "혼란을 줄이기 위해 최신 버전만 남기고 정리했습니다.",
    chunks: [
      { text: "To avoid confusion", role: 'why', ko: "혼란을 피하려" },
      { text: "I archived old drafts", role: 'core', ko: "구버전을 보관 처리했고" },
      { text: "and kept only the final", role: 'action', ko: "최종본만 남겼습니다" }
    ],
    roleplayPrompt: "Cleaning up old versions?",
    roleplayKo: "혼란을 줄이기 위해 최신 버전만 남기고 정리했습니다.",
    blankIdx: 1,
    distractors: ["we avoided a bigger", "this early on", "point of contact"]
  },
  {
    id: 'sbu-101', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "조금 늦어져서 정말 죄송합니다, 바로 공유드릴게요.",
    chunks: [
      { text: "Apologies for the delay", role: 'core', ko: "지연되어 죄송합니다" },
      { text: "thank you for your patience", role: 'why', ko: "기다려 주셔서 감사합니다" },
      { text: "sharing the update now", role: 'when', ko: "지금 업데이트 공유드립니다" }
    ],
    roleplayPrompt: "Apologizing for late reply?",
    roleplayKo: "조금 늦어져서 정말 죄송합니다, 바로 공유드릴게요.",
    blankIdx: 1,
    distractors: ["let’s assign an owner", "your continued support", "that approach makes"]
  },
  {
    id: 'sbu-102', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "임시 방편으로 먼저 우회 처리해 두었습니다.",
    chunks: [
      { text: "As a quick workaround", role: 'when', ko: "임시 방편으로" },
      { text: "we enabled a backup path", role: 'core', ko: "백업 경로를 열어 두어" },
      { text: "so work can continue", role: 'why', ko: "업무가 계속되도록 했습니다" }
    ],
    roleplayPrompt: "Sharing a workaround?",
    roleplayKo: "임시 방편으로 먼저 우회 처리해 두었습니다.",
    blankIdx: 1,
    distractors: ["to the next slide", "agree on the direction", "are now live"]
  },
  {
    id: 'sbu-103', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "실수가 더 커지기 전에 바로 공유해 주셔서 감사합니다.",
    chunks: [
      { text: "Thank you for flagging", role: 'core', ko: "알려 주셔서 감사합니다" },
      { text: "this early on", role: 'when', ko: "초기에 빠르게" },
      { text: "before it escalated", role: 'when', ko: "커지기 전에" }
    ],
    roleplayPrompt: "Thanking for escalation?",
    roleplayKo: "실수가 더 커지기 전에 바로 공유해 주셔서 감사합니다.",
    blankIdx: 1,
    distractors: ["the reference deck", "a phased rollout", "sometime next week"]
  },
  {
    id: 'sbu-104', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "저희가 전달 과정에서 누락이 있었습니다.",
    chunks: [
      { text: "Something fell through", role: 'core', ko: "누락이 있었습니다" },
      { text: "the cracks on our side", role: 'where', ko: "저희 쪽 전달 과정에서" },
      { text: "we will fix it today", role: 'when', ko: "오늘 해결하겠습니다" }
    ],
    roleplayPrompt: "Acknowledging a miss?",
    roleplayKo: "저희가 전달 과정에서 누락이 있었습니다.",
    blankIdx: 1,
    distractors: ["well in advance", "for next week’s call", "to reach out anytime"]
  },
  {
    id: 'sbu-105', level: 'business', unit: "비즈니스 · 사과·문제해결",
    ko: "수정 완료된 버전을 지금 바로 확인하실 수 있습니다.",
    chunks: [
      { text: "The fixed version", role: 'core', ko: "수정된 버전은" },
      { text: "is live right now", role: 'action', ko: "지금 바로 반영됨" },
      { text: "please refresh and test", role: 'why', ko: "새로고침 후 확인 부탁" }
    ],
    roleplayPrompt: "Confirming fix is live?",
    roleplayKo: "수정 완료된 버전을 지금 바로 확인하실 수 있습니다.",
    blankIdx: 1,
    distractors: ["have a conflict then", "agree on the direction", "of your latest email"]
  },
  {
    id: 'sbu-106', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "처음 뵙겠습니다, 마케팅팀 김민수입니다.",
    chunks: [
      { text: "It is great to meet you", role: 'core', ko: "만나서 반갑습니다" },
      { text: "I am Minsu Kim", role: 'action', ko: "김민수입니다" },
      { text: "on the marketing team", role: 'where', ko: "마케팅팀 소속" }
    ],
    roleplayPrompt: "Introducing yourself?",
    roleplayKo: "처음 뵙겠습니다, 마케팅팀 김민수입니다.",
    blankIdx: 1,
    distractors: ["wrapping up the launch", "the meeting invite", "would be ideal"]
  },
  {
    id: 'sbu-107', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "함께 일하게 되어 정말 기쁩니다.",
    chunks: [
      { text: "I am really looking forward", role: 'core', ko: "정말 기대됩니다" },
      { text: "to working closely", role: 'action', ko: "긴밀하게 협업할 것이" },
      { text: "with you on this", role: 'where', ko: "이 건에서 여러분과" }
    ],
    roleplayPrompt: "Starting collaboration?",
    roleplayKo: "함께 일하게 되어 정말 기쁩니다.",
    blankIdx: 1,
    distractors: ["that is nine AM", "well in advance", "for a client visit"]
  },
  {
    id: 'sbu-108', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "이 업무는 박지훈 대리님과 함께 진행하면 좋겠습니다.",
    chunks: [
      { text: "I would recommend", role: 'core', ko: "추천드립니다" },
      { text: "teaming up with Jihun", role: 'action', ko: "지훈 님과 협업하시길" },
      { text: "for the design part", role: 'where', ko: "디자인 파트에 대해" }
    ],
    roleplayPrompt: "Connecting colleagues?",
    roleplayKo: "이 업무는 박지훈 대리님과 함께 진행하면 좋겠습니다.",
    blankIdx: 1,
    distractors: ["two pending items", "agree on the direction", "at two o’clock"]
  },
  {
    id: 'sbu-109', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "언제 편하실 때 커피 한 잔 하면서 이야기 나눠요.",
    chunks: [
      { text: "Let’s grab a quick coffee", role: 'core', ko: "간단히 커피 한 잔 해요" },
      { text: "sometime next week", role: 'when', ko: "다음 주 중 언제" },
      { text: "to catch up properly", role: 'why', ko: "제대로 이야기 나누게" }
    ],
    roleplayPrompt: "Casual networking?",
    roleplayKo: "언제 편하실 때 커피 한 잔 하면서 이야기 나눠요.",
    blankIdx: 1,
    distractors: ["the current scope first", "the meeting invite", "a fair middle ground"]
  },
  {
    id: 'sbu-110', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "도움 덕분에 마감 전에 무사히 끝낼 수 있었습니다.",
    chunks: [
      { text: "Couldn’t have done it", role: 'core', ko: "혼자서는 못 했을 거예요" },
      { text: "without your support", role: 'why', ko: "당신의 지원 없이는" },
      { text: "thanks a million", role: 'action', ko: "정말 백만 번 감사합니다" }
    ],
    roleplayPrompt: "Thanking a teammate?",
    roleplayKo: "도움 덕분에 마감 전에 무사히 끝낼 수 있었습니다.",
    blankIdx: 1,
    distractors: ["let’s get started", "whether this includes", "we are updating"]
  },
  {
    id: 'sbu-111', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "저는 오늘 6시 이후엔 자리 비우니 참고 부탁드립니다.",
    chunks: [
      { text: "Just a quick heads-up", role: 'core', ko: "미리 말씀드리자면" },
      { text: "I will be offline", role: 'action', ko: "오프라인일 예정입니다" },
      { text: "after six PM today", role: 'when', ko: "오늘 저녁 6시 이후" }
    ],
    roleplayPrompt: "Setting availability notice?",
    roleplayKo: "저는 오늘 6시 이후엔 자리 비우니 참고 부탁드립니다.",
    blankIdx: 1,
    distractors: ["a one-day extension", "the meeting invite", "on net thirty"]
  },
  {
    id: 'sbu-112', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "이 작업은 누구에게 맡기면 가장 좋을까요?",
    chunks: [
      { text: "Who would be the best", role: 'core', ko: "누가 가장 적합할까요?" },
      { text: "point of contact", role: 'where', ko: "담당 연락처로" },
      { text: "for this new request", role: 'why', ko: "이 새 요청 건에 대해" }
    ],
    roleplayPrompt: "Finding the right owner?",
    roleplayKo: "이 작업은 누구에게 맡기면 가장 좋을까요?",
    blankIdx: 1,
    distractors: ["after we review", "we could move this up", "the raw data breakdown"]
  },
  {
    id: 'sbu-113', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "오늘 공유해 주신 인사이트 정말 유익했습니다.",
    chunks: [
      { text: "The insights you shared", role: 'core', ko: "공유해 주신 인사이트가" },
      { text: "were super helpful", role: 'action', ko: "정말 유익했습니다" },
      { text: "for our planning", role: 'why', ko: "우리 기획에" }
    ],
    roleplayPrompt: "Complimenting a colleague?",
    roleplayKo: "오늘 공유해 주신 인사이트 정말 유익했습니다.",
    blankIdx: 1,
    distractors: ["for a quick sync", "two pending items", "between our two teams"]
  },
  {
    id: 'sbu-114', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "내일 오전까지 슬랙으로 진행 상황 남길게요.",
    chunks: [
      { text: "I will drop an update", role: 'core', ko: "업데이트 남기겠습니다" },
      { text: "in the Slack channel", role: 'where', ko: "슬랙 채널에" },
      { text: "by tomorrow morning", role: 'when', ko: "내일 오전까지" }
    ],
    roleplayPrompt: "Async Slack update?",
    roleplayKo: "내일 오전까지 슬랙으로 진행 상황 남길게요.",
    blankIdx: 1,
    distractors: ["of your latest email", "is roughly eighty percent", "a one-day extension"]
  },
  {
    id: 'sbu-115', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "궁금한 점 생기면 DM으로 편하게 물어보세요.",
    chunks: [
      { text: "Feel free to ping me", role: 'core', ko: "편하게 메시지 주세요" },
      { text: "directly on chat", role: 'where', ko: "채팅으로 바로" },
      { text: "whenever you get stuck", role: 'when', ko: "막히는 부분 생기면" }
    ],
    roleplayPrompt: "Offering quick help?",
    roleplayKo: "궁금한 점 생기면 DM으로 편하게 물어보세요.",
    blankIdx: 1,
    distractors: ["the current scope first", "our department head", "to the next slide"]
  },
  {
    id: 'sbu-116', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "휴가 잘 다녀오시고 돌아와서 뵙겠습니다.",
    chunks: [
      { text: "Enjoy your time off", role: 'core', ko: "휴가 푹 잘 쉬세요" },
      { text: "we will catch up", role: 'action', ko: "다시 얘기 나눠요" },
      { text: "once you are back", role: 'when', ko: "돌아오시면" }
    ],
    roleplayPrompt: "Wishing a good vacation?",
    roleplayKo: "휴가 잘 다녀오시고 돌아와서 뵙겠습니다.",
    blankIdx: 1,
    distractors: ["a calendar invite", "for a client visit", "favorably for a long-term"]
  },
  {
    id: 'sbu-117', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "이번 프로젝트 성공적으로 마치신 것 축하드립니다!",
    chunks: [
      { text: "Congratulations on", role: 'core', ko: "진심으로 축하드립니다" },
      { text: "wrapping up the launch", role: 'action', ko: "런칭을 성공적으로 마친 걸" },
      { text: "so smoothly", role: 'action', ko: "아주 매끄럽게" }
    ],
    roleplayPrompt: "Congratulating a launch?",
    roleplayKo: "이번 프로젝트 성공적으로 마치신 것 축하드립니다!",
    blankIdx: 1,
    distractors: ["were still on mute", "agree on the direction", "a calendar invite"]
  },
  {
    id: 'sbu-118', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "계속해서 좋은 인연 이어 가길 바랍니다.",
    chunks: [
      { text: "I hope we stay", role: 'core', ko: "계속 이어 가길 바랍니다" },
      { text: "in close touch", role: 'action', ko: "가까운 연락을" },
      { text: "on future projects", role: 'where', ko: "앞으로의 프로젝트에서도" }
    ],
    roleplayPrompt: "Keeping in touch?",
    roleplayKo: "계속해서 좋은 인연 이어 가길 바랍니다.",
    blankIdx: 1,
    distractors: ["a calendar invite", "thank you so much", "tomorrow’s meeting"]
  },
  {
    id: 'sbu-119', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "잠깐 5분만 통화 가능하실까요?",
    chunks: [
      { text: "Do you have five minutes", role: 'core', ko: "5분만 시간 되실까요?" },
      { text: "for a quick phone call", role: 'action', ko: "짧은 전화 통화 위해" },
      { text: "right now if free", role: 'when', ko: "지금 가능하시면" }
    ],
    roleplayPrompt: "Asking for a quick call?",
    roleplayKo: "잠깐 5분만 통화 가능하실까요?",
    blankIdx: 1,
    distractors: ["we will factor in", "favorably for a long-term", "the requested report"]
  },
  {
    id: 'sbu-120', level: 'business', unit: "비즈니스 · 협업·네트워킹",
    ko: "오늘도 수고 많으셨습니다, 좋은 저녁 보내세요!",
    chunks: [
      { text: "Great job today team", role: 'core', ko: "오늘 다들 수고하셨습니다" },
      { text: "have a relaxing evening", role: 'action', ko: "편안한 저녁 보내시고" },
      { text: "and see you tomorrow", role: 'when', ko: "내일 뵙겠습니다" }
    ],
    roleplayPrompt: "End-of-day sign-off?",
    roleplayKo: "오늘도 수고 많으셨습니다, 좋은 저녁 보내세요!",
    blankIdx: 1,
    distractors: ["between our two teams", "a fair middle ground", "we are on the same page"]
  },
  {
    id: 'sn-1', level: 'native', unit: "Native · US 축약",
    ko: "나 이제 집에 가야 할 것 같아. (going to → gonna)",
    chunks: [
      { text: "I’m gonna", role: 'core', ko: "나 ~할 거야 (going to)" },
      { text: "head home now", role: 'action', ko: "이제 집에 갈게" },
      { text: "before it gets dark", role: 'when', ko: "어두워지기 전에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "나 이제 집에 가야 할 것 같아. (going to → gonna)",
    blankIdx: 1,
    distractors: ["right up my alley", "let’s call it a day", "let’s get down to business"]
  },
  {
    id: 'sn-2', level: 'native', unit: "Native · US 축약",
    ko: "오늘 저녁에 뭐 좀 먹을래? (want to → wanna)",
    chunks: [
      { text: "Whatcha wanna", role: 'core', ko: "뭐 ~하고 싶어? (what do you want to)" },
      { text: "eat for dinner", role: 'action', ko: "저녁으로 먹을" },
      { text: "tonight after work", role: 'when', ko: "오늘 일 끝나고" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "오늘 저녁에 뭐 좀 먹을래? (want to → wanna)",
    blankIdx: 1,
    distractors: ["a couple minutes", "we missed the train", "drawing a blank"]
  },
  {
    id: 'sn-3', level: 'native', unit: "Native · US 축약",
    ko: "그거 진짜 해 봐야 해! (have got to → gotta)",
    chunks: [
      { text: "You gotta", role: 'core', ko: "너 꼭 ~해야 해 (got to)" },
      { text: "check out that spot", role: 'action', ko: "거기 가 봐야 해" },
      { text: "this weekend", role: 'when', ko: "이번 주말에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "그거 진짜 해 봐야 해! (have got to → gotta)",
    blankIdx: 1,
    distractors: ["that jacket is a steal", "if y’all are going", "only one hour left"]
  },
  {
    id: 'sn-4', level: 'native', unit: "Native · US 축약",
    ko: "잠깐만, 내가 도와줄게. (let me → lemme)",
    chunks: [
      { text: "Lemme give you", role: 'core', ko: "내가 ~해 줄게 (let me)" },
      { text: "a quick hand", role: 'action', ko: "잠깐 도와줄게" },
      { text: "with those bags", role: 'where', ko: "그 가방들 드는 거" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "잠깐만, 내가 도와줄게. (let me → lemme)",
    blankIdx: 1,
    distractors: ["eat for dinner", "I totally forgot", "chilling at home"]
  },
  {
    id: 'sn-5', level: 'native', unit: "Native · US 축약",
    ko: "좀 더 생각해 볼 시간이 필요해. (give me → gimme)",
    chunks: [
      { text: "Gimme just", role: 'core', ko: "나한테 좀 줘 (give me)" },
      { text: "a couple minutes", role: 'when', ko: "몇 분만" },
      { text: "to figure it out", role: 'why', ko: "이해하고 정리할" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "좀 더 생각해 볼 시간이 필요해. (give me → gimme)",
    blankIdx: 1,
    distractors: ["crossed my mind", "a piece of cake", "right up my alley"]
  },
  {
    id: 'sn-6', level: 'native', unit: "Native · US 축약",
    ko: "솔직히 나도 잘 모르겠어. (don't know → dunno)",
    chunks: [
      { text: "Honestly, I dunno", role: 'core', ko: "솔직히 잘 모르겠어 (don't know)" },
      { text: "what happened there", role: 'action', ko: "거기서 무슨 일 있었는지" },
      { text: "earlier today", role: 'when', ko: "오늘 아까" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "솔직히 나도 잘 모르겠어. (don't know → dunno)",
    blankIdx: 1,
    distractors: ["outside the bakery", "head home now", "a few bits and bobs"]
  },
  {
    id: 'sn-7', level: 'native', unit: "Native · US 축약",
    ko: "그 영화 약간 지루하더라. (kind of → kinda)",
    chunks: [
      { text: "That movie was", role: 'core', ko: "그 영화는" },
      { text: "kinda slow", role: 'action', ko: "약간 지루했어 (kind of)" },
      { text: "in the middle part", role: 'where', ko: "중간 부분이" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "그 영화 약간 지루하더라. (kind of → kinda)",
    blankIdx: 1,
    distractors: ["is absolutely brilliant", "a piece of cake", "and grab your coat"]
  },
  {
    id: 'sn-8', level: 'native', unit: "Native · US 축약",
    ko: "그냥 뭐 그럭저럭 괜찮았어. (sort of → sorta)",
    chunks: [
      { text: "It was sorta", role: 'core', ko: "그냥 그럭저럭 (sort of)" },
      { text: "what I expected", role: 'action', ko: "내가 예상했던 거였어" },
      { text: "to be honest", role: 'why', ko: "솔직히 말해서" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "그냥 뭐 그럭저럭 괜찮았어. (sort of → sorta)",
    blankIdx: 1,
    distractors: ["told me sooner", "a piece of cake", "you actually won"]
  },
  {
    id: 'sn-9', level: 'native', unit: "Native · US 축약",
    ko: "아까 나한테 말했어야지! (should have → shoulda)",
    chunks: [
      { text: "You shoulda", role: 'core', ko: "너 ~했어야지 (should have)" },
      { text: "told me sooner", role: 'action', ko: "더 빨리 말해 줬어야지" },
      { text: "before we left", role: 'when', ko: "우리 떠나기 전에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "아까 나한테 말했어야지! (should have → shoulda)",
    blankIdx: 1,
    distractors: ["eat for dinner", "head home now", "with a grain of salt"]
  },
  {
    id: 'sn-10', level: 'native', unit: "Native · US 축약",
    ko: "조금만 더 조심했으면 피할 수 있었어. (could have → coulda)",
    chunks: [
      { text: "We coulda", role: 'core', ko: "우리 ~할 수 있었어 (could have)" },
      { text: "avoided that mistake", role: 'action', ko: "그 실수를 피할 수 있었어" },
      { text: "with a bit more care", role: 'why', ko: "조금만 더 신경 썼으면" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "조금만 더 조심했으면 피할 수 있었어. (could have → coulda)",
    blankIdx: 1,
    distractors: ["catching a film", "not my cup of tea", "grab some water"]
  },
  {
    id: 'sn-11', level: 'native', unit: "Native · US 축약",
    ko: "너였으면 나도 똑같이 했을 거야. (would have → woulda)",
    chunks: [
      { text: "I woulda", role: 'core', ko: "나도 ~했을 거야 (would have)" },
      { text: "done the exact same", role: 'action', ko: "완전히 똑같이 했을 거야" },
      { text: "in your shoes", role: 'where', ko: "네 입장이었으면" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "너였으면 나도 똑같이 했을 거야. (would have → woulda)",
    blankIdx: 1,
    distractors: ["I need caffeine", "only one hour left", "at the last minute"]
  },
  {
    id: 'sn-12', level: 'native', unit: "Native · US 축약",
    ko: "커피가 다 떨어졌어! (out of → outta)",
    chunks: [
      { text: "We are totally", role: 'core', ko: "우리 완전히" },
      { text: "outta coffee beans", role: 'action', ko: "커피 원두 다 떨어졌어 (out of)" },
      { text: "in the kitchen", role: 'where', ko: "부엌에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "커피가 다 떨어졌어! (out of → outta)",
    blankIdx: 1,
    distractors: ["to hear the news", "since nine o’clock", "we’ll always back you up"]
  },
  {
    id: 'sn-13', level: 'native', unit: "Native · US 축약",
    ko: "나 지금 바로 출발하려고! (I am going to → I'mma)",
    chunks: [
      { text: "I’mma grab", role: 'core', ko: "나 ~챙길게 (I'm gonna)" },
      { text: "my jacket real quick", role: 'action', ko: "재킷 얼른 챙겨서" },
      { text: "and meet you outside", role: 'where', ko: "밖에서 만날게" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "나 지금 바로 출발하려고! (I am going to → I'mma)",
    blankIdx: 1,
    distractors: ["crossed my mind", "gonna pour soon", "outta coffee beans"]
  },
  {
    id: 'sn-14', level: 'native', unit: "Native · US 축약",
    ko: "다들 오늘 저녁 계획 있어? (you all → y'all)",
    chunks: [
      { text: "Hey, what are", role: 'core', ko: "야, 너희들 뭐해?" },
      { text: "y’all up to", role: 'action', ko: "다들 뭐 할 거야? (you all)" },
      { text: "later tonight", role: 'when', ko: "오늘 밤 늦게" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "다들 오늘 저녁 계획 있어? (you all → y'all)",
    blankIdx: 1,
    distractors: ["catching a film", "I’m easy either way", "if y’all are going"]
  },
  {
    id: 'sn-15', level: 'native', unit: "Native · US 축약",
    ko: "별일 아니야, 신경 쓰지 마. (don't you → doncha / got you → gotcha)",
    chunks: [
      { text: "No sweat, I", role: 'core', ko: "별일 아냐" },
      { text: "gotcha covered", role: 'action', ko: "내가 다 챙겨 줄게 (got you)" },
      { text: "for this round", role: 'when', ko: "이번 건은" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "별일 아니야, 신경 쓰지 마. (don't you → doncha / got you → gotcha)",
    blankIdx: 1,
    distractors: ["knackered tonight", "nailed that speech", "the bus just left"]
  },
  {
    id: 'sn-16', level: 'native', unit: "Native · US 축약",
    ko: "그건 네 생각보다 훨씬 쉬워, 장담해. (bet you → betcha)",
    chunks: [
      { text: "Betcha this", role: 'core', ko: "장담하는데 이건 (bet you)" },
      { text: "takes five minutes", role: 'when', ko: "5분이면 끝나" },
      { text: "once you start", role: 'when', ko: "시작하기만 하면" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "그건 네 생각보다 훨씬 쉬워, 장담해. (bet you → betcha)",
    blankIdx: 1,
    distractors: ["great minds think alike", "at the last minute", "when I lost my phone"]
  },
  {
    id: 'sn-17', level: 'native', unit: "Native · US 축약",
    ko: "요즘 무슨 일 하면서 지내? (what are you → whatcha)",
    chunks: [
      { text: "Whatcha been", role: 'core', ko: "뭐 하면서 (what have you)" },
      { text: "working on lately", role: 'action', ko: "요즘 작업하고 있어?" },
      { text: "at the new office", role: 'where', ko: "새 사무실에서" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "요즘 무슨 일 하면서 지내? (what are you → whatcha)",
    blankIdx: 1,
    distractors: ["a few bits and bobs", "I totally forgot", "the mick out of me"]
  },
  {
    id: 'sn-18', level: 'native', unit: "Native · US 축약",
    ko: "여기 물 한 잔만 줘. (want a → wanna)",
    chunks: [
      { text: "Do you wanna", role: 'core', ko: "원하니? (want to)" },
      { text: "grab some water", role: 'action', ko: "물 한 잔 마실래?" },
      { text: "before we head out", role: 'when', ko: "우리 나가기 전에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "여기 물 한 잔만 줘. (want a → wanna)",
    blankIdx: 1,
    distractors: ["let’s call it a day", "we missed the train", "on the fence"]
  },
  {
    id: 'sn-19', level: 'native', unit: "Native · US 축약",
    ko: "전혀 그럴 리 없어! (is not → ain't)",
    chunks: [
      { text: "There ain’t", role: 'core', ko: "절대 없어 (isn't)" },
      { text: "no chance of rain", role: 'action', ko: "비 올 확률이" },
      { text: "this whole week", role: 'when', ko: "이번 주 내내" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "전혀 그럴 리 없어! (is not → ain't)",
    blankIdx: 1,
    distractors: ["this slow laptop", "check out that spot", "on the home stretch"]
  },
  {
    id: 'sn-20', level: 'native', unit: "Native · US 축약",
    ko: "오늘 진짜 덥지 않아? (isn't it → right / huh)",
    chunks: [
      { text: "It is scorching", role: 'core', ko: "오늘 진짜 찌는 듯해" },
      { text: "outside today", role: 'where', ko: "밖이" },
      { text: "ain’t it though", role: 'why', ko: "그렇지 않아? (구어 강조)" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "오늘 진짜 덥지 않아? (isn't it → right / huh)",
    blankIdx: 1,
    distractors: ["it’s all sorted", "cut out for mornings", "outside the bakery"]
  },
  {
    id: 'sn-21', level: 'native', unit: "Native · US 축약",
    ko: "나는 그걸로 충분히 만족해. (not even gonna)",
    chunks: [
      { text: "I’m not even", role: 'core', ko: "아예 ~하지도 않을 거야" },
      { text: "gonna stress out", role: 'action', ko: "스트레스 안 받을 거야" },
      { text: "over tiny things", role: 'why', ko: "사소한 일 가지고" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "나는 그걸로 충분히 만족해. (not even gonna)",
    blankIdx: 1,
    distractors: ["it’s all sorted", "I need caffeine", "downtown for a bit"]
  },
  {
    id: 'sn-22', level: 'native', unit: "Native · US 축약",
    ko: "나도 거기에 꼭 끼워 줘! (count me in)",
    chunks: [
      { text: "Count me in", role: 'core', ko: "나도 끼워 줘!" },
      { text: "if y’all are going", role: 'when', ko: "너희 다들 간다면" },
      { text: "to that concert", role: 'where', ko: "그 콘서트에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "나도 거기에 꼭 끼워 줘! (count me in)",
    blankIdx: 1,
    distractors: ["right up my alley", "let’s get down to business", "absolutely spot on"]
  },
  {
    id: 'sn-23', level: 'native', unit: "Native · US 축약",
    ko: "그냥 한 번 해 보고 나서 생각하자. (play it by ear)",
    chunks: [
      { text: "Let’s just", role: 'core', ko: "그냥 ~하자" },
      { text: "play it by ear", role: 'action', ko: "상황 보고 정하자" },
      { text: "when we get there", role: 'when', ko: "거기 도착하면" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "그냥 한 번 해 보고 나서 생각하자. (play it by ear)",
    blankIdx: 1,
    distractors: ["once you land", "not my cup of tea", "gonna pour soon"]
  },
  {
    id: 'sn-24', level: 'native', unit: "Native · US 축약",
    ko: "오늘은 여기까지 하고 퇴근하자. (call it a day)",
    chunks: [
      { text: "We’ve done plenty", role: 'core', ko: "오늘 충분히 했어" },
      { text: "let’s call it a day", role: 'action', ko: "이쯤에서 마무리하자" },
      { text: "and grab dinner", role: 'where', ko: "그리고 저녁 먹자" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "오늘은 여기까지 하고 퇴근하자. (call it a day)",
    blankIdx: 1,
    distractors: ["is absolutely brilliant", "in a fortnight", "only one hour left"]
  },
  {
    id: 'sn-25', level: 'native', unit: "Native · US 축약",
    ko: "도착하면 나한테 바로 연락해! (hit me up)",
    chunks: [
      { text: "Hit me up", role: 'core', ko: "나한테 연락해!" },
      { text: "once you land", role: 'when', ko: "착륙하자마자" },
      { text: "so I know you’re safe", role: 'why', ko: "무사한지 알게" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "도착하면 나한테 바로 연락해! (hit me up)",
    blankIdx: 1,
    distractors: ["downtown for a bit", "on the home stretch", "my jacket real quick"]
  },
  {
    id: 'sn-26', level: 'native', unit: "Native · US 구어",
    ko: "아 미안, 그건 완전 내 실수야! (my bad)",
    chunks: [
      { text: "Oh, my bad", role: 'core', ko: "아 내 실수야!" },
      { text: "I totally forgot", role: 'action', ko: "완전 깜빡했어" },
      { text: "to reply back", role: 'why', ko: "답장하는 걸" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "아 미안, 그건 완전 내 실수야! (my bad)",
    blankIdx: 1,
    distractors: ["what I expected", "way better than planned", "on the home stretch"]
  },
  {
    id: 'sn-27', level: 'native', unit: "Native · US 구어",
    ko: "진짜로? 거짓말 아니지? (for real)",
    chunks: [
      { text: "Wait, for real", role: 'core', ko: "잠깐, 진짜로?" },
      { text: "you actually won", role: 'action', ko: "너 진짜 이겼어?" },
      { text: "that raffle prize", role: 'action', ko: "그 경품 추첨에서" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "진짜로? 거짓말 아니지? (for real)",
    blankIdx: 1,
    distractors: ["absolutely spot on", "a close call", "happy to help anytime"]
  },
  {
    id: 'sn-28', level: 'native', unit: "Native · US 구어",
    ko: "별거 아냐, 진짜 신경 쓰지 마. (no biggie)",
    chunks: [
      { text: "Hey, no biggie", role: 'core', ko: "야, 별거 아냐" },
      { text: "we can fix that", role: 'action', ko: "그거 고칠 수 있어" },
      { text: "in two seconds", role: 'when', ko: "2초 만에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "별거 아냐, 진짜 신경 쓰지 마. (no biggie)",
    blankIdx: 1,
    distractors: ["you actually won", "way better than planned", "that jacket is a steal"]
  },
  {
    id: 'sn-29', level: 'native', unit: "Native · US 구어",
    ko: "나 솔직히 그 노래 은근 좋아해. (low-key)",
    chunks: [
      { text: "I low-key love", role: 'core', ko: "나 은근 좋아해" },
      { text: "listening to that song", role: 'action', ko: "그 노래 듣는 걸" },
      { text: "on rainy nights", role: 'when', ko: "비 오는 밤에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "나 솔직히 그 노래 은근 좋아해. (low-key)",
    blankIdx: 1,
    distractors: ["right on cue", "for grabbing the coffees", "five quid total"]
  },
  {
    id: 'sn-30', level: 'native', unit: "Native · US 구어",
    ko: "오늘 저녁에 잠깐 볼래? (hang out)",
    chunks: [
      { text: "Wanna hang out", role: 'core', ko: "같이 놀래?" },
      { text: "downtown for a bit", role: 'where', ko: "시내에서 잠깐" },
      { text: "after five today", role: 'when', ko: "오늘 5시 이후에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "오늘 저녁에 잠깐 볼래? (hang out)",
    blankIdx: 1,
    distractors: ["on that typo", "we missed the train", "make this stuff up"]
  },
  {
    id: 'sn-31', level: 'native', unit: "Native · US 구어",
    ko: "갑자기 약속 파토 내지 마! (bail on)",
    chunks: [
      { text: "Don’t bail on me", role: 'core', ko: "갑자기 빠지지 마" },
      { text: "at the last minute", role: 'when', ko: "막판에 가서" },
      { text: "like last Friday", role: 'when', ko: "지난 금요일처럼" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "갑자기 약속 파토 내지 마! (bail on)",
    blankIdx: 1,
    distractors: ["no chance of rain", "when you’re free", "this slow laptop"]
  },
  {
    id: 'sn-32', level: 'native', unit: "Native · US 구어",
    ko: "난 아직 반반이야, 결정 못 했어. (on the fence)",
    chunks: [
      { text: "I’m still kinda", role: 'core', ko: "아직 약간 ~해" },
      { text: "on the fence", role: 'action', ko: "반반이라 못 정했어" },
      { text: "about switching jobs", role: 'why', ko: "이직하는 것에 대해" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "난 아직 반반이야, 결정 못 했어. (on the fence)",
    blankIdx: 1,
    distractors: ["is absolutely brilliant", "I totally forgot", "knackered tonight"]
  },
  {
    id: 'sn-33', level: 'native', unit: "Native · US 구어",
    ko: "빙빙 돌리지 말고 바로 말해! (beat around the bush)",
    chunks: [
      { text: "Come on, don’t", role: 'core', ko: "야, 제발 ~하지 마" },
      { text: "beat around the bush", role: 'action', ko: "말 빙빙 돌리지 마" },
      { text: "just tell me straight", role: 'why', ko: "그냥 바로 말해" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "빙빙 돌리지 말고 바로 말해! (beat around the bush)",
    blankIdx: 1,
    distractors: ["when they sold out", "takes five minutes", "catch you later"]
  },
  {
    id: 'sn-34', level: 'native', unit: "Native · US 구어",
    ko: "시간 없어, 이제 슬슬 정리하자. (wrap it up)",
    chunks: [
      { text: "We’re running late", role: 'core', ko: "우리 늦고 있어" },
      { text: "let’s wrap it up", role: 'action', ko: "슬슬 마무리하자" },
      { text: "in two minutes", role: 'when', ko: "2분 안에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "시간 없어, 이제 슬슬 정리하자. (wrap it up)",
    blankIdx: 1,
    distractors: ["happy to help anytime", "just don’t say", "right on cue"]
  },
  {
    id: 'sn-35', level: 'native', unit: "Native · US 구어",
    ko: "그거 완전 헐값이네, 완전 득템! (a steal)",
    chunks: [
      { text: "At ten bucks", role: 'when', ko: "10달러면" },
      { text: "that jacket is a steal", role: 'core', ko: "그 재킷 완전 득템이야" },
      { text: "grab it right now", role: 'action', ko: "지금 바로 집어" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "그거 완전 헐값이네, 완전 득템! (a steal)",
    blankIdx: 1,
    distractors: ["cut out for mornings", "out today, innit", "started on traffic"]
  },
  {
    id: 'sn-36', level: 'native', unit: "Native · US 구어",
    ko: "지금 완전 졸려 죽겠어. (beat / wiped out)",
    chunks: [
      { text: "I am completely", role: 'core', ko: "나 완전" },
      { text: "wiped out today", role: 'action', ko: "녹초가 됐어" },
      { text: "after that marathon", role: 'when', ko: "그 마라톤 뛰고 나서" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "지금 완전 졸려 죽겠어. (beat / wiped out)",
    blankIdx: 1,
    distractors: ["kinda slow", "press start, and", "told me sooner"]
  },
  {
    id: 'sn-37', level: 'native', unit: "Native · US 구어",
    ko: "난 그 일에서 손 뗐어. (done with)",
    chunks: [
      { text: "I’m so done with", role: 'core', ko: "나 완전 질렸어" },
      { text: "this slow laptop", role: 'action', ko: "이 느린 노트북에" },
      { text: "freezing every hour", role: 'why', ko: "매시간 멈추는 거" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "난 그 일에서 손 뗐어. (done with)",
    blankIdx: 1,
    distractors: ["press start, and", "downtown for a bit", "the best pizza"]
  },
  {
    id: 'sn-38', level: 'native', unit: "Native · US 구어",
    ko: "내 말 그대로야, 절대 안 바뀐다. (no cap / hands down)",
    chunks: [
      { text: "Hands down, that’s", role: 'core', ko: "단언컨대 그건" },
      { text: "the best pizza", role: 'action', ko: "최고의 피자야" },
      { text: "in the whole city", role: 'where', ko: "이 도시 전체에서" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "내 말 그대로야, 절대 안 바뀐다. (no cap / hands down)",
    blankIdx: 1,
    distractors: ["my jacket real quick", "head home now", "or is it freezing"]
  },
  {
    id: 'sn-39', level: 'native', unit: "Native · US 구어",
    ko: "완전 공감돼, 나도 딱 그래! (same here / big mood)",
    chunks: [
      { text: "Totally, same here", role: 'core', ko: "완전 공감, 나도 그래" },
      { text: "I need caffeine", role: 'action', ko: "나도 카페인 필요해" },
      { text: "to survive Monday", role: 'why', ko: "월요일 버티려면" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "완전 공감돼, 나도 딱 그래! (same here / big mood)",
    blankIdx: 1,
    distractors: ["a few bits and bobs", "for a quick breather", "is absolutely brilliant"]
  },
  {
    id: 'sn-40', level: 'native', unit: "Native · US 구어",
    ko: "그 사람 말은 적당히 걸러 들어. (take it with a grain of salt)",
    chunks: [
      { text: "Take his rumor", role: 'core', ko: "그 사람 소문은" },
      { text: "with a grain of salt", role: 'action', ko: "적당히 걸러 들어" },
      { text: "he exaggerates a lot", role: 'why', ko: "과장을 많이 하거든" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "그 사람 말은 적당히 걸러 들어. (take it with a grain of salt)",
    blankIdx: 1,
    distractors: ["catching a film", "when they sold out", "downtown for a bit"]
  },
  {
    id: 'sn-41', level: 'native', unit: "Native · US 구어",
    ko: "오늘 그냥 집에 콕 박혀 있을래. (chill at home)",
    chunks: [
      { text: "I just feel like", role: 'core', ko: "그냥 ~하고 싶어" },
      { text: "chilling at home", role: 'where', ko: "집에서 편히 쉬고 싶어" },
      { text: "in my sweatpants", role: 'where', ko: "트레이닝복 입고" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "오늘 그냥 집에 콕 박혀 있을래. (chill at home)",
    blankIdx: 1,
    distractors: ["what happened there", "make this stuff up", "on the home stretch"]
  },
  {
    id: 'sn-42', level: 'native', unit: "Native · US 구어",
    ko: "일단 한 번 찔러만 볼게. (test the waters)",
    chunks: [
      { text: "Let me just", role: 'core', ko: "내가 일단 그냥" },
      { text: "test the waters", role: 'action', ko: "분위기만 살짝 볼게" },
      { text: "before I commit", role: 'when', ko: "확정하기 전에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "일단 한 번 찔러만 볼게. (test the waters)",
    blankIdx: 1,
    distractors: ["head home now", "five quid total", "nipping to the loo"]
  },
  {
    id: 'sn-43', level: 'native', unit: "Native · US 구어",
    ko: "기분이 확 올라가는 소식이네! (made my day)",
    chunks: [
      { text: "Hearing that news", role: 'action', ko: "그 소식을 들으니" },
      { text: "totally made my day", role: 'core', ko: "오늘 기분 최고다!" },
      { text: "thanks for telling me", role: 'why', ko: "말해 줘서 고마워" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "기분이 확 올라가는 소식이네! (made my day)",
    blankIdx: 1,
    distractors: ["my jacket real quick", "done the exact same", "it’s definitely worth a shot"]
  },
  {
    id: 'sn-44', level: 'native', unit: "Native · US 구어",
    ko: "너무 오버하지 말고 진정해! (chill out)",
    chunks: [
      { text: "Hey, chill out", role: 'core', ko: "야, 진정해" },
      { text: "it’s just a game", role: 'why', ko: "그냥 게임일 뿐이야" },
      { text: "no need to yell", role: 'action', ko: "소리 지를 필요 없어" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "너무 오버하지 말고 진정해! (chill out)",
    blankIdx: 1,
    distractors: ["nailed that speech", "totally made my day", "a close call"]
  },
  {
    id: 'sn-45', level: 'native', unit: "Native · US 구어",
    ko: "나랑 장난하냐? 말도 안 돼! (you gotta be kidding me)",
    chunks: [
      { text: "Are you kidding me", role: 'core', ko: "장난하는 거지?" },
      { text: "the bus just left", role: 'action', ko: "버스가 방금 떠났어" },
      { text: "right in front of us", role: 'where', ko: "우리 바로 앞에서" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "나랑 장난하냐? 말도 안 돼! (you gotta be kidding me)",
    blankIdx: 1,
    distractors: ["way better than planned", "once you land", "it’s just a game"]
  },
  {
    id: 'sn-46', level: 'native', unit: "Native · US 구어",
    ko: "나 완전 멘붕 왔었잖아. (freak out)",
    chunks: [
      { text: "I almost freaked out", role: 'core', ko: "나 완전 기절할 뻔했어" },
      { text: "when I lost my phone", role: 'when', ko: "휴대폰 잃어버렸을 때" },
      { text: "at the concert", role: 'where', ko: "콘서트장에서" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "나 완전 멘붕 왔었잖아. (freak out)",
    blankIdx: 1,
    distractors: ["on the home stretch", "crossed my mind", "I’m easy either way"]
  },
  {
    id: 'sn-47', level: 'native', unit: "Native · US 구어",
    ko: "그거 완전 내 취향이야! (right up my alley)",
    chunks: [
      { text: "Oh, that show is", role: 'core', ko: "오, 그 프로그램은" },
      { text: "right up my alley", role: 'action', ko: "완전 내 취향이야!" },
      { text: "I love sci-fi", role: 'why', ko: "나 SF 좋아하거든" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "그거 완전 내 취향이야! (right up my alley)",
    blankIdx: 1,
    distractors: ["totally made my day", "beat around the bush", "a bit dodgy"]
  },
  {
    id: 'sn-48', level: 'native', unit: "Native · US 구어",
    ko: "지금 머리가 멍해서 생각이 안 나. (drawing a blank)",
    chunks: [
      { text: "Sorry, I’m totally", role: 'core', ko: "미안, 완전" },
      { text: "drawing a blank", role: 'action', ko: "머리가 하얘졌어" },
      { text: "on his last name", role: 'where', ko: "그 사람 성이 기억 안 나" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "지금 머리가 멍해서 생각이 안 나. (drawing a blank)",
    blankIdx: 1,
    distractors: ["we can fix that", "since nine o’clock", "you actually won"]
  },
  {
    id: 'sn-49', level: 'native', unit: "Native · US 구어",
    ko: "오래 끌지 말고 핵심부터 가자. (long story short)",
    chunks: [
      { text: "Long story short", role: 'core', ko: "길게 말 안 하고 요약하면" },
      { text: "we missed the train", role: 'action', ko: "우리 기차를 놓쳤어" },
      { text: "and took a cab", role: 'action', ko: "그래서 택시 탔어" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "오래 끌지 말고 핵심부터 가자. (long story short)",
    blankIdx: 1,
    distractors: ["on the fence", "nipping to the loo", "a quick hand"]
  },
  {
    id: 'sn-50', level: 'native', unit: "Native · US 구어",
    ko: "너 진짜 오늘 폼 미쳤다! (killed it / nailed it)",
    chunks: [
      { text: "Dude, you totally", role: 'core', ko: "야, 너 진짜 완전히" },
      { text: "nailed that speech", role: 'action', ko: "그 발표 찢었다!" },
      { text: "everyone loved it", role: 'why', ko: "모두가 좋아했어" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "너 진짜 오늘 폼 미쳤다! (killed it / nailed it)",
    blankIdx: 1,
    distractors: ["check out that spot", "it’s definitely worth a shot", "the best pizza"]
  },
  {
    id: 'sn-51', level: 'native', unit: "Native · UK 표현",
    ko: "친구야, 고마워! (mate / cheers)",
    chunks: [
      { text: "Cheers, mate", role: 'core', ko: "고마워, 친구! (영국)" },
      { text: "for grabbing the coffees", role: 'why', ko: "커피 사 와 줘서" },
      { text: "this morning", role: 'when', ko: "오늘 아침에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "친구야, 고마워! (mate / cheers)",
    blankIdx: 1,
    distractors: ["play it by ear", "catch you later", "outside today"]
  },
  {
    id: 'sn-52', level: 'native', unit: "Native · UK 표현",
    ko: "오늘 날씨 끝내준다, 그치? (innit = isn't it)",
    chunks: [
      { text: "Lovely weather", role: 'core', ko: "날씨 정말 좋네" },
      { text: "out today, innit", role: 'when', ko: "오늘 밖이, 그치? (UK)" },
      { text: "fancy a walk", role: 'why', ko: "산책할래?" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "오늘 날씨 끝내준다, 그치? (innit = isn't it)",
    blankIdx: 1,
    distractors: ["a couple minutes", "my jacket real quick", "we’ll always back you up"]
  },
  {
    id: 'sn-53', level: 'native', unit: "Native · UK 표현",
    ko: "차 한 잔 마실래? (cuppa = cup of tea)",
    chunks: [
      { text: "Fancy a quick", role: 'core', ko: "한 잔 할래? (UK)" },
      { text: "cuppa right now", role: 'action', ko: "따뜻한 차 한 잔 (cuppa)" },
      { text: "in the kitchen", role: 'where', ko: "부엌에서" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "차 한 잔 마실래? (cuppa = cup of tea)",
    blankIdx: 1,
    distractors: ["beat around the bush", "outside the bakery", "it’s definitely worth a shot"]
  },
  {
    id: 'sn-54', level: 'native', unit: "Native · UK 표현",
    ko: "나 오늘 완전히 녹초가 됐어! (knackered)",
    chunks: [
      { text: "I am absolutely", role: 'core', ko: "나 완전" },
      { text: "knackered tonight", role: 'action', ko: "기진맥진이야 (UK: exhausted)" },
      { text: "after that shift", role: 'when', ko: "그 교대 근무 끝나고" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "나 오늘 완전히 녹초가 됐어! (knackered)",
    blankIdx: 1,
    distractors: ["catching a film", "the mick out of me", "gonna stress out"]
  },
  {
    id: 'sn-55', level: 'native', unit: "Native · UK 표현",
    ko: "합격 소식 듣고 진짜 날아갈 듯 기뻤어! (chuffed)",
    chunks: [
      { text: "I was dead chuffed", role: 'core', ko: "진짜 너무 기뻤어 (UK)" },
      { text: "to hear the news", role: 'why', ko: "그 소식을 들어서" },
      { text: "about your exam", role: 'where', ko: "네 시험 합격 소식" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "합격 소식 듣고 진짜 날아갈 듯 기뻤어! (chuffed)",
    blankIdx: 1,
    distractors: ["I’m easy either way", "it’s all sorted", "eat for dinner"]
  },
  {
    id: 'sn-56', level: 'native', unit: "Native · UK 표현",
    ko: "아, 그거 놓쳐서 너무 속상해. (gutted)",
    chunks: [
      { text: "I was properly gutted", role: 'core', ko: "진짜 너무 아쉬웠어 (UK)" },
      { text: "when they sold out", role: 'when', ko: "매진돼 버렸을 때" },
      { text: "before I clicked buy", role: 'when', ko: "내가 구매 누르기 전에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "아, 그거 놓쳐서 너무 속상해. (gutted)",
    blankIdx: 1,
    distractors: ["a quick hand", "gonna stress out", "only one hour left"]
  },
  {
    id: 'sn-57', level: 'native', unit: "Native · UK 표현",
    ko: "저 가게 뭔가 좀 수상하고 믿기 어렵네. (dodgy)",
    chunks: [
      { text: "That website looks", role: 'core', ko: "저 사이트 좀" },
      { text: "a bit dodgy", role: 'action', ko: "수상해 보여 (UK: sketchy)" },
      { text: "don’t enter your card", role: 'why', ko: "카드 번호 넣지 마" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "저 가게 뭔가 좀 수상하고 믿기 어렵네. (dodgy)",
    blankIdx: 1,
    distractors: ["the bus just left", "knackered tonight", "what happened there"]
  },
  {
    id: 'sn-58', level: 'native', unit: "Native · UK 표현",
    ko: "이거 5파운드밖에 안 했어! (quid = pound)",
    chunks: [
      { text: "It only cost me", role: 'core', ko: "겨우 ~밖에 안 했어" },
      { text: "five quid total", role: 'action', ko: "5파운드 (UK: quid)" },
      { text: "at the corner shop", role: 'where', ko: "동네 구멍가게에서" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "이거 5파운드밖에 안 했어! (quid = pound)",
    blankIdx: 1,
    distractors: ["gonna pour soon", "I need caffeine", "we’ll always back you up"]
  },
  {
    id: 'sn-59', level: 'native', unit: "Native · UK 표현",
    ko: "잠깐 화장실 좀 다녀올게. (loo = toilet)",
    chunks: [
      { text: "Excuse me, I’m just", role: 'core', ko: "잠깐 다녀올게" },
      { text: "nipping to the loo", role: 'where', ko: "화장실 좀 (UK: loo)" },
      { text: "be right back", role: 'when', ko: "금방 올게" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "잠깐 화장실 좀 다녀올게. (loo = toilet)",
    blankIdx: 1,
    distractors: ["in a fortnight", "grab some water", "or is it freezing"]
  },
  {
    id: 'sn-60', level: 'native', unit: "Native · UK 표현",
    ko: "그 남자 진짜 착하고 괜찮은 사람이야. (bloke)",
    chunks: [
      { text: "He’s a really", role: 'core', ko: "그는 정말" },
      { text: "sound bloke", role: 'action', ko: "괜찮은 남자야 (UK: bloke)" },
      { text: "you can trust him", role: 'why', ko: "믿을 만해" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "그 남자 진짜 착하고 괜찮은 사람이야. (bloke)",
    blankIdx: 1,
    distractors: ["or is it freezing", "drawing a blank", "I’m easy either way"]
  },
  {
    id: 'sn-61', level: 'native', unit: "Native · UK 표현",
    ko: "내 생각엔 비 올 것 같아. (reckon = think)",
    chunks: [
      { text: "I reckon it’s", role: 'core', ko: "내 생각엔 (UK: reckon)" },
      { text: "gonna pour soon", role: 'when', ko: "곧 폭우 쏟아질 것 같아" },
      { text: "better grab a brolly", role: 'action', ko: "우산 챙기는 게 좋겠어" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "내 생각엔 비 올 것 같아. (reckon = think)",
    blankIdx: 1,
    distractors: ["drawing a blank", "at the last minute", "what happened there"]
  },
  {
    id: 'sn-62', level: 'native', unit: "Native · UK 표현",
    ko: "오늘 밤에 영화 보러 갈래? (fancy = feel like)",
    chunks: [
      { text: "Do you fancy", role: 'core', ko: "하고 싶어? (UK: fancy)" },
      { text: "catching a film", role: 'action', ko: "영화 한 편 보는 거" },
      { text: "later this evening", role: 'when', ko: "오늘 저녁 늦게" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "오늘 밤에 영화 보러 갈래? (fancy = feel like)",
    blankIdx: 1,
    distractors: ["just don’t say", "check out that spot", "with a grain of salt"]
  },
  {
    id: 'sn-63', level: 'native', unit: "Native · UK 표현",
    ko: "걱정 마, 다 깔끔하게 해결됐어! (sorted)",
    chunks: [
      { text: "Don’t panic, mate", role: 'core', ko: "당황하지 마 친구" },
      { text: "it’s all sorted", role: 'action', ko: "다 해결됐어 (UK: sorted)" },
      { text: "we’re good to go", role: 'when', ko: "이제 출발하면 돼" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "걱정 마, 다 깔끔하게 해결됐어! (sorted)",
    blankIdx: 1,
    distractors: ["it’s definitely worth a shot", "until next payday", "let’s call it a day"]
  },
  {
    id: 'sn-64', level: 'native', unit: "Native · UK 표현",
    ko: "아주 정확하게 잘 짚었네! (spot on)",
    chunks: [
      { text: "That guess was", role: 'core', ko: "그 추측은" },
      { text: "absolutely spot on", role: 'action', ko: "완전히 정곡이야 (UK)" },
      { text: "couldn’t agree more", role: 'why', ko: "전적으로 동의해" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "아주 정확하게 잘 짚었네! (spot on)",
    blankIdx: 1,
    distractors: ["the mick out of me", "gotcha covered", "when they sold out"]
  },
  {
    id: 'sn-65', level: 'native', unit: "Native · UK 표현",
    ko: "오랜만에 잠깐 들러서 수다 좀 떨자! (pop in / chinwag)",
    chunks: [
      { text: "Pop in sometime", role: 'core', ko: "언제 한번 들러 (UK)" },
      { text: "for a proper chinwag", role: 'why', ko: "제대로 수다 좀 떨게 (chinwag)" },
      { text: "over some biscuits", role: 'where', ko: "비스킷 먹으면서" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "오랜만에 잠깐 들러서 수다 좀 떨자! (pop in / chinwag)",
    blankIdx: 1,
    distractors: ["a couple minutes", "this slow laptop", "not my cup of tea"]
  },
  {
    id: 'sn-66', level: 'native', unit: "Native · UK 표현",
    ko: "오늘 하루 종일 눈코 뜰 새 없이 바빴어. (flat out)",
    chunks: [
      { text: "I’ve been flat out", role: 'core', ko: "하루 종일 풀가동이었어 (UK)" },
      { text: "since nine o’clock", role: 'when', ko: "9시부터 지금까지" },
      { text: "barely had lunch", role: 'why', ko: "점심도 겨우 먹었어" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "오늘 하루 종일 눈코 뜰 새 없이 바빴어. (flat out)",
    blankIdx: 1,
    distractors: ["y’all up to", "nailed that speech", "this slow laptop"]
  },
  {
    id: 'sn-67', level: 'native', unit: "Native · UK 표현",
    ko: "월급날 전이라 나 지금 완전 텅장이야. (skint)",
    chunks: [
      { text: "I’m completely skint", role: 'core', ko: "나 완전 텅장이야 (UK: skint)" },
      { text: "until next payday", role: 'when', ko: "다음 월급날까지" },
      { text: "so let’s cook in", role: 'action', ko: "그러니 집에서 해 먹자" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "월급날 전이라 나 지금 완전 텅장이야. (skint)",
    blankIdx: 1,
    distractors: ["head home now", "gonna pour soon", "make this stuff up"]
  },
  {
    id: 'sn-68', level: 'native', unit: "Native · UK 표현",
    ko: "이거 진짜 끝내주게 맛있네! (brilliant)",
    chunks: [
      { text: "This fish and chips", role: 'core', ko: "이 피쉬앤칩스" },
      { text: "is absolutely brilliant", role: 'action', ko: "진짜 기가 막히네 (UK)" },
      { text: "best I’ve tried", role: 'why', ko: "먹어 본 중 최고야" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "이거 진짜 끝내주게 맛있네! (brilliant)",
    blankIdx: 1,
    distractors: ["a piece of cake", "for me tonight", "not my cup of tea"]
  },
  {
    id: 'sn-69', level: 'native', unit: "Native · UK 표현",
    ko: "줄 서서 기다리는 중이야. (queue up)",
    chunks: [
      { text: "We’ve been queuing", role: 'core', ko: "계속 줄 서 있어 (UK: queue)" },
      { text: "outside the bakery", role: 'where', ko: "빵집 밖에서" },
      { text: "for twenty minutes", role: 'when', ko: "20분 동안이나" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "줄 서서 기다리는 중이야. (queue up)",
    blankIdx: 1,
    distractors: ["it’s just a game", "when you’re free", "cuppa right now"]
  },
  {
    id: 'sn-70', level: 'native', unit: "Native · UK 표현",
    ko: "내일 저녁에 나한테 전화 한 통 줘. (give me a ring)",
    chunks: [
      { text: "Give me a ring", role: 'core', ko: "나한테 전화 줘 (UK: ring)" },
      { text: "when you’re free", role: 'when', ko: "시간 될 때" },
      { text: "around sevenish", role: 'when', ko: "7시쯤에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "내일 저녁에 나한테 전화 한 통 줘. (give me a ring)",
    blankIdx: 1,
    distractors: ["and grab your coat", "when I lost my phone", "crossed my mind"]
  },
  {
    id: 'sn-71', level: 'native', unit: "Native · UK 표현",
    ko: "2주 뒤에 다시 이야기하자. (fortnight = 2 weeks)",
    chunks: [
      { text: "Let’s catch up", role: 'core', ko: "다시 만나 얘기하자" },
      { text: "in a fortnight", role: 'when', ko: "2주 뒤에 (UK: fortnight)" },
      { text: "once things calm down", role: 'when', ko: "좀 잠잠해지면" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "2주 뒤에 다시 이야기하자. (fortnight = 2 weeks)",
    blankIdx: 1,
    distractors: ["check out that spot", "for a quick breather", "for grabbing the coffees"]
  },
  {
    id: 'sn-72', level: 'native', unit: "Native · UK 표현",
    ko: "지금은 그냥 꾸물거리지 말고 바로 출발하자. (faff around)",
    chunks: [
      { text: "Stop faffing around", role: 'core', ko: "그만 꾸물거리고 (UK: faff)" },
      { text: "and grab your coat", role: 'action', ko: "얼른 코트 챙겨" },
      { text: "the train won’t wait", role: 'why', ko: "기차는 안 기다려 줘" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "지금은 그냥 꾸물거리지 말고 바로 출발하자. (faff around)",
    blankIdx: 1,
    distractors: ["on the fence", "way better than planned", "the bus just left"]
  },
  {
    id: 'sn-73', level: 'native', unit: "Native · UK 표현",
    ko: "이건 진짜 장난하듯 놀리는 거지? (take the mick)",
    chunks: [
      { text: "Are you taking", role: 'core', ko: "너 지금 ~하는 거야?" },
      { text: "the mick out of me", role: 'action', ko: "나 놀리는 거지? (UK)" },
      { text: "I know you’re joking", role: 'why', ko: "농담인 거 다 알아" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "이건 진짜 장난하듯 놀리는 거지? (take the mick)",
    blankIdx: 1,
    distractors: ["when you’re free", "it’s just a game", "just don’t say"]
  },
  {
    id: 'sn-74', level: 'native', unit: "Native · UK 표현",
    ko: "자질구레한 물건 몇 개만 사면 돼. (bits and bobs)",
    chunks: [
      { text: "I just need to pick up", role: 'core', ko: "몇 가지만 사 오면 돼" },
      { text: "a few bits and bobs", role: 'action', ko: "자질구레한 것들 (UK)" },
      { text: "from the market", role: 'where', ko: "시장에서" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "자질구레한 물건 몇 개만 사면 돼. (bits and bobs)",
    blankIdx: 1,
    distractors: ["when you’re free", "I’m easy either way", "told me sooner"]
  },
  {
    id: 'sn-75', level: 'native', unit: "Native · UK 표현",
    ko: "그대로 따라만 하면 끝이야! (Bob's your uncle)",
    chunks: [
      { text: "Plug this in", role: 'core', ko: "이거 꽂기만 하면" },
      { text: "press start, and", role: 'action', ko: "시작 버튼 누르면" },
      { text: "Bob’s your uncle", role: 'why', ko: "그걸로 끝이야! (UK)" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "그대로 따라만 하면 끝이야! (Bob's your uncle)",
    blankIdx: 1,
    distractors: ["sound bloke", "and grab your coat", "only one hour left"]
  },
  {
    id: 'sn-76', level: 'native', unit: "Native · 공통 구어",
    ko: "음, 솔직히 내 스타일은 아니야. (not my cup of tea)",
    chunks: [
      { text: "Thanks, though it’s", role: 'core', ko: "고맙지만 그건" },
      { text: "not my cup of tea", role: 'action', ko: "내 취향은 아니야" },
      { text: "maybe next time", role: 'when', ko: "다음에 기회 되면" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "음, 솔직히 내 스타일은 아니야. (not my cup of tea)",
    blankIdx: 1,
    distractors: ["right up my alley", "once you land", "make this stuff up"]
  },
  {
    id: 'sn-77', level: 'native', unit: "Native · 공통 구어",
    ko: "별말씀을요, 당연히 도와줘야죠. (don't mention it)",
    chunks: [
      { text: "Don’t mention it", role: 'core', ko: "별말씀을요" },
      { text: "happy to help anytime", role: 'action', ko: "언제든 기쁘게 도와줘요" },
      { text: "that’s what friends do", role: 'why', ko: "친구끼리 당연한 거죠" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "별말씀을요, 당연히 도와줘야죠. (don't mention it)",
    blankIdx: 1,
    distractors: ["outside the bakery", "the bus just left", "just don’t say"]
  },
  {
    id: 'sn-78', level: 'native', unit: "Native · 공통 구어",
    ko: "어느 쪽이든 난 다 좋아! (either way works)",
    chunks: [
      { text: "Either way works", role: 'core', ko: "어느 쪽이든 다 좋아" },
      { text: "for me tonight", role: 'when', ko: "난 오늘 밤" },
      { text: "whatever you prefer", role: 'why', ko: "네가 원하는 대로 해" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "어느 쪽이든 난 다 좋아! (either way works)",
    blankIdx: 1,
    distractors: ["eat for dinner", "cuppa right now", "gonna stress out"]
  },
  {
    id: 'sn-79', level: 'native', unit: "Native · 공통 구어",
    ko: "조금 이따 봐, 너무 늦게 오지 말고! (catch you later)",
    chunks: [
      { text: "Gotta run now", role: 'core', ko: "이제 가 봐야 해" },
      { text: "catch you later", role: 'when', ko: "이따가 다시 봐!" },
      { text: "don’t be a stranger", role: 'action', ko: "가끔 연락하고 지내" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "조금 이따 봐, 너무 늦게 오지 말고! (catch you later)",
    blankIdx: 1,
    distractors: ["check out that spot", "knackered tonight", "working on lately"]
  },
  {
    id: 'sn-80', level: 'native', unit: "Native · 공통 구어",
    ko: "이건 진짜 눈 감고도 하지! (piece of cake)",
    chunks: [
      { text: "That quiz was", role: 'core', ko: "그 퀴즈는 정말" },
      { text: "a piece of cake", role: 'action', ko: "식은 죽 먹기였어" },
      { text: "didn’t even break a sweat", role: 'why', ko: "힘 하나도 안 들었어" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "이건 진짜 눈 감고도 하지! (piece of cake)",
    blankIdx: 1,
    distractors: ["cuppa right now", "sound bloke", "not my cup of tea"]
  },
  {
    id: 'sn-81', level: 'native', unit: "Native · 공통 구어",
    ko: "지금 딱 막 생각났어! (just crossed my mind)",
    chunks: [
      { text: "Wait, something just", role: 'core', ko: "잠깐, 방금 뭐가" },
      { text: "crossed my mind", role: 'action', ko: "머릿속에 번쩍 떠올랐어" },
      { text: "about our trip", role: 'where', ko: "우리 여행에 대해" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "지금 딱 막 생각났어! (just crossed my mind)",
    blankIdx: 1,
    distractors: ["nipping to the loo", "cuppa right now", "only one hour left"]
  },
  {
    id: 'sn-82', level: 'native', unit: "Native · 공통 구어",
    ko: "오늘 아침엔 진짜 늦잠 잘 뻔했어. (close call)",
    chunks: [
      { text: "Whoa, that was", role: 'core', ko: "와, 진짜" },
      { text: "a close call", role: 'action', ko: "아슬아슬했다!" },
      { text: "barely caught the bus", role: 'why', ko: "버스 간신히 탔어" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "오늘 아침엔 진짜 늦잠 잘 뻔했어. (close call)",
    blankIdx: 1,
    distractors: ["kinda slow", "wiped out today", "gotcha covered"]
  },
  {
    id: 'sn-83', level: 'native', unit: "Native · 공통 구어",
    ko: "우리 지금 완전 같은 생각 하고 있었네! (great minds think alike)",
    chunks: [
      { text: "No way, I said that too", role: 'core', ko: "설마, 나도 똑같이 말했어" },
      { text: "great minds think alike", role: 'action', ko: "통하는 사람들끼리 같네!" },
      { text: "let’s go get ramen", role: 'where', ko: "라면 먹으러 가자" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "우리 지금 완전 같은 생각 하고 있었네! (great minds think alike)",
    blankIdx: 1,
    distractors: ["grab some water", "what I expected", "we’ll always back you up"]
  },
  {
    id: 'sn-84', level: 'native', unit: "Native · 공통 구어",
    ko: "난 그 부분에 대해선 할 말이 많아. (don't even get me started)",
    chunks: [
      { text: "Don’t even get me", role: 'core', ko: "말도 꺼내지 마" },
      { text: "started on traffic", role: 'where', ko: "교통 체증 얘긴 시작도 마" },
      { text: "it took two hours", role: 'when', ko: "두 시간이나 걸렸어" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "난 그 부분에 대해선 할 말이 많아. (don't even get me started)",
    blankIdx: 1,
    distractors: ["my jacket real quick", "if y’all are going", "nipping to the loo"]
  },
  {
    id: 'sn-85', level: 'native', unit: "Native · 공통 구어",
    ko: "진짜 딱 필요한 순간에 왔네! (right on cue)",
    chunks: [
      { text: "Oh, here’s our food", role: 'core', ko: "오, 우리 음식 나왔네" },
      { text: "right on cue", role: 'when', ko: "딱 맞춘 타이밍에!" },
      { text: "I was starving", role: 'why', ko: "배고파 죽는 줄" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "진짜 딱 필요한 순간에 왔네! (right on cue)",
    blankIdx: 1,
    distractors: ["and grab your coat", "when I lost my phone", "get some solid sleep"]
  },
  {
    id: 'sn-86', level: 'native', unit: "Native · 공통 구어",
    ko: "조금만 더 버티면 금방 끝나! (hang in there)",
    chunks: [
      { text: "Hang in there", role: 'core', ko: "조금만 더 힘내!" },
      { text: "only one hour left", role: 'when', ko: "딱 한 시간 남았어" },
      { text: "then we’re free", role: 'when', ko: "그럼 이제 끝이야" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "조금만 더 버티면 금방 끝나! (hang in there)",
    blankIdx: 1,
    distractors: ["five quid total", "grab some water", "absolutely spot on"]
  },
  {
    id: 'sn-87', level: 'native', unit: "Native · 공통 구어",
    ko: "완전 잊고 있었네, 알려 줘서 고마워. (good catch)",
    chunks: [
      { text: "Whoa, good catch", role: 'core', ko: "와, 잘 잡아냈네!" },
      { text: "on that typo", role: 'where', ko: "그 오타를" },
      { text: "would’ve missed it", role: 'why', ko: "그냥 지나칠 뻔했어" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "완전 잊고 있었네, 알려 줘서 고마워. (good catch)",
    blankIdx: 1,
    distractors: ["on the fence", "outta coffee beans", "a quick hand"]
  },
  {
    id: 'sn-88', level: 'native', unit: "Native · 공통 구어",
    ko: "말해 뭐해, 두말할 필요도 없지. (goes without saying)",
    chunks: [
      { text: "It goes without saying", role: 'core', ko: "말할 필요도 없지" },
      { text: "we’ll always back you up", role: 'action', ko: "우리 늘 네 편이야" },
      { text: "no matter what", role: 'why', ko: "무슨 일이 있어도" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "말해 뭐해, 두말할 필요도 없지. (goes without saying)",
    blankIdx: 1,
    distractors: ["in a fortnight", "wiped out today", "started on traffic"]
  },
  {
    id: 'sn-89', level: 'native', unit: "Native · 공통 구어",
    ko: "나한테 딱 맞는 일인 것 같아. (cut out for)",
    chunks: [
      { text: "I don’t think I’m", role: 'core', ko: "나는 ~인 것 같지 않아" },
      { text: "cut out for mornings", role: 'when', ko: "아침형 인간 체질이" },
      { text: "need coffee first", role: 'why', ko: "커피가 먼저 필요해" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "나한테 딱 맞는 일인 것 같아. (cut out for)",
    blankIdx: 1,
    distractors: ["let’s call it a day", "a piece of cake", "happy to help anytime"]
  },
  {
    id: 'sn-90', level: 'native', unit: "Native · 공통 구어",
    ko: "갑자기 왜 그래, 무슨 안 좋은 일 있어? (out of the blue)",
    chunks: [
      { text: "She texted me", role: 'core', ko: "그녀가 문자 보냈어" },
      { text: "right out of the blue", role: 'when', ko: "완전 뜬금없이 갑자기" },
      { text: "after three years", role: 'when', ko: "3년 만에" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "갑자기 왜 그래, 무슨 안 좋은 일 있어? (out of the blue)",
    blankIdx: 1,
    distractors: ["gonna pour soon", "nipping to the loo", "catching a film"]
  },
  {
    id: 'sn-91', level: 'native', unit: "Native · 공통 구어",
    ko: "이건 진짜 한 번쯤 해 볼 만해. (worth a shot)",
    chunks: [
      { text: "Why not try it", role: 'core', ko: "한 번 해 보는 게 어때?" },
      { text: "it’s definitely worth a shot", role: 'action', ko: "분명 해 볼 만해" },
      { text: "nothing to lose", role: 'why', ko: "잃을 게 없잖아" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "이건 진짜 한 번쯤 해 볼 만해. (worth a shot)",
    blankIdx: 1,
    distractors: ["y’all up to", "when I lost my phone", "until next payday"]
  },
  {
    id: 'sn-92', level: 'native', unit: "Native · 공통 구어",
    ko: "이제 슬슬 진짜 일 시작하자. (get down to business)",
    chunks: [
      { text: "Alright, everyone", role: 'core', ko: "자 다들" },
      { text: "let’s get down to business", role: 'action', ko: "이제 본론으로 들어가자" },
      { text: "and finish this deck", role: 'action', ko: "이 자료 끝내자" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "이제 슬슬 진짜 일 시작하자. (get down to business)",
    blankIdx: 1,
    distractors: ["with a grain of salt", "for grabbing the coffees", "let’s wrap it up"]
  },
  {
    id: 'sn-93', level: 'native', unit: "Native · 공통 구어",
    ko: "그냥 내 기분 탓인가? (just me?)",
    chunks: [
      { text: "Is it just me", role: 'core', ko: "나만 그런가?" },
      { text: "or is it freezing", role: 'action', ko: "여기 진짜 춥지 않아?" },
      { text: "in this room today", role: 'where', ko: "오늘 이 방 안이" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "그냥 내 기분 탓인가? (just me?)",
    blankIdx: 1,
    distractors: ["cuppa right now", "test the waters", "a couple minutes"]
  },
  {
    id: 'sn-94', level: 'native', unit: "Native · 공통 구어",
    ko: "거의 다 끝났어, 조금만 기다려. (on the home stretch)",
    chunks: [
      { text: "We are finally", role: 'core', ko: "우리 드디어" },
      { text: "on the home stretch", role: 'action', ko: "막바지에 접어들었어" },
      { text: "one last step left", role: 'when', ko: "마지막 단계 하나 남음" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "거의 다 끝났어, 조금만 기다려. (on the home stretch)",
    blankIdx: 1,
    distractors: ["right out of the blue", "knackered tonight", "a close call"]
  },
  {
    id: 'sn-95', level: 'native', unit: "Native · 공통 구어",
    ko: "생각보다 훨씬 잘 풀렸어! (turned out great)",
    chunks: [
      { text: "It actually turned out", role: 'core', ko: "생각보다 실제로" },
      { text: "way better than planned", role: 'action', ko: "계획보다 훨씬 잘됐어" },
      { text: "everyone loved the vibe", role: 'why', ko: "다들 분위기 좋아함" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "생각보다 훨씬 잘 풀렸어! (turned out great)",
    blankIdx: 1,
    distractors: ["and grab your coat", "only one hour left", "right out of the blue"]
  },
  {
    id: 'sn-96', level: 'native', unit: "Native · 공통 구어",
    ko: "잠깐만 나 좀 나갔다 올게. (step out)",
    chunks: [
      { text: "I’m gonna step out", role: 'core', ko: "잠깐 나갔다 올게" },
      { text: "for a quick breather", role: 'why', ko: "잠시 바람 좀 쐬러" },
      { text: "back in five", role: 'when', ko: "5분 뒤에 올게" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "잠깐만 나 좀 나갔다 올게. (step out)",
    blankIdx: 1,
    distractors: ["great minds think alike", "right up my alley", "gonna stress out"]
  },
  {
    id: 'sn-97', level: 'native', unit: "Native · 공통 구어",
    ko: "내일 봐, 오늘 푹 쉬고! (take it easy)",
    chunks: [
      { text: "Take it easy today", role: 'core', ko: "오늘 무리하지 말고 쉬어" },
      { text: "get some solid sleep", role: 'action', ko: "푹 자고" },
      { text: "talk to you tomorrow", role: 'when', ko: "내일 얘기하자" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "내일 봐, 오늘 푹 쉬고! (take it easy)",
    blankIdx: 1,
    distractors: ["we can fix that", "a couple minutes", "what I expected"]
  },
  {
    id: 'sn-98', level: 'native', unit: "Native · 공통 구어",
    ko: "그건 네 마음대로 해, 상관없어. (up to you)",
    chunks: [
      { text: "Totally up to you", role: 'core', ko: "전적으로 네 마음대로 해" },
      { text: "I’m easy either way", role: 'action', ko: "난 어쨌든 상관없어" },
      { text: "just let me know", role: 'when', ko: "알려 주기만 해" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "그건 네 마음대로 해, 상관없어. (up to you)",
    blankIdx: 1,
    distractors: ["it’s definitely worth a shot", "catching a film", "just don’t say"]
  },
  {
    id: 'sn-99', level: 'native', unit: "Native · 공통 구어",
    ko: "이건 진짜 어이없어서 웃음만 나온다. (you can't make this up)",
    chunks: [
      { text: "I swear you can’t", role: 'core', ko: "진짜 이건" },
      { text: "make this stuff up", role: 'action', ko: "지어내지도 못할 일이야" },
      { text: "what a crazy day", role: 'when', ko: "정말 정신없는 하루였어" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "이건 진짜 어이없어서 웃음만 나온다. (you can't make this up)",
    blankIdx: 1,
    distractors: ["started on traffic", "on the home stretch", "for a proper chinwag"]
  },
  {
    id: 'sn-100', level: 'native', unit: "Native · 공통 구어",
    ko: "내가 미리 경고 안 했다고 하지 마! (don't say I didn't warn you)",
    chunks: [
      { text: "Fine, go ahead", role: 'core', ko: "좋아, 마음대로 해" },
      { text: "just don’t say", role: 'action', ko: "나중에 말하지 마" },
      { text: "I didn’t warn you", role: 'why', ko: "경고 안 했다고" }
    ],
    roleplayPrompt: "Say this naturally like a native speaker!",
    roleplayKo: "내가 미리 경고 안 했다고 하지 마! (don't say I didn't warn you)",
    blankIdx: 1,
    distractors: ["we can fix that", "working on lately", "head home now"]
  }
];
