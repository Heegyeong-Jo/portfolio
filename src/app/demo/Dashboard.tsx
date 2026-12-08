"use client";

import { useMemo, useState } from "react";
import {
  MONTHS,
  OBSERVED_MONTHS,
  adverseEvents,
  queries,
  sites,
  subjects,
  type Severity,
} from "@/data/demo";

const SEVERITIES: Severity[] = ["경증", "중등증", "중증"];
const AGE_BUCKETS = [
  { label: "7일 이내", min: 1, max: 7 },
  { label: "8–14일", min: 8, max: 14 },
  { label: "15–30일", min: 15, max: 30 },
  { label: "30일 초과", min: 31, max: Infinity },
];

function EnrollmentChart({ actual, plan }: { actual: number[]; plan: number[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640;
  const H = 260;
  const m = { l: 40, r: 64, t: 16, b: 30 };
  const iw = W - m.l - m.r;
  const ih = H - m.t - m.b;
  const top = Math.ceil(plan[plan.length - 1] / 20) * 20 || 20;
  const x = (i: number) => m.l + (iw * i) / (MONTHS.length - 1);
  const y = (v: number) => m.t + ih - (ih * v) / top;
  const path = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join(" ");
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(top * t));
  const last = actual.length - 1;
  const step = iw / (MONTHS.length - 1);

  return (
    <div className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="월별 누적 등록 대상자 수: 실제와 계획">
        {ticks.map((t) => (
          <g key={t}>
            <line className="grid" x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} />
            <text className="axis" x={m.l - 8} y={y(t) + 4} textAnchor="end">
              {t}
            </text>
          </g>
        ))}
        {MONTHS.map((label, i) =>
          i % 2 === 0 || i === MONTHS.length - 1 ? (
            <text key={label} className="axis" x={x(i)} y={H - 8} textAnchor="middle">
              {label}
            </text>
          ) : null,
        )}
        <path className="line-plan" d={path(plan)} />
        <path className="line-actual" d={path(actual)} />
        <circle className="dot" cx={x(last)} cy={y(actual[last])} r={4} />
        <text className="end-label strong" x={x(last) + 8} y={y(actual[last]) + 14}>
          실제 {actual[last]}
        </text>
        <text className="end-label" x={x(MONTHS.length - 1) + 8} y={y(plan[plan.length - 1]) + 4}>
          계획 {Math.round(plan[plan.length - 1])}
        </text>
        {hover !== null && (
          <g>
            <line className="cross" x1={x(hover)} x2={x(hover)} y1={m.t} y2={m.t + ih} />
            <circle className="dot-plan" cx={x(hover)} cy={y(plan[hover])} r={4} />
            {hover <= last && <circle className="dot" cx={x(hover)} cy={y(actual[hover])} r={4} />}
          </g>
        )}
        {MONTHS.map((label, i) => (
          <rect
            key={label}
            className="hit"
            x={x(i) - step / 2}
            y={m.t}
            width={step}
            height={ih}
            tabIndex={0}
            aria-label={`${label}: 실제 ${i <= last ? actual[i] + "명" : "자료 없음"}, 계획 ${Math.round(plan[i])}명`}
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
          />
        ))}
      </svg>
      {hover !== null && (
        <div
          className="tip"
          style={{ left: `${(x(hover) / W) * 100}%`, transform: `translateX(${hover > 7 ? "-105%" : "8px"})` }}
        >
          <p className="tip-title">{MONTHS[hover]} 차</p>
          <p>
            <i className="key actual" />
            <strong>{hover <= last ? `${actual[hover]}명` : "자료 없음"}</strong> 실제
          </p>
          <p>
            <i className="key plan" />
            <strong>{Math.round(plan[hover])}명</strong> 계획
          </p>
        </div>
      )}
      <details>
        <summary>표로 보기</summary>
        <table>
          <thead>
            <tr>
              <th>시점</th>
              <th>실제 누적</th>
              <th>계획 누적</th>
            </tr>
          </thead>
          <tbody>
            {MONTHS.map((label, i) => (
              <tr key={label}>
                <td>{label}</td>
                <td>{i <= last ? actual[i] : "–"}</td>
                <td>{Math.round(plan[i])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}

type BarRow = { label: string; value: number; target?: number; dim?: boolean };

function BarList({ rows, unit }: { rows: BarRow[]; unit: string }) {
  const max = Math.max(1, ...rows.map((r) => Math.max(r.value, r.target ?? 0)));
  return (
    <ul className="bars">
      {rows.map((r) => (
        <li
          key={r.label}
          className={r.dim ? "dim" : undefined}
          title={`${r.label}: ${r.value}${unit}${r.target ? ` / 목표 ${r.target}${unit}` : ""}`}
        >
          <span className="bar-label">{r.label}</span>
          <span className="track">
            <span className="fill" style={{ width: `${(r.value / max) * 100}%` }} />
            {r.target ? <span className="target" style={{ left: `${(r.target / max) * 100}%` }} /> : null}
          </span>
          <span className="bar-value">
            {r.value}
            {r.target ? <small> / {r.target}</small> : null}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Dashboard() {
  const [site, setSite] = useState("all");
  const [severity, setSeverity] = useState<Severity | "all">("all");

  const view = useMemo(() => {
    const inSite = <T extends { site: string }>(rows: T[]) =>
      site === "all" ? rows : rows.filter((r) => r.site === site);
    const subs = inSite(subjects);
    const target = sites.filter((s) => site === "all" || s.id === site).reduce((a, s) => a + s.target, 0);

    const actual: number[] = [];
    let run = 0;
    for (let i = 0; i < OBSERVED_MONTHS; i++) {
      run += subs.filter((s) => s.month === i).length;
      actual.push(run);
    }
    const plan = MONTHS.map((_, i) => (target * (i + 1)) / MONTHS.length);

    const open = inSite(queries).filter((q) => q.status === "미해결");
    return {
      subs,
      target,
      actual,
      plan,
      open,
      totalQueries: inSite(queries).length,
      aes: inSite(adverseEvents),
    };
  }, [site]);

  const enrolled = view.subs.length;
  const aeRows = view.aes.filter((a) => severity === "all" || a.severity === severity);
  const siteName = (id: string) => sites.find((s) => s.id === id)?.name ?? id;

  const tiles = [
    { label: "등록 대상자", value: `${enrolled}명`, sub: `목표 ${view.target}명의 ${Math.round((enrolled / view.target) * 100)}%` },
    { label: "완료", value: `${view.subs.filter((s) => s.status === "완료").length}명`, sub: "전체 일정 종료" },
    { label: "중도탈락", value: `${view.subs.filter((s) => s.status === "중도탈락").length}명`, sub: `등록자의 ${Math.round((view.subs.filter((s) => s.status === "중도탈락").length / Math.max(1, enrolled)) * 100)}%` },
    { label: "미해결 쿼리", value: `${view.open.length}건`, sub: `전체 ${view.totalQueries}건 중` },
    { label: "이상사례", value: `${view.aes.length}건`, sub: `중대한 이상사례 ${view.aes.filter((a) => a.serious).length}건` },
  ];

  return (
    <div className="demo">
      <div className="filters">
        <label>
          기관
          <select value={site} onChange={(e) => setSite(e.target.value)}>
            <option value="all">전체 기관</option>
            {sites.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <dl className="tiles">
        {tiles.map((t) => (
          <div key={t.label}>
            <dt>{t.label}</dt>
            <dd>
              <strong>{t.value}</strong>
              <span>{t.sub}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="panels">
        <section className="panel wide">
          <h2>누적 등록 추이</h2>
          <p className="panel-sub">단위: 명 · 실선은 실제, 점선은 계획</p>
          <EnrollmentChart actual={view.actual} plan={view.plan} />
        </section>

        <section className="panel">
          <h2>기관별 등록 현황</h2>
          <p className="panel-sub">세로선은 기관별 목표(30명)</p>
          <BarList
            unit="명"
            rows={sites.map((s) => ({
              label: s.name,
              value: subjects.filter((x) => x.site === s.id).length,
              target: s.target,
              dim: site !== "all" && site !== s.id,
            }))}
          />
        </section>

        <section className="panel">
          <h2>미해결 쿼리 경과일</h2>
          <p className="panel-sub">발행 후 지난 기간별 건수</p>
          <BarList
            unit="건"
            rows={AGE_BUCKETS.map((b) => ({
              label: b.label,
              value: view.open.filter((q) => q.ageDays >= b.min && q.ageDays <= b.max).length,
            }))}
          />
        </section>

        <section className="panel wide">
          <div className="panel-head">
            <div>
              <h2>이상사례 목록</h2>
              <p className="panel-sub">{aeRows.length}건 표시</p>
            </div>
            <div className="seg" role="group" aria-label="중증도 필터">
              {(["all", ...SEVERITIES] as const).map((s) => (
                <button key={s} type="button" aria-pressed={severity === s} onClick={() => setSeverity(s)}>
                  {s === "all" ? "전체" : s}
                </button>
              ))}
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>대상자</th>
                  <th>기관</th>
                  <th>이상사례</th>
                  <th>중증도</th>
                  <th>중대성</th>
                  <th>인과관계</th>
                  <th>결과</th>
                </tr>
              </thead>
              <tbody>
                {aeRows.map((a) => (
                  <tr key={a.subject}>
                    <td className="mono">{a.subject}</td>
                    <td>{siteName(a.site)}</td>
                    <td>{a.term}</td>
                    <td>
                      <span className={`sev sev-${SEVERITIES.indexOf(a.severity)}`}>{a.severity}</span>
                    </td>
                    <td>{a.serious ? "중대함" : "–"}</td>
                    <td>{a.causality}</td>
                    <td>{a.outcome}</td>
                  </tr>
                ))}
                {aeRows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="empty">
                      조건에 맞는 이상사례가 없습니다.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
