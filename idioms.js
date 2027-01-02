/* ============================================================
   한영 스터디 v2.3.0 — 필수 고사성어(故事成語) 모듈
   400 authentic idioms organized by 한국어문회 level (5급~1급, 누적 1급 400선)
   Includes literal breakdown, Korean meaning, blank-char quiz & meaning quiz
   ============================================================ */

const IDIOM_DB = [
  /* ===== 5급 (30개) ===== */
  { id: 'id-1', grade: 5, hanja: '一石二鳥', reading: '일석이조', meaning: '한 가지 일로 두 가지 이익을 얻음', literal: '돌 하나에 새 두 마리', blankIdx: 2 },
  { id: 'id-2', grade: 5, hanja: '作心三日', reading: '작심삼일', meaning: '굳게 먹은 결심이 사흘을 못 감', literal: '먹은 마음이 사흘', blankIdx: 2 },
  { id: 'id-3', grade: 5, hanja: '十中八九', reading: '십중팔구', meaning: '거의 틀림없이 열에 여덟이나 아홉', literal: '열 가운데 여덟 아홉', blankIdx: 3 },
  { id: 'id-4', grade: 5, hanja: '自業自得', reading: '자업자득', meaning: '자기가 저지른 일의 결과를 자신이 받음', literal: '자기 업을 자기가 얻음', blankIdx: 2 },
  { id: 'id-5', grade: 5, hanja: '百聞不如一見', reading: '백문불여일견', meaning: '백 번 듣는 것보다 한 번 보는 것이 나음', literal: '백 번 듣는 게 한 번 봄만 못함', blankIdx: 4 },
  { id: 'id-6', grade: 5, hanja: '起死回生', reading: '기사회생', meaning: '거의 죽을 뻔하다가 다시 살아남', literal: '죽음에서 일어나 삶으로 돌아옴', blankIdx: 1 },
  { id: 'id-7', grade: 5, hanja: '東問西答', reading: '동문서답', meaning: '묻는 말에 엉뚱한 대답을 함', literal: '동쪽 물음에 서쪽 대답', blankIdx: 2 },
  { id: 'id-8', grade: 5, hanja: '易地思之', reading: '역지사지', meaning: '상대방의 입장에 서서 생각함', literal: '처지를 바꾸어 생각함', blankIdx: 0 },
  { id: 'id-9', grade: 5, hanja: '有備無患', reading: '유비무환', meaning: '미리 준비가 되어 있으면 걱정이 없음', literal: '준비가 있으면 근심이 없음', blankIdx: 3 },
  { id: 'id-10', grade: 5, hanja: '七顚八起', reading: '칠전팔기', meaning: '여러 번 실패해도 굴하지 않고 다시 일어남', literal: '일곱 번 넘어져도 여덟 번 일어남', blankIdx: 3 },
  { id: 'id-11', grade: 5, hanja: '一擧兩得', reading: '일거양득', meaning: '한 번의 행동으로 두 가지 이익을 얻음', literal: '한 번 들어 두 가지를 얻음', blankIdx: 2 },
  { id: 'id-12', grade: 5, hanja: '一石三鳥', reading: '일석삼조', meaning: '한 가지 일로 세 가지 이익을 얻음', literal: '돌 하나에 새 세 마리', blankIdx: 2 },
  { id: 'id-13', grade: 5, hanja: '男女老少', reading: '남녀노소', meaning: '남자, 여자, 늙은이, 젊은이를 모두 아우름', literal: '남자와 여자, 늙은이와 젊은이', blankIdx: 2 },
  { id: 'id-14', grade: 5, hanja: '春夏秋冬', reading: '춘하추동', meaning: '사계절 전체 또는 한 해의 모든 때', literal: '봄, 여름, 가을, 겨울', blankIdx: 1 },
  { id: 'id-15', grade: 5, hanja: '東西南北', reading: '동서남북', meaning: '사방의 모든 방향', literal: '동쪽, 서쪽, 남쪽, 북쪽', blankIdx: 2 },
  { id: 'id-16', grade: 5, hanja: '晝耕夜讀', reading: '주경야독', meaning: '낮에는 일하고 밤에는 공부함', literal: '낮에 밭 갈고 밤에 글 읽음', blankIdx: 2 },
  { id: 'id-17', grade: 5, hanja: '先公後私', reading: '선공후사', meaning: '공적인 일을 먼저 하고 사적인 일을 나중으로 미룸', literal: '공을 먼저, 사를 뒤에', blankIdx: 1 },
  { id: 'id-18', grade: 5, hanja: '少貪大失', reading: '소탐대실', meaning: '작은 것을 탐하다가 큰 것을 잃음', literal: '작은 것을 탐내어 큰 것을 잃음', blankIdx: 1 },
  { id: 'id-19', grade: 5, hanja: '有始有終', reading: '유시유종', meaning: '처음과 끝이 한결같이 잘 마무리됨', literal: '시작이 있고 끝도 있음', blankIdx: 3 },
  { id: 'id-20', grade: 5, hanja: '龍頭蛇尾', reading: '용두사미', meaning: '시작은 거창하지만 끝이 흐지부지함', literal: '용의 머리에 뱀의 꼬리', blankIdx: 2 },
  { id: 'id-21', grade: 5, hanja: '千載一遇', reading: '천재일우', meaning: '천 년에 한 번 만날 만큼 아주 드문 좋은 기회', literal: '천 년에 한 번 만남', blankIdx: 3 },
  { id: 'id-22', grade: 5, hanja: '百戰百勝', reading: '백전백승', meaning: '싸울 때마다 모두 이김', literal: '백 번 싸워 백 번 이김', blankIdx: 3 },
  { id: 'id-23', grade: 5, hanja: '一言半句', reading: '일언반구', meaning: '단 한마디의 말이나 글귀', literal: '한 마디 말과 반 구절', blankIdx: 2 },
  { id: 'id-24', grade: 5, hanja: '三顧草廬', reading: '삼고초려', meaning: '인재를 얻기 위해 정성을 다해 찾아감', literal: '초가집을 세 번 돌아봄', blankIdx: 2 },
  { id: 'id-25', grade: 5, hanja: '四通八達', reading: '사통팔달', meaning: '길이나 교통이 사방으로 막힘없이 통함', literal: '사방으로 통하고 팔방으로 닿음', blankIdx: 2 },
  { id: 'id-26', grade: 5, hanja: '九死一生', reading: '구사일생', meaning: '거의 죽을 뻔한 고비를 넘기고 겨우 살아남', literal: '아홉 번 죽고 한 번 삼', blankIdx: 2 },
  { id: 'id-27', grade: 5, hanja: '大東小異', reading: '대동소이', meaning: '큰 차이는 없고 작은 부분만 조금 다름', literal: '크게 같고 작게 다름', blankIdx: 2 },
  { id: 'id-28', grade: 5, hanja: '多多益善', reading: '다다익선', meaning: '많으면 많을수록 더욱 좋음', literal: '많을수록 더욱 좋음', blankIdx: 2 },
  { id: 'id-29', grade: 5, hanja: '家和萬事成', reading: '가화만사성', meaning: '집안이 화목하면 모든 일이 잘 이루어짐', literal: '집이 화목하면 만사가 이루어짐', blankIdx: 1 },
  { id: 'id-30', grade: 5, hanja: '以心傳心', reading: '이심전심', meaning: '말하지 않아도 마음과 마음으로 뜻이 통함', literal: '마음으로 마음을 전함', blankIdx: 2 },
  /* ===== 4급 (65개) ===== */
  { id: 'id-31', grade: 4, hanja: '苦盡甘來', reading: '고진감래', meaning: '고생 끝에 즐거움이 옴', literal: '쓴 것이 다하면 단 것이 옴', blankIdx: 2 },
  { id: 'id-32', grade: 4, hanja: '同苦同樂', reading: '동고동락', meaning: '괴로움과 즐거움을 함께 나눔', literal: '같이 괴롭고 같이 즐거움', blankIdx: 1 },
  { id: 'id-33', grade: 4, hanja: '溫故知新', reading: '온고지신', meaning: '옛것을 익혀 새것을 깨달음', literal: '옛것을 익히고 새것을 앎', blankIdx: 1 },
  { id: 'id-34', grade: 4, hanja: '塞翁之馬', reading: '새옹지마', meaning: '인생의 길흉화복은 예측하기 어려움', literal: '변방 노인의 말', blankIdx: 3 },
  { id: 'id-35', grade: 4, hanja: '雪上加霜', reading: '설상가상', meaning: '어려운 일 위에 더 어려운 일이 겹침', literal: '눈 위에 서리가 더해짐', blankIdx: 2 },
  { id: 'id-36', grade: 4, hanja: '過猶不及', reading: '과유불급', meaning: '지나친 것은 미치지 못한 것과 같음', literal: '지나침은 못 미침과 같음', blankIdx: 0 },
  { id: 'id-37', grade: 4, hanja: '因果應報', reading: '인과응보', meaning: '지은 원인에 따라 결과가 돌아옴', literal: '원인과 결과에 따라 갚음', blankIdx: 1 },
  { id: 'id-38', grade: 4, hanja: '百發百中', reading: '백발백중', meaning: '하는 일이나 예상이 모두 들어맞음', literal: '백 번 쏘아 백 번 맞힘', blankIdx: 3 },
  { id: 'id-39', grade: 4, hanja: '半信半疑', reading: '반신반의', meaning: '조금 믿으면서도 한편으로 의심함', literal: '반은 믿고 반은 의심함', blankIdx: 1 },
  { id: 'id-40', grade: 4, hanja: '千差萬別', reading: '천차만별', meaning: '여러 가지 사물이 모두 다르고 구별됨', literal: '천 가지 차이와 만 가지 구별', blankIdx: 3 },
  { id: 'id-41', grade: 4, hanja: '我田引水', reading: '아전인수', meaning: '자기에게만 이롭게 생각하고 행동함', literal: '내 논에 물 대기', blankIdx: 2 },
  { id: 'id-42', grade: 4, hanja: '朝令暮改', reading: '조령모개', meaning: '지시나 방침을 자주 바꿔 믿기 어려움', literal: '아침 명령을 저녁에 고침', blankIdx: 2 },
  { id: 'id-43', grade: 4, hanja: '內憂外患', reading: '내우외환', meaning: '안팎으로 닥친 걱정거리와 어려움', literal: '안의 근심과 밖의 환난', blankIdx: 2 },
  { id: 'id-44', grade: 4, hanja: '先見之明', reading: '선견지명', meaning: '앞일을 미리 내다보는 밝은 지혜', literal: '먼저 보는 밝음', blankIdx: 1 },
  { id: 'id-45', grade: 4, hanja: '他山之石', reading: '타산지석', meaning: '남의 실수나 단점도 내 배움의 본보기로 삼음', literal: '다른 산의 돌', blankIdx: 3 },
  { id: 'id-46', grade: 4, hanja: '結者解之', reading: '결자해지', meaning: '일을 저지른 사람이 스스로 해결해야 함', literal: '묶은 자가 그것을 품', blankIdx: 2 },
  { id: 'id-47', grade: 4, hanja: '見物生心', reading: '견물생심', meaning: '좋은 물건을 보면 갖고 싶은 마음이 생김', literal: '물건을 보고 마음이 생김', blankIdx: 2 },
  { id: 'id-48', grade: 4, hanja: '牛耳讀經', reading: '우이독경', meaning: '아무리 가르쳐도 알아듣지 못함', literal: '소 귀에 경 읽기', blankIdx: 2 },
  { id: 'id-49', grade: 4, hanja: '門前成市', reading: '문전성시', meaning: '찾아오는 사람이 많아 집 앞이 시장 같음', literal: '문 앞이 시장을 이룸', blankIdx: 3 },
  { id: 'id-50', grade: 4, hanja: '東奔西走', reading: '동분서주', meaning: '이리저리 매우 바쁘게 뛰어다님', literal: '동으로 달리고 서로 달림', blankIdx: 1 },
  { id: 'id-51', grade: 4, hanja: '一魚濁水', reading: '일어탁수', meaning: '한 사람의 잘못이 전체를 흐리게 함', literal: '물고기 한 마리가 물을 흐림', blankIdx: 2 },
  { id: 'id-52', grade: 4, hanja: '二律背反', reading: '이율배반', meaning: '두 가지 원칙이 서로 충돌해 양립할 수 없음', literal: '두 법칙이 서로 등짐', blankIdx: 2 },
  { id: 'id-53', grade: 4, hanja: '三寒四溫', reading: '삼한사온', meaning: '사흘 춥고 나흘 따뜻한 겨울 날씨', literal: '세 번 춥고 네 번 따뜻함', blankIdx: 2 },
  { id: 'id-54', grade: 4, hanja: '四面八方', reading: '사면팔방', meaning: '동서남북과 그 사이의 모든 방향', literal: '네 면과 여덟 방향', blankIdx: 2 },
  { id: 'id-55', grade: 4, hanja: '五里霧中', reading: '오리무중', meaning: '일의 갈피나 상황을 전혀 알 수 없음', literal: '오 리나 되는 안개 속', blankIdx: 2 },
  { id: 'id-56', grade: 4, hanja: '六韜三略', reading: '육도삼략', meaning: '뛰어난 병법이나 훌륭한 계책을 비유함', literal: '육도와 삼략이라는 병서', blankIdx: 2 },
  { id: 'id-57', grade: 4, hanja: '七步之才', reading: '칠보지재', meaning: '일곱 걸음 걷는 사이에 시를 지을 만큼 뛰어난 재주', literal: '일곱 걸음의 재주', blankIdx: 3 },
  { id: 'id-58', grade: 4, hanja: '八方美人', reading: '팔방미인', meaning: '어느 방면에서나 두루 뛰어나고 잘하는 사람', literal: '팔방으로 아름다운 사람', blankIdx: 2 },
  { id: 'id-59', grade: 4, hanja: '九折羊腸', reading: '구절양장', meaning: '길이 양의 창자처럼 몹시 험하고 구불구불함', literal: '아홉 번 꺾인 양의 창자', blankIdx: 2 },
  { id: 'id-60', grade: 4, hanja: '十匙一飯', reading: '십시일반', meaning: '여러 사람이 조금씩 힘을 보태면 큰 도움이 됨', literal: '열 숟가락이 한 그릇 밥', blankIdx: 2 },
  { id: 'id-61', grade: 4, hanja: '一念通天', reading: '일념통천', meaning: '마음을 한곳에 쏟으면 하늘도 감동해 이루어짐', literal: '한 생각이 하늘에 통함', blankIdx: 2 },
  { id: 'id-62', grade: 4, hanja: '一觸卽發', reading: '일촉즉발', meaning: '조금만 건드려도 바로 터질 듯한 위태로운 상태', literal: '한 번 닿으면 곧 터짐', blankIdx: 2 },
  { id: 'id-63', grade: 4, hanja: '一瀉千里', reading: '일사천리', meaning: '일이 거침없이 아주 빠르게 진행됨', literal: '한 번 쏟아져 천 리를 감', blankIdx: 1 },
  { id: 'id-64', grade: 4, hanja: '一刀兩斷', reading: '일도양단', meaning: '머뭇거리지 않고 단번에 결정하거나 처리함', literal: '한 칼에 둘로 자름', blankIdx: 2 },
  { id: 'id-65', grade: 4, hanja: '一進一退', reading: '일진일퇴', meaning: '나아갔다가 물러섰다가 하며 진전이 더딤', literal: '한 번 나아가고 한 번 물러남', blankIdx: 2 },
  { id: 'id-66', grade: 4, hanja: '一朝一夕', reading: '일조일석', meaning: '아주 짧은 기간을 이르는 말', literal: '하루아침과 하루저녁', blankIdx: 2 },
  { id: 'id-67', grade: 4, hanja: '一言之下', reading: '일언지하', meaning: '단 한마디로 곧바로 거절하거나 결정함', literal: '한마디 말 아래', blankIdx: 2 },
  { id: 'id-68', grade: 4, hanja: '二心同體', reading: '이심동체', meaning: '두 사람이지만 마음과 몸이 하나 같음', literal: '둘의 마음이 한 몸', blankIdx: 2 },
  { id: 'id-69', grade: 4, hanja: '口蜜腹劍', reading: '구밀복검', meaning: '겉으로는 달콤하게 말하지만 속으로는 해칠 생각을 품음', literal: '입에는 꿀, 배에는 칼', blankIdx: 2 },
  { id: 'id-70', grade: 4, hanja: '群盲撫象', reading: '군맹무상', meaning: '좁은 소견으로 전체를 잘못 판단함', literal: '눈먼 무리가 코끼리를 만짐', blankIdx: 2 },
  { id: 'id-71', grade: 4, hanja: '奇想天外', reading: '기상천외', meaning: '보통 생각으로는 미치지 못할 아주 기발한 발상', literal: '기이한 생각이 하늘 밖', blankIdx: 2 },
  { id: 'id-72', grade: 4, hanja: '多情多感', reading: '다정다감', meaning: '정이 많고 느낌을 잘 받아들이는 성품', literal: '정도 많고 감정도 많음', blankIdx: 2 },
  { id: 'id-73', grade: 4, hanja: '大驚失色', reading: '대경실색', meaning: '너무 놀라 얼굴빛이 변함', literal: '크게 놀라 얼굴빛을 잃음', blankIdx: 2 },
  { id: 'id-74', grade: 4, hanja: '道聽塗說', reading: '도청도설', meaning: '길에서 듣고 길에서 떠드는 근거 없는 소문', literal: '길에서 듣고 길에 말함', blankIdx: 2 },
  { id: 'id-75', grade: 4, hanja: '同病相憐', reading: '동병상련', meaning: '같은 처지에 있는 사람끼리 서로 불쌍히 여김', literal: '같은 병끼리 서로 가엾게 여김', blankIdx: 2 },
  { id: 'id-76', grade: 4, hanja: '得失相半', reading: '득실상반', meaning: '얻은 것과 잃은 것이 서로 비슷함', literal: '얻음과 잃음이 반반', blankIdx: 2 },
  { id: 'id-77', grade: 4, hanja: '萬事休矣', reading: '만사휴의', meaning: '모든 일이 다 끝장나서 어쩔 수 없음', literal: '만사가 쉬어 버림', blankIdx: 2 },
  { id: 'id-78', grade: 4, hanja: '無病長壽', reading: '무병장수', meaning: '병 없이 오래도록 건강하게 삼', literal: '병이 없고 오래 삼', blankIdx: 2 },
  { id: 'id-79', grade: 4, hanja: '半途而廢', reading: '반도이폐', meaning: '일을 중간에 그만두어 이루지 못함', literal: '길 절반에서 폐함', blankIdx: 3 },
  { id: 'id-80', grade: 4, hanja: '百折不屈', reading: '백절불굴', meaning: '수많은 실패와 어려움을 겪어도 굽히지 않음', literal: '백 번 꺾여도 굽히지 않음', blankIdx: 2 },
  { id: 'id-81', grade: 4, hanja: '不眠不休', reading: '불면불휴', meaning: '잠도 자지 않고 쉬지도 않고 몰두함', literal: '자지 않고 쉬지 않음', blankIdx: 2 },
  { id: 'id-82', grade: 4, hanja: '不可抗力', reading: '불가항력', meaning: '인간의 힘으로는 도저히 막을 수 없는 일', literal: '대항할 수 없는 힘', blankIdx: 2 },
  { id: 'id-83', grade: 4, hanja: '上行下效', reading: '상행하효', meaning: '윗사람이 행하는 것을 아랫사람이 본받음', literal: '위가 행하면 아래가 본받음', blankIdx: 2 },
  { id: 'id-84', grade: 4, hanja: '先發制人', reading: '선발제인', meaning: '먼저 움직여 상대를 제압함', literal: '먼저 출발해 남을 제압함', blankIdx: 2 },
  { id: 'id-85', grade: 4, hanja: '小康狀態', reading: '소강상태', meaning: '어지럽던 상황이 잠시 조용하고 안정됨', literal: '작게 편안한 상태', blankIdx: 1 },
  { id: 'id-86', grade: 4, hanja: '水魚之交', reading: '수어지교', meaning: '물과 물고기처럼 뗄 수 없이 친한 사이', literal: '물과 물고기의 사귐', blankIdx: 1 },
  { id: 'id-87', grade: 4, hanja: '安貧樂道', reading: '안빈낙도', meaning: '가난해도 마음을 편히 갖고 도를 즐김', literal: '가난에 편안하며 도를 즐김', blankIdx: 2 },
  { id: 'id-88', grade: 4, hanja: '弱肉强食', reading: '약육강식', meaning: '약한 자가 강한 자에게 먹힘', literal: '약한 고기를 강한 자가 먹음', blankIdx: 2 },
  { id: 'id-89', grade: 4, hanja: '語不成說', reading: '어불성설', meaning: '말이 이치에 전혀 맞지 않음', literal: '말이 설명을 이루지 못함', blankIdx: 2 },
  { id: 'id-90', grade: 4, hanja: '言行一致', reading: '언행일치', meaning: '말과 행동이 서로 같고 어긋나지 않음', literal: '말과 행실이 하나로 일치함', blankIdx: 2 },
  { id: 'id-91', grade: 4, hanja: '有名無實', reading: '유명무실', meaning: '이름만 그럴듯하고 실속은 없음', literal: '이름은 있으나 실속은 없음', blankIdx: 2 },
  { id: 'id-92', grade: 4, hanja: '自衛手段', reading: '자위수단', meaning: '스스로를 지키기 위한 방법', literal: '스스로 지키는 수단', blankIdx: 1 },
  { id: 'id-93', grade: 4, hanja: '前代未聞', reading: '전대미문', meaning: '이전 시대에는 들어본 적이 없는 놀라운 일', literal: '앞 시대에 듣지 못함', blankIdx: 2 },
  { id: 'id-94', grade: 4, hanja: '前無後無', reading: '전무후무', meaning: '전에도 없었고 앞으로도 없을 만큼 드문 일', literal: '앞에도 없고 뒤에도 없음', blankIdx: 2 },
  { id: 'id-95', grade: 4, hanja: '千軍萬馬', reading: '천군만마', meaning: '매우 많은 군사나 큰 힘이 되는 지원', literal: '천 명의 군사와 만 마리 말', blankIdx: 2 },
  /* ===== 3급 (105개) ===== */
  { id: 'id-96', grade: 3, hanja: '矛盾', reading: '모순', meaning: '말이나 행동의 앞뒤가 서로 맞지 않음', literal: '창과 방패', blankIdx: 1 },
  { id: 'id-97', grade: 3, hanja: '大器晩成', reading: '대기만성', meaning: '큰 그릇은 늦게 이루어짐, 크게 될 사람은 늦게 성공함', literal: '큰 그릇은 늦게 완성됨', blankIdx: 2 },
  { id: 'id-98', grade: 3, hanja: '事必歸正', reading: '사필귀정', meaning: '모든 일은 결국 반드시 바른길로 돌아감', literal: '일은 반드시 바름으로 돌아감', blankIdx: 3 },
  { id: 'id-99', grade: 3, hanja: '結草報恩', reading: '결초보은', meaning: '입은 은혜를 끝까지 잊지 않고 갚음', literal: '풀을 묶어 은혜를 갚음', blankIdx: 2 },
  { id: 'id-100', grade: 3, hanja: '刻舟求劍', reading: '각주구검', meaning: '시대가 변했는데도 융통성 없이 고집함', literal: '배에 새겨 칼을 찾음', blankIdx: 3 },
  { id: 'id-101', grade: 3, hanja: '烏飛梨落', reading: '오비이락', meaning: '아무 관계 없는 일이 우연히 겹쳐 의심받음', literal: '까마귀 날자 배 떨어짐', blankIdx: 2 },
  { id: 'id-102', grade: 3, hanja: '漁夫之利', reading: '어부지리', meaning: '둘이 다투는 틈을 타 제삼자가 이익을 얻음', literal: '어부의 이익', blankIdx: 3 },
  { id: 'id-103', grade: 3, hanja: '朝三暮四', reading: '조삼모사', meaning: '간사한 꾀로 남을 속여 농락함', literal: '아침에 셋 저녁에 넷', blankIdx: 2 },
  { id: 'id-104', grade: 3, hanja: '畫龍點睛', reading: '화룡점정', meaning: '가장 중요한 마지막 부분을 마무리해 완성함', literal: '용을 그리고 눈동자를 찍음', blankIdx: 3 },
  { id: 'id-105', grade: 3, hanja: '燈火可親', reading: '등화가친', meaning: '가을밤은 등불 가까이에서 책 읽기 좋음', literal: '등불을 가까이할 만함', blankIdx: 0 },
  { id: 'id-106', grade: 3, hanja: '螢雪之功', reading: '형설지공', meaning: '어려운 환경 속에서 열심히 공부해 얻은 보람', literal: '반딧불과 눈빛의 공적', blankIdx: 1 },
  { id: 'id-107', grade: 3, hanja: '殺身成仁', reading: '살신성인', meaning: '옳은 일을 위해 자신의 목숨을 아끼지 않음', literal: '몸을 희생해 어짊을 이룸', blankIdx: 3 },
  { id: 'id-108', grade: 3, hanja: '臥薪嘗膽', reading: '와신상담', meaning: '목표를 이루기 위해 온갖 어려움을 참아냄', literal: '장작 위에 눕고 쓸개를 맛봄', blankIdx: 2 },
  { id: 'id-109', grade: 3, hanja: '破竹之勢', reading: '파죽지세', meaning: '거침없이 내닫는 아주 거센 기세', literal: '대나무를 쪼개는 기세', blankIdx: 0 },
  { id: 'id-110', grade: 3, hanja: '孟母三遷', reading: '맹모삼천', meaning: '자녀 교육을 위해 환경을 중요하게 여김', literal: '맹자 어머니가 세 번 이사함', blankIdx: 3 },
  { id: 'id-111', grade: 3, hanja: '鶴首苦待', reading: '학수고대', meaning: '학의 목처럼 길게 빼고 애타게 기다림', literal: '학 머리로 간절히 기다림', blankIdx: 1 },
  { id: 'id-112', grade: 3, hanja: '刮目相對', reading: '괄목상대', meaning: '상대의 실력이 크게 늘어 눈을 비비고 다시 봄', literal: '눈을 비비며 서로 대함', blankIdx: 0 },
  { id: 'id-113', grade: 3, hanja: '切磋琢磨', reading: '절차탁마', meaning: '서로 돕고 배우며 학문과 덕을 갈고닦음', literal: '자르고 갈고 쪼고 닦음', blankIdx: 2 },
  { id: 'id-114', grade: 3, hanja: '一網打盡', reading: '일망타진', meaning: '한꺼번에 모조리 잡아들임', literal: '그물 하나로 모두 잡음', blankIdx: 1 },
  { id: 'id-115', grade: 3, hanja: '同床異夢', reading: '동상이몽', meaning: '같은 자리에 있으면서 서로 다른 생각을 함', literal: '같은 침상에 다른 꿈', blankIdx: 2 },
  { id: 'id-116', grade: 3, hanja: '知行合一', reading: '지행합일', meaning: '아는 것과 실천하는 것이 하나여야 함', literal: '앎과 행함이 하나로 합침', blankIdx: 1 },
  { id: 'id-117', grade: 3, hanja: '錦上添花', reading: '금상첨화', meaning: '좋은 일 위에 더 좋은 일이 더해짐', literal: '비단 위에 꽃을 더함', blankIdx: 2 },
  { id: 'id-118', grade: 3, hanja: '雪中送炭', reading: '설중송탄', meaning: '어려울 때 꼭 필요한 도움을 줌', literal: '눈 속에 숯을 보냄', blankIdx: 2 },
  { id: 'id-119', grade: 3, hanja: '桑田碧海', reading: '상전벽해', meaning: '세상이 몰라볼 정도로 크게 변함', literal: '뽕밭이 푸른 바다가 됨', blankIdx: 2 },
  { id: 'id-120', grade: 3, hanja: '百尺竿頭', reading: '백척간두', meaning: '매우 위태롭고 극한에 다다른 상황', literal: '백 자 높이 장대 끝', blankIdx: 2 },
  { id: 'id-121', grade: 3, hanja: '事半功倍', reading: '사반공배', meaning: '노력은 절반으로 효과는 두 배를 얻음', literal: '일은 반인데 공은 두 배', blankIdx: 3 },
  { id: 'id-122', grade: 3, hanja: '金科玉條', reading: '금과옥조', meaning: '꼭 지켜야 할 소중한 규칙이나 기준', literal: '금 같은 법과 옥 같은 조항', blankIdx: 2 },
  { id: 'id-123', grade: 3, hanja: '溫柔敦厚', reading: '온유돈후', meaning: '성품이 온화하고 부드러우며 인정이 두터움', literal: '따뜻하고 부드러우며 두터움', blankIdx: 2 },
  { id: 'id-124', grade: 3, hanja: '換骨奪胎', reading: '환골탈태', meaning: '모습이나 실력이 몰라보게 발전하고 바뀜', literal: '뼈를 바꾸고 태를 빼앗음', blankIdx: 2 },
  { id: 'id-125', grade: 3, hanja: '臨機應變', reading: '임기응변', meaning: '상황에 맞춰 재치 있게 대처함', literal: '기회에 임해 변통에 응함', blankIdx: 2 },
  { id: 'id-126', grade: 3, hanja: '實事求是', reading: '실사구시', meaning: '사실에 근거해 올바른 진리를 탐구함', literal: '실제 일에서 옳음을 구함', blankIdx: 3 },
  { id: 'id-127', grade: 3, hanja: '自繩自縛', reading: '자승자박', meaning: '자기가 한 말이나 행동에 스스로 얽매임', literal: '제 줄로 자기를 묶음', blankIdx: 3 },
  { id: 'id-128', grade: 3, hanja: '轉禍爲福', reading: '전화위복', meaning: '불행한 일이 바뀌어 오히려 복이 됨', literal: '화가 바뀌어 복이 됨', blankIdx: 1 },
  { id: 'id-129', grade: 3, hanja: '九牛一毛', reading: '구우일모', meaning: '많은 것 가운데 아주 작은 일부분', literal: '아홉 마리 소의 털 한 올', blankIdx: 2 },
  { id: 'id-130', grade: 3, hanja: '魚頭肉尾', reading: '어두육미', meaning: '물고기는 머리, 고기는 꼬리 쪽이 맛있음', literal: '물고기 머리와 고기 꼬리', blankIdx: 2 },
  { id: 'id-131', grade: 3, hanja: '孤立無援', reading: '고립무원', meaning: '홀로 떨어져 도와줄 사람이 아무도 없음', literal: '외롭게 서서 도움이 없음', blankIdx: 3 },
  { id: 'id-132', grade: 3, hanja: '群鷄一鶴', reading: '군계일학', meaning: '평범한 무리 속에 유독 뛰어난 한 사람', literal: '닭 무리 속 한 마리 학', blankIdx: 3 },
  { id: 'id-133', grade: 3, hanja: '各人各色', reading: '각인각색', meaning: '사람마다 성격이나 생김새가 제각각 다름', literal: '사람마다 색이 다름', blankIdx: 2 },
  { id: 'id-134', grade: 3, hanja: '肝膽相照', reading: '간담상조', meaning: '서로 속마음을 터놓고 깊이 사귐', literal: '간과 쓸개를 서로 비춤', blankIdx: 2 },
  { id: 'id-135', grade: 3, hanja: '甘言利說', reading: '감언이설', meaning: '달콤한 말과 이익이 될 만한 말로 남을 꾐', literal: '단 말과 이로운 설명', blankIdx: 2 },
  { id: 'id-136', grade: 3, hanja: '開門納賊', reading: '개문납적', meaning: '스스로 화근이나 적을 불러들임', literal: '문을 열어 도적을 들임', blankIdx: 2 },
  { id: 'id-137', grade: 3, hanja: '居安思危', reading: '거안사위', meaning: '편안할 때일수록 위태로움을 미리 생각함', literal: '편안에 거하며 위험을 생각함', blankIdx: 2 },
  { id: 'id-138', grade: 3, hanja: '格調高尙', reading: '격조고상', meaning: '품격이나 분위기가 높고 훌륭함', literal: '격식과 가락이 높고 숭상함', blankIdx: 2 },
  { id: 'id-139', grade: 3, hanja: '輕擧妄動', reading: '경거망동', meaning: '생각 없이 가볍고 함부로 행동함', literal: '가벼운 행동과 망령된 움직임', blankIdx: 2 },
  { id: 'id-140', grade: 3, hanja: '傾國之色', reading: '경국지색', meaning: '나라를 기울게 할 만큼 뛰어난 미인', literal: '나라를 기울이는 얼굴빛', blankIdx: 2 },
  { id: 'id-141', grade: 3, hanja: '鷄鳴狗盜', reading: '계명구도', meaning: '보잘것없는 잔재주라도 필요할 때 도움이 됨', literal: '닭 울음과 개 도둑질', blankIdx: 2 },
  { id: 'id-142', grade: 3, hanja: '公明正大', reading: '공명정대', meaning: '행동이나 태도가 떳떳하고 바름', literal: '공평하고 밝으며 바르고 큼', blankIdx: 2 },
  { id: 'id-143', grade: 3, hanja: '誇大妄想', reading: '과대망상', meaning: '실제보다 지나치게 크게 여기는 헛된 생각', literal: '과장해 크게 보는 망령된 생각', blankIdx: 2 },
  { id: 'id-144', grade: 3, hanja: '管窺蠡測', reading: '관규여측', meaning: '좁은 소견으로 넓은 세상을 헤아림', literal: '대롱으로 보고 바가지로 잼', blankIdx: 2 },
  { id: 'id-145', grade: 3, hanja: '曠日彌久', reading: '광일미구', meaning: '아무 성과 없이 헛되이 세월만 보냄', literal: '날을 비워 오래도록 끎', blankIdx: 2 },
  { id: 'id-146', grade: 3, hanja: '口傳心授', reading: '구전심수', meaning: '글이 아닌 말로 전하고 마음으로 익힘', literal: '입으로 전하고 마음으로 줌', blankIdx: 2 },
  { id: 'id-147', grade: 3, hanja: '國泰民安', reading: '국태민안', meaning: '나라는 태평하고 백성은 편안함', literal: '나라가 크고 백성이 평안함', blankIdx: 2 },
  { id: 'id-148', grade: 3, hanja: '君子豹變', reading: '군자표변', meaning: '군자는 잘못을 알면 표범 무늬처럼 확 바꿈', literal: '군자가 표범처럼 변함', blankIdx: 2 },
  { id: 'id-149', grade: 3, hanja: '窮餘之策', reading: '궁여지책', meaning: '막다른 지경에서 짜낸 어쩔 수 없는 꾀', literal: '궁한 나머지 나온 계책', blankIdx: 2 },
  { id: 'id-150', grade: 3, hanja: '近墨者黑', reading: '근묵자흑', meaning: '나쁜 사람과 가까이 지내면 그 영향을 받음', literal: '먹 가까이 가면 검어짐', blankIdx: 2 },
  { id: 'id-151', grade: 3, hanja: '近朱者赤', reading: '근주자적', meaning: '좋은 사람과 가까이 지내면 좋은 영향을 받음', literal: '주사 가까이 가면 붉어짐', blankIdx: 2 },
  { id: 'id-152', grade: 3, hanja: '金玉其外', reading: '금옥기외', meaning: '겉만 화려하고 속은 부실함', literal: '겉만 금과 옥 같음', blankIdx: 2 },
  { id: 'id-153', grade: 3, hanja: '急轉直下', reading: '급전직하', meaning: '상황이 갑자기 나쁘거나 빠르게 변함', literal: '급하게 굴러 곧장 떨어짐', blankIdx: 2 },
  { id: 'id-154', grade: 3, hanja: '氣高萬丈', reading: '기고만장', meaning: '일이 잘되어 기세가 매우 높아짐', literal: '기세가 만 길이나 높음', blankIdx: 2 },
  { id: 'id-155', grade: 3, hanja: '難兄難弟', reading: '난형난제', meaning: '누가 더 낫고 못하다고 가리기 어려움', literal: '형이라기도 아우라기도 어려움', blankIdx: 2 },
  { id: 'id-156', grade: 3, hanja: '囊中之錐', reading: '낭중지추', meaning: '뛰어난 인재는 숨겨도 저절로 드러남', literal: '주머니 속의 송곳', blankIdx: 3 },
  { id: 'id-157', grade: 3, hanja: '內剛外柔', reading: '내강외유', meaning: '겉은 부드러워 보이지만 속은 굳셈', literal: '속은 강하고 겉은 부드러움', blankIdx: 2 },
  { id: 'id-158', grade: 3, hanja: '勞心焦思', reading: '노심초사', meaning: '마음을 쓰며 몹시 애를 태움', literal: '마음을 수고롭게 하고 생각을 태움', blankIdx: 2 },
  { id: 'id-159', grade: 3, hanja: '單刀直入', reading: '단도직입', meaning: '둘러대지 않고 곧바로 본론으로 들어감', literal: '외칼로 곧장 들어감', blankIdx: 2 },
  { id: 'id-160', grade: 3, hanja: '大逆無道', reading: '대역무도', meaning: '도리에 어긋나는 매우 큰 반역 죄악', literal: '큰 반역에 도리가 없음', blankIdx: 2 },
  { id: 'id-161', grade: 3, hanja: '大意把握', reading: '대의파악', meaning: '글이나 말의 핵심적인 뜻을 알아냄', literal: '큰 뜻을 쥐어 잡음', blankIdx: 2 },
  { id: 'id-162', grade: 3, hanja: '德高望重', reading: '덕고망중', meaning: '덕이 높고 명망이 두터워 존경받음', literal: '덕이 높고 바라는 이가 많음', blankIdx: 2 },
  { id: 'id-163', grade: 3, hanja: '讀書百遍', reading: '독서백편', meaning: '책을 백 번 읽으면 뜻이 저절로 통함', literal: '글을 백 번 읽음', blankIdx: 2 },
  { id: 'id-164', grade: 3, hanja: '同歸於盡', reading: '동귀어진', meaning: '함께 싸우거나 망하여 다 같이 끝장남', literal: '함께 다함으로 돌아감', blankIdx: 2 },
  { id: 'id-165', grade: 3, hanja: '同聲相應', reading: '동성상응', meaning: '뜻이 같은 사람끼리 서로 호응함', literal: '같은 소리가 서로 응답함', blankIdx: 2 },
  { id: 'id-166', grade: 3, hanja: '同族相殘', reading: '동족상잔', meaning: '같은 민족이나 겨레끼리 서로 해침', literal: '같은 겨레가 서로 해침', blankIdx: 2 },
  { id: 'id-167', grade: 3, hanja: '馬耳東風', reading: '마이동풍', meaning: '남의 충고나 말을 흘려듣고 귀담아듣지 않음', literal: '말 귀에 동쪽 바람', blankIdx: 2 },
  { id: 'id-168', grade: 3, hanja: '萬古風霜', reading: '만고풍상', meaning: '오랜 세월 겪은 온갖 고난과 시련', literal: '만고의 바람과 서리', blankIdx: 2 },
  { id: 'id-169', grade: 3, hanja: '萬事亨通', reading: '만사형통', meaning: '모든 일이 아무 탈 없이 잘 이루어짐', literal: '만사가 막힘없이 통함', blankIdx: 2 },
  { id: 'id-170', grade: 3, hanja: '望洋之嘆', reading: '망양지탄', meaning: '남의 뛰어난 능력이나 큰 일에 감탄하며 탄식함', literal: '큰 바다를 바라보며 탄식함', blankIdx: 2 },
  { id: 'id-171', grade: 3, hanja: '脈絡相通', reading: '맥락상통', meaning: '서로의 뜻이나 흐름이 자연스럽게 이어짐', literal: '맥과 줄기가 서로 통함', blankIdx: 2 },
  { id: 'id-172', grade: 3, hanja: '滅私奉公', reading: '멸사봉공', meaning: '사적인 욕심을 버리고 공적인 일에 힘씀', literal: '사를 없애고 공을 받듦', blankIdx: 2 },
  { id: 'id-173', grade: 3, hanja: '名不虛傳', reading: '명불허전', meaning: '이름이나 명성이 헛되이 퍼진 것이 아님', literal: '이름이 헛되이 전해지지 않음', blankIdx: 2 },
  { id: 'id-174', grade: 3, hanja: '明若觀火', reading: '명약관화', meaning: '불을 보듯 매우 분명하고 환함', literal: '밝기가 불을 보는 듯함', blankIdx: 2 },
  { id: 'id-175', grade: 3, hanja: '無能無力', reading: '무능무력', meaning: '능력도 없고 힘도 전혀 없음', literal: '능함도 없고 힘도 없음', blankIdx: 2 },
  { id: 'id-176', grade: 3, hanja: '無雙之才', reading: '무쌍지재', meaning: '견줄 사람이 없을 만큼 뛰어난 재주', literal: '짝이 없는 재주', blankIdx: 2 },
  { id: 'id-177', grade: 3, hanja: '無爲徒食', reading: '무위도식', meaning: '일하지 않고 빈둥거리며 밥만 먹음', literal: '하는 일 없이 헛되이 먹음', blankIdx: 2 },
  { id: 'id-178', grade: 3, hanja: '物我一體', reading: '물아일체', meaning: '외부 사물과 내가 하나가 된 경지', literal: '사물과 내가 한 몸', blankIdx: 2 },
  { id: 'id-179', grade: 3, hanja: '物換星移', reading: '물환성이', meaning: '세월이 흘러 세상이 크게 바뀜', literal: '사물이 바뀌고 별이 옮겨감', blankIdx: 2 },
  { id: 'id-180', grade: 3, hanja: '半壁江山', reading: '반벽강산', meaning: '나라의 절반이 무너지거나 위태로운 형편', literal: '반쪽 벽 같은 강산', blankIdx: 2 },
  { id: 'id-181', grade: 3, hanja: '反面敎師', reading: '반면교사', meaning: '남의 나쁜 점이나 실패를 거울삼아 배움', literal: '반대 면의 스승', blankIdx: 2 },
  { id: 'id-182', grade: 3, hanja: '百年河淸', reading: '백년하청', meaning: '아무리 기다려도 이루어지기 어려운 일', literal: '백 년 기다려도 황하가 맑아짐', blankIdx: 2 },
  { id: 'id-183', grade: 3, hanja: '百戰老將', reading: '백전노장', meaning: '수많은 경험을 쌓아 능숙한 베테랑', literal: '백 번 싸운 늙은 장수', blankIdx: 2 },
  { id: 'id-184', grade: 3, hanja: '伯仲之勢', reading: '백중지세', meaning: '우열을 가리기 힘들 만큼 비슷한 실력', literal: '맏이와 둘째 같은 형세', blankIdx: 2 },
  { id: 'id-185', grade: 3, hanja: '法古創新', reading: '법고창신', meaning: '옛것을 본받되 새로운 것을 창조함', literal: '옛것을 법삼고 새것을 만듦', blankIdx: 2 },
  { id: 'id-186', grade: 3, hanja: '變化無雙', reading: '변화무쌍', meaning: '변화가 몹시 심하고 예측하기 어려움', literal: '변화가 견줄 데 없음', blankIdx: 2 },
  { id: 'id-187', grade: 3, hanja: '報本反始', reading: '보본반시', meaning: '근본에 보답하고 처음을 잊지 않음', literal: '근본에 갚고 처음으로 돌아감', blankIdx: 2 },
  { id: 'id-188', grade: 3, hanja: '不勞所得', reading: '불로소득', meaning: '일하지 않고 얻은 부당한 이익', literal: '일하지 않고 얻은 것', blankIdx: 2 },
  { id: 'id-189', grade: 3, hanja: '不問曲直', reading: '불문곡직', meaning: '옳고 그름을 따지지 않고 무조건 행동함', literal: '굽고 곧음을 묻지 않음', blankIdx: 2 },
  { id: 'id-190', grade: 3, hanja: '不撤晝夜', reading: '불철주야', meaning: '밤낮을 가리지 않고 쉬지 않고 힘씀', literal: '낮과 밤을 거두지 않음', blankIdx: 2 },
  { id: 'id-191', grade: 3, hanja: '不恥下問', reading: '불치하문', meaning: '아랫사람에게 묻는 것을 부끄러워하지 않음', literal: '아래에 묻기를 부끄러워 않음', blankIdx: 2 },
  { id: 'id-192', grade: 3, hanja: '非夢似夢', reading: '비몽사몽', meaning: '꿈인지 생시인지 분간이 안 되는 상태', literal: '꿈이 아닌 듯 꿈인 듯', blankIdx: 2 },
  { id: 'id-193', grade: 3, hanja: '事後藥方文', reading: '사후약방문', meaning: '일이 이미 지난 뒤에 뒤늦게 대책을 세움', literal: '일 끝난 뒤의 약 처방', blankIdx: 2 },
  { id: 'id-194', grade: 3, hanja: '山戰水戰', reading: '산전수전', meaning: '세상의 온갖 어려운 경험을 다 겪음', literal: '산의 싸움과 물의 싸움', blankIdx: 2 },
  { id: 'id-195', grade: 3, hanja: '三日天下', reading: '삼일천하', meaning: '권세나 영광이 아주 짧은 기간에 그침', literal: '사흘 동안의 천하', blankIdx: 2 },
  { id: 'id-196', grade: 3, hanja: '相扶相助', reading: '상부상조', meaning: '서로 돕고 의지함', literal: '서로 붙들고 서로 도움', blankIdx: 2 },
  { id: 'id-197', grade: 3, hanja: '上善若水', reading: '상선약수', meaning: '가장 훌륭한 선은 물처럼 낮고 부드러움', literal: '으뜸 선은 물과 같음', blankIdx: 2 },
  { id: 'id-198', grade: 3, hanja: '相生相剋', reading: '상생상극', meaning: '서로 돕기도 하고 서로 해치기도 함', literal: '서로 살리고 서로 이김', blankIdx: 2 },
  { id: 'id-199', grade: 3, hanja: '生殺與奪', reading: '생살여탈', meaning: '살리고 죽이며 주고 빼앗는 절대 권력', literal: '살리고 죽이고 주고 빼앗음', blankIdx: 2 },
  { id: 'id-200', grade: 3, hanja: '先憂後樂', reading: '선우후락', meaning: '근심은 먼저 하고 즐거움은 나중에 누림', literal: '먼저 근심하고 뒤에 즐김', blankIdx: 2 },
  /* ===== 2급 (100개) ===== */
  { id: 'id-201', grade: 2, hanja: '浩然之氣', reading: '호연지기', meaning: '하늘과 땅에 가득 찬 크고 올바른 기운', literal: '넓고 떳떳한 기운', blankIdx: 0 },
  { id: 'id-202', grade: 2, hanja: '塞耳盜鐘', reading: '새이도종', meaning: '자기 눈과 귀만 가리고 남도 모를 거라 여김', literal: '귀를 막고 종을 훔침', blankIdx: 2 },
  { id: 'id-203', grade: 2, hanja: '拔本塞源', reading: '발본색원', meaning: '잘못이나 폐단의 뿌리를 뽑고 근원을 막음', literal: '뿌리를 뽑고 근원을 막음', blankIdx: 1 },
  { id: 'id-204', grade: 2, hanja: '愚公移山', reading: '우공이산', meaning: '끊임없이 노력하면 불가능해 보이는 일도 해냄', literal: '어리석은 노인이 산을 옮김', blankIdx: 2 },
  { id: 'id-205', grade: 2, hanja: '管鮑之交', reading: '관포지교', meaning: '서로 믿고 변치 않는 아주 깊은 우정', literal: '관중과 포숙의 사귐', blankIdx: 3 },
  { id: 'id-206', grade: 2, hanja: '四面楚歌', reading: '사면초가', meaning: '사방이 적에게 둘러싸여 도움을 받을 데가 없음', literal: '사방에서 초나라 노랫소리', blankIdx: 2 },
  { id: 'id-207', grade: 2, hanja: '背水之陣', reading: '배수지진', meaning: '물러설 곳 없이 끝까지 맞서 싸우는 각오', literal: '강물을 등지고 친 진', blankIdx: 1 },
  { id: 'id-208', grade: 2, hanja: '焦眉之急', reading: '초미지급', meaning: '눈썹에 불이 붙을 만큼 매우 다급한 일', literal: '눈썹을 태우는 급함', blankIdx: 1 },
  { id: 'id-209', grade: 2, hanja: '完璧', reading: '완벽', meaning: '흠이나 결점이 전혀 없이 온전함', literal: '구슬을 온전히 돌려줌', blankIdx: 1 },
  { id: 'id-210', grade: 2, hanja: '伯樂一顧', reading: '백락일고', meaning: '숨은 인재를 알아보고 높여 줌', literal: '백락이 한 번 돌아봄', blankIdx: 2 },
  { id: 'id-211', grade: 2, hanja: '脣亡齒寒', reading: '순망치한', meaning: '가까운 사이가 무너지면 자신도 위태로움', literal: '입술이 없으면 이가 시림', blankIdx: 2 },
  { id: 'id-212', grade: 2, hanja: '走馬加鞭', reading: '주마가편', meaning: '잘하는 사람에게 더 힘내라고 격려함', literal: '달리는 말에 채찍질함', blankIdx: 3 },
  { id: 'id-213', grade: 2, hanja: '牽强附會', reading: '견강부회', meaning: '말이 안 되는 주장을 억지로 끌어다 붙임', literal: '억지로 끌어와 갖다 붙임', blankIdx: 2 },
  { id: 'id-214', grade: 2, hanja: '隔世之感', reading: '격세지감', meaning: '짧은 사이에 다른 세상처럼 크게 바뀐 느낌', literal: '세상이 막힌 듯한 느낌', blankIdx: 1 },
  { id: 'id-215', grade: 2, hanja: '麥秀之嘆', reading: '맥수지탄', meaning: '나라가 망한 뒤 옛 터를 보며 한탄함', literal: '보리가 무성함을 보며 탄식함', blankIdx: 3 },
  { id: 'id-216', grade: 2, hanja: '風前燈火', reading: '풍전등화', meaning: '바람 앞의 등불처럼 매우 위태로운 형편', literal: '바람 앞의 등불', blankIdx: 2 },
  { id: 'id-217', grade: 2, hanja: '舌戰群儒', reading: '설전군유', meaning: '여럿을 상대로 뛰어난 말솜씨로 논쟁을 이김', literal: '뭇 선비와 말로 싸움', blankIdx: 0 },
  { id: 'id-218', grade: 2, hanja: '首丘初心', reading: '수구초심', meaning: '근본과 고향을 잊지 않는 마음', literal: '여우가 언덕을 향하는 첫 마음', blankIdx: 2 },
  { id: 'id-219', grade: 2, hanja: '苛斂誅求', reading: '가렴주구', meaning: '백성에게 세금을 혹독하게 거두어 괴롭힘', literal: '가혹히 거두고 꾸짖어 구함', blankIdx: 2 },
  { id: 'id-220', grade: 2, hanja: '刻骨難忘', reading: '각골난망', meaning: '은혜가 뼈에 새겨져 잊기 어려움', literal: '뼈에 새겨 잊기 어려움', blankIdx: 2 },
  { id: 'id-221', grade: 2, hanja: '刻骨銘心', reading: '각골명심', meaning: '마음속 깊이 새겨 절대 잊지 않음', literal: '뼈에 새기고 마음에 새김', blankIdx: 2 },
  { id: 'id-222', grade: 2, hanja: '看過不可', reading: '간과불가', meaning: '그냥 지나쳐 넘길 수 없음', literal: '보고 지나칠 수 없음', blankIdx: 2 },
  { id: 'id-223', grade: 2, hanja: '感慨無量', reading: '감개무량', meaning: '느낌과 감동이 한없이 깊음', literal: '느낌이 헤아릴 수 없음', blankIdx: 2 },
  { id: 'id-224', grade: 2, hanja: '江河日下', reading: '강하일하', meaning: '형세가 날이 갈수록 나빠지고 기울어짐', literal: '강물이 날로 아래로 흐름', blankIdx: 2 },
  { id: 'id-225', grade: 2, hanja: '箇中眞味', reading: '개중진미', meaning: '그 속에서만 느낄 수 있는 참된 맛', literal: '그 가운데의 참된 맛', blankIdx: 2 },
  { id: 'id-226', grade: 2, hanja: '車載斗量', reading: '거재두량', meaning: '수레에 싣고 말로 잴 만큼 흔하고 많음', literal: '수레에 싣고 말로 잼', blankIdx: 2 },
  { id: 'id-227', grade: 2, hanja: '乾坤一擲', reading: '건곤일척', meaning: '운명이나 승부를 걸고 한판 승부함', literal: '하늘과 땅을 걸고 한 번 던짐', blankIdx: 2 },
  { id: 'id-228', grade: 2, hanja: '堅忍不拔', reading: '견인불발', meaning: '굳게 참고 견디어 마음이 흔들리지 않음', literal: '굳게 참고 뽑히지 않음', blankIdx: 2 },
  { id: 'id-229', grade: 2, hanja: '結繩之政', reading: '결승지정', meaning: '글자 없이 새끼줄 매듭으로 다스리던 순박한 정치', literal: '줄을 맺어 다스리던 정치', blankIdx: 2 },
  { id: 'id-230', grade: 2, hanja: '牽牛織女', reading: '견우직녀', meaning: '일 년에 한 번 만나는 애틋한 인연', literal: '소 모는 이와 베 짜는 이', blankIdx: 2 },
  { id: 'id-231', grade: 2, hanja: '傾聽不已', reading: '경청불이', meaning: '정성을 다해 귀 기울여 계속 들음', literal: '기울여 들음을 그치지 않음', blankIdx: 2 },
  { id: 'id-232', grade: 2, hanja: '鏡花水月', reading: '경화수월', meaning: '눈에는 보이나 손에 잡히지 않는 환상적 아름다움', literal: '거울 속 꽃과 물속 달', blankIdx: 2 },
  { id: 'id-233', grade: 2, hanja: '孤軍奮鬪', reading: '고군분투', meaning: '혼자서 힘겹게 버티며 애써 싸움', literal: '외로운 군사가 힘써 싸움', blankIdx: 2 },
  { id: 'id-234', grade: 2, hanja: '孤掌難鳴', reading: '고장난명', meaning: '혼자 힘으로는 어떤 일도 이루기 어려움', literal: '외로운 손바닥은 울지 못함', blankIdx: 2 },
  { id: 'id-235', grade: 2, hanja: '曲直分明', reading: '곡직분명', meaning: '옳고 그름이 뚜렷하게 가려짐', literal: '굽고 곧음이 분명함', blankIdx: 2 },
  { id: 'id-236', grade: 2, hanja: '骨肉相爭', reading: '골육상쟁', meaning: '같은 핏줄이나 가족끼리 서로 다툼', literal: '뼈와 살이 서로 다툼', blankIdx: 2 },
  { id: 'id-237', grade: 2, hanja: '攻守兼備', reading: '공수겸비', meaning: '공격과 수비 능력을 모두 갖춤', literal: '공격과 수비를 함께 갖춤', blankIdx: 2 },
  { id: 'id-238', grade: 2, hanja: '空中樓閣', reading: '공중누각', meaning: '근거가 없어 실현되기 어려운 헛된 계획', literal: '공중에 지은 누각', blankIdx: 2 },
  { id: 'id-239', grade: 2, hanja: '瓜田不納履', reading: '과전불납리', meaning: '오해받을 만한 행동은 처음부터 피함', literal: '오이 밭에서 신발을 고쳐 신지 않음', blankIdx: 2 },
  { id: 'id-240', grade: 2, hanja: '光風霽月', reading: '광풍제월', meaning: '마음이 맑고 깨끗해 거리낌이 없음', literal: '비 개인 뒤의 바람과 달', blankIdx: 2 },
  { id: 'id-241', grade: 2, hanja: '敎兎三窟', reading: '교토삼굴', meaning: '위기에 대비해 여러 가지 대책을 마련함', literal: '영리한 토끼는 굴을 셋 팜', blankIdx: 2 },
  { id: 'id-242', grade: 2, hanja: '口尙乳臭', reading: '구상유취', meaning: '아직 어려서 말과 행동이 유치하고 미숙함', literal: '입에서 아직 젖내 남', blankIdx: 2 },
  { id: 'id-243', grade: 2, hanja: '九泉之下', reading: '구천지하', meaning: '사람이 죽은 뒤 돌아간다는 저승', literal: '아홉 샘의 아래', blankIdx: 2 },
  { id: 'id-244', grade: 2, hanja: '群雄割據', reading: '군웅할거', meaning: '여러 영웅이나 세력이 각 지역을 나누어 다툼', literal: '뭇 영웅이 땅을 갈라 차지함', blankIdx: 2 },
  { id: 'id-245', grade: 2, hanja: '屈指之才', reading: '굴지지재', meaning: '손가락을 꼽을 만큼 뛰어난 인재', literal: '손가락 꼽는 재주', blankIdx: 2 },
  { id: 'id-246', grade: 2, hanja: '權謀術數', reading: '권모술수', meaning: '목적을 위해 수단을 가리지 않는 교활한 꾀', literal: '권변과 모략, 술수와 꾀', blankIdx: 2 },
  { id: 'id-247', grade: 2, hanja: '歸去來兮', reading: '귀거래혜', meaning: '벼슬을 버리고 고향으로 돌아감', literal: '돌아가리라 고향으로', blankIdx: 2 },
  { id: 'id-248', grade: 2, hanja: '金蘭之交', reading: '금란지교', meaning: '쇠처럼 단단하고 난초처럼 향기로운 우정', literal: '쇠와 난초의 사귐', blankIdx: 2 },
  { id: 'id-249', grade: 2, hanja: '錦衣還鄕', reading: '금의환향', meaning: '성공하여 고향으로 자랑스럽게 돌아옴', literal: '비단옷을 입고 고향에 돌아옴', blankIdx: 2 },
  { id: 'id-250', grade: 2, hanja: '奇貨可居', reading: '기화가거', meaning: '나중에 큰 이익을 얻을 수 있는 좋은 기회나 물건', literal: '기이한 재물을 쌓아 둠', blankIdx: 2 },
  { id: 'id-251', grade: 2, hanja: '旗幟鮮明', reading: '기치선명', meaning: '입장이나 태도가 아주 분명함', literal: '깃발이 선명함', blankIdx: 2 },
  { id: 'id-252', grade: 2, hanja: '南柯一夢', reading: '남가일몽', meaning: '인생의 부귀영화가 덧없는 꿈과 같음', literal: '남쪽 가지 아래의 한 꿈', blankIdx: 2 },
  { id: 'id-253', grade: 2, hanja: '南船北馬', reading: '남선북마', meaning: '세상 곳곳을 쉬지 않고 바쁘게 돌아다님', literal: '남쪽은 배, 북쪽은 말', blankIdx: 2 },
  { id: 'id-254', grade: 2, hanja: '內助之功', reading: '내조지공', meaning: '아내가 집안에서 남편을 도와 이룬 공', literal: '안에서 도운 공적', blankIdx: 2 },
  { id: 'id-255', grade: 2, hanja: '弩末之勢', reading: '노말지세', meaning: '기세가 꺾여 끝 무렵에 다다른 상태', literal: '쇠뇌 화살 끝의 힘', blankIdx: 2 },
  { id: 'id-256', grade: 2, hanja: '多岐亡羊', reading: '다기망양', meaning: '길이 여러 갈래로 나뉘어 목표를 잃음', literal: '갈래가 많아 양을 잃음', blankIdx: 2 },
  { id: 'id-257', grade: 2, hanja: '斷交絕緣', reading: '단교절연', meaning: '사귐을 끊고 인연을 완전히 절단함', literal: '교류를 끊고 인연을 끊음', blankIdx: 2 },
  { id: 'id-258', grade: 2, hanja: '斷機之戒', reading: '단기지계', meaning: '학문을 중도에 그만두지 말라는 엄한 가르침', literal: '베틀의 날실을 끊은 훈계', blankIdx: 2 },
  { id: 'id-259', grade: 2, hanja: '斷腸之哀', reading: '단장지애', meaning: '창자가 끊어질 듯 매우 슬픔', literal: '창자가 끊어지는 슬픔', blankIdx: 2 },
  { id: 'id-260', grade: 2, hanja: '大同團結', reading: '대동단결', meaning: '작은 차이를 넘어 모두가 크게 뭉침', literal: '크게 같아져 단결함', blankIdx: 2 },
  { id: 'id-261', grade: 2, hanja: '大書特筆', reading: '대서특필', meaning: '중요한 일을 크게 강조해 기록함', literal: '크게 쓰고 특별히 적음', blankIdx: 2 },
  { id: 'id-262', grade: 2, hanja: '大智若愚', reading: '대지약우', meaning: '정말 지혜로운 사람은 겉으로 어리석어 보임', literal: '큰 지혜는 어리석음 같음', blankIdx: 2 },
  { id: 'id-263', grade: 2, hanja: '道不拾遺', reading: '도불습유', meaning: '사회가 평안하고 도덕이 높아 떨어진 물건을 줍지 않음', literal: '길에서 떨어진 것을 줍지 않음', blankIdx: 2 },
  { id: 'id-264', grade: 2, hanja: '盜聽盜視', reading: '도청도시', meaning: '몰래 엿듣고 엿봄', literal: '훔쳐 듣고 훔쳐 봄', blankIdx: 2 },
  { id: 'id-265', grade: 2, hanja: '杜門不出', reading: '두문불출', meaning: '문을 닫고 밖에 나가지 않고 집에만 있음', literal: '문을 막고 나가지 않음', blankIdx: 2 },
  { id: 'id-266', grade: 2, hanja: '得魚忘筌', reading: '득어망전', meaning: '목적을 이루면 수단을 잊어 버림', literal: '물고기를 얻고 통발을 잊음', blankIdx: 2 },
  { id: 'id-267', grade: 2, hanja: '萬夫不當', reading: '만부부당', meaning: '만 명의 장수도 당해 낼 수 없을 만큼 용맹함', literal: '만 명도 맞서지 못함', blankIdx: 2 },
  { id: 'id-268', grade: 2, hanja: '亡羊補牢', reading: '망양보뢰', meaning: '실패한 뒤에라도 서둘러 고쳐 다시 막음', literal: '양을 잃고 우리를 고침', blankIdx: 2 },
  { id: 'id-269', grade: 2, hanja: '面從腹背', reading: '면종복배', meaning: '앞에서는 따르는 척하고 뒤에서는 배신함', literal: '얼굴은 따르고 배는 등짐', blankIdx: 2 },
  { id: 'id-270', grade: 2, hanja: '明察秋毫', reading: '명찰추호', meaning: '아주 작은 일까지도 놓치지 않고 환히 꿰뚫어 봄', literal: '가을 짐승 털끝까지 밝게 봄', blankIdx: 2 },
  { id: 'id-271', grade: 2, hanja: '莫逆之友', reading: '막역지우', meaning: '허물이 없고 뜻이 잘 맞는 아주 친한 친구', literal: '거스름이 없는 벗', blankIdx: 2 },
  { id: 'id-272', grade: 2, hanja: '莫上莫下', reading: '막상막하', meaning: '위아래를 가리기 어려울 만큼 실력이 비슷함', literal: '위도 없고 아래도 없음', blankIdx: 2 },
  { id: 'id-273', grade: 2, hanja: '無中生有', reading: '무중생유', meaning: '아무것도 없는 데서 무엇을 만들어 냄', literal: '없음 속에서 있음을 낳음', blankIdx: 2 },
  { id: 'id-274', grade: 2, hanja: '文武兼全', reading: '문무겸전', meaning: '학문과 무예가 모두 뛰어남', literal: '문과 무를 모두 갖춤', blankIdx: 2 },
  { id: 'id-275', grade: 2, hanja: '傍若無人', reading: '방약무인', meaning: '남을 의식하지 않고 제멋대로 행동함', literal: '곁에 사람이 없는 듯함', blankIdx: 2 },
  { id: 'id-276', grade: 2, hanja: '百花繚亂', reading: '백화요란', meaning: '온갖 꽃이 어지럽고 화려하게 피어남', literal: '백 가지 꽃이 어지러움', blankIdx: 2 },
  { id: 'id-277', grade: 2, hanja: '朋黨比周', reading: '붕당비주', meaning: '패거리를 지어 사사로운 이익을 도모함', literal: '무리를 지어 서로 감쌈', blankIdx: 2 },
  { id: 'id-278', grade: 2, hanja: '非禮勿視', reading: '비례물시', meaning: '예의에 어긋나는 것은 보지도 말라', literal: '예가 아니면 보지 말라', blankIdx: 2 },
  { id: 'id-279', grade: 2, hanja: '飛黃騰達', reading: '비황등달', meaning: '높은 지위나 명성에 빠르게 오름', literal: '날개 달린 말이 높이 오름', blankIdx: 2 },
  { id: 'id-280', grade: 2, hanja: '事在人爲', reading: '사재인위', meaning: '모든 일의 성패는 사람의 노력에 달려 있음', literal: '일은 사람이 하기에 있음', blankIdx: 2 },
  { id: 'id-281', grade: 2, hanja: '三尺童子', reading: '삼척동자', meaning: '아주 어린 아이라도 알 만한 쉬운 일', literal: '석 자 높이의 어린아이', blankIdx: 2 },
  { id: 'id-282', grade: 2, hanja: '雪泥鴻爪', reading: '설니홍조', meaning: '인생의 자취가 덧없이 사라짐을 비유함', literal: '눈 진흙 위 기러기 발자국', blankIdx: 2 },
  { id: 'id-283', grade: 2, hanja: '洗耳恭聽', reading: '세이공청', meaning: '귀를 씻고 공손하게 남의 말을 들음', literal: '귀를 씻고 공손히 들음', blankIdx: 2 },
  { id: 'id-284', grade: 2, hanja: '松茂柏悅', reading: '송무백열', meaning: '벗이 잘되면 함께 기뻐해 줌', literal: '소나무가 무성하니 잣나무가 기뻐함', blankIdx: 2 },
  { id: 'id-285', grade: 2, hanja: '首尾一貫', reading: '수미일관', meaning: '처음부터 끝까지 한결같고 앞뒤가 맞음', literal: '머리와 꼬리가 하나로 꿰임', blankIdx: 2 },
  { id: 'id-286', grade: 2, hanja: '熟慮斷行', reading: '숙려단행', meaning: '충분히 깊이 생각한 뒤에 과감히 실행함', literal: '익숙히 생각해 단호히 행함', blankIdx: 2 },
  { id: 'id-287', grade: 2, hanja: '瞬息之間', reading: '순식지간', meaning: '눈 깜빡하고 숨 쉬는 아주 짧은 사이', literal: '눈 깜빡임과 숨 쉬는 사이', blankIdx: 2 },
  { id: 'id-288', grade: 2, hanja: '承前啓後', reading: '승전계후', meaning: '앞의 업적을 이어받아 다음 세대로 전함', literal: '앞을 잇고 뒤를 엶', blankIdx: 2 },
  { id: 'id-289', grade: 2, hanja: '是非曲直', reading: '시비곡직', meaning: '옳고 그름과 바르고 굽음', literal: '옳음과 그름, 굽음과 곧음', blankIdx: 2 },
  { id: 'id-290', grade: 2, hanja: '食言而肥', reading: '식언이비', meaning: '약속을 어기고도 뻔뻔하게 잘 지냄', literal: '말을 먹고 살이 찜', blankIdx: 2 },
  { id: 'id-291', grade: 2, hanja: '心機一轉', reading: '심기일전', meaning: '마음을 새롭게 고쳐잡고 다시 시작함', literal: '마음의 기틀을 한 번 바꿈', blankIdx: 2 },
  { id: 'id-292', grade: 2, hanja: '十惡不赦', reading: '십악불사', meaning: '죄가 너무 무거워 용서할 수 없음', literal: '열 가지 악은 용서 못 함', blankIdx: 2 },
  { id: 'id-293', grade: 2, hanja: '啞然失色', reading: '아연실색', meaning: '너무 놀라 말문이 막히고 얼굴빛이 변함', literal: '말이 막혀 얼굴빛을 잃음', blankIdx: 2 },
  { id: 'id-294', grade: 2, hanja: '安危存亡', reading: '안위존망', meaning: '안전과 위험, 살아남음과 망함', literal: '편안함과 위태로움, 존속과 멸망', blankIdx: 2 },
  { id: 'id-295', grade: 2, hanja: '暗中摸索', reading: '암중모색', meaning: '어두운 가운데 더듬듯 해결책을 찾음', literal: '어둠 속에서 더듬어 찾음', blankIdx: 2 },
  { id: 'id-296', grade: 2, hanja: '愛憎相半', reading: '애증상반', meaning: '사랑하는 마음과 미워하는 마음이 반씩임', literal: '사랑과 미움이 반반', blankIdx: 2 },
  { id: 'id-297', grade: 2, hanja: '夜郎自大', reading: '야랑자대', meaning: '좁은 세상에서 스스로 잘난 척하며 뽐냄', literal: '야랑국이 스스로 크다 여김', blankIdx: 2 },
  { id: 'id-298', grade: 2, hanja: '羊頭狗肉', reading: '양두구육', meaning: '겉은 번지르르하지만 속은 형편없음', literal: '양 머리에 개 고기', blankIdx: 2 },
  { id: 'id-299', grade: 2, hanja: '抑强扶弱', reading: '억강부약', meaning: '강한 자를 누르고 약한 자를 도움', literal: '강함을 누르고 약함을 붙듦', blankIdx: 2 },
  { id: 'id-300', grade: 2, hanja: '嚴冬雪寒', reading: '엄동설한', meaning: '매우 춥고 눈이 많이 내리는 한겨울', literal: '매운 겨울과 눈 추위', blankIdx: 2 },
  /* ===== 1급 (100개) ===== */
  { id: 'id-301', grade: 1, hanja: '曲學阿世', reading: '곡학아세', meaning: '바른 학문을 굽혀 세상의 비위를 맞춤', literal: '학문을 굽혀 세상에 아부함', blankIdx: 2 },
  { id: 'id-302', grade: 1, hanja: '明鏡止水', reading: '명경지수', meaning: '맑은 거울과 고요한 물처럼 깨끗한 마음', literal: '맑은 거울과 멈춘 물', blankIdx: 2 },
  { id: 'id-303', grade: 1, hanja: '水滴石穿', reading: '수적석천', meaning: '작은 힘이라도 꾸준히 계속하면 큰 일을 이룸', literal: '물방울이 돌을 뚫음', blankIdx: 3 },
  { id: 'id-304', grade: 1, hanja: '見危致命', reading: '견위치명', meaning: '위태로움을 보면 목숨을 바쳐 책임을 다함', literal: '위험을 보고 목숨을 바침', blankIdx: 2 },
  { id: 'id-305', grade: 1, hanja: '卷土重來', reading: '권토중래', meaning: '실패 뒤 다시 힘을 길러 재도전함', literal: '흙먼지를 일으키며 다시 옴', blankIdx: 2 },
  { id: 'id-306', grade: 1, hanja: '知己之友', reading: '지기지우', meaning: '자신의 속마음을 깊이 알아주는 참된 친구', literal: '자신을 알아주는 벗', blankIdx: 3 },
  { id: 'id-307', grade: 1, hanja: '一騎當千', reading: '일기당천', meaning: '한 사람이 천 명을 상대할 만큼 뛰어남', literal: '기병 하나가 천 명을 당함', blankIdx: 2 },
  { id: 'id-308', grade: 1, hanja: '鶴立鷄群', reading: '학립계군', meaning: '여럿 가운데 유독 뛰어나고 돋보임', literal: '닭 무리 속에 선 학', blankIdx: 0 },
  { id: 'id-309', grade: 1, hanja: '破鏡重圓', reading: '파경중원', meaning: '갈라졌던 인연이나 사이가 다시 둥글게 합쳐짐', literal: '깨진 거울이 다시 둥글어짐', blankIdx: 2 },
  { id: 'id-310', grade: 1, hanja: '克己復禮', reading: '극기복례', meaning: '사사로운 욕심을 이기고 예의로 돌아감', literal: '자신을 이기고 예를 회복함', blankIdx: 0 },
  { id: 'id-311', grade: 1, hanja: '正心誠意', reading: '정심성의', meaning: '마음을 바르게 하고 뜻을 정성스럽게 함', literal: '바른 마음과 정성된 뜻', blankIdx: 2 },
  { id: 'id-312', grade: 1, hanja: '格物致知', reading: '격물치지', meaning: '사물의 이치를 깊이 탐구해 앎에 이름', literal: '사물을 궁구해 앎에 이름', blankIdx: 2 },
  { id: 'id-313', grade: 1, hanja: '君子和而不同', reading: '군자화이부동', meaning: '군자는 화합하되 무조건 따라 하지 않음', literal: '조화로우나 같지 않음', blankIdx: 2 },
  { id: 'id-314', grade: 1, hanja: '曲突徙薪', reading: '곡돌사신', meaning: '화근이 생기기 전에 미리 대책을 세움', literal: '굴뚝을 굽히고 섶을 옮김', blankIdx: 2 },
  { id: 'id-315', grade: 1, hanja: '難攻不落', reading: '난공불락', meaning: '공격하기 어려워 좀처럼 무너지지 않음', literal: '치기 어려워 떨어지지 않음', blankIdx: 3 },
  { id: 'id-316', grade: 1, hanja: '明哲保身', reading: '명철보신', meaning: '사리를 밝게 판단해 몸을 안전하게 지킴', literal: '밝고 지혜롭게 몸을 보전함', blankIdx: 1 },
  { id: 'id-317', grade: 1, hanja: '大義滅親', reading: '대의멸친', meaning: '큰 의리를 위해 사사로운 정을 끊음', literal: '큰 의리로 친함을 버림', blankIdx: 1 },
  { id: 'id-318', grade: 1, hanja: '一以貫之', reading: '일이관지', meaning: '하나의 원리로 모든 일을 끝까지 꿰뚫음', literal: '하나로 그것을 꿰뚫음', blankIdx: 2 },
  { id: 'id-319', grade: 1, hanja: '厚德載物', reading: '후덕재물', meaning: '두터운 덕으로 만물을 포용하고 감쌈', literal: '두터운 덕이 만물을 실음', blankIdx: 2 },
  { id: 'id-320', grade: 1, hanja: '自强不息', reading: '자강불식', meaning: '스스로 굳세어 쉬지 않고 정진함', literal: '스스로 힘쓰며 쉬지 않음', blankIdx: 1 },
  { id: 'id-321', grade: 1, hanja: '無爲而化', reading: '무위이화', meaning: '억지로 하지 않아도 덕으로 저절로 교화됨', literal: '함이 없이 스스로 변화함', blankIdx: 3 },
  { id: 'id-322', grade: 1, hanja: '修身齊家', reading: '수신제가', meaning: '자신을 닦은 뒤에 집안을 바로잡음', literal: '몸을 닦고 집안을 가지런히 함', blankIdx: 2 },
  { id: 'id-323', grade: 1, hanja: '家給人足', reading: '가급인족', meaning: '집집마다 넉넉하고 사람마다 부족함이 없음', literal: '집이 넉넉하고 사람이 풍족함', blankIdx: 2 },
  { id: 'id-324', grade: 1, hanja: '甘棠之愛', reading: '감당지애', meaning: '선정을 베푼 관리에 대한 백성의 그리움', literal: '감당나무에 대한 사랑', blankIdx: 2 },
  { id: 'id-325', grade: 1, hanja: '感佩無已', reading: '감패무이', meaning: '깊이 감동하여 마음에 새김이 그치지 않음', literal: '감동해 차는 것이 끝없음', blankIdx: 2 },
  { id: 'id-326', grade: 1, hanja: '開卷有益', reading: '개권유익', meaning: '책을 펴 읽기만 하면 반드시 도움이 됨', literal: '책을 펴면 유익함이 있음', blankIdx: 2 },
  { id: 'id-327', grade: 1, hanja: '巨細無遺', reading: '거세무유', meaning: '큰 것이든 작은 것이든 빠짐없이 다 살핌', literal: '큼과 작음을 남기지 않음', blankIdx: 2 },
  { id: 'id-328', grade: 1, hanja: '乾道坤道', reading: '건도권도', meaning: '하늘과 땅의 자연스런 이치와 도리', literal: '하늘의 도와 땅의 도', blankIdx: 2 },
  { id: 'id-329', grade: 1, hanja: '格格不入', reading: '격격불입', meaning: '서로 뜻이나 성질이 맞지 않아 어울리지 않음', literal: '서로 막혀 들어가지 못함', blankIdx: 2 },
  { id: 'id-330', grade: 1, hanja: '結草銜環', reading: '결초함환', meaning: '죽어서도 입은 은혜를 반드시 갚음', literal: '풀을 묶고 구슬을 뭄', blankIdx: 2 },
  { id: 'id-331', grade: 1, hanja: '謙讓之德', reading: '겸양지덕', meaning: '자신을 낮추고 남에게 양보하는 아름다운 덕', literal: '겸손하고 양보하는 덕', blankIdx: 2 },
  { id: 'id-332', grade: 1, hanja: '敬天愛人', reading: '경천애인', meaning: '하늘을 공경하고 사람을 사랑함', literal: '하늘을 공경하고 사람을 아낌', blankIdx: 2 },
  { id: 'id-333', grade: 1, hanja: '高屋建瓴', reading: '고옥건령', meaning: '높은 지붕에서 물을 쏟듯 거침없는 기세', literal: '높은 집에서 물병을 기울임', blankIdx: 2 },
  { id: 'id-334', grade: 1, hanja: '曲盡其妙', reading: '곡진기묘', meaning: '사정을 자세히 헤아려 정성껏 묘사하거나 처리함', literal: '그 오묘함을 구석구석 다함', blankIdx: 2 },
  { id: 'id-335', grade: 1, hanja: '工欲善其事', reading: '공욕선기사', meaning: '일을 잘하려면 먼저 도구를 잘 갖추어야 함', literal: '장인이 일을 잘하려 함', blankIdx: 2 },
  { id: 'id-336', grade: 1, hanja: '公正無私', reading: '공정무사', meaning: '공평하고 바르며 사사로움이 없음', literal: '공평하고 바르며 사심이 없음', blankIdx: 2 },
  { id: 'id-337', grade: 1, hanja: '過眼雲煙', reading: '과안운연', meaning: '눈앞을 스쳐 지나가는 구름처럼 덧없음', literal: '눈을 지나는 구름과 연기', blankIdx: 2 },
  { id: 'id-338', grade: 1, hanja: '管中窺豹', reading: '관중규표', meaning: '대롱으로 표범의 반점만 보듯 지엽적만 봄', literal: '대롱 속에서 표범을 엿봄', blankIdx: 2 },
  { id: 'id-339', grade: 1, hanja: '光陰矢如', reading: '광음시여', meaning: '세월이 화살처럼 빠르게 흘러감', literal: '빛과 그늘이 화살 같음', blankIdx: 2 },
  { id: 'id-340', grade: 1, hanja: '曠世之才', reading: '광세지재', meaning: '한 시대에 다시 나오기 어려운 뛰어난 인재', literal: '세상에 드문 재주', blankIdx: 2 },
  { id: 'id-341', grade: 1, hanja: '鳩首會議', reading: '구수회의', meaning: '머리를 맞대고 진지하게 의논함', literal: '비둘기처럼 머리를 모은 회의', blankIdx: 2 },
  { id: 'id-342', grade: 1, hanja: '口耳之學', reading: '구이지학', meaning: '귀로 들어 입으로만 외우는 얄팍한 학문', literal: '입과 귀만의 배움', blankIdx: 2 },
  { id: 'id-343', grade: 1, hanja: '群鶴舞空', reading: '군학무공', meaning: '뭇 학이 하늘을 날듯 우아하고 장엄한 모습', literal: '학 무리가 공중에서 춤춤', blankIdx: 2 },
  { id: 'id-344', grade: 1, hanja: '屈伸自在', reading: '굴신자재', meaning: '굽히고 펴기를 자유자재로 함', literal: '굽힘과 폄이 자유로움', blankIdx: 2 },
  { id: 'id-345', grade: 1, hanja: '克明峻德', reading: '극명준덕', meaning: '높고 큰 덕을 스스로 밝게 닦음', literal: '높은 덕을 밝힘', blankIdx: 2 },
  { id: 'id-346', grade: 1, hanja: '勤儉節約', reading: '근검절약', meaning: '부지런하고 검소하며 아껴 씀', literal: '부지런하고 검소해 줄여 씀', blankIdx: 2 },
  { id: 'id-347', grade: 1, hanja: '錦囊佳句', reading: '금낭가구', meaning: '비단 주머니에 담을 만큼 아름다운 시구', literal: '비단 주머니의 좋은 글귀', blankIdx: 2 },
  { id: 'id-348', grade: 1, hanja: '器宇軒昻', reading: '기우헌앙', meaning: '사람의 풍채와 기개가 크고 당당함', literal: '그릇과 집이 높고 당당함', blankIdx: 2 },
  { id: 'id-349', grade: 1, hanja: '氣焰萬丈', reading: '기염만장', meaning: '기세나 기운이 대단히 높아짐', literal: '기운의 불꽃이 만 길', blankIdx: 2 },
  { id: 'id-350', grade: 1, hanja: '難測其深', reading: '난측기심', meaning: '깊이를 도저히 헤아릴 수 없음', literal: '그 깊이를 재기 어려움', blankIdx: 2 },
  { id: 'id-351', grade: 1, hanja: '南山之壽', reading: '남산지수', meaning: '남산처럼 오래 살고 건강하길 기원함', literal: '남산 같은 장수', blankIdx: 2 },
  { id: 'id-352', grade: 1, hanja: '內聖外王', reading: '내성외왕', meaning: '안으로는 성인의 덕, 밖으로는 왕자의 다스림', literal: '속은 성인, 겉은 왕', blankIdx: 2 },
  { id: 'id-353', grade: 1, hanja: '勞而無功', reading: '노이무공', meaning: '애만 많이 썼을 뿐 아무 성과가 없음', literal: '수고했으나 공이 없음', blankIdx: 2 },
  { id: 'id-354', grade: 1, hanja: '斷然拒絶', reading: '단연거절', meaning: '조금의 망설임도 없이 단호히 물리침', literal: '딱 끊어 거절함', blankIdx: 2 },
  { id: 'id-355', grade: 1, hanja: '端正嚴肅', reading: '단정엄숙', meaning: '몸가짐이 바르고 분위기가 엄숙함', literal: '단정하고 엄숙함', blankIdx: 2 },
  { id: 'id-356', grade: 1, hanja: '大巧若拙', reading: '대교약졸', meaning: '가장 뛰어난 기교는 오히려 서툴러 보임', literal: '큰 솜씨는 졸렬함 같음', blankIdx: 2 },
  { id: 'id-357', grade: 1, hanja: '大度包容', reading: '대도포용', meaning: '넓은 도량으로 남을 너그럽게 감쌈', literal: '큰 도량으로 품음', blankIdx: 2 },
  { id: 'id-358', grade: 1, hanja: '大雅之堂', reading: '대아지당', meaning: '품격 높고 고상한 예술이나 학문의 세계', literal: '크고 우아한 집', blankIdx: 2 },
  { id: 'id-359', grade: 1, hanja: '大悟覺醒', reading: '대오각성', meaning: '크게 깨달아 잘못을 뉘우치고 정신을 차림', literal: '크게 깨달아 잠에서 깸', blankIdx: 2 },
  { id: 'id-360', grade: 1, hanja: '大音希聲', reading: '대음희성', meaning: '가장 큰 소리는 오히려 들리지 않는 법', literal: '큰 소리는 드문 소리', blankIdx: 2 },
  { id: 'id-361', grade: 1, hanja: '大器晚成', reading: '대기만성', meaning: '큰 그릇은 늦게 이루어짐', literal: '큰 그릇이 늦게 됨', blankIdx: 2 },
  { id: 'id-362', grade: 1, hanja: '德厚流光', reading: '덕후류광', meaning: '덕이 두터우면 그 빛이 멀리 후세에까지 퍼짐', literal: '덕이 두터워 빛이 흐름', blankIdx: 2 },
  { id: 'id-363', grade: 1, hanja: '讀書尙友', reading: '독서상우', meaning: '책을 읽으며 옛 성현을 벗으로 삼음', literal: '책을 읽어 옛사람과 벗함', blankIdx: 2 },
  { id: 'id-364', grade: 1, hanja: '讀書三到', reading: '독서삼도', meaning: '눈, 입, 마음을 모두 집중해 책을 읽음', literal: '독서의 세 가지 이룸', blankIdx: 2 },
  { id: 'id-365', grade: 1, hanja: '動靜得宜', reading: '동정득의', meaning: '움직임과 멈춤이 모두 때에 알맞음', literal: '움직임과 고요함이 마땅함', blankIdx: 2 },
  { id: 'id-366', grade: 1, hanja: '同流合汚', reading: '동류합오', meaning: '나쁜 풍조에 함께 휩쓸려 더러워짐', literal: '같은 흐름으로 더러움에 합함', blankIdx: 2 },
  { id: 'id-367', grade: 1, hanja: '磨斧作針', reading: '마부작침', meaning: '끊임없이 노력하면 어떤 어려운 일도 이룸', literal: '도끼를 갈아 바늘을 만듦', blankIdx: 2 },
  { id: 'id-368', grade: 1, hanja: '萬象森羅', reading: '만상삼라', meaning: '세상의 온갖 사물이 가득히 늘어서 있음', literal: '만 가지 모습이 빽빽함', blankIdx: 2 },
  { id: 'id-369', grade: 1, hanja: '萬世師表', reading: '만세사표', meaning: '오랜 세월 동안 모든 사람의 스승이자 본보기', literal: '만 세대의 스승 본보기', blankIdx: 2 },
  { id: 'id-370', grade: 1, hanja: '梅蘭菊竹', reading: '매란국죽', meaning: '선비의 절개를 상징하는 사군자', literal: '매화, 난초, 국화, 대나무', blankIdx: 2 },
  { id: 'id-371', grade: 1, hanja: '孟子三樂', reading: '맹자삼락', meaning: '군자가 누리는 세 가지 큰 즐거움', literal: '맹자의 세 즐거움', blankIdx: 2 },
  { id: 'id-372', grade: 1, hanja: '名垂竹帛', reading: '명수죽백', meaning: '훌륭한 이름이 역사책에 오래도록 남음', literal: '이름이 대쪽과 비단에 드리워짐', blankIdx: 2 },
  { id: 'id-373', grade: 1, hanja: '明德新民', reading: '명덕신민', meaning: '밝은 덕을 밝히고 백성을 새롭게 함', literal: '덕을 밝히고 백성을 새롭게 함', blankIdx: 2 },
  { id: 'id-374', grade: 1, hanja: '木人石心', reading: '목인석심', meaning: '나무와 돌처럼 유혹에 흔들리지 않는 굳은 마음', literal: '나무 사람에 돌 마음', blankIdx: 2 },
  { id: 'id-375', grade: 1, hanja: '無窮無盡', reading: '무궁무진', meaning: '끝이 없고 다함이 없음', literal: '끝이 없고 다함이 없음', blankIdx: 2 },
  { id: 'id-376', grade: 1, hanja: '無私無偏', reading: '무사무편', meaning: '사심도 없고 한쪽으로 치우침도 없음', literal: '사심 없고 치우침 없음', blankIdx: 2 },
  { id: 'id-377', grade: 1, hanja: '無聲無臭', reading: '무성무취', meaning: '소리도 냄새도 없이 조용하고 드러나지 않음', literal: '소리도 없고 냄새도 없음', blankIdx: 2 },
  { id: 'id-378', grade: 1, hanja: '無所不能', reading: '무소불능', meaning: '하지 못하는 일이 전혀 없음', literal: '못하는 바가 없음', blankIdx: 2 },
  { id: 'id-379', grade: 1, hanja: '無所不爲', reading: '무소불위', meaning: '못 하는 짓이 없이 제멋대로 행함', literal: '행하지 않는 바가 없음', blankIdx: 2 },
  { id: 'id-380', grade: 1, hanja: '文質彬彬', reading: '문질빈빈', meaning: '겉모습과 내면의 바탕이 조화를 이룸', literal: '무늬와 바탕이 고루 빛남', blankIdx: 2 },
  { id: 'id-381', grade: 1, hanja: '問一知十', reading: '문일지십', meaning: '하나를 물으면 열을 알 만큼 매우 총명함', literal: '하나를 듣고 열을 앎', blankIdx: 2 },
  { id: 'id-382', grade: 1, hanja: '博物洽聞', reading: '박물흡문', meaning: '세상의 온갖 사물과 지식을 널리 앎', literal: '널리 알고 많이 들음', blankIdx: 2 },
  { id: 'id-383', grade: 1, hanja: '博學篤志', reading: '박학독지', meaning: '널리 배우고 뜻을 돈독히 세움', literal: '널리 배우고 뜻이 두터움', blankIdx: 2 },
  { id: 'id-384', grade: 1, hanja: '博學審問', reading: '박학심문', meaning: '널리 배우고 자세히 물음', literal: '널리 배우고 자세히 물음', blankIdx: 2 },
  { id: 'id-385', grade: 1, hanja: '反求諸己', reading: '반구저기', meaning: '문제가 생기면 남 탓 대신 자신을 되돌아봄', literal: '돌이켜 자기에게서 구함', blankIdx: 2 },
  { id: 'id-386', grade: 1, hanja: '百世淸風', reading: '백세청풍', meaning: '오랜 세월을 전해지는 맑고 깨끗한 절개', literal: '백 세대의 맑은 바람', blankIdx: 2 },
  { id: 'id-387', grade: 1, hanja: '變通無碍', reading: '변통무애', meaning: '융통성 있게 변화하여 막힘이 없음', literal: '변통함에 거리낌 없음', blankIdx: 2 },
  { id: 'id-388', grade: 1, hanja: '炳燭之明', reading: '병촉지명', meaning: '늙어서 공부하는 것이 어둠 속 촛불 같음', literal: '촛불을 잡은 밝음', blankIdx: 2 },
  { id: 'id-389', grade: 1, hanja: '扶搖直上', reading: '부요직상', meaning: '회오리바람을 타고 곧장 높이 오름', literal: '회오리로 곧장 오름', blankIdx: 2 },
  { id: 'id-390', grade: 1, hanja: '不偏不黨', reading: '불편부당', meaning: '어느 한쪽에 치우치거나 파당을 짓지 않음', literal: '치우치지 않고 무리 짓지 않음', blankIdx: 2 },
  { id: 'id-391', grade: 1, hanja: '不患寡而患不均', reading: '불환과이환불균', meaning: '적은 것보다 고르지 못한 것을 근심함', literal: '적음을 근심치 않고 고르지 못함을 근심', blankIdx: 2 },
  { id: 'id-392', grade: 1, hanja: '思無邪', reading: '사무사', meaning: '생각에 사특함이 없고 순수함', literal: '생각에 사악함 없음', blankIdx: 2 },
  { id: 'id-393', grade: 1, hanja: '三綱五倫', reading: '삼강오륜', meaning: '유교에서 강조하는 인간의 기본 도리', literal: '세 벼리와 다섯 인륜', blankIdx: 2 },
  { id: 'id-394', grade: 1, hanja: '三省吾身', reading: '삼성오신', meaning: '하루에 세 번씩 자신의 행실을 반성함', literal: '세 번 내 몸을 살핌', blankIdx: 2 },
  { id: 'id-395', grade: 1, hanja: '桑梓之情', reading: '상재지정', meaning: '고향을 깊이 아끼고 그리워하는 마음', literal: '뽕나무와 가래나무의 정', blankIdx: 2 },
  { id: 'id-396', grade: 1, hanja: '上智下愚', reading: '상지하우', meaning: '아주 지혜로운 사람과 아주 어리석은 사람', literal: '위 지혜와 아래 어리석음', blankIdx: 2 },
  { id: 'id-397', grade: 1, hanja: '誠意正心', reading: '성의정심', meaning: '뜻을 정성스럽게 하고 마음을 바르게 함', literal: '정성된 뜻과 바른 마음', blankIdx: 2 },
  { id: 'id-398', grade: 1, hanja: '歲寒松柏', reading: '세한송백', meaning: '시련 속에서도 변치 않는 굳은 절개', literal: '추운 해의 소나무와 잣나무', blankIdx: 2 },
  { id: 'id-399', grade: 1, hanja: '歲寒三友', reading: '세한삼우', meaning: '추위를 이겨 내는 소나무, 대나무, 매화', literal: '겨울의 세 벗', blankIdx: 2 },
  { id: 'id-400', grade: 1, hanja: '小異大同', reading: '소이대동', meaning: '작은 차이는 있지만 큰 틀에서는 같음', literal: '작게 다르고 크게 같음', blankIdx: 2 }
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
  const _iList = getFilteredIdioms();
  IDIOM_VIEW.idx = _iList.length > 0 ? Math.floor(Math.random() * _iList.length) : 0;
  if (tab === 'quiz') startIdiomQuiz();
  VIEW.screen = 'idioms';
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setIdiomFilter(g) {
  SFX.pop();
  IDIOM_VIEW.gradeFilter = g;
  const _iList = getFilteredIdioms();
  IDIOM_VIEW.idx = _iList.length > 0 ? Math.floor(Math.random() * _iList.length) : 0;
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
      prompt: '이 고사성어의 속뜻을 고르세요.',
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
    addStars(3, '고사성어 정답');
  } else {
    SFX.wrong();
    saveState();
  }
  startQuizNextLock(q, 'idiomNextBtn', '다음 문제', isRight ? 0 : 5);
  renderApp();
}

function nextIdiomQuiz() {
  if (!IDIOM_VIEW.quiz || (IDIOM_VIEW.quiz.lockLeft || 0) > 0) return;
  SFX.pop();
  startIdiomQuiz();
  renderApp();
}

function renderIdiomFilterChips() {
  const gCnt = (g) => g === 0 ? IDIOM_DB.length : IDIOM_DB.filter(x => x.grade === g).length;
  const grades = [
    { v: 0, label: `전체 (${gCnt(0)})` }, { v: 5, label: `5급 (${gCnt(5)})` }, { v: 4, label: `4급 (${gCnt(4)})` },
    { v: 3, label: `3급 (${gCnt(3)})` }, { v: 2, label: `2급 (${gCnt(2)})` }, { v: 1, label: `1급 (${gCnt(1)})` }
  ];
  return `
    <div class="flex flex-wrap gap-1.5">
      ${grades.map(gr => `<button onclick="setIdiomFilter(${gr.v})" class="px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${IDIOM_VIEW.gradeFilter === gr.v ? 'bg-[#007AFF] text-white border-[#007AFF] shadow-sm' : 'bg-white/70 text-slate-700 border-white/90 hover:bg-white/90'}">${gr.label}</button>`).join('')}
    </div>
  `;
}

function renderIdiomQuizPanel(withFilter = true) {
  const q = IDIOM_VIEW.quiz || (startIdiomQuiz(), IDIOM_VIEW.quiz);
  const locked = (q.lockLeft || 0) > 0;
  const isRight = q.answered === q.answerId;
  return `
    ${withFilter ? renderIdiomFilterChips() : ''}
    <div class="panel p-5 sm:p-6 space-y-5 text-center">
      <div class="flex items-center justify-between">
        <span class="meta-chip chip-celadon">${q.mode === 'meaning' ? '속뜻 선택' : '빈칸 한자'}</span>
        <span class="meta-chip">${q.item.grade}급</span>
      </div>
      <p class="text-sm sm:text-base font-extrabold" style="color:var(--ink)">${q.prompt}</p>
      <div class="py-6 px-4 rounded-2xl panel-sub">
        <div class="text-4xl sm:text-5xl hanja-serif font-black tracking-widest text-slate-900">${q.display}</div>
      </div>
      <div class="grid ${q.mode === 'blank' ? 'grid-cols-2' : 'grid-cols-1'} gap-2.5">
        ${q.options.map((o, idx) => {
          let cls = 'opt-btn';
          if (q.answered) {
            if (o.id === q.answerId) cls += ' is-right';
            else if (o.id === q.answered) cls += ' is-wrong';
            else cls += ' is-dim';
          }
          const numBadge = `<span class="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-black shrink-0 ${
            q.answered && o.id === q.answerId ? 'bg-white/25 text-white' :
            q.answered && o.id === q.answered ? 'bg-white/25 text-white' :
            'bg-slate-900/10 text-slate-700'
          }">${idx + 1}</span>`;
          if (o.big) {
            return `<button onclick="answerIdiomQuiz('${o.id}')" ${q.answered ? 'disabled' : ''} class="${cls} relative py-4 text-4xl hanja-serif"><span class="absolute top-2.5 left-2.5">${numBadge}</span>${o.label}</button>`;
          }
          return `<button onclick="answerIdiomQuiz('${o.id}')" ${q.answered ? 'disabled' : ''} class="${cls} flex-row items-center justify-start gap-3 text-sm text-left px-4 py-3.5 min-h-[54px]">${numBadge}<span class="leading-snug">${o.label}</span></button>`;
        }).join('')}
      </div>
      ${q.answered ? `
        <div class="text-left p-4 rounded-xl border space-y-1.5" style="background:var(--surface-sub);border-color:var(--border-subtle)">
          <div class="text-sm font-black" style="color:${isRight ? 'var(--ios-blue)' : 'var(--p-seal-600)'}">${isRight ? '정답입니다.' : '오답입니다. 아래 풀이를 확인하세요.'}</div>
          <div class="text-sm font-extrabold" style="color:var(--ink)"><span class="hanja-serif">${q.item.hanja}</span> (${q.item.reading})</div>
          <div class="text-xs font-medium" style="color:var(--ink-2)">속뜻: ${q.item.meaning} · 겉뜻: ${q.item.literal}</div>
        </div>
        <div id="idiomNextBtn-wait" class="${locked ? '' : 'hidden'} text-xs font-extrabold text-[#B93815] py-2">
          해설을 끝까지 읽어보세요 · ${q.lockLeft}초 후 다음 문제 버튼 표시
        </div>
        <button id="idiomNextBtn" onclick="nextIdiomQuiz()" class="btn btn-ios w-full sm:w-auto px-8 py-3 text-sm ${locked ? 'hidden' : ''}">
          다음 문제
        </button>
      ` : ''}
    </div>
  `;
}

function renderIdiomsScreen() {
  const list = getFilteredIdioms();
  if (IDIOM_VIEW.idx >= list.length) IDIOM_VIEW.idx = 0;
  const item = list[IDIOM_VIEW.idx] || IDIOM_DB[0];

  let bodyHTML = '';
  if (IDIOM_VIEW.tab === 'learn') {
    const chars = item.hanja.split('');
    const charCards = chars.map(ch => {
      const he = (typeof getCharHunEum === 'function') ? getCharHunEum(ch) : '';
      return `
        <div class="rounded-xl p-2.5 bg-white/75 border border-white/95 shadow-sm flex flex-col items-center justify-center text-center">
          <div class="text-2xl sm:text-3xl hanja-serif font-black text-slate-900 leading-tight">${ch}</div>
          <div class="text-[11px] font-bold mt-1 ${he ? 'text-[#B93815]' : 'text-slate-400'}">${he || '훈음'}</div>
        </div>
      `;
    }).join('');
    bodyHTML = `
      <div class="panel p-5 sm:p-6 space-y-4 text-center">
        <div class="flex items-center justify-between">
          <span class="meta-chip chip-seal">${item.grade}급 필수</span>
          <span class="text-xs font-bold tabular-nums" style="color:var(--ink-3)">${IDIOM_VIEW.idx + 1} / ${list.length}</span>
        </div>
        <div class="py-6 px-4 rounded-2xl panel-sub">
          <div class="text-4xl sm:text-5xl hanja-serif font-black tracking-widest text-slate-900">${item.hanja}</div>
          <div class="text-xl font-extrabold text-[#B93815] mt-3">${item.reading}</div>
        </div>

        <!-- 글자별 훈음 풀이 -->
        <div class="grid gap-2" style="grid-template-columns: repeat(${Math.min(chars.length, 6)}, minmax(0, 1fr));">
          ${charCards}
        </div>

        <div class="space-y-2 text-left p-4 rounded-xl border" style="background:var(--surface-sub);border-color:var(--border-subtle)">
          <div class="text-sm font-extrabold" style="color:var(--ink)">속뜻: ${item.meaning}</div>
          <div class="text-xs font-medium" style="color:var(--ink-2)">겉뜻: ${item.literal}</div>
        </div>
        <div class="grid grid-cols-3 gap-2 pt-2">
          <button onclick="moveIdiom(-1)" class="btn btn-ghost py-3 text-xs">이전</button>
          <button onclick="speakText('${item.reading}. ${item.meaning}', 'ko-KR', 0.95)" class="btn btn-ios py-3 text-xs">${icon('volume', 15)}<span>듣기</span></button>
          <button onclick="moveIdiom(1)" class="btn btn-ghost py-3 text-xs">다음</button>
        </div>
      </div>
    `;
  } else {
    bodyHTML = renderIdiomQuizPanel(false);
  }

  return `
    <div class="flex items-center justify-between gap-2">
      <button onclick="navigate('hanjaHub')" class="back-btn">${icon('chevronLeft', 16, 2.5)}<span>한자</span></button>
      <span class="meta-chip">필수 고사성어 ${IDIOM_DB.length}선</span>
      <span></span>
    </div>

    ${renderIdiomFilterChips()}

    ${bodyHTML}
  `;
}
