import { Link } from "react-router";
import type { Route } from "./+types/home";
import { projects } from "../data";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Embedded Systems Lab — Jonas Staus, David Rosales & Zaid Eisa" },
    { name: "description", content: "Our Arduino embedded systems lab projects." },
  ];
}

export default function Home() {
  function setAccent(color: string) {
    document.documentElement.style.setProperty("--teal", color);
  }

  return (
    <>
      {/* small theme picker — subtle, top-right corner */}
      <div className="theme-dock">
        <span className="theme-dock-label">theme</span>
        {["#1fd6c4", "#b6f24a", "#ff6b6b", "#ffb74d", "#7c9cff"].map((c) => (
          <span
            key={c}
            className="theme-dot"
            style={{ background: c }}
            onClick={() => setAccent(c)}
            title="change theme colour"
          />
        ))}
      </div>

      {/* HERO */}
      <header className="hero wrap">
        <div className="title-mono">// embedded_systems &gt; lab_report</div>
        <span className="kicker">Arduino · Sensors · Automation</span>
        <h1>
          Embedded Systems
          <br />
          <span className="accent">Lab Projects</span>
        </h1>
        <p style={{ maxWidth: "640px", marginTop: "18px", fontSize: "1.1rem" }}>
          A collection of Arduino-based embedded systems built and tested in the
          lab. Each project below has its own components, problem it solves, code
          and video.
        </p>
        <div className="team">
          <div className="card">
            <div className="role">Author</div>
            <div className="name">Jonas Staus</div>
          </div>
          <div className="card">
            <div className="role">Author</div>
            <div className="name">David Rosales</div>
          </div>
          <div className="card">
            <div className="role">Author</div>
            <div className="name">Zaid Eisa</div>
          </div>
        </div>
      </header>

      {/* ABOUT US */}
      <section className="wrap" id="about">
        <span className="kicker">About us</span>
        <h2>Meet the team 👋</h2>
        <div className="about-grid">
          <div className="about-card">
            <div className="avatar" style={{ background: "var(--teal)" }}>ZE</div>
            <div className="pname">Zaid Eisa</div>
            <div className="prole">Mechatronics Engineer · Jordan 🌍</div>
            <div className="hobtitle">Hobbies</div>
            <ul className="hobbies">
              <li><span className="emo">⚽</span> Football</li>
              <li><span className="emo">✈️</span> Traveling</li>
              <li><span className="emo">🥾</span> Hiking</li>
            </ul>
          </div>
          <div className="about-card">
            <div className="avatar" style={{ background: "var(--lime)" }}>JS</div>
            <div className="pname">Jonas Staus</div>
            <div className="prole">Mechatronics Engineer</div>
            <div className="hobtitle">Hobbies</div>
            <ul className="hobbies">
              <li><span className="emo">🎸</span> Playing guitar</li>
              <li><span className="emo">🔧</span> Building stuff</li>
            </ul>
          </div>
          <div className="about-card">
            <div className="avatar" style={{ background: "var(--amber)" }}>DR</div>
            <div className="pname">David Rosales</div>
            <div className="prole">Mechanical Engineering</div>
            <div className="hobtitle">Hobbies</div>
            <ul className="hobbies">
              <li><span className="emo">🏊</span> Swimming</li>
              <li><span className="emo">🚗</span> Cars</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="wrap">
        <span className="kicker">Projects</span>
        <h2>Choose a project</h2>
        <div className="project-grid">
          {projects.map((p) => (
            <Link className="proj-card" to={`/${p.id}`} key={p.id}>
              <div className="thumb">
                <img src={p.poster} alt={p.title} />
              </div>
              <div className="body">
                <div className="tag">{p.kicker.split("·")[1]?.trim() || "Lab"}</div>
                <h3>{p.title}</h3>
                <p>{p.lead.slice(0, 90)}…</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer>
        Embedded Systems Lab · Jonas Staus, David Rosales &amp; Zaid Eisa · built
        with React Router
      </footer>
    </>
  );
}
