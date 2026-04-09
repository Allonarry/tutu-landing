import { useState } from "react";

const LINKS = ["HOME", "SERVICES", "TESTIMONIALS", "BLOGS"];

export default function Navbar() {
  const [active, setActive] = useState("HOME");
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav" style={{
      background: "#2D0A5F",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "72px",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: "26px",
        fontWeight: 900,
        color: "#fff",
        letterSpacing: "5px",
      }}>
        TÚTU
      </div>

      {/* Desktop */}
      <ul className="nav-links" style={{ gap: "48px", listStyle: "none" }}>
        {LINKS.map(link => (
          <li key={link}>
            <a href="#" onClick={e => { e.preventDefault(); setActive(link); }}
              style={{
                color: "#fff",
                textDecoration: "none",
                fontFamily: "'Jost', sans-serif",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                paddingBottom: "4px",
                borderBottom: active === link ? "1.5px solid #fff" : "1.5px solid transparent",
                opacity: active === link ? 1 : 0.8,
              }}>
              {link}
            </a>
          </li>
        ))}
      </ul>

      {/* Burger */}
      <button className="nav-burger"
        onClick={() => setOpen(o => !o)}
        style={{
          background: "none", border: "none", cursor: "pointer",
          flexDirection: "column", gap: "5px", padding: "4px",
        }}>
        {[0,1,2].map(i => (
          <span key={i} style={{ display: "block", width: 24, height: 2, background: "#fff", borderRadius: 2 }} />
        ))}
      </button>

      {/* Mobile dropdown */}
      {open && (
        <div className="mobile-menu" style={{
          position: "absolute",
          top: "72px", left: 0, right: 0,
          background: "#2D0A5F",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          padding: "24px 0",
          zIndex: 99,
          borderTop: "1px solid rgba(255,255,255,0.15)",
        }}>
          {LINKS.map(link => (
            <a key={link} href="#"
              onClick={e => { e.preventDefault(); setActive(link); setOpen(false); }}
              style={{
                color: "#fff",
                textDecoration: "none",
                fontFamily: "'Jost', sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                borderBottom: active === link ? "1.5px solid #fff" : "none",
                paddingBottom: "2px",
              }}>
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}