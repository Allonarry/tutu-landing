import blog from "../assets/blog.png";
import blog2 from "../assets/blog2.png";
import blog3 from "../assets/blog3.png";

const POSTS = [
  { date: "MAR 11, 2025", title: "How to Get Glowing Skin and Anti-Aging Skin Care for face", img: blog },
  { date: "MAR 11, 2025", title: "How to Get Glowing Skin and Anti-Aging Skin Care for face", img: blog2 },
  { date: "MAR 11, 2025", title: "How to Get Glowing Skin and Anti-Aging Skin Care for face", img: blog3 },
];

export default function Blog() {
  return (
    <section className="section-pad" style={{
      background: "#D6CFDE",   /* Figma color #D6CFDE at 50% opacity over white */
      borderTop: "1px solid rgba(45,10,95,0.08)",
    }}>

      <p style={{
        textAlign: "center", fontFamily: "'Jost', sans-serif",
        fontSize: "11px", fontWeight: 500, letterSpacing: "4px",
        textTransform: "uppercase", color: "#555", marginBottom: "10px",
      }}>BLOG</p>

      <h2 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 600,
        fontStyle: "italic", color: "#2D0A5F",
        textAlign: "center", marginBottom: "50px",
      }}>Our Latest Posts</h2>

      {/* Grid — 3 cols × 393px cards, total ~1240px */}
      <div className="blog-grid" style={{ display: "grid", gap: "28px" }}>
        {POSTS.map((p, i) => (
          <div key={i} className="blog-card" style={{
            cursor: "pointer",
            width: "100%",
            height: "auto",
            minHeight: "500px",
            display: "flex",
            flexDirection: "column",
          }}>
            {/* Image — 393×300, radius 20px */}
            <div style={{
              overflow: "hidden",
              borderRadius: "20px",
              marginBottom: "20px",
              height: "300px",
              flexShrink: 0,
            }}>
              <img src={p.img} alt={p.title} className="blog-img"
                style={{
                  width: "100%", height: "100%",
                  objectFit: "cover", display: "block",
                  transition: "transform 0.45s ease",
                }} />
            </div>

            <p style={{
              fontFamily: "'Jost', sans-serif", fontSize: "11px",
              fontWeight: 500, letterSpacing: "2px",
              textTransform: "uppercase", color: "#2D0A5F",
              textAlign: "center", marginBottom: "12px",
            }}>{p.date}</p>

            <p style={{
              fontFamily: "'Playfair Display', serif", fontSize: "18px",
              fontWeight: 700, color: "#111", lineHeight: 1.4,
              textAlign: "center", marginBottom: "16px", flex: 1,
            }}>{p.title}</p>

            <div style={{ textAlign: "center", marginTop: "auto" }}>
              <button style={{
                fontFamily: "'Jost', sans-serif", fontSize: "11px",
                fontWeight: 600, letterSpacing: "3px",
                textTransform: "uppercase", color: "#2D0A5F",
                background: "none", border: "none",
                borderBottom: "1px solid #2D0A5F",
                paddingBottom: "2px", cursor: "pointer",
              }}>READ MORE</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}