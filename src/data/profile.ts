// 사이트에 표시되는 모든 내용은 이 파일에서 고칩니다.

export const site = {
  name: "조희경",
  nameEn: "Heegyeong Jo",
  title: "임상 데이터를 아는 풀스택 개발자",
  headline: "데이터를 읽는 일과, 그 데이터를 현장에서 쓰이는 도구로 만드는 일을 함께 합니다.",
  location: "전북 전주",
  github: "https://github.com/Heegyeong-Jo",
  // 공개할 개인 메일을 넣으면 연락 버튼이 나타납니다. 비워 두면 숨겨집니다.
  email: "hadis2120@gmail.com",
  emailAlt: "vgmlrudv1004@naver.com",
};

export const about = [
  "통계학을 전공하고 컴퓨터공학을 복수전공했습니다. 2018년 대학병원 자료처리팀에서 임상 데이터 관리로 일을 시작했고, 임상약리센터에서 임상시험 지원 웹을 풀스택으로 개발한 뒤 지금은 임상시험 모니터링 플랫폼의 화면, 인증, 데이터베이스, 데이터 파이프라인을 함께 맡고 있습니다.",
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
      "임상연구 통합 관리 시스템 주 개발 (2022–2024)",
      "블록체인 기반 전자동의 플랫폼 연구자 웹 개발(2024)과 재운영 프로젝트 PM(2026)",
      "국가 임상시험 지원사업용 관리 시스템 보급 (설치 가이드, 연계 API)",
      "외부 EDC 시스템과 연동되는 프로그램 설계와 구현",
      "소프트웨어 개발이 필요한 국책과제 참여",
      "SAS·R 기반 임상통계 분석과 산출물 작성",
    ],
  },
  {
    period: "2019.07 – 2022.07",
    org: "전북대학교병원 임상약리센터",
    role: "혁신지원팀 · 풀스택 개발",
    points: [
      "임상시험 수행 지원 소프트웨어의 화면, BaaS 기반 백엔드, DB 설계까지 풀스택으로 담당",
      "자원자 모집·전자동의 플랫폼 개발, 임상연구 통합 관리 시스템 개발 착수",
      "연구 담당자, 간호사, 데이터 관리 담당자와 요구사항을 맞추며 화면 개선",
    ],
  },
  {
    period: "2018.06 – 2019.06",
    org: "전북대학교병원 의생명연구원 · 임상약리센터",
    role: "자료처리팀 · 임상 데이터 관리",
    points: [
      "임상약리 연구 30건 이상의 데이터 관리 참여",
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
      "점수 산출 결과를 엔진과 독립된 SQL·R로 다시 계산해 12,142쌍을 전수 대조, 불일치 0건 확인",
      "외부 EDC API의 반복 타임아웃을 대상자 단위 페이지네이션으로 해결",
      "인증 서비스와 데이터베이스 사이 토큰 연동 문제 해결, 운영·개발 환경 분리",
    ],
    stack: ["React", "Vite", "Supabase (PostgreSQL)", "Auth0", "R", "Vercel"],
  },
  {
    title: "임상연구 통합 관리 시스템",
    period: "2022 – 2024",
    role: "주 개발자",
    summary:
      "병원에서 진행하는 임상연구의 과제, 대상자, 방문 일정, 이상사례, 문서를 한곳에서 관리하는 웹 시스템입니다. 2024년 기준 대학병원 2곳에서 사용하고 있습니다.",
    points: [
      "Vue에서 React로, 다시 Next.js와 Parse Server 구조로 두 차례 재구축",
      "과제·대상자(칸반 보드)·방문 일정·이상사례·문서·문자 발송·GPT 연동 모듈 개발",
      "기능정의서, 화면정의서, 네트워크 구조도, DB 구조도 작성",
      "Jest, Cypress로 단위·화면 테스트 도입",
      "AWS AMI 기반 배포로 기관별 설치 환경 구성",
      "운영 서버(pm2)의 메모리 누수를 찾아 해결",
    ],
    stack: ["Next.js", "React", "Vue", "Parse Server (MongoDB)", "Node.js", "Jest", "Cypress", "AWS (AMI)", "pm2"],
  },
  {
    title: "블록체인 기반 전자동의 플랫폼 개발과 재운영",
    period: "2023 – 진행 중",
    role: "연구자 웹 개발 · 재운영 PM",
    summary:
      "임상시험 참여자가 병원에 가지 않고 모바일로 동의서를 확인하고 전자서명하는 시스템입니다. 서명할 때마다 통신사 본인인증으로 신원을 확인하고, 서명 기록은 블록체인에 남겨 사후 변조가 없음을 증명합니다. 2024년에는 연구자 웹을 주 개발자로 만들었고, 2026년에는 전임 개발자 퇴사로 인수인계 문서만 남은 플랫폼 전체를 넘겨받아 다시 운영할 수 있게 만들고 있습니다.",
    points: [
      "2023: 참여자 앱과 관리자 웹 유지보수, 대상자 방문 일정 자동 생성 기능 개발",
      "2024: 연구자 웹 개발 — 데이터베이스 설계, 역할 기반 권한 관리, 소셜 로그인, 본인인증 연동, 동의서 PDF 뷰어, 기능 정의와 사용성 테스트",
      "2024: 3개 기관 다기관 연구에 적용해 참여자 72명, 데이터 7,521건 수집",
      "2026: 참여자 앱, 연구자 웹, 본인인증 서버, 블록체인 노드, 백엔드 DB 등 5개 구성요소의 구조와 데이터 흐름을 단독으로 분석",
      "레거시 서버를 Docker 컨테이너로 옮겨 검증한 뒤 클라우드(Fly.io)로 전면 이전",
      "복구가 불가능한 기존 체인을 대신할 프라이빗 이더리움 노드를 새로 구성하고 검증",
      "앱 스토어 재배포와 계정 소유권 정리",
      "앱, 웹, 본인인증, 블록체인을 잇는 통합 기능 시험 설계와 수행",
      "규제, 보안, 비용 제약 안에서 일정 관리, 병원 연구팀과 경영진 대상 진행 보고",
    ],
    stack: ["Next.js", "Prisma", "NextAuth", "Supabase", "Flutter", "Ethereum (geth)", "Node.js", "Tomcat/JSP", "Docker", "Fly.io"],
  },
];

export type WorkItem = { title: string; desc: string; tags?: string[] };
export type WorkGroup = { group: string; items: WorkItem[] };

export const works: WorkGroup[] = [
  {
    group: "웹 개발 · 인프라",
    items: [
      { title: "연구 데이터 수집 시스템 클라우드 이전과 DB 복원", desc: "REDCap 서버를 클라우드로 옮기며 레코드 약 10만 건 이전, 첨부 파일 유실 여부 추적, 4개 프로젝트 153,329행을 복원하고 체크섬으로 일치 확인 (2026)", tags: ["REDCap", "MySQL", "Fly.io"] },
      { title: "외부 시스템 연동 프로그램", desc: "외부 웹사이트나 기존 소프트웨어와 데이터를 주고받는 인터랙티브 프로그램 설계와 구현", tags: ["JavaScript", "REST API"] },
      { title: "임베드형 애드온 인수와 운영 배포", desc: "개발 중이던 외부 플랫폼용 애드온과 ETL을 넘겨받아 1주 만에 운영 배포, 화면 연동은 iframe 메시지와 JWT 티켓으로 처리 (2026)", tags: ["React", "JWT", "Supabase"] },
      { title: "일일 서비스 점검 자동화", desc: "운영 중인 서비스를 화면·데이터 5개 층으로 매일 점검하고 리포트를 자동 작성 (2026–)", tags: ["Playwright"] },
      { title: "서버리스 전환 검토", desc: "Windows R 서버를 예약 작업과 서버리스 함수로 대체하는 방안과 비용 분석", tags: ["Supabase", "pg_cron"] },
      { title: "신규 고객 환경 자동 구축 설계", desc: "신규 고객용 배포·DB·인증 환경을 자동으로 만드는 절차 설계와 시범 구현, 템플릿 3종과 운영 환경 보호 장치 (2026)", tags: ["Vercel", "Supabase", "Auth0"] },
      { title: "저장소·배포 계정 이전", desc: "조직 저장소 이름 변경과 배포 팀 계정 이전을 서비스 중단 없이 진행", tags: ["GitHub", "Vercel"] },
      { title: "학회 발표용 데모 환경 운영", desc: "가상 코호트 1,500명 규모의 시연 환경 구축과 학회 부스 시연 (2026)", tags: ["React", "Vercel"] },
      { title: "사내 AI 챗 서비스 인수와 복구", desc: "전임자가 만든 사내 LLM 챗을 넘겨받아 의약품 정보 동기화(119,753건) 복구, 버전 업그레이드, 점검 체계 정비 (2026)" },
      { title: "보안 취약점 상시 대응", desc: "매일 자동 수집하는 보안 공지와 취약점 정보를 확인하고, 해당 취약점이 나오면 스크립트로 저장소 158개의 영향 버전을 판정해 취약 배포를 찾아 조치, 패치·재배포와 고객사 보고까지 진행 (2026)", tags: ["PowerShell", "GitHub CLI"] },
      { title: "계정 보안 점검", desc: "접근 로그를 분석해 비정상 접근 경로를 찾고, 저장소 39개의 무결성(배포 키, 웹훅, 브랜치) 점검, 노출된 키 교체와 퇴사자 토큰 폐기 (2026)", tags: ["GitHub CLI"] },
      { title: "사내 SaaS 계정 전수조사", desc: "메일 6,468건을 분석해 사용 중인 서비스 114건과 소유 계정을 찾고 관리대장 작성 (2026)" },
      { title: "국가 임상시험 지원사업 관리 시스템 보급", desc: "설치형·클라우드형 설치 가이드와 데이터 연계 항목 정의서 작성, 연계 API 개발, 병원 설치 (2022–2024)", tags: ["Node.js", "AWS"] },
      { title: "회사 홈페이지 개편", desc: "요구사항·기능 정의서 작성과 구현 (2025)", tags: ["Next.js"] },
      { title: "학회 홈페이지 유지보수", desc: "학회 홈페이지 운영과 기능 수정 (2023–2025)", tags: ["PHP"] },
      { title: "사내 근태관리 웹과 메일 서버", desc: "근태관리 웹 개발, 웹메일 서버 구축", tags: ["Roundcube"] },
      { title: "부하 테스트", desc: "웹 서비스 동시 접속 부하 시험과 결과 정리", tags: ["JMeter", "k6"] },
      { title: "자원자 모집·전자동의 플랫폼", desc: "병원 임상시험 자원자 모집과 전자동의 웹 개발. DB 설계서, 연구자·자원자용 스토리보드, 화면 27개 문서화, 사용성 평가 설계, 접근 기록 저장 기능 구현 (2020–2022)" },
      { title: "병원 임상시험 지원 소프트웨어 풀스택 개발", desc: "연구 담당자, 간호사, 데이터 관리 담당자의 요구사항을 화면으로 구현 (2019–2022)", tags: ["Next.js", "JavaScript"] },
      { title: "국책과제 소프트웨어 개발", desc: "CDM 기반 진단처방 조회 서비스(2019), 정밀의료 연구용 역동적 동의 플랫폼(2024) 등에서 요구사항 정리, 화면 개발, 산출물 작성" },
    ],
  },
  {
    group: "임상 데이터 · 통계",
    items: [
      { title: "CDISC 표준 데이터 수집 라이브러리", desc: "표준 도메인과 사용자 정의 도메인 5개를 매핑하고 CDASHIG v2.3, SDTMIG v3.4 원문과 대조 검증", tags: ["CDASH", "SDTM"] },
      { title: "분석 데이터셋 명세와 프로그래밍", desc: "ADaM 명세 작성, 분석 데이터셋 생성", tags: ["SAS", "ADaM"] },
      { title: "통계표·목록·그림 산출 자동화", desc: "TFL 산출 과정을 프로그램으로 자동화", tags: ["SAS", "R"] },
      { title: "무작위배정 업무 자동화", desc: "무작위배정 계획서 작성과 배정표 생성 절차 자동화" },
      { title: "1상 약동학·생동성 시험 통계분석", desc: "메인 프로그래머 4건, 독립 QC 2건. 분석대상군 정의부터 TFL, 결과보고서까지 (2025–2026)", tags: ["SAS", "Phoenix WinNonlin"] },
      { title: "통계분석 계획서와 결과보고서 작성", desc: "SAP 작성과 검토, 통계분석 결과보고서(SAR) 작성, TFL 검토" },
      { title: "1상 임상시험 템플릿", desc: "설정 파일 하나로 ADaM 12종, 표 41·목록 39·그림 6종을 만드는 생동성 시험 산출물 템플릿과 공통 ADaM 명세" },
      { title: "외부 데이터셋 생성 자동화", desc: "분석군 정의, 계획서 위반 기록, 검사 정상범위 문서에서 표준 형식 데이터셋 3종을 생성" },
      { title: "재생의료 연구 데이터 표준화", desc: "공공 용역에서 40개 과제 코드북 16,379행을 SDTM·CDASH로 표준화하고 원자료→SDTM 변환 엔진 개발 (2026)", tags: ["SDTM", "CDASH", "Python"] },
      { title: "대학병원 희귀질환 코호트 분석", desc: "R 프로그램 99개로 분석 데이터셋과 결과표를 만들어 3회 납품 (2025–2026)", tags: ["R"] },
      { title: "과제별 임상연구 대시보드", desc: "EDC API와 매일 연동되는 과제별 Shiny 대시보드 개발, 2개 과제 운영, 뉴스레터 자동 생성 (2025)", tags: ["R", "Shiny"] },
      { title: "약동학 분석 Shiny 앱", desc: "약동학·생동성 분석을 화면에서 돌리는 앱 제작 (2025)", tags: ["R", "Shiny"] },
      { title: "EDC 데이터베이스 구축과 데이터 관리", desc: "증례기록서 화면 구축, 데이터 정제와 검증, 쿼리 관리, 의학 용어 코딩 (2018–2019)", tags: ["Medidata Rave", "cubeBUILDER", "MedDRA"] },
    ],
  },
  {
    group: "업무 도구 · AI 활용",
    items: [
      { title: "SAS 데이터셋 비교 도구", desc: "두 데이터셋의 차이를 자동으로 찾아 보고", tags: ["SAS"] },
      { title: "엑셀 병합, RTF 파싱 도구", desc: "산출물 검토에 쓰는 문서 처리 도구" },
      { title: "분석 코드 검토 자동화", desc: "SAS 코드의 값 매핑을 증례기록서 PDF와 자동으로 대조하는 AI 작업 절차 제작" },
      { title: "결과보고서·TFL AI 검토 체계", desc: "임상 산출물 검토용 AI 스킬 13종을 설계해 사람이 찾은 이슈 18건 중 10건을 자동 검출 (2026)", tags: ["Claude Code"] },
      { title: "AI 에이전트 병렬 개발 환경", desc: "여러 AI 코딩 세션을 독립 작업 공간에서 동시에 돌리는 개발 방식 설계", tags: ["Claude Code", "git worktree"] },
      { title: "업무 보고 MCP 서버", desc: "업무 기록을 AI 도구에서 바로 조회하고 작성하는 MCP 서버 제작" },
      { title: "산출물 문서 뷰어", desc: "산출물 검토용 Word 문서 뷰어 제작", tags: ["C#", ".NET"] },
      { title: "AI·보안 뉴스 자동 수집", desc: "뉴스 검색, 보안 매체 RSS, KISA 보안공지, CISA 악용 취약점 목록(KEV), GitHub 보안 권고를 매일 모아 중복을 거르고 기록, AI 뉴스 요약은 메신저로 받아 봄 (2026)", tags: ["Python", "Notion"] },
    ],
  },
  {
    group: "발표 · 교육",
    items: [
      { title: "CDISC 워크숍 발표", desc: "Define-XML 생성 세션 발표 (2021)", tags: ["Define-XML"] },
      { title: "데이터 관리 업무 발표", desc: "임상시험 데이터 관리 업무와 절차, eCRF 구축 사내 발표 (2021)" },
      { title: "팀 개발을 위한 Git·GitHub 세미나", desc: "사내 세미나 (2024)", tags: ["Git"] },
      { title: "사내 AI 활용 스터디와 교육", desc: "동료 대상 AI 도구 활용 스터디, AI 병렬 개발 교육 자료 제작과 교육 (2025–2026)" },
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
  { group: "웹 개발", items: ["Next.js", "React", "TypeScript", "JavaScript", "Vue", "Node.js", "REST API", "HTML/CSS"] },
  { group: "데이터 · 인프라", items: ["Supabase (PostgreSQL)", "MySQL", "MongoDB (Parse Server)", "Prisma", "Auth0", "AWS (EC2·RDS·ECS·Amplify)", "Vercel", "Fly.io", "Docker", "Git/GitHub"] },
  { group: "테스트 · 자동화", items: ["Playwright", "Jest", "Cypress", "k6", "Python", "Claude Code"] },
  { group: "통계 · 임상 데이터", items: ["SAS", "R (Shiny)", "Phoenix WinNonlin", "CDISC SDTM·ADaM·CDASH", "TFL", "Define-XML"] },
  { group: "임상 도구", items: ["Medidata Rave", "CRScube cubeBUILDER", "MedDRA"] },
];

export const certs: { year: string; name: string; url?: string }[] = [
  { year: "2026", name: "Anthropic Claude Code in Action", url: "https://academy.claude.com/verify/026f1f16901ae9a998ccec8372880f6b" },
  { year: "2026", name: "Anthropic AI Fluency: Framework and Foundations", url: "https://academy.claude.com/verify/3864c57b32eb502cf5ca3298a93a1f07" },
  { year: "2026", name: "OpenAI Academy AI Foundations", url: "https://oaiacademy.credential.net/bc59591c-0917-4614-a9a2-c93b1bc72cb6" },
  { year: "2026", name: "Google Introduction to Generative AI", url: "https://www.skills.google/public_profiles/bd5eb962-9cbd-42d1-b75b-fa82973e26c8" },
  { year: "2022", name: "기업협력 AI 프로젝트 교육 240시간 (보건의료 빅데이터, Python, 머신러닝 예측 모델 실습)" },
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
