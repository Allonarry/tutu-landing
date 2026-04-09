import { useState } from "react";

export default function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <footer style={{ background: "#2D0A5F" }}>

      {/* Newsletter */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "24px",
        padding: "36px 60px",
        borderBottom: "1px solid rgba(255,255,255,0.13)",
        flexWrap: "wrap",
      }}>
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: "10px",
          fontWeight: 600,
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "#fff",
          flexShrink: 0,
          maxWidth: "160px",
          lineHeight: 1.6,
        }}>
          SIGN UP NOW FOR<br />EXCLUSIVE SPECIAL OFFERS:
        </p>

        <div style={{
          display: "flex",
          gap: "16px",
          flex: 1,
          flexWrap: "wrap",
          minWidth: "260px",
        }}>
          <input
            placeholder="Full Name*"
            value={name}
            onChange={e => setName(e.target.value)}
            style={{
              flex: 1,
              minWidth: "140px",
              background: "transparent",
              border: "none",
              borderBottom: "1px solid rgba(255,255,255,0.45)",
              color: "#fff",
              fontFamily: "'Jost', sans-serif",
              fontSize: "13px",
              padding: "8px 0",
              outline: "none",
            }}
          />
          <input
            placeholder="Email Address*"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              flex: 1,
              minWidth: "140px",
              background: "transparent",
              border: "none",
              borderBottom: "1px solid rgba(255,255,255,0.45)",
              color: "#fff",
              fontFamily: "'Jost', sans-serif",
              fontSize: "13px",
              padding: "8px 0",
              outline: "none",
            }}
          />
          <button style={{
            background: "#fff",
            color: "#2D0A5F",
            fontFamily: "'Jost', sans-serif",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "2px",
            textTransform: "uppercase",
            border: "none",
            padding: "12px 26px",
            cursor: "pointer",
            borderRadius: "2px",
            flexShrink: 0,
          }}>
            Subscribe Now
          </button>
        </div>
      </div>

      {/* Footer body */}
      <div style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        padding: "44px 60px 40px",
        flexWrap: "wrap",
        gap: "32px",
      }}>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(64px, 10vw, 150px)",
          fontWeight: 900,
          color: "#fff",
          letterSpacing: "10px",
          lineHeight: 0.9,
        }}>
          TÚTU
        </div>

        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "0",
        }}>
          {/* Socials */}
          <div style={{
            display: "flex",
            gap: "20px",
            marginBottom: "48px",
          }}>
            {["f", "𝕏", "◎"].map(icon => (
              <a
                key={icon}
                href="#"
                style={{
                  color: "rgba(255,255,255,0.8)",
                  fontSize: "16px",
                  textDecoration: "none",
                  fontWeight: 500,
                  fontFamily: "'Jost', sans-serif",
                }}
              >
                {icon}
              </a>
            ))}
          </div>

          {/* Links */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: "12px",
            marginBottom: "24px",
          }}>
            {["HELP", "PRIVACY", "TERM OF USE"].map(link => (
              <a
                key={link}
                href="#"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "11px",
                  fontWeight: 500,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.75)",
                  textDecoration: "none",
                }}
              >
                {link}
              </a>
            ))}
          </div>

          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "10px",
            color: "rgba(255,255,255,0.4)",
            letterSpacing: "1px",
          }}>
            Copyright 2025. All right Reserved
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div { padding: 28px 24px !important; }
          footer > div:last-child { flex-direction: column !important; align-items: flex-start !important; }
          footer > div:last-child > div:last-child { align-items: flex-start !important; }
        }
      `}</style>
    </footer>
  );
}