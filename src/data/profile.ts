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
  period: string;
  summary: string;
  role: string[];
  stack: string[];
};

// 고객사명, 과제명, 실제 화면은 싣지 않고 역할과 기술 중심으로 서술합니다.
export const projects: Project[] = [
  {
    title: "임상시험 모니터링·분석 플랫폼",
    period: "2022 – 현재",
    summary:
      "여러 임상시험의 진행 상황과 데이터 품질을 한 화면에서 확인하는 웹 플랫폼. 개발과 운영을 함께 맡고 있습니다.",
    role: [
      "프론트엔드, 인증, 데이터베이스, 야간 데이터 파이프라인까지 전 구간 담당",
      "운영 환경과 개발 환경 분리",
      "인증 서비스와 데이터베이스 사이 토큰 연동 문제 해결",
      "외부 EDC API의 반복 타임아웃을 대상자 단위 페이지네이션으로 해결",
    ],
    stack: ["React", "Vite", "Supabase", "Auth0", "R", "Vercel"],
  },
  {
    title: "신규 고객 환경 자동 구축",
    period: "2026",
    summary:
      "새 고객이 생길 때마다 손으로 하던 배포, 데이터베이스, 인증 설정과 과제 등록을 자동화했습니다.",
    role: [
      "여러 단계로 나눈 프로비저닝 자동화 설계와 구현",
      "운영 환경을 잘못 건드리지 않도록 3중 안전장치 적용",
      "임상시험, 관찰연구(환자 보고), 관찰연구(모니터링) 3가지 템플릿 구성",
      "AI 코딩 도구를 활용해 구현하고 직접 검증",
    ],
    stack: ["Vercel", "Supabase", "Auth0", "AI 코딩 도구"],
  },
  {
    title: "CDISC 표준 데이터 수집 라이브러리",
    period: "2026",
    summary:
      "임상시험 데이터 수집 항목을 국제 표준(CDISC)에 맞춰 정리한 라이브러리. 표준 도메인에 더해 사용자 정의 도메인 5개를 설계했습니다.",
    role: [
      "표준 도메인과 사용자 정의 도메인 매핑",
      "CDASHIG v2.3, SDTMIG v3.4 원문과 대조 검증",
    ],
    stack: ["CDISC CDASH", "SDTM", "Define-XML"],
  },
  {
    title: "임상통계 분석과 산출물 자동화",
    period: "2022 – 현재",
    summary:
      "분석용 데이터셋 명세 작성부터 통계표·목록·그림 산출까지의 과정을 수행하고, 반복 작업을 자동화했습니다.",
    role: [
      "ADaM 명세 작성과 분석 데이터셋 프로그래밍",
      "통계표·목록·그림(TFL) 산출 자동화",
      "데이터셋 비교, 엑셀 병합, RTF 파싱 등 검증 도구 제작",
    ],
    stack: ["SAS", "R", "ADaM", "SDTM"],
  },
];

export const skills = [
  { group: "웹 개발", items: ["Next.js", "React", "JavaScript", "Node.js", "REST API", "HTML/CSS"] },
  { group: "데이터 · 인프라", items: ["Supabase (PostgreSQL)", "MySQL", "Auth0", "AWS (EC2·RDS·ECS·Amplify)", "Vercel", "Git/GitHub"] },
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
