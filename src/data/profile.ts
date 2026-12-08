// 사이트에 표시되는 모든 내용은 이 파일에서 고칩니다.

export const site = {
  name: "조희경",
  nameEn: "Heegyeong Jo",
  title: "임상 데이터를 아는 풀스택 개발자",
  headline: "데이터를 읽는 일과, 그 데이터를 현장에서 쓰이는 도구로 만드는 일을 함께 합니다.",
  location: "전북 전주",
  github: "https://github.com/Heegyeong-Jo",
  // 공개할 개인 메일을 넣으면 연락 버튼이 나타납니다. 비워 두면 숨겨집니다.
  email: "",
};

export const about = [
  "통계학을 전공하고 컴퓨터공학을 복수전공했습니다. 2018년 대학병원 자료처리팀에서 임상 데이터 관리로 일을 시작했고, 프론트엔드 개발을 거쳐 지금은 임상시험 모니터링 플랫폼의 화면, 인증, 데이터베이스, 데이터 파이프라인을 함께 맡고 있습니다.",
  "같은 도메인에서 오래 일하며 임상시험이 어떤 순서로 진행되고 데이터가 어느 지점에서 어긋나는지 직접 겪었습니다. 그래서 화면 요구사항을 받으면 화면만 만들지 않고, 그 뒤의 데이터가 어디서 와서 어디에 남아야 하는지까지 함께 설계합니다.",
  "화면을 만드는 사람, 데이터를 다루는 사람, 결과를 해석하는 사람 사이에서 통역 역할을 할 수 있는 것이 강점입니다.",
];

export const facts = [
  { value: "10년 차", label: "2017년부터 데이터와 개발" },
  { value: "8년+", label: "임상시험 도메인" },
  { value: "통계 + 컴공", label: "전북대학교 복수전공" },
];

export type Career = {
  period: string;
  org: string;
  role: string;
  points: string[];
};

export const careers: Career[] = [
  {
    period: "2022.08 – 현재",
    org: "(주)나눔스페이스 기업부설연구소",
    role: "연구원 · 풀스택 개발, 임상통계 겸임",
    points: [
      "임상시험 모니터링·분석 플랫폼 개발과 운영 (화면, 인증, DB, 야간 데이터 파이프라인)",
      "블록체인 기반 전자동의 플랫폼 연구자 웹 개발(2024)과 재운영 프로젝트 PM(2026)",
      "외부 EDC 시스템과 연동되는 프로그램 설계와 구현",
      "소프트웨어 개발이 필요한 국책과제 참여",
      "SAS·R 기반 임상통계 분석과 산출물 작성",
    ],
  },
  {
    period: "2019.07 – 2022.08",
    org: "전북대학교병원 임상약리센터",
    role: "혁신지원팀 · 프론트엔드",
    points: [
      "임상시험 수행 지원 소프트웨어의 화면과 데이터 흐름 담당",
      "연구 담당자, 간호사, 데이터 관리 담당자와 요구사항을 맞추며 화면 개선",
    ],
  },
  {
    period: "2018.06 – 2019.07",
    org: "전북대학교병원 의생명연구원 · 임상약리센터",
    role: "자료처리팀 · 임상 데이터 관리",
    points: [
      "임상시험 데이터의 입력, 정제, 검증과 쿼리 관리",
      "Medidata Rave, CRScube cubeBUILDER, MedDRA, Define-XML 활용",
    ],
  },
  {
    period: "2017.06 – 2018.06",
    org: "전북농업기술원 · 농촌진흥청",
    role: "데이터 분석",
    points: ["스마트팜 생육조사, 생육 데이터 분석과 시각화, 컨설팅 지원"],
  },
];

export type Project = {
  title: string;
  period?: string;
  role: string;
  summary: string;
  points: string[];
  stack: string[];
};

// 고객사명, 제품명, 과제명, 실제 화면은 싣지 않고 역할과 기술 중심으로 서술합니다.
export const projects: Project[] = [
  {
    title: "임상시험 모니터링·분석 플랫폼",
    period: "2022 – 현재",
    role: "풀스택 개발 · 운영",
    summary:
      "여러 기관에서 진행되는 임상시험의 진행 상황과 데이터 품질을 한곳에서 확인하는 웹 플랫폼입니다. 화면부터 인증, 데이터베이스, 야간 데이터 파이프라인까지 맡고 있습니다.",
    points: [
      "등록 현황, 인구학적 정보, 유효성, 이상사례를 기관별로 보는 대시보드",
      "중앙 모니터링 점수 체계: 방문 일정 준수, 필수값 누락, 수치 이상값, 비정상적 변화량, 논리적 불일치, 선정·제외 위반율 6개 항목으로 기관별 점수와 등급을 산정하고, 기준값을 화면에서 바꿀 수 있게 구현",
      "환자 보고 설문(ePRO) 발송·작성 현황과 지연 건 관리",
      "기관별 뉴스레터 자동 생성, 발송, 이력 관리",
      "외부 EDC API의 반복 타임아웃을 대상자 단위 페이지네이션으로 해결",
      "인증 서비스와 데이터베이스 사이 토큰 연동 문제 해결, 운영·개발 환경 분리",
    ],
    stack: ["React", "Vite", "Supabase (PostgreSQL)", "Auth0", "R", "Vercel"],
  },
  {
    title: "블록체인 기반 전자동의 플랫폼 개발과 재운영",
    period: "2024 – 진행 중",
    role: "연구자 웹 개발 · 재운영 PM",
    summary:
      "임상시험 참여자가 병원에 가지 않고 모바일로 동의서를 확인하고 전자서명하는 시스템입니다. 서명할 때마다 통신사 본인인증으로 신원을 확인하고, 서명 기록은 블록체인에 남겨 사후 변조가 없음을 증명합니다. 2024년에는 연구자 웹을 주 개발자로 만들었고, 2026년에는 전임 개발자 퇴사로 인수인계 문서만 남은 플랫폼 전체를 넘겨받아 다시 운영할 수 있게 만들고 있습니다.",
    points: [
      "2024: 연구자 웹 개발 — 데이터베이스 설계, 역할 기반 권한 관리, 소셜 로그인, 본인인증 연동, 동의서 PDF 뷰어, 기능 정의와 사용성 테스트",
      "2024: 3개 기관 다기관 연구에 적용해 참여자 데이터 수집 운영",
      "2026: 참여자 앱, 연구자 웹, 본인인증 서버, 블록체인 노드, 백엔드 DB 등 5개 구성요소의 구조와 데이터 흐름을 단독으로 분석",
      "레거시 서버를 Docker 컨테이너로 옮겨 검증한 뒤 클라우드(Fly.io)로 전면 이전",
      "복구가 불가능한 기존 체인을 대신할 프라이빗 이더리움 노드를 새로 구성하고 검증",
      "앱 스토어 재배포와 계정 소유권 정리",
      "앱, 웹, 본인인증, 블록체인을 잇는 통합 기능 시험 설계와 수행",
      "규제, 보안, 비용 제약 안에서 일정 관리, 병원 연구팀과 경영진 대상 진행 보고",
    ],
    stack: ["Next.js", "Prisma", "NextAuth", "Supabase", "Flutter", "Ethereum (geth)", "Node.js", "Tomcat/JSP", "Docker", "Fly.io"],
  },
  {
    title: "신규 고객 환경 자동 구축",
    period: "2026",
    role: "설계 · 구현",
    summary:
      "새 고객이 생길 때마다 손으로 하던 배포, 데이터베이스, 인증 설정과 과제 등록을 자동화했습니다.",
    points: [
      "여러 단계로 나눈 프로비저닝 자동화 설계와 구현",
      "운영 환경을 잘못 건드리지 않도록 3중 안전장치 적용",
      "임상시험, 관찰연구(환자 보고), 관찰연구(모니터링) 3가지 템플릿 구성",
      "AI 코딩 도구로 구현하고 직접 검증",
    ],
    stack: ["Vercel", "Supabase", "Auth0", "AI 코딩 도구"],
  },
];

export type WorkItem = { title: string; desc: string; tags?: string[] };
export type WorkGroup = { group: string; items: WorkItem[] };

export const works: WorkGroup[] = [
  {
    group: "웹 개발 · 인프라",
    items: [
      { title: "연구 데이터 수집 시스템 클라우드 이전", desc: "REDCap 서버를 클라우드로 옮겨 재구성", tags: ["REDCap", "Fly.io"] },
      { title: "외부 시스템 연동 프로그램", desc: "외부 웹사이트나 기존 소프트웨어와 데이터를 주고받는 인터랙티브 프로그램 설계와 구현", tags: ["JavaScript", "REST API"] },
      { title: "일일 서비스 점검 자동화", desc: "운영 중인 서비스의 상태를 매일 확인하는 점검 절차를 AI 도구로 자동화" },
      { title: "저장소·배포 계정 이전", desc: "조직 저장소 이름 변경과 배포 팀 계정 이전을 서비스 중단 없이 진행", tags: ["GitHub", "Vercel"] },
      { title: "서버리스 전환 검토", desc: "Windows R 서버를 예약 작업과 서버리스 함수로 대체하는 방안과 비용 분석", tags: ["Supabase", "pg_cron"] },
      { title: "초기 임상시험 관리 시스템 인프라", desc: "R 기반 데이터 파이프라인과 Shiny 대시보드 구축, 배포", tags: ["R", "Shiny"] },
      { title: "학회 발표용 데모 환경 운영", desc: "가상 데이터로 구성한 시연 환경 구축과 관리" },
      { title: "병원 임상시험 지원 소프트웨어 프론트엔드", desc: "연구 담당자, 간호사, 데이터 관리 담당자의 요구사항을 화면으로 구현 (2019–2022)", tags: ["Next.js", "JavaScript"] },
      { title: "국책과제 소프트웨어 개발", desc: "요구사항 정리, 프로토타입과 화면 개발, 산출물 작성" },
    ],
  },
  {
    group: "임상 데이터 · 통계",
    items: [
      { title: "CDISC 표준 데이터 수집 라이브러리", desc: "표준 도메인과 사용자 정의 도메인 5개를 매핑하고 CDASHIG v2.3, SDTMIG v3.4 원문과 대조 검증", tags: ["CDASH", "SDTM"] },
      { title: "분석 데이터셋 명세와 프로그래밍", desc: "ADaM 명세 작성, 분석 데이터셋 생성", tags: ["SAS", "ADaM"] },
      { title: "통계표·목록·그림 산출 자동화", desc: "TFL 산출 과정을 프로그램으로 자동화", tags: ["SAS", "R"] },
      { title: "무작위배정 업무 자동화", desc: "무작위배정 계획서 작성과 배정표 생성 절차 자동화" },
      { title: "약동학 분석", desc: "임상시험 약동학 자료 분석과 결과 정리", tags: ["R"] },
      { title: "통계분석 계획서 검토와 결과보고서 작성", desc: "SAP 검토, 통계분석 결과보고서와 TFL 검토" },
      { title: "1상 임상시험 템플릿", desc: "1상 시험에 반복해 쓰는 문서와 산출물 틀 정리" },
      { title: "외부 데이터셋 생성 자동화", desc: "분석군 정의, 계획서 위반 기록, 검사 정상범위 문서에서 표준 형식 데이터셋 3종을 생성" },
      { title: "대학병원 코호트 데이터 구축", desc: "관찰연구 코호트의 데이터 수집 구조 설계와 구축" },
      { title: "EDC 데이터베이스 구축과 데이터 관리", desc: "증례기록서 화면 구축, 데이터 정제와 검증, 쿼리 관리, 의학 용어 코딩 (2018–2019)", tags: ["Medidata Rave", "cubeBUILDER", "MedDRA"] },
    ],
  },
  {
    group: "업무 도구 · AI 활용",
    items: [
      { title: "SAS 데이터셋 비교 도구", desc: "두 데이터셋의 차이를 자동으로 찾아 보고", tags: ["SAS"] },
      { title: "엑셀 병합, RTF 파싱 도구", desc: "산출물 검토에 쓰는 문서 처리 도구" },
      { title: "분석 코드 검토 자동화", desc: "SAS 코드의 값 매핑을 증례기록서 PDF와 자동으로 대조하는 AI 작업 절차 제작" },
      { title: "AI 뉴스 자동 수집·기록", desc: "매일 AI 소식을 모아 데이터베이스에 정리하는 자동 작업", tags: ["Notion"] },
      { title: "사내 AI 활용 스터디", desc: "동료 대상으로 AI 도구 활용법 스터디 진행" },
    ],
  },
  {
    group: "데이터 분석",
    items: [
      { title: "스마트팜 생육 데이터 분석", desc: "생육조사, 데이터 분석과 시각화, 농가 컨설팅 지원 (2017–2018)" },
    ],
  },
];

export const skills = [
  { group: "웹 개발", items: ["Next.js", "React", "JavaScript", "Node.js", "REST API", "HTML/CSS"] },
  { group: "데이터 · 인프라", items: ["Supabase (PostgreSQL)", "MySQL", "Auth0", "AWS (EC2·RDS·ECS·Amplify)", "Vercel", "Fly.io", "Docker", "Git/GitHub"] },
  { group: "통계 · 임상 데이터", items: ["SAS", "R (Shiny)", "CDISC SDTM·ADaM", "TFL", "Define-XML"] },
  { group: "임상 도구", items: ["Medidata Rave", "CRScube cubeBUILDER", "MedDRA"] },
];

export const certs = [
  { year: "2020", name: "Certified MedDRA Coder" },
  { year: "2019", name: "Medidata Rave Certified Study Builder" },
  { year: "2019", name: "Define-XML 교육 (CDISC)" },
  { year: "2019", name: "Medidata Rave 교육 3과정 (Data Managers, Data Validation, Clinical Views)" },
  { year: "2018", name: "CRScube cubeBUILDER 교육" },
  { year: "2018", name: "임상연구개론(KGCP), 전자자료처리, 데이터 정제와 검증 과정 (질병관리본부)" },
];

export const education = {
  school: "전북대학교",
  detail: "통계학과 졸업 · 컴퓨터공학 복수전공",
  period: "2011 – 2017",
};
