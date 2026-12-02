// Firebase 콘솔 > 프로젝트 설정 > 내 앱 > 웹 앱(</>) 등록 후 apiKey·appId 를 채운다.
// 웹 apiKey 는 비밀값이 아니다. 접근 제한은 보안 규칙이 한다.
// 새 앱은 label·firebase·collection 만 있어도 된다. columns·dateField·stats 를 빼면 데이터를 보고 자동 추정한다.
// 옵션: titleKey(카드 제목 필드), stats(카드 숫자 칸), analyticsUrl(상단 안내 링크),
//       columns[{ key, label, type: "number"|"date"|"bool", category: true(필터·분류 대상) }],
//       authJoin: true(Firebase Authentication 사용자 정보를 문서 ID=UID 로 합쳐 보기)

// Google Cloud 콘솔 > API 및 서비스 > 사용자 인증 정보 > OAuth 클라이언트 ID(웹). 승인된 JS 원본에 Pages 주소 등록.
// 이 키로 받은 토큰은 브라우저 메모리에만 있고 읽기 전용 범위만 요청한다.
export const GOOGLE = {
  clientId: "86068834992-picpdv7kt7npubtsg1imd6sc75m1b89j.apps.googleusercontent.com",
};

// AdMob 수익 탭. publisherId 를 비우면 로그인한 계정의 첫 AdMob 계정을 쓴다.
export const ADMOB = {
  publisherId: "pub-8231952947410935",
  currency: "KRW",
};

// Google Analytics(GA4) 탭 — 앱별 체류시간·유입 경로, blaiva 웹은 탐색 단계까지(ga4.js).
// propertyId: GA 관리 > 속성 설정 > 속성 ID(숫자, G- 측정 ID 아님).
// 보는 사람의 Google 계정에 이 속성 '뷰어' 이상 권한이 있어야 하고, OAuth 클라이언트 프로젝트(hazel-form-493202-a1)에서
// Google Analytics Data API 를 사용 설정해야 한다.
export const GA4 = {
  days: 28, tabLabel: "GA 분석",
  // 앱별 GA 탭. propertyId 가 채워진 앱만 탭이 보인다. web:true 는 blaiva 웹 전용 표(탐색 단계·행동).
  // 게임 앱 속성 ID: Firebase 콘솔 > 프로젝트 설정 > 통합 > Google Analytics 또는 GA 관리 > 속성 설정.
  apps: [
    { key: "blaiva_ga", group: "blaiva", propertyId: "563483953", web: true },
    { key: "seongsu_ga", group: "성수역", propertyId: "" },
    { key: "egypt_ga", group: "이집트 디펜스", propertyId: "" },
    { key: "lumiclass_ga", group: "캠퍼스마루", propertyId: "" },
    { key: "aicena_ga", group: "AICENA", propertyId: "" },
    // 머더미스터리챗 웹(murdermysterychat.com, 측정 ID G-XBKLSN0DWP). theantbiz 계정 속성, 2026-11-20 생성.
    { key: "murderchat_ga", group: "MURDERCHAT", propertyId: "565262042" },
  ],
};

// UI gate only. Firestore rules enforce the same verified-email list server-side.
export const ADMIN_EMAILS = [
  "hc.lee@theant.kr",
  "hyunjin.kim@theant.kr",
  "juyi.kim@theant.kr",
  "hyerin.kim@theant.kr",
  "seonghyun.park@theant.kr",
  // 2026-12-02 블랙님 요청: 외부 열람 계정(읽기 전용). Google 기본 이메일 표기는 Dorying.com@gmail.com.
  "dorying.com@gmail.com",
];

export const SOURCES = {
  seongsu: {
    label: "성수역",
    firebase: {
      apiKey: "AIzaSyDgrLtBoKcah93Zl0iXOkw55dlR4T_71kc",
      authDomain: "hazel-form-493202-a1.firebaseapp.com",
      projectId: "hazel-form-493202-a1",
      storageBucket: "hazel-form-493202-a1.firebasestorage.app",
      messagingSenderId: "86068834992",
      appId: "1:86068834992:web:198ac589d4bff29bb78175",
    },
    collection: "users",
    dateField: "updatedAt",
    titleKey: "displayName",
    authJoin: true,
    stats: ["maxStage", "totalStars", "clientAdsWatched", "clientInterstitialAdsWatched"],
    columns: [
      { key: "_id", label: "UID" },
      { key: "displayName", label: "이름" },
      { key: "playGamesPlayerId", label: "Play Games ID" },
      { key: "maxStage", label: "최고 스테이지", type: "number", category: true },
      { key: "totalStars", label: "별", type: "number" },
      { key: "clientAdsWatched", label: "보상광고", type: "number" },
      { key: "clientInterstitialAdsWatched", label: "전면광고", type: "number" },
      { key: "noAdsPurchased", label: "광고제거", type: "bool", category: true },
      { key: "appVersion", label: "버전", category: true },
      { key: "platform", label: "플랫폼", category: true },
      { key: "locale", label: "언어", category: true },
      { key: "lastSignInRouteCategory", label: "로그인 경로", category: true },
      { key: "createdAt", label: "가입", type: "date" },
      { key: "updatedAt", label: "최근 저장", type: "date" },
    ],
    analyticsUrl: "https://console.firebase.google.com/project/hazel-form-493202-a1/analytics",
  },
  egypt: {
    label: "이집트 디펜스",
    firebase: {
      apiKey: "AIzaSyAnFXanb40Q7EiFNxWx0FCMKidIt1xvHuM",
      authDomain: "egyptdefense-b6882.firebaseapp.com",
      projectId: "egyptdefense-b6882",
      appId: "1:926622019971:web:e7a86f0d96fb4eba2046b6",
    },
    collection: "coupons",
    dateField: "created_at",
    titleKey: "_id",
    stats: ["coin", "dia"],
    columns: [
      { key: "_id", label: "쿠폰 코드" },
      { key: "coin", label: "코인", type: "number" },
      { key: "dia", label: "다이아", type: "number" },
      { key: "memo", label: "메모", category: true },
      { key: "used", label: "사용됨", type: "bool", category: true },
      { key: "used_by", label: "사용자" },
      { key: "created_at", label: "발급", type: "date" },
      { key: "used_at", label: "사용 시각", type: "date" },
    ],
  },
  lumiclass: {
  "label": "캠퍼스마루 회원",
  "firebase": {
    "apiKey": "AIzaSyABl_R8tK0aLgtHSTJ6yBJQ0pDwXWd_S7A",
    "authDomain": "lumiclass-ff4a6.firebaseapp.com",
    "projectId": "lumiclass-ff4a6",
    "appId": "1:239754447635:web:b8b6d9c41dbabf321d68e6"
  },
  "collection": "reporting_users",
  columns: [
    { key: "_id", label: "회원 ID" },
    { key: "name", label: "이름" },
    { key: "nickname", label: "닉네임" },
    { key: "email", label: "이메일" },
    { key: "role", label: "역할(admin 관리자·instructor 강사·student 학생)", category: true },
    { key: "signupCompletedAt", label: "가입정보 입력일", type: "date" },
    { key: "marketingAgreed", label: "마케팅 동의", type: "bool", category: true },
    { key: "loginProviders", label: "로그인 방식", category: true },
    { key: "createdAt", label: "가입일", type: "date" },
    { key: "lastLoginAt", label: "최근 로그인", type: "date" },
    { key: "creditBalance", label: "크레딧 잔액", type: "number" },
    { key: "activeCourses", label: "수강 중", type: "number" },
    { key: "totalOrders", label: "주문 수", type: "number" },
    { key: "progressRecords", label: "학습 기록 수", type: "number" },
    { key: "questionCount", label: "문의 수", type: "number" },
    { key: "syncedAt", label: "동기화 시각", type: "date" },
  ]
},
  lumiclass_metrics: {
  "label": "캠퍼스마루 매출",
  "firebase": {
    "apiKey": "AIzaSyABl_R8tK0aLgtHSTJ6yBJQ0pDwXWd_S7A",
    "authDomain": "lumiclass-ff4a6.firebaseapp.com",
    "projectId": "lumiclass-ff4a6",
    "appId": "1:239754447635:web:b8b6d9c41dbabf321d68e6"
  },
  "collection": "reporting_metrics"
},
  lumiclass_costs: {
  "label": "캠퍼스마루 비용",
  "firebase": {
    "apiKey": "AIzaSyABl_R8tK0aLgtHSTJ6yBJQ0pDwXWd_S7A",
    "authDomain": "lumiclass-ff4a6.firebaseapp.com",
    "projectId": "lumiclass-ff4a6",
    "appId": "1:239754447635:web:b8b6d9c41dbabf321d68e6"
  },
  "collection": "reporting_costs"
},
  lumiclass_instructors: {
  "label": "캠퍼스마루 강사 정산",
  "firebase": {
    "apiKey": "AIzaSyABl_R8tK0aLgtHSTJ6yBJQ0pDwXWd_S7A",
    "authDomain": "lumiclass-ff4a6.firebaseapp.com",
    "projectId": "lumiclass-ff4a6",
    "appId": "1:239754447635:web:b8b6d9c41dbabf321d68e6"
  },
  "collection": "reporting_instructors",
  columns: [
    { key: "nickname", label: "강사 닉네임" },
    { key: "name", label: "이름" },
    { key: "email", label: "이메일" },
    { key: "status", label: "상태(approved 승인·pending 대기·rejected 반려)", category: true },
    { key: "courses", label: "강의 수", type: "number" },
    { key: "publishedCourses", label: "공개 강의", type: "number" },
    { key: "courseTitles", label: "강의 목록" },
    { key: "students", label: "누적 수강생", type: "number" },
    { key: "activeStudents", label: "수강 중", type: "number" },
    { key: "paidOrders", label: "실결제 건수", type: "number" },
    { key: "grossKRW", label: "누적 결제 총액(원)", type: "number" },
    { key: "thisMonthKRW", label: "이번 달(원)", type: "number" },
    { key: "lastMonthKRW", label: "지난달(원)", type: "number" },
    { key: "refundOrders", label: "환불 건수", type: "number" },
    { key: "refundedKRW", label: "환불 금액(원)", type: "number" },
    { key: "creditsSpent", label: "크레딧 수강", type: "number" },
    { key: "accountRegistered", label: "정산 계좌 등록", type: "bool", category: true },
    { key: "monthly", label: "월별 결제" },
    { key: "basis", label: "집계 기준" },
    { key: "syncedAt", label: "동기화 시각", type: "date" },
  ]
},
  aicena: {
  "label": "AICENA",
  "firebase": {
    "apiKey": "AIzaSyDIJ7OpKGBvjt1GUhUVjYPEDEqN1UeU87c",
    "authDomain": "aicena.firebaseapp.com",
    "projectId": "aicena",
    "appId": "1:213477347368:web:6a2f9299dbaa2b5052651d"
  },
  "collection": "accounts"
},
};

// 같은 앱은 상단에서 한 탭으로 묶고 데이터 종류를 아래에 표시합니다.
SOURCES.seongsu.group = "성수역"; SOURCES.egypt.group = "이집트 디펜스"; SOURCES.aicena.group = "AICENA";
SOURCES.lumiclass.group = "캠퍼스마루"; SOURCES.lumiclass.tabLabel = "회원";
SOURCES.lumiclass_metrics.group = "캠퍼스마루"; SOURCES.lumiclass_metrics.tabLabel = "매출";
SOURCES.lumiclass_costs.group = "캠퍼스마루"; SOURCES.lumiclass_costs.tabLabel = "비용";
SOURCES.lumiclass_instructors.group = "캠퍼스마루"; SOURCES.lumiclass_instructors.tabLabel = "강사 정산";
SOURCES.blaiva = {
  "firebase": {
    "apiKey": "AIzaSyAjLPY8q679CJBjMM1OH1iCqI6aXGbKIxw",
    "authDomain": "blaiva-prod.firebaseapp.com",
    "projectId": "blaiva-prod",
    "appId": "1:42379104060:web:4bdc3a13e64c764aa85839"
  },
  "group": "blaiva",
  "label": "blaiva 회원",
  "tabLabel": "회원",
  "collection": "accounts",
  "authJoin": true,
  "titleKey": "nickname",
  "profileJoin": {
    "collection": "creatorProfiles",
    "fields": [
      "nickname",
      "creatorEnabled",
      "activeCount"
    ]
  },
  "dateField": "createdAt",
  "columns": [
    {
      "key": "_id",
      "label": "회원 UID"
    },
    {
      "key": "nickname",
      "label": "닉네임"
    },
    {
      "key": "creatorEnabled",
      "label": "크리에이터",
      "type": "bool",
      "category": true
    },
    {
      "key": "activeCount",
      "label": "보관 작품",
      "type": "number"
    },
    {
      "key": "createdAt",
      "label": "가입일",
      "type": "date"
    },
    {
      "key": "visitCount",
      "label": "접속 횟수",
      "type": "number"
    },
    {
      "key": "lastVisitAt",
      "label": "최근 접속",
      "type": "date"
    },
    {
      "key": "lastPlatform",
      "label": "플랫폼",
      "category": true
    }
  ]
};
SOURCES.blaiva_works = {
  "firebase": {
    "apiKey": "AIzaSyAjLPY8q679CJBjMM1OH1iCqI6aXGbKIxw",
    "authDomain": "blaiva-prod.firebaseapp.com",
    "projectId": "blaiva-prod",
    "appId": "1:42379104060:web:4bdc3a13e64c764aa85839"
  },
  "group": "blaiva",
  "label": "blaiva 작품",
  "tabLabel": "작품",
  "collection": "creatorVideos",
  "titleKey": "title",
  "dateField": "createdAt",
  "columns": [
    {
      "key": "_id",
      "label": "영상 ID"
    },
    {
      "key": "title",
      "label": "제목"
    },
    {
      "key": "creator",
      "label": "크리에이터"
    },
    {
      "key": "ownerUid",
      "label": "회원 UID"
    },
    {
      "key": "state",
      "label": "상태",
      "category": true
    },
    {
      "key": "declaredSize",
      "label": "원본 바이트",
      "type": "number"
    },
    {
      "key": "createdAt",
      "label": "업로드",
      "type": "date"
    }
  ]
};
SOURCES.blaiva_costs = {
  "firebase": {
    "apiKey": "AIzaSyAjLPY8q679CJBjMM1OH1iCqI6aXGbKIxw",
    "authDomain": "blaiva-prod.firebaseapp.com",
    "projectId": "blaiva-prod",
    "appId": "1:42379104060:web:4bdc3a13e64c764aa85839"
  },
  "group": "blaiva",
  "label": "blaiva 비용",
  "tabLabel": "비용",
  "collection": "operationalBudgets",
  "titleKey": "month",
  "dateField": "checkedAt",
  "columns": [
    {
      "key": "month",
      "label": "월"
    },
    {
      "key": "monthlyUsd",
      "label": "예산 USD",
      "type": "number"
    },
    {
      "key": "estimatedUsd",
      "label": "예상 비용 USD",
      "decimals": 6,
      "type": "number"
    },
    {
      "key": "deliveryUsd",
      "label": "전송 USD",
      "decimals": 6,
      "type": "number"
    },
    {
      "key": "storageUsd",
      "label": "저장 추정 USD",
      "decimals": 6,
      "type": "number"
    },
    {
      "key": "email",
      "label": "알림 이메일"
    },
    {
      "key": "checkedAt",
      "label": "점검 시각",
      "type": "date"
    }
  ]
};

// 비용 데이터는 전용 수집 프로젝트에서 앱별로 구분한다.
SOURCES.blaiva_costs.rowFilter = { app: 'blaiva' };
SOURCES.lumiclass_costs = { ...SOURCES.blaiva_costs, label: '캠퍼스마루 비용', group: '캠퍼스마루', rowFilter: { app: 'campusmaru' }, columns: SOURCES.blaiva_costs.columns.filter(c => !['monthlyUsd', 'email'].includes(c.key)) };
for (const source of [SOURCES.blaiva_costs, SOURCES.lumiclass_costs]) source.columns = [...source.columns,
  { key: 'storageBytes', label: '저장 GB', type: 'number', divisor: 1e9, decimals: 3 },
  { key: 'bandwidthBytes', label: '전송 GB', type: 'number', divisor: 1e9, decimals: 3 },
  { key: 'storageUsdPerGbMonth', label: 'GB당 월 저장 USD', type: 'number', decimals: 3 },
];

// 가입 정보는 회사 조회 계정에만 허용된 별도 컬렉션에서 읽습니다.
SOURCES.blaiva_members={firebase:SOURCES.blaiva.firebase,group:'blaiva',label:'blaiva 가입 정보',tabLabel:'가입 정보',collection:'memberProfiles',titleKey:'nickname',dateField:'createdAt',profileJoin:{collection:'creatorProfiles',fields:['nickname']},columns:[
 {key:'_id',label:'회원 UID'},{key:'email',label:'인증 이메일'},{key:'nickname',label:'닉네임'},{key:'name',label:'이름'},{key:'phone',label:'휴대폰번호'},{key:'registrationComplete',label:'가입 완료',type:'bool',category:true},{key:'marketingConsent',label:'마케팅 수신',type:'bool',category:true},{key:'termsVersion',label:'약관 버전'},{key:'termsAcceptedAt',label:'약관 동의',type:'date'},{key:'marketingUpdatedAt',label:'수신 동의 변경',type:'date'},{key:'createdAt',label:'가입일',type:'date'}]};
SOURCES.blaiva_comments={firebase:SOURCES.blaiva.firebase,group:'blaiva',label:'blaiva 댓글',tabLabel:'댓글',collection:'videoComments',titleKey:'text',dateField:'createdAt',columns:[
 {key:'_id',label:'댓글 ID'},{key:'videoTitle',label:'영상 제목'},{key:'videoKey',label:'영상 ID',category:true},{key:'nickname',label:'작성 닉네임'},{key:'ownerUid',label:'작성 회원 UID'},{key:'text',label:'댓글 내용'},{key:'parentId',label:'부모 댓글 ID'},{key:'likeCount',label:'하트 수'},{key:'replyCount',label:'답글 수'},{key:'deleted',label:'삭제됨'},{key:'editedAt',label:'수정일',type:'date'},{key:'createdAt',label:'작성일',type:'date'}]};

// 영상 목록 자동 갱신(09:00·21:00 KST) 실행 기록. 갱신 PC가 실행마다 문서 하나를 남깁니다(실패·변경 없음 포함).
SOURCES.blaiva_updates={firebase:SOURCES.blaiva.firebase,group:'blaiva',label:'blaiva 영상 갱신',tabLabel:'영상 갱신',collection:'catalogUpdateRuns',titleKey:'summary',dateField:'startedAt',defaultSort:{key:'startedAt',dir:-1},stats:['addedCount','removedCount','editedCount'],
 latestSummary:(r,date,esc)=>`<b>최근 실행</b> ${esc(r.startedAtKst||date(r.startedAt))} · <b>${esc(r.status||'')}</b>${r.error?` · ${esc(r.error)}`:''}<br><b>최근 성공</b> ${esc(r.lastSuccessKst||'없음')} · 공개 영상 ${Number(r.totalVideos||0).toLocaleString('ko-KR')}편 · 크리에이터 ${Number(r.totalCreators||0).toLocaleString('ko-KR')}명<br>${esc(r.platformSummary||'')}`,
 columns:[
 {key:'_id',label:'실행 ID'},{key:'slot',label:'예약',category:true},{key:'status',label:'결과',category:true},{key:'startedAt',label:'시작',type:'date'},{key:'durationSec',label:'소요 초',type:'number',kpi:false,decimals:0},
 {key:'addedCount',label:'추가',type:'number',decimals:0},{key:'removedCount',label:'삭제',type:'number',decimals:0},{key:'editedCount',label:'수정',type:'number',decimals:0},
 {key:'deploy',label:'Firebase 배포',category:true},{key:'backup',label:'GitHub 백업',category:true},{key:'totalVideos',label:'공개 영상',type:'number',kpi:false,decimals:0},{key:'platformSummary',label:'플랫폼별 영상/크리에이터'},
 {key:'lastSuccessKst',label:'최근 성공'},{key:'error',label:'오류'},{key:'changes',label:'변경 영상',type:'links'}]};

// Join account identities by UID without requiring a second OAuth popup for saved profiles.
SOURCES.blaiva.profileJoins = [
  SOURCES.blaiva.profileJoin,
  { collection: 'memberProfiles', fields: ['email', 'name', 'phone', 'registrationComplete'] },
];
SOURCES.blaiva.columns.splice(1, 0, { key: 'email', label: '이메일' }, { key: 'name', label: '이름' });
SOURCES.lumiclass.authJoin = true;
SOURCES.lumiclass.titleKey = 'name';
for (const source of [SOURCES.blaiva, SOURCES.blaiva_members, SOURCES.lumiclass]) {
  source.identityFields = ['email', 'name', 'nickname', 'authEmail'];
}
SOURCES.blaiva_members.authJoin = true;

// External Eventus payments: read-only reporting, never bearer codes.
SOURCES.lumiclass_registrations = {
 label: '별랩 이벤터스 수강코드', group: SOURCES.lumiclass.group || 'lumiclass', tabLabel: '이벤터스 수강코드', firebase: SOURCES.lumiclass.firebase, collection: 'reporting_registrations', titleKey: 'courseTitle', dateField: 'issuedAt', defaultSort: {key:'issuedAt',dir:-1}, stats: ['paymentAmountKRW','refundAmountKRW','netPaymentKRW'], columns: [
  {
    "key": "eventId",
    "label": "행사 번호"
  },
  {
    "key": "orderId",
    "label": "이벤터스 주문 번호"
  },
  {
    "key": "ticketId",
    "label": "참가자·티켓 번호"
  },
  {
    "key": "courseTitle",
    "label": "강의"
  },
  {
    "key": "purchaserEmail",
    "label": "결제자 이메일"
  },
  {
    "key": "codeHint",
    "label": "코드 끝 8자리"
  },
  {
    "key": "codeVersion",
    "label": "발급 차수",
    "type": "number"
  },
  {
    "key": "codeStatus",
    "label": "코드 상태(issued 미사용·used 사용·refund_pending 회수·refunded 환불)",
    "category": true
  },
  {
    "key": "used",
    "label": "사용 여부",
    "type": "bool",
    "category": true
  },
  {
    "key": "usedBy",
    "label": "사용 회원 ID"
  },
  {
    "key": "issuedAt",
    "label": "발급일",
    "type": "date"
  },
  {
    "key": "usedAt",
    "label": "사용일",
    "type": "date"
  },
  {
    "key": "accessUntil",
    "label": "수강 종료일",
    "type": "date"
  },
  {
    "key": "activeAccess",
    "label": "수강권 유효",
    "type": "bool",
    "category": true
  },
  {
    "key": "paymentAmountKRW",
    "label": "외부 결제액",
    "type": "number"
  },
  {
    "key": "refundStatus",
    "label": "환불 상태(none 없음·requested 요청·completed 완료)",
    "category": true
  },
  {
    "key": "refundAmountKRW",
    "label": "누적 외부 환불액",
    "type": "number"
  },
  {
    "key": "netPaymentKRW",
    "label": "결제액−환불액",
    "type": "number"
  },
  {
    "key": "refundReference",
    "label": "환불 확인 기록"
  },
  {
    "key": "refundReason",
    "label": "환불 사유"
  },
  {
    "key": "accessRevoked",
    "label": "권한 회수",
    "type": "bool",
    "category": true
  },
  {
    "key": "refundRequestedAt",
    "label": "환불 요청일",
    "type": "date"
  },
  {
    "key": "refundedAt",
    "label": "외부 환불 확인일",
    "type": "date"
  },
  {
    "key": "revokedAt",
    "label": "권한 회수일",
    "type": "date"
  },
  {
    "key": "updatedAt",
    "label": "변경일",
    "type": "date"
  },
  {
    "key": "syncedAt",
    "label": "보고 동기화",
    "type": "date"
  },
  {
    "key": "confirmationBasis",
    "label": "확인 방법"
  }
]
};

// blaiva 신고. 회원이 앱·웹에서 접수하면 바로 보입니다. 처리(숨김·삭제·정지)는 blaiva #/moderation에서 하고 여기서는 읽기만 합니다.
const REPORT_CATEGORIES = { sexual: '성적인 내용·19금', minor: '미성년자 성적 표현(긴급)', nonconsensual: '불법촬영·딥페이크(긴급)', violence: '폭력·혐오·괴롭힘', rights: '저작권·초상권', spam: '스팸·광고', other: '기타' };
const reportRow = r => ({ ...r, categoryLabel: REPORT_CATEGORIES[r.category] || r.category || '미분류', statusLabel: r.status === 'open' ? '처리 대기' : r.status ? '처리 완료' : '미분류' });
const reportSource = (label, tabLabel, collection, titleKey, targetColumns) => ({
 firebase: SOURCES.blaiva.firebase, group: 'blaiva', label, tabLabel, collection, titleKey, dateField: 'createdAt', defaultSort: { key: 'createdAt', dir: -1 }, rowMap: reportRow,
 columns: [{ key: 'statusLabel', label: '상태', category: true }, { key: 'categoryLabel', label: '사유', category: true }, ...targetColumns, { key: 'reason', label: '자세한 내용' }, { key: 'reporterUid', label: '신고 회원 UID' }, { key: 'createdAt', label: '접수일', type: 'date' }, { key: 'updatedAt', label: '최근 변경', type: 'date' }],
});
SOURCES.blaiva_video_reports = reportSource('blaiva 작품 신고', '작품 신고', 'videoReports', 'title', [{ key: 'title', label: '작품' }, { key: 'videoId', label: '작품 ID' }, { key: 'ownerUid', label: '업로드 회원 UID' }]);
SOURCES.blaiva_comment_reports = reportSource('blaiva 댓글 신고', '댓글 신고', 'commentReports', 'commentText', [{ key: 'commentText', label: '댓글 내용' }, { key: 'videoKey', label: '영상 ID' }, { key: 'authorUid', label: '작성 회원 UID' }]);
SOURCES.blaiva_user_reports = reportSource('blaiva 회원 신고', '회원 신고', 'userReports', 'targetUid', [{ key: 'targetUid', label: '신고된 회원 UID' }, { key: 'videoId', label: '관련 작품 ID' }, { key: 'commentId', label: '관련 댓글 ID' }]);

// blaiva 방문 통계. 앱·웹이 보낸 방문을 서버가 한국 날짜별 합계 숫자로만 모읍니다(IP·기기 ID·회원 정보 없음).
// 문서 하나가 하루치이고, 유입·플랫폼 같은 칸은 { 값: 횟수 } 묶음이라 많이 들어온 순서로 풀어서 보여 줍니다.
const topCounts = (map, n = 6) => Object.entries(map || {}).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${k} ${v}`).join(' · ');
SOURCES.blaiva_traffic = {
 firebase: SOURCES.blaiva.firebase, group: 'blaiva', label: 'blaiva 방문 통계', tabLabel: '방문 통계', collection: 'trafficDaily', titleKey: '_id', dateField: 'updatedAt', defaultSort: { key: '_id', dir: -1 },
 stats: ['visits', 'newVisits', 'returningVisits', 'plays', 'favorites', 'signups'],
 rowMap: r => ({ ...r, plays: r.events?.play || 0, favorites: r.events?.favorite || 0, signups: r.events?.signup || 0,
  sourceTop: topCounts(r.source), campaignTop: topCounts(r.campaign), referrerTop: topCounts(r.referrer), mediumTop: topCounts(r.medium),
  landingTop: topCounts(r.landing), platformTop: topCounts(r.platform), deviceTop: topCounts(r.device), langTop: topCounts(r.lang), editionTop: topCounts(r.edition),
  peakHour: Object.entries(r.hour || {}).sort((a, b) => b[1] - a[1])[0]?.[0] ? `${Object.entries(r.hour).sort((a, b) => b[1] - a[1])[0][0]}시` : '' }),
 latestSummary: (r, date, esc) => `<b>${esc(r._id)}</b> 방문 ${Number(r.visits || 0).toLocaleString('ko-KR')} (신규 ${r.newVisits || 0} · 재방문 ${r.returningVisits || 0}) · 재생 ${r.plays} · 찜 ${r.favorites} · 가입 ${r.signups}<br><b>유입</b> ${esc(r.sourceTop || '없음')}<br><b>캠페인</b> ${esc(r.campaignTop || '없음')}`,
 columns: [
  { key: '_id', label: '날짜(KST)' }, { key: 'visits', label: '방문', type: 'number', decimals: 0 }, { key: 'newVisits', label: '신규', type: 'number', decimals: 0 }, { key: 'returningVisits', label: '재방문', type: 'number', decimals: 0 },
  { key: 'plays', label: '재생', type: 'number', decimals: 0 }, { key: 'favorites', label: '찜', type: 'number', decimals: 0 }, { key: 'signups', label: '가입', type: 'number', decimals: 0 },
  { key: 'sourceTop', label: '유입 출처' }, { key: 'campaignTop', label: 'utm 캠페인' }, { key: 'referrerTop', label: '이전 사이트' }, { key: 'mediumTop', label: '유입 매체' },
  { key: 'landingTop', label: '첫 화면' }, { key: 'platformTop', label: '웹/앱' }, { key: 'deviceTop', label: '기기' }, { key: 'langTop', label: '언어' }, { key: 'editionTop', label: '판' }, { key: 'peakHour', label: '가장 붐빈 시각' },
  { key: 'updatedAt', label: '마지막 기록', type: 'date' }],
};
