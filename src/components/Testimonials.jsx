import { useState } from "react";
import blogImg from "../assets/blog.png";

const DATA = [
  {
    avatar: blogImg,        // ← use the imported variable
    heading: "Very Good Cocktail",
    body: "Facere aliquam itaque quia recusandae, corporis fugit fugiat eaque, accusamus officiis reprehenderit...",
    name: "Edward Steen",
    role: "CEO",
    stars: 5,
  },
  {
    avatar: blogImg,        // ← same or use a different imported image
    heading: "Absolutely Stunning",
    body: "I ordered for my wedding reception and guests couldn't stop talking about it...",
    name: "Amara Osei",
    role: "Bride",
    stars: 5,
  },
  {
    avatar: blogImg,
    heading: "World-Class Quality",
    body: "We hired TÚTU for our corporate event and everyone was impressed...",
    name: "James Okafor",
    role: "Marketing Director",
    stars: 5,
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const t = DATA[idx];

  return (
    <section className="pattern-bg section-pad" style={{ textAlign: "center" }}>

      {/* "3,009..." — Libre Caslon Condensed per Figma */}
      <h2 style={{
        fontFamily: "'Libre Caslon Text', 'Georgia', serif",
        fontSize: "clamp(28px, 4.5vw, 56px)",
        fontWeight: 700,
        fontStyle: "normal",
        color: "#2D0A5F",
        lineHeight: 1.15,
        marginBottom: "16px",
        letterSpacing: "-0.5px",
      }}>
        3,009 happy customers and<br />counting...
      </h2>

      {/* "TOP BEST REVIEWS..." — Nohemi Medium per Figma */}
      <p style={{
        fontFamily: "'Nohemi', 'Jost', sans-serif",
        fontWeight: 500,
        fontSize: "16px",
        lineHeight: "100%",
        letterSpacing: "10%",
        textTransform: "uppercase",
        color: "#555",
        marginBottom: "56px",
        letterSpacing: "1.6px",
      }}>
        Top Best Reviews of Cocktail By Tutu
      </p>

      <div className="t-wrapper" style={{ position: "relative", maxWidth: "640px", margin: "0 auto" }}>

        {/* Prev */}
        <button className="t-prev"
          onClick={() => setIdx(i => (i - 1 + DATA.length) % DATA.length)}
          style={{
            position: "absolute", top: "50%", transform: "translateY(-50%)",
            width: "40px", height: "40px", borderRadius: "50%",
            border: "1.5px solid #bbb", background: "none",
            cursor: "pointer", fontSize: "22px", color: "#444",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>‹</button>

        {/* Next */}
        <button className="t-next"
          onClick={() => setIdx(i => (i + 1) % DATA.length)}
          style={{
            position: "absolute", top: "50%", transform: "translateY(-50%)",
            width: "40px", height: "40px", borderRadius: "50%",
            border: "1.5px solid #bbb", background: "none",
            cursor: "pointer", fontSize: "22px", color: "#444",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>›</button>

        {/* Avatar */}
        <img src={t.avatar} alt={t.name} style={{
          width: "72px", height: "72px", borderRadius: "50%",
          objectFit: "cover", margin: "0 auto 22px", display: "block",
          border: "3px solid #fff", boxShadow: "0 4px 20px rgba(45,10,95,0.15)",
        }} />

        {/* Heading */}
        <p style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "22px", fontWeight: 700,
          color: "#111", marginBottom: "18px",
        }}>{t.heading}</p>

        {/* Body */}
        <p style={{
          fontFamily: "'Jost', sans-serif", fontSize: "14px",
          fontWeight: 300, lineHeight: 1.85,
          color: "#555", marginBottom: "24px",
        }}>{t.body}</p>

        {/* Name */}
        <p style={{
          fontFamily: "'Jost', sans-serif", fontSize: "12px",
          fontWeight: 600, letterSpacing: "2px",
          textTransform: "uppercase", color: "#111", marginBottom: "6px",
        }}>{t.name}</p>

        {/* Stars */}
        <div style={{ color: "#F5A623", fontSize: "18px", letterSpacing: "3px", marginBottom: "4px" }}>
          {"★".repeat(t.stars)}
        </div>

        {/* Role */}
        <p style={{
          fontFamily: "'Jost', sans-serif", fontSize: "11px",
          color: "#999", letterSpacing: "1px",
          textTransform: "uppercase", marginBottom: "28px",
        }}>{t.role}</p>

        {/* Dots */}
        <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
          {DATA.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} style={{
              width: "8px", height: "8px", borderRadius: "50%",
              border: "none", cursor: "pointer", padding: 0,
              background: i === idx ? "#2D0A5F" : "#ccc",
              transition: "background 0.2s",
            }} />
          ))}
        </div>
      </div>
    </section>
  );
}