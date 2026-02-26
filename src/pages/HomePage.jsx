import { useContext, useRef, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { AppCtx } from "../App.jsx";
import Bottle from "../components/Bottle.jsx";

export default function HomePage() {
  const { navigate, showToast } = useContext(AppCtx);
  const products = useQuery(api.lumiere.listProducts);
  const prodRef  = useRef(null);

  return (
    <div>
      {/* ── HERO ─────────────────────────────────── */}
      <section style={{
        paddingTop: 80, minHeight: "100vh",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        overflow: "hidden",
      }}>
        {/* Left copy */}
        <div style={{
          display: "flex", flexDirection: "column", justifyContent: "center",
          padding: "80px 48px 80px 80px",
        }}>
          <div style={{
            fontSize: "0.63rem", fontWeight: 500, letterSpacing: "0.36em",
            textTransform: "uppercase", color: "var(--rose)", marginBottom: 26,
          }}>New Collection — SS 2025</div>

          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(3rem, 5.5vw, 5.5rem)", fontWeight: 300,
            lineHeight: 1.05, color: "var(--bark)", marginBottom: 26,
          }}>
            Beauty in its<br />
            <em style={{ fontStyle: "italic", color: "var(--rose)" }}>purest</em> form
          </h1>

          <p style={{
            fontSize: "0.84rem", color: "var(--text-light)",
            maxWidth: 370, lineHeight: 1.85, marginBottom: 46,
          }}>
            Crafted from the finest botanicals. Formulated for luminosity,
            refined for the modern ritual.
          </p>

          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <PrimaryBtn onClick={() => prodRef.current?.scrollIntoView({ behavior: "smooth" })}>
              Explore Collection
            </PrimaryBtn>
            <GhostBtn>Our Philosophy</GhostBtn>
          </div>

          <div style={{
            marginTop: 56, display: "flex", gap: 14, alignItems: "center",
            fontSize: "0.58rem", letterSpacing: "0.2em", textTransform: "uppercase",
            color: "var(--text-light)",
          }}>
            <div style={{ width: 36, height: 1, background: "var(--border-mid)" }} />
            Naturally Derived · Cruelty Free · Sustainable
          </div>
        </div>

        {/* Right hero visual */}
        <div style={{
          background: "var(--cream)",
          display: "flex", alignItems: "center", justifyContent: "center",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(ellipse 60% 70% at 60% 40%, rgba(255,255,255,0.5) 0%, transparent 70%)",
          }} />
          <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
            <Bottle
              colorGradient="linear-gradient(145deg, #fff8f5 0%, #e8c4b4 40%, #c4967e 100%)"
              capGradient="linear-gradient(180deg, #c4967e, #9e6b54)"
              size="xl" float
            />
            <div style={{
              marginTop: 18,
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "0.95rem", fontStyle: "italic", color: "var(--deep-rose)",
            }}>Glow Serum — No. 01</div>
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ─────────────────────────────── */}
      <section ref={prodRef} style={{ padding: "100px 80px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56 }}>
          <div>
            <div style={{
              fontSize: "0.6rem", fontWeight: 500, letterSpacing: "0.35em",
              textTransform: "uppercase", color: "var(--rose)", marginBottom: 10,
            }}>Our Collection</div>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2rem, 3.5vw, 3.2rem)", fontWeight: 300, color: "var(--bark)",
            }}>Featured <em style={{ fontStyle: "italic" }}>Essentials</em></h2>
          </div>
          <p style={{ fontSize: "0.83rem", color: "var(--text-light)", maxWidth: 290 }}>
            Each formula is a precise study in efficacy and elegance.
          </p>
        </div>

        {!products
          ? <p style={{ color: "var(--text-light)", textAlign: "center", padding: 60 }}>Loading…</p>
          : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 32 }}>
              {products.map(p => (
                <ProductCard key={p._id} product={p}
                  onClick={() => navigate("detail", p._id)} />
              ))}
            </div>
          )
        }
      </section>

      {/* ── BANNER ───────────────────────────────── */}
      <div style={{
        background: "var(--bark)", padding: "80px",
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center",
      }}>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(2rem, 3vw, 3rem)", fontWeight: 300,
          color: "var(--ivory)", lineHeight: 1.2,
        }}>
          The art of<br />
          <em style={{ fontStyle: "italic", color: "var(--blush)" }}>conscious beauty</em>
        </h2>
        <div>
          <p style={{ fontSize: "0.84rem", color: "var(--blush)", lineHeight: 1.9, marginBottom: 30 }}>
            Every ingredient is selected with intention. Every formula is tested with care.
            We believe true luxury lies in transparency.
          </p>
          <LightBtn>Learn Our Story</LightBtn>
        </div>
      </div>

      {/* ── FOOTER ───────────────────────────────── */}
      <footer style={{ borderTop: "1px solid var(--border)", padding: "56px 80px 36px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 56, marginBottom: 52 }}>
          <div>
            <div style={{
              fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem",
              letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--bark)", marginBottom: 10,
            }}>Lumière</div>
            <p style={{ fontSize: "0.73rem", color: "var(--text-light)", lineHeight: 1.8, maxWidth: 230 }}>
              Beauty elevated through science and nature.
            </p>
          </div>
          {[
            { title: "Collection", links: ["Serums","Moisturizers","Eye Care","Cleansers"] },
            { title: "Company",    links: ["Our Story","Sustainability","Ingredients","Press"] },
            { title: "Support",    links: ["FAQ","Shipping","Returns","Contact"] },
          ].map(({ title, links }) => (
            <div key={title}>
              <div style={{
                fontSize: "0.58rem", fontWeight: 500, letterSpacing: "0.24em",
                textTransform: "uppercase", color: "var(--text)", marginBottom: 18,
              }}>{title}</div>
              <ul style={{ listStyle: "none" }}>
                {links.map(l => (
                  <li key={l} style={{ marginBottom: 9 }}>
                    <span style={{ fontSize: "0.73rem", color: "var(--text-light)", cursor: "pointer" }}>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{
          borderTop: "1px solid var(--border)", paddingTop: 28,
          display: "flex", justifyContent: "space-between",
        }}>
          <span style={{ fontSize: "0.63rem", color: "var(--text-light)" }}>© 2025 Lumière. All rights reserved.</span>
          <span style={{ fontSize: "0.63rem", color: "var(--text-light)" }}>Privacy · Terms</span>
        </div>
      </footer>
    </div>
  );
}

/* ── Product card ──────────────────── */
function ProductCard({ product: p, onClick }) {
  const [h, setH] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ cursor: "pointer" }}>
      <div style={{
        aspectRatio: "3/4", background: "var(--cream)",
        position: "relative", overflow: "hidden", marginBottom: 18,
        transform: h ? "scale(1.01)" : "scale(1)", transition: "transform 0.4s ease",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{ transform: h ? "translateY(-8px)" : "none", transition: "transform 0.4s ease" }}>
            <Bottle colorGradient={p.colorGradient} capGradient={p.capGradient} size="md" />
          </div>
        </div>
        {p.badge && (
          <div style={{
            position: "absolute", top: 14, left: 14,
            fontSize: "0.52rem", fontWeight: 500, letterSpacing: "0.18em",
            textTransform: "uppercase", padding: "4px 9px",
            background: "var(--white)", color: "var(--rose)",
          }}>{p.badge}</div>
        )}
      </div>
      <div style={{ fontSize: "0.58rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--rose)", marginBottom: 5 }}>
        {p.category}
      </div>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.25rem", color: "var(--text)", marginBottom: 7 }}>
        {p.name}
      </div>
      <div style={{ fontSize: "0.73rem", color: "var(--text-light)", lineHeight: 1.7, marginBottom: 12 }}>
        {p.description.slice(0, 78)}…
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", color: "var(--bark)" }}>
          {p.price}
        </div>
        <div style={{ fontSize: "0.63rem", color: "var(--text-light)" }}>
          <span style={{ color: "var(--rose)" }}>{"★".repeat(Math.round(p.rating))}</span>
          {" "}{p.rating} ({p.reviewCount})
        </div>
      </div>
    </div>
  );
}

/* ── Tiny buttons ──────────────────── */
function PrimaryBtn({ onClick, children }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        fontFamily: "'Jost', sans-serif", fontSize: "0.63rem", fontWeight: 500,
        letterSpacing: "0.24em", textTransform: "uppercase", padding: "15px 38px",
        background: h ? "var(--rose)" : "var(--bark)", color: "var(--ivory)",
        border: "none", cursor: "pointer", transition: "background 0.28s",
      }}>
      {children}
    </button>
  );
}

function GhostBtn({ onClick, children }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        fontFamily: "'Jost', sans-serif", fontSize: "0.63rem", fontWeight: 400,
        letterSpacing: "0.2em", textTransform: "uppercase", padding: "15px 0",
        background: "none", border: "none",
        borderBottom: `1px solid ${h ? "var(--rose)" : "var(--border-mid)"}`,
        color: h ? "var(--rose)" : "var(--text-light)",
        cursor: "pointer", transition: "all 0.28s",
      }}>
      {children}
    </button>
  );
}

function LightBtn({ children }) {
  const [h, setH] = useState(false);
  return (
    <button onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        fontFamily: "'Jost', sans-serif", fontSize: "0.63rem", fontWeight: 500,
        letterSpacing: "0.24em", textTransform: "uppercase", padding: "15px 38px",
        background: h ? "var(--blush)" : "var(--ivory)", color: "var(--bark)",
        border: "none", cursor: "pointer", transition: "background 0.28s",
      }}>
      {children}
    </button>
  );
}
