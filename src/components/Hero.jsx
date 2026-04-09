import { useState, useEffect, useRef } from "react";
import HeroImg from "../assets/hero.png";


const SLIDES = [
  {
    img: HeroImg,
    before: "The Most ",
    italic: "Delicious\nCocktails",
    after: " In A Can",
  },
  {
    img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1600&q=85",
    before: "Crafted for ",
    italic: "Every\nOccasion",
    after: " & Moment",
  },
];

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    timer.current = setInterval(() =>
      setSlide(s => (s + 1) % SLIDES.length), 5000);
    return () => clearInterval(timer.current);
  }, []);

  const s = SLIDES[slide];

  return (
    <section style={{
      position: "relative",
      height: "90vh",
      minHeight: "520px",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-start",
    }}>
      <img
        key={slide}
        src={s.img}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 30%",
          animation: "heroFade 0.8s ease",
        }}
      />

      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(105deg, rgba(0,0,0,0.65) 40%, transparent 75%)",
      }} />

      {/* Dot nav */}
      <div style={{
        position: "absolute",
        left: "24px",
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        zIndex: 3,
      }}>
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setSlide(i)}
            style={{
              width: "9px",
              height: "9px",
              borderRadius: "50%",
              border: "none",
              cursor: "pointer",
              background: i === slide ? "#fff" : "rgba(255,255,255,0.4)",
              padding: 0,
              transition: "background 0.3s",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div style={{
        position: "relative",
        zIndex: 2,
        padding: "0 80px",
        maxWidth: "700px",
        textAlign: "left",
      }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(36px, 5.5vw, 72px)",
          fontWeight: 700,
          color: "#fff",
          lineHeight: 1.1,
          marginBottom: "36px",
        }}>
          {s.before}
          <em style={{ fontStyle: "italic", fontWeight: 400 }}>
            {s.italic.split("\n").map((line, i) => (
              <span key={i}>{line}{i < s.italic.split("\n").length - 1 && <br />}</span>
            ))}
          </em>
          {s.after}
        </h1>

        <button style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
          color: "#fff",
          background: "none",
          border: "none",
          borderBottom: "1px solid #fff",
          paddingBottom: "4px",
          fontFamily: "'Jost', sans-serif",
          fontSize: "12px",
          fontWeight: 500,
          letterSpacing: "3px",
          textTransform: "uppercase",
          cursor: "pointer",
        }}>
          GET IN TOUCH →
        </button>
      </div>

      <style>{`
        @keyframes heroFade { from { opacity: 0 } to { opacity: 1 } }
        @media (max-width: 768px) {
          .hero-content { padding: 0 32px !important; }
        }
      `}</style>
    </section>
  );
}