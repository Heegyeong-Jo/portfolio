// 데모 대시보드용 가상 데이터.
// 실제 임상시험, 기관, 대상자와 무관하며 아래 난수 생성기로 만들어집니다.

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20261208);
const pick = <T,>(items: T[], weights: number[]): T => {
  const r = rand() * weights.reduce((a, b) => a + b, 0);
  let acc = 0;
  for (let i = 0; i < items.length; i++) {
    acc += weights[i];
    if (r < acc) return items[i];
  }
  return items[items.length - 1];
};

export const STUDY = {
  code: "DEMO-301",
  title: "가상 다기관 임상시험",
  cutoff: "11개월 차 말",
};

export const MONTHS = Array.from({ length: 12 }, (_, i) => `${i + 1}개월`);
// 자료 기준 시점: 11개월 차까지 등록 자료가 있습니다.
export const OBSERVED_MONTHS = 11;
export const SITE_TARGET = 30;

const rates = [1.15, 1.0, 0.9, 1.05, 0.7, 0.95, 0.8, 1.1];

export const sites = rates.map((_, i) => ({
  id: `S${String(i + 1).padStart(2, "0")}`,
  name: `기관 ${String(i + 1).padStart(2, "0")}`,
  target: SITE_TARGET,
}));

export type SubjectStatus = "진행 중" | "완료" | "중도탈락";
export type Subject = { id: string; site: string; month: number; status: SubjectStatus };

export const subjects: Subject[] = [];
sites.forEach((site, si) => {
  let count = 0;
  for (let m = 0; m < OBSERVED_MONTHS; m++) {
    let n = Math.round((SITE_TARGET / 12) * rates[si] * 0.9 + rand() * 1.8 - 0.9);
    n = Math.max(0, Math.min(n, SITE_TARGET - count));
    for (let k = 0; k < n; k++) {
      count++;
      const longEnough = m <= 4;
      const status: SubjectStatus = longEnough
        ? pick<SubjectStatus>(["완료", "중도탈락"], [85, 15])
        : pick<SubjectStatus>(["진행 중", "중도탈락"], [92, 8]);
      subjects.push({
        id: `${site.id}-${String(count).padStart(3, "0")}`,
        site: site.id,
        month: m,
        status,
      });
    }
  }
});

export type QueryStatus = "미해결" | "답변됨" | "종결";
export type Query = { site: string; status: QueryStatus; ageDays: number };

export const queries: Query[] = [];
subjects.forEach((s) => {
  const n = Math.floor(rand() * 4);
  for (let k = 0; k < n; k++) {
    const status = pick<QueryStatus>(["종결", "답변됨", "미해결"], [70, 12, 18]);
    queries.push({
      site: s.site,
      status,
      ageDays: status === "미해결" ? Math.floor(rand() ** 2 * 45) + 1 : 0,
    });
  }
});

export type Severity = "경증" | "중등증" | "중증";
export type AdverseEvent = {
  subject: string;
  site: string;
  term: string;
  severity: Severity;
  serious: boolean;
  causality: string;
  outcome: string;
};

const terms = ["두통", "오심", "어지러움", "피로", "상기도 감염", "설사", "발진", "근육통", "불면", "소화불량"];

export const adverseEvents: AdverseEvent[] = [];
subjects.forEach((s) => {
  if (rand() < 0.2) {
    const severity = pick<Severity>(["경증", "중등증", "중증"], [60, 28, 12]);
    adverseEvents.push({
      subject: s.id,
      site: s.site,
      term: terms[Math.floor(rand() * terms.length)],
      severity,
      serious: severity === "중증" && rand() < 0.5,
      causality: pick(["관련 없음", "관련 가능성 낮음", "관련 가능성 있음"], [45, 35, 20]),
      outcome: pick(["회복됨", "회복 중", "지속"], [70, 20, 10]),
    });
  }
});
