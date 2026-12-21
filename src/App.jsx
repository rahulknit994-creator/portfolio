import { useState } from "react";
import { profile, stats, skills, projects, experience, education } from "./data.js";

const nav = [
  ["work", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

function Pipeline() {
  const nodes = ["Request", "Queue", "Function", "Stream", "Agent"];
  return (
    <ol className="pipeline" aria-label="Event-driven flow: request, queue, function, stream, agent">
      {nodes.map((n, i) => (
        <li key={n} style={{ "--i": i }}>
          <span>{n}</span>
        </li>
      ))}
    </ol>
  );
}

function Avatar() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="avatar">
      {failed ? (
        <span aria-hidden="true">RT</span>
      ) : (
        <img src="/photo.jpg" alt="Portrait of Rahul Tripathi" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

const focus = ["Node.js / NestJS", "Python", "AWS Serverless", "Kafka", "MCP / Google ADK"];

export default function App() {
  return (
    <div className="shell">
      <aside className="side">
        <div>
          <Avatar />
          <a className="name" href="#top">{profile.name}</a>
          <p className="role">{profile.title}</p>
          <nav aria-label="Sections">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </nav>
        </div>
        <p className="avail" title={profile.location}><i aria-hidden="true" />{profile.status}</p>
      </aside>

      <main id="top">
        <section className="hero">
          <h1>{profile.tagline}</h1>
          <ul className="chips" aria-label="Core stack">
            {focus.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <p className="lead">{profile.summary}</p>
          <Pipeline />
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
          <div className="actions">
            <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
            <a className="btn ghost" href="#work">See experience</a>
          </div>
        </section>

        <section id="work">
          <h2>Experience</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.org + e.when}>
                <div className="when">{e.when}</div>
                <div>
                  <h3>{e.role}</h3>
                  <p className="org">{e.org}</p>
                  <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <p className="stack">{p.stack}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <h2 className="sub">Education</h2>
          <ul className="edu">
            {education.map(([d, s, y]) => (
              <li key={d}><strong>{d}</strong>, {s} <span>{y}</span></li>
            ))}
          </ul>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p className="lead">Have a backend, platform or AI automation problem? Send me a note.</p>
          <p><a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p className="muted">{profile.location}</p>
        </section>

        <footer>© {new Date().getFullYear()} {profile.name}</footer>
      </main>
    </div>
  );
}
