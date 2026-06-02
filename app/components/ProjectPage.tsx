import { Link } from "react-router";
import type { Project } from "../data";
import Icon from "./Icon";

function copyCode(e: React.MouseEvent<HTMLButtonElement>) {
  const btn = e.currentTarget;
  const pre = btn.closest(".code-wrap")?.querySelector("pre");
  if (!pre) return;
  navigator.clipboard.writeText(pre.textContent ?? "").then(() => {
    const old = btn.textContent;
    btn.textContent = "copied ✓";
    setTimeout(() => {
      btn.textContent = old;
    }, 1500);
  });
}

export default function ProjectPage({
  project,
  topVisual,
  hideVideo,
}: {
  project: Project;
  topVisual?: React.ReactNode;
  hideVideo?: boolean;
}) {
  return (
    <>
      <header className="phero wrap">
        <span className="kicker">{project.kicker}</span>
        <h1>{project.title}</h1>
        <p className="lead">{project.lead}</p>
      </header>

      {topVisual && <div className="wrap" style={{ paddingTop: "28px" }}>{topVisual}</div>}

      {/* 1. Pictures */}
      <section className="wrap">
        <div className="block-title">
          <span className="num">1</span>
          <h2>Pictures of the project</h2>
        </div>
        <div className="media-grid">
          {project.photos.map((p) => (
            <figure className="shot" key={p.src}>
              <img src={p.src} alt={p.cap} />
              <figcaption>// {p.cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 2. Components */}
      <section className="wrap">
        <div className="block-title">
          <span className="num">2</span>
          <h2>Components used</h2>
        </div>
        <div className="components">
          {project.components.map((c) => (
            <div className="comp" key={c.name}>
              <div className="ico">
                <Icon name={c.icon} />
              </div>
              <div>
                <div className="name">{c.name}</div>
                {c.desc && <div className="desc">{c.desc}</div>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. What it solves */}
      <section className="wrap">
        <div className="block-title">
          <span className="num">3</span>
          <h2>What does it solve?</h2>
        </div>
        <div className="solve">
          <p dangerouslySetInnerHTML={{ __html: project.solveIntro }} />
          <ul>
            {project.solveBullets.map((b, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: b }} />
            ))}
          </ul>
        </div>

        {project.steps.length > 0 && (
          <>
            <h3 style={{ marginTop: "30px" }}>How it works</h3>
            <div className="steps">
              {project.steps.map((s, i) => (
                <div className="step" key={i}>
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* 4. Code */}
      {!project.hideCode && (
        <section className="wrap">
          <div className="block-title">
            <span className="num">4</span>
            <h2>The code</h2>
          </div>
          {project.codeImage ? (
            <div className="video-wrap" style={{ maxWidth: "820px" }}>
              <img
                src={project.codeImage}
                alt="code on screen"
                style={{ width: "100%", borderRadius: "10px", display: "block" }}
              />
              {project.codeNote && <div className="cap">{project.codeNote}</div>}
            </div>
          ) : (
            <div className="code-wrap">
              <div className="code-bar">
                <span className="dot r" />
                <span className="dot y" />
                <span className="dot g" />
                <span className="fname">{project.codeFile}</span>
                <button className="copy" onClick={copyCode}>
                  copy
                </button>
              </div>
              <pre dangerouslySetInnerHTML={{ __html: project.codeHtml }} />
            </div>
          )}
        </section>
      )}

      {/* 5. Video */}
      {!hideVideo && (
        <section className="wrap">
          <div className="block-title">
            <span className="num">5</span>
            <h2>The video</h2>
          </div>
          <div className="video-wrap">
            <video
              controls
              playsInline
              preload="metadata"
              poster={project.poster}
              style={{ width: "100%", height: "auto" }}
            >
              <source src={project.video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="cap">// demo of the {project.title.toLowerCase()}</div>
            <a
              className="video-link"
              href={project.video}
              target="_blank"
              rel="noopener noreferrer"
            >
              ▶ Open video in a new tab
            </a>
          </div>
        </section>
      )}

      <div className="wrap">
        <div className="pager">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>

      <footer>Embedded Systems Lab · Jonas Staus, David Rosales &amp; Zaid Eisa</footer>
    </>
  );
}
