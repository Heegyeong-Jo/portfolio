import { about, careers, certs, education, facts, projects, site, skills, works } from "@/data/profile";

const nav = [
  { href: "#about", label: "소개" },
  { href: "#career", label: "경력" },
  { href: "#projects", label: "프로젝트" },
  { href: "#works", label: "작업 목록" },
  { href: "#skills", label: "기술" },
];

function SectionHead({ no, title }: { no: string; title: string }) {
  return (
    <div className="section-head">
      <span className="section-no">{no}</span>
      <h2>{title}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="top">
        <div className="wrap top-inner">
          <a href="#" className="brand">
            {site.nameEn}
          </a>
          <nav aria-label="섹션 이동">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero wrap">
          <p className="eyebrow">
            {site.title} · {site.location}
          </p>
          <h1>{site.headline}</h1>
          <p className="hero-name">
            {site.name} <span>{site.nameEn}</span>
          </p>
          <div className="actions">
            <a className="btn primary" href="#projects">
              프로젝트 보기
            </a>
            {site.email && (
              <a className="btn" href={`mailto:${site.email}`}>
                메일 보내기
              </a>
            )}
          </div>
          <dl className="facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.value}</dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="about" className="wrap section">
          <SectionHead no="01" title="소개" />
          <div className="prose">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section id="career" className="wrap section">
          <SectionHead no="02" title="경력" />
          <ol className="timeline">
            {careers.map((c) => (
              <li key={c.period}>
                <p className="period">{c.period}</p>
                <div>
                  <h3>{c.org}</h3>
                  <p className="role">{c.role}</p>
                  <ul>
                    {c.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <p className="edu">
            <strong>{education.school}</strong> {education.detail} ({education.period})
          </p>
        </section>

        <section id="projects" className="wrap section">
          <SectionHead no="03" title="대표 프로젝트" />
          <p className="note">
            고객사와 과제 정보는 공개하지 않으며, 맡은 역할과 사용 기술 중심으로 적었습니다.
          </p>
          <div className="features">
            {projects.map((p) => (
              <article key={p.title} className="card">
                <p className="period">
                  {p.period ? `${p.period} · ` : ""}
                  <strong>{p.role}</strong>
                </p>
                <h3>{p.title}</h3>
                <p className="summary">{p.summary}</p>
                <ul>
                  {p.points.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <p className="tags">
                  {p.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="works" className="wrap section">
          <SectionHead no="04" title="작업 목록" />
          <p className="note">대표 프로젝트 외에 개발하거나 수행한 일들입니다.</p>
          {works.map((g) => (
            <div key={g.group} className="work-group">
              <h3>
                {g.group} <span>{g.items.length}</span>
              </h3>
              <ul>
                {g.items.map((w) => (
                  <li key={w.title}>
                    <strong>{w.title}</strong>
                    <span className="work-desc">{w.desc}</span>
                    {w.tags && (
                      <span className="work-tags">
                        {w.tags.map((t) => (
                          <em key={t}>{t}</em>
                        ))}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section id="skills" className="wrap section">
          <SectionHead no="05" title="기술과 자격" />
          <div className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <h3>{s.group}</h3>
                <p className="tags">
                  {s.items.map((i) => (
                    <span key={i}>{i}</span>
                  ))}
                </p>
              </div>
            ))}
          </div>
          <ul className="certs">
            {certs.map((c) => (
              <li key={c.name}>
                <span>{c.year}</span>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noreferrer" className="cert-link">
                    {c.name}
                  </a>
                ) : (
                  c.name
                )}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="wrap footer">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <div className="footer-links">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`mailto:${site.emailAlt}`}>{site.emailAlt}</a>
          <a href={site.github} target="_blank" rel="noreferrer">
            github.com/Heegyeong-Jo
          </a>
        </div>
      </footer>
    </>
  );
}
