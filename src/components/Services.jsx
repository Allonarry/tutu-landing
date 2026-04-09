import productImg from "../assets/product.jpg";

const SERVICES = [
  { label: "COCKTAIL BY TUTU", name: "Event Supply",
    img: productImg },
  { label: "COCKTAIL BY TUTU", name: "Bar Catering",
    img: productImg},
  { label: "COCKTAIL BY TUTU", name: "Private Mixology",
    img: productImg },
];

export default function Services() {
  return (
    <section className="pattern-bg section-pad" style={{ position: "relative", overflow: "hidden" }}>

      <p style={{
        textAlign: "center", fontFamily: "'Jost', sans-serif",
        fontSize: "11px", fontWeight: 500, letterSpacing: "4px",
        textTransform: "uppercase", color: "#555", marginBottom: "10px",
      }}>WHAT WE DO</p>

      <h2 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 600,
        fontStyle: "italic", color: "#2D0A5F",
        textAlign: "center", marginBottom: "50px",
      }}>Our Services</h2>

      {/* Cards grid — 393px wide × 527px tall each, 20px radius */}
      <div className="services-grid" style={{ display: "grid", gap: "24px" }}>
        {SERVICES.map((s, i) => (
          <div key={i} className="service-card" style={{
            borderRadius: "20px",
            overflow: "hidden",
            position: "relative",
            width: "100%",
            height: "527px",
            cursor: "pointer",
          }}>
            <img src={s.img} alt={s.name} className="service-img"
              style={{
                width: "100%", height: "100%",
                objectFit: "cover", display: "block",
                transition: "transform 0.5s ease",
              }} />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to top, rgba(0,0,0,0.82) 28%, transparent 58%)",
            }} />
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              padding: "24px", display: "flex",
              alignItems: "flex-end", justifyContent: "space-between",
            }}>
              <div>
                <p style={{
                  fontFamily: "'Jost', sans-serif", fontSize: "9px",
                  letterSpacing: "2.5px", textTransform: "uppercase",
                  color: "rgba(255,255,255,0.7)", marginBottom: "6px",
                }}>{s.label}</p>
                <p style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "24px", fontWeight: 700, color: "#fff",
                }}>{s.name}</p>
              </div>
              <div style={{
                width: "44px", height: "44px", borderRadius: "50%",
                border: "1.5px solid rgba(255,255,255,0.75)",
                display: "flex", alignItems: "center",
                justifyContent: "center", color: "#fff",
                fontSize: "18px", flexShrink: 0,
              }}>→</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}