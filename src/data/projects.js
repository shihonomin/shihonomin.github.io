// 모든 문장은 case-studies/기존작업_케이스스터디_초안.md(확인 3)에서 가져왔습니다.
// 자료에 없는 수치나 성과는 넣지 않습니다.
// 상세 페이지에 보이는 글: objective(프로젝트 설명·결과) → approach(해결 방법). 비어 있으면 그 줄은 나오지 않습니다.
// role, reasons, position, summary는 화면에 나오지 않습니다 (summary는 검색엔진용 페이지 설명).

export const site = {
  name: '최민',
  nameEn: 'Min Choi',
  role: '그래픽 디자이너',
  email: 'miiin8201@gmail.com',
};

// img: [파일 이름, 원본 가로, 원본 세로]
const base = [
  {
    slug: 'tappytoon',
    date: '2019.01',
    title: 'TappyToon Brand Renewal',
    field: 'Branding',
    years: '2018–2019',
    org: '콘텐츠퍼스트',
    position: '디자이너',
    summary: '텍스트 중심의 일방적 정보 전달을 넘어, 전 세계 이용자와 정서적으로 교감할 수 있는 새로운 워터마크 로고와 고유 캐릭터를 브랜드 커뮤니케이션의 핵심으로 도입하고 정착시켰습니다. 어디에 배치되든 일관된 비주얼 시그니처로 프로모션과 이벤트를 재구성함으로써, 태피툰이 단순한 콘텐츠 안내 창구를 넘어 이용자 일상 속 친근한 대화상자로 자리매김하도록 브랜드 포지셔닝을 재정의했습니다.',
    objective:
      '텍스트 중심의 일방적 정보 전달을 넘어, 전 세계 이용자와 정서적으로 교감할 수 있는 새로운 워터마크 로고와 고유 캐릭터를 브랜드 커뮤니케이션의 핵심으로 도입하고 정착시켰습니다. 어디에 배치되든 일관된 비주얼 시그니처로 프로모션과 이벤트를 재구성함으로써, 태피툰이 단순한 콘텐츠 안내 창구를 넘어 이용자 일상 속 친근한 대화상자로 자리매김하도록 브랜드 포지셔닝을 재정의했습니다. 캐릭터는 흑백에 초록 안경 하나만 두어 어떤 배경에서도 같은 캐릭터로 알아보게 했습니다. 맨 아래는 기존 로고입니다. 리뉴얼한 로고는 실제 앱에 적용됐습니다.',
    role: [
      '워드마크 로고와 캐릭터를 혼자 디자인하고 가이드라인을 만들었습니다.',
      '같은 기간 웹/모바일 UI 비주얼 리뉴얼, 프로모션 광고·템플릿, Anime NYC 2018 부스·굿즈에도 적용했습니다.',
    ],
    approach:
      '연필 스케치로 캐릭터 포즈와 표정을 여러 개 그린 뒤, 초록 안경을 쓴 검은 고양이로 정리했습니다. 로고는 두 줄 분홍 글자를 한 줄 검정 소문자 워드마크로 바꿨습니다.',
    shots: [
      {
        img: ['tappytoon-character', 760, 825],
      },
      {
        img: ['tappytoon-app', 990, 1130],
      },
    ],
    reasons: [
      '고양이 캐릭터: 그동안 텍스트로만 전해지던 세일 문구를 캐릭터를 활용해 다양한 소식으로 전하며, 사용자와 이야기를 나누고 브랜드를 더 가깝게 느끼도록 하는 데 목적을 두었습니다.',
    ],
  },
  {
    slug: 'boonstyle-healthclub',
    date: '2018.05',
    title: 'Branding - BOONS · Health Club',
    field: 'Branding',
    years: '',
    org: '',
    position: '로고와 브랜드 적용물 디자인',
    summary: '여성 의류 편집숍과 샐러드 브랜드에, 로고부터 매장까지 이어지는 인상을 새로 정했습니다.',
    objective:
      'BOON STYLE은 여성 의류 편집숍의 브랜드 정체성을 새로 정해야 했습니다. Health Club은 건강한 식습관을 생활 커뮤니티로 넓히려는 브랜드에, 뻔하지 않은 샐러드 브랜드 인상이 필요했습니다. 필기체 B와 절제된 산세리프로 우아함과 현대적인 느낌을 함께 주고, 아이보리·차콜로 옷이 돋보이는 차분한 매장 분위기를 만들었습니다. BOON STYLE은 이 아이덴티티를 명함·레터헤드부터 매장 차양, 윈도 그래픽, 쇼룸까지 적용했습니다.',
    role: ['로고와 브랜드 적용물을 디자인했습니다.'],
    approach: '',
    shots: [
      {
        img: ['boonstyle', 1410, 1210],
      },
      {
        img: ['healthclub', 1415, 1315],
      },
    ],
    reasons: [],
  },
  {
    slug: 'ecopro-report',
    date: '2026.06',
    title: 'EcoPro 지속가능경영보고서',
    field: 'Editorial Design',
    years: '2025–2026',
    org: '얼스',
    position: '디자인 PM',
    summary: '해마다 이어 쓸 수 있는 표지 콘셉트와, 긴 보고서를 쉽게 읽게 하는 편집 기준을 세웠습니다.',
    objective:
      '새 표지가 필요했습니다. 다만 고객사는 표지 콘셉트가 해마다 바뀌지 않고 오래 쓸 수 있기를 원했습니다. ESG 데이터와 밸류체인, 로드맵도 한 권에서 쉽게 읽혀야 했습니다. 이어지는 선으로 순환과 지속 성장을 보여 주고, 장별 3색(파랑·앰버·초록)으로 긴 보고서에서 지금 어느 장인지 바로 알 수 있게 했습니다. 이 기준으로 2024·2025년판 모두 공시를 마쳤습니다.',
    role: [
      '레퍼런스와 제작 방향 디렉팅, 인디자인 마스터 페이지·디자인 가이드라인·공통 디자인 에셋을 직접 디자인했습니다.',
      '용어·표기 기준 수립, 디자이너 업무 배분, 단계별 퀄리티 검수, 고객사·컨설팅사 조율을 맡았습니다.',
      '페이지 제작은 디자이너 팀이 맡았습니다.',
    ],
    approach:
      'Firefly·ComfyUI로 초기 시안을 만들어 방향을 먼저 맞췄습니다. 표지 콘셉트는 해마다 이어 쓸 수 있는 "이어지는 선"으로 정했습니다. 다음 해에는 전년 피드백을 반영해 가이드를 보완했습니다.',
    shots: [
      {
        img: ['ecopro', 1515, 1315],
      },
    ],
    reasons: ['그리드와 탭: 데이터가 많은 쪽에서도 원하는 내용을 찾기 쉽게 했습니다.'],
  },
  {
    slug: 'noom',
    date: '2017.12',
    title: 'NOOM',
    field: 'UI/UX',
    years: '2015–2018',
    org: '눔코리아 브랜드마케팅팀',
    position: '디자인 파트장 (과장)',
    summary: '미국에서 온 헬스케어 코칭 서비스를, 한국 사용자가 처음 보고도 가입까지 이어지게 했습니다.',
    objective:
      '미국에서 온 모바일 1:1 헬스케어 코칭 서비스를 한국 사용자에게 알리고, 처음 본 사람이 가입까지 이어지게 해야 했습니다. 본사 이미지 대신 한국 음식 사진을 써서 국내 사용자가 자기 식단으로 받아들이게 했습니다. 이를 바탕으로 2016년 출시된 눔코치의 반응형 웹사이트를 열었습니다.',
    role: [
      '눔코치 웹사이트 구축을 총괄했습니다(디자인, 개발은 외부 협력사).',
      '광고 그래픽·세일즈 웹페이지·이메일 뉴스레터 디자인 총괄, 미국 본사 광고 소재 국내 현지화를 맡았습니다.',
      '프로젝트 우선순위와 파트원 업무를 조정했습니다.',
    ],
    approach:
      '데이터 분석팀과 전환율을 보며 A/B 테스트로 카피와 그래픽을 고쳤습니다. 국민건강보험공단, AIA, 메리츠화재, 삼성헬스, 현대백화점 등 협력사 프로모션 광고도 맡았습니다.',
    shots: [
      {
        img: ['noom', 1800, 1273],
      },
    ],
    reasons: [
      '4단계 습관 흐름: 행동심리 기반 프로그램을 처음 보는 사람도 한눈에 이해하게 했습니다.',
      '영양 정보 색 구분: 휴대폰 화면에서도 음식 정보를 빠르게 구분하게 했습니다.',
    ],
  },
  {
    slug: 'shinhan-secret',
    date: '2012.07',
    title: '신한카드 - 신한시크릿',
    field: 'UI/UX',
    years: '2012',
    org: '맥시멈커뮤니케이션',
    position: '디자인 팀장',
    summary: '회원 전용 쇼핑몰의 상품 페이지와 이벤트를 정해진 일정 안에 꾸준히 냈습니다.',
    objective: '신한카드 회원 전용 쇼핑몰에서 상품 페이지와 이벤트를 정해진 일정 안에 꾸준히 내야 했습니다. 절제된 편집형 레이아웃으로 \'회원 전용\'이라는 성격이 화면에서도 느껴지게 했습니다. 그 결과 정해진 일정 안에서 PDP(Product Detail Page)와 이벤트를 꾸준히 냈습니다.',
    role: ['사이트 운영, 상품 촬영부터 PDP(Product Detail Page)·이벤트 배너까지 총괄했습니다.'],
    approach:
      '팀원들과 제작 방식을 고쳐 정해진 일정 안에서 퀄리티를 유지했습니다. PDP(Product Detail Page) 템플릿을 표준화하고, 판매·마케팅 데이터를 보며 화면을 고쳐 나갔습니다.',
    shots: [
      { img: ['shinhan', 1800, 1273] },
    ],
    reasons: ['PDP(Product Detail Page) 템플릿 표준화: 상품이 계속 바뀌어도 제작 시간을 줄이고 톤을 지켰습니다.'],
  },
  {
    slug: 'sns',
    date: '2014.08',
    title: 'Social Media AD',
    field: 'Marketing Contents Design',
    years: '2014',
    org: '아이피지덱스트라코리아',
    position: '디자인 매니저',
    summary: '빠르게 넘기는 피드에서 브랜드마다 다른 목적을 한 장으로 전했습니다.',
    objective: '빠르게 넘기는 SNS 피드에서 브랜드마다 다른 마케팅 목적을 한 장으로 전해야 했습니다. 분명한 글자 위계로 피드를 넘기다가도 무슨 이벤트인지 바로 읽히게 하고, 브랜드별 색으로 어느 브랜드 소식인지 바로 알게 했습니다. 완성한 광고는 각 브랜드 SNS 채널에 게시됐습니다.',
    role: ['LG전자, 한화63시티, 포스코, 필립스 SNS 광고 그래픽, LG전자 기업블로그 콘텐츠 디자인, 바이럴 영상 기획을 맡았습니다.'],
    approach: '이벤트 배너, 해시태그 캠페인, 단계별 레시피 카드처럼 목적에 맞춰 형식을 나눴습니다.',
    shots: [
      { img: ['sns', 1500, 1125] },
    ],
    reasons: [],
  },
  {
    slug: 'gs-eps',
    date: '2013.07',
    title: 'GS EPS',
    field: 'UI/UX',
    years: '2012–2013',
    org: '아이소바코리아',
    position: 'PL',
    summary: '발전 회사의 사업을 웹사이트와 영상에서 같은 모습으로 보여 줬습니다.',
    objective: '발전 회사의 발전소와 에너지 사업을 새 웹사이트와 영상에서 같은 모습으로 보여 줘야 했습니다. 웹과 영상에 공통 기준을 써서 어디서 봐도 같은 회사로 보이게 하고, 정돈된 레이아웃과 글자 위계로 사업 정보를 훑어보기 쉽게 했습니다. 완성한 영상은 웹사이트 메인에 실렸습니다.',
    role: ['웹사이트 디자인에 참여하고, 메인 홍보영상 제작을 리드했습니다(스토리보드·콘티, 촬영 디렉팅, 외부 스튜디오 모션그래픽 디렉션, 최종 검수).'],
    approach: '웹과 영상에 같은 색·서체·이미지 기준을 썼습니다.',
    shots: [
      { img: ['gseps', 965, 1315] },
    ],
    reasons: [],
  },
];


// 삼성전자 상세페이지: 기간별로 3개로 나눴습니다 (글은 기존 묶음 페이지에서 그대로 가져옴)
const samsungProblem =
  '스마트폰, 태블릿, 냉장고, 모니터의 복잡한 기능과 서비스 보장 내용을 온라인 매장에서 소비자가 한눈에 이해하게 해야 했습니다.';
const samsungOwn = '직접 한 일: 초기 제안서 작성, 초기 스케치와 시안 제작. 이후 최종 비주얼까지 방향을 이끌었습니다.';
const samsungBase = {
  field: 'PDP Visual Directing',
  summary: '복잡한 제품 기능과 서비스 보장 내용을 온라인 매장에서 한눈에 이해하게 했습니다.',
  objective: samsungProblem,
  approach: '제안서와 콘셉트 스케치로 방향을 먼저 맞춘 뒤 최종 키 비주얼까지 이어 갔습니다.',
  reasons: [],
};
const samsung = [
  {
    ...samsungBase,
    slug: 'samsung-flagship',
    objective: '스마트폰, 태블릿, 냉장고, 모니터의 복잡한 기능과 서비스 보장 내용을 온라인 매장에서 소비자가 한눈에 이해하게 해야 했습니다. 화면 위에 겹친 이미지로 디스플레이 선명도를 숫자 대신 눈으로 보여 주고, 냉장고 단면 그래픽으로 보이지 않는 냉각 구조를 한 장으로 설명했습니다. 완성한 페이지는 삼성 온라인 매장 PDP(Product Detail Page)로 게시됐습니다.',
    date: '2013.07',
    title: 'PDP - Samsung Galaxy S4, ATIV, ZIPEL',
    years: '2012–2013',
    org: '아이소바코리아 · 디파이',
    position: 'PL',
    role: [
      '플래그십 제품 PDP(Product Detail Page) 비주얼 콘셉트 제안과 디자인 리딩, 외부 스튜디오 섭외와 제품 촬영 디렉팅, 이미지 합성·보정 검수',
      samsungOwn,
    ],
    shots: [{ img: ['samsung-sketch', 1365, 1365] }],
  },
  {
    ...samsungBase,
    slug: 'samsung-ue850',
    objective: '스마트폰, 태블릿, 냉장고, 모니터의 복잡한 기능과 서비스 보장 내용을 온라인 매장에서 소비자가 한눈에 이해하게 해야 했습니다. 흰 배경과 같은 글자 위계로 여러 제품 페이지가 한 브랜드로 보이게 했습니다. 완성한 페이지는 삼성 온라인 매장 PDP(Product Detail Page)로 게시됐습니다.',
    date: '2015.05',
    title: 'PDP - Samsung UE850',
    years: '2015',
    org: '',
    position: '기획 · 비주얼 디렉션',
    role: ['UHD 모니터 UE850 글로벌향 PDP(Product Detail Page) 기획과 비주얼 디렉션', samsungOwn],
    shots: [{ img: ['samsung-ue850', 1800, 1273] }],
  },
  {
    ...samsungBase,
    slug: 'samsung-careplus',
    objective: '스마트폰, 태블릿, 냉장고, 모니터의 복잡한 기능과 서비스 보장 내용을 온라인 매장에서 소비자가 한눈에 이해하게 해야 했습니다. 케어플러스 비교표와 아이콘으로 보장 등급과 가입 단계를 글보다 빨리 비교하게 했습니다. 완성한 페이지는 삼성 온라인 매장 PDP(Product Detail Page)로 게시됐습니다.',
    date: '2020.09',
    title: 'PDP - Samsung Care+',
    years: '2020',
    org: '플래닛다츠',
    position: '기획 · 비주얼 디렉션',
    role: ['삼성케어플러스 PDP(Product Detail Page) 기획·비주얼 디렉션', samsungOwn],
    shots: [{ img: ['samsung-careplus', 1800, 1273] }],
  },
];

// 클래식 공연 포스터·앨범: 작업 하나당 페이지 하나. 글은 기존 묶음 페이지의 공통 글을 씁니다.
// 원본이 없는 작업은 기존 묶음 이미지(classic)를 그대로 씁니다. 나중에 img만 바꾸면 됩니다.
const classicBase = {
  field: 'Editorial Design',
  org: '',
  position: '포스터·앨범 패키지 디자인',
  summary: '클래식 공연과 앨범의 서정적인 분위기를 한 장의 포스터와 패키지로 전했습니다.',
  objective: '클래식 공연과 앨범의 서정적인 분위기를 한 장의 포스터와 패키지로 전해야 했습니다. 정돈된 타이포그래피로 연주자 이름과 공연 정보가 분위기 이미지에 묻히지 않게 했습니다.',
  role: ['클래식 연주자 공연 포스터와 앨범 패키지를 디자인했습니다.'],
  approach: '',
  reasons: [],
};
const lost = ['classic', 1540, 1290];
const classic = [
  ['jiyoung-imagination', '2026.11', '박지영 독주회 - Imagination', ['imagination', 1000, 1414]],
  ['rosemarie-les-voyageurs', '2026.05', 'Ensemble de Rosemarié – Les Voyageurs', ['voyageurs', 1600, 2262]],
  ['rosemarie-wild-forest', '2025.06', 'Ensemble de Rosemarié – Wild Forest meets the deep Blue Sea', ['wildforest', 1252, 1781]],
  ['rosemarie-sur-la-musique', '2024.06', 'Ensemble de Rosemarié – Sur la Musique', ['surlamusique', 1246, 1740]],
  ['rosemarie-les-jardins', '2023.06', 'Ensemble de Rosemarié – Les Jardins de Musiques', ['jardins', 1202, 1696]],
  ['kwon-yoan-recital', '2023.01', '권요안 피아노 독주회 - 추억, 기억의 조각들', lost, true],
  ['rosemarie-les-quatre-coeurs', '2022.10', 'Ensemble de Rosemarié – Les Quatre Coeurs', ['quatrecoeurs', 1246, 1755]],
  ['rosemarie-le-quatre-de-verts', '2022.06', 'Ensemble de Rosemarié – Le Quatre de Verts', ['quatredeverts', 1252, 1781]],
  ['jiyoung-falling-in-love', '2021.11', '박지영 독주회 - Falling in love', ['fallinginlove', 1600, 2257]],
  ['rosemarie-enchante', '2016.07', 'Ensemble de Rosemarié – enchanté', ['enchante', 1063, 1447], true],
  ['rosemarie-violin-duo-2015', '2015.10', 'Ensemble de Rosemarié – 로즈마리 바이올린 두오 리사이틀', ['rosemarie2015', 1118, 1512], true],
  ['duo-aritta', '2011.07', '정희진·강소연 - Duo Aritta', lost, true],
  ['communion-album', '2010.12', '배장흠 · 허희정 - COMMUNION', lost, true],
].map(([slug, date, title, img, noSource]) => ({
  ...classicBase,
  slug,
  date,
  title,
  years: date.slice(0, 4),
  role: noSource ? [...classicBase.role, '원본 파일은 유실됐고, 남은 이미지만 싣습니다.'] : classicBase.role,
  shots: [{ img }],
}));

// 기타 작업: 4개로 나눴습니다. 이미지는 기존 모음 이미지(others)를 같이 씁니다. 나중에 img만 바꾸면 됩니다.
const othersImg = ['others', 1890, 1375];
const othersBase = { field: 'Branding', org: '', position: '', approach: '', reasons: [], role: [] };
const others = [
  ['my-noodle', '2011.01', 'Branding - My Noodle', 'MY Noodle(이태원 퓨전 식당) 타이포그래피 로고'],
  ['tok-show', '2010.12', '오종철의 TOK쇼', '스크린 이미지, 배너, 인쇄물 등 홍보 디자인'],
  ['cafe-0559', '2009.07', 'Cafe 05:59', '통유리를 고객 후기 게시판으로 써 지나가는 사람을 매장으로 끌었습니다.'],
].map(([slug, date, title, text]) => ({
  ...othersBase,
  slug,
  date,
  title,
  years: date.slice(0, 4),
  summary: text,
  objective: text,
  shots: [{ img: othersImg }],
}));

// 홈 목록과 상세 페이지 좌우 넘기기 순서: 날짜 최신순 (같은 날짜는 위에 적은 순서 유지)
const order = (p) => Number(p.date.replace('.', ''));
export const projects = [...samsung, ...base, ...classic, ...others]
  .map((p, i) => ({ p, i }))
  .sort((a, b) => order(b.p) - order(a.p) || a.i - b.i)
  .map(({ p }) => p);
