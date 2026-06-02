import { NavLink, useLocation } from "react-router";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/traffic", label: "Traffic Light" },
  { to: "/counter", label: "Parking Sensor" },
  { to: "/temperature", label: "Temperature" },
  { to: "/rfid", label: "RFID Lock" },
];

export default function Nav() {
  const location = useLocation();

  // "About" scrolls to the about section on the home page
  function goAbout(e: React.MouseEvent) {
    e.preventDefault();
    const scroll = () =>
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    if (location.pathname !== "/") {
      window.location.href = "/#about";
    } else {
      scroll();
    }
  }

  return (
    <nav className="nav">
      <NavLink to="/" className="brand">
        &lt;Lab<span>/&gt;</span>
      </NavLink>
      <div className="links">
        <NavLink to="/" end className="link">
          Home
        </NavLink>
        <a href="/#about" className="link" onClick={goAbout}>
          About
        </a>
        {links.slice(1).map((l) => (
          <NavLink key={l.to} to={l.to} className="link">
            {l.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
