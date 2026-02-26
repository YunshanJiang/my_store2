import { useState, useContext } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { AppCtx } from "../App.jsx";
import Bottle from "../components/Bottle.jsx";

export default function ProductDetailPage({ productId }) {
  const { navigate, currentUser, showToast } = useContext(AppCtx);
  const product    = useQuery(api.lumiere.getProduct, productId ? { id: productId } : "skip");
  const comments   = useQuery(api.lumiere.getComments, productId ? { productId } : "skip");
  const addComment = useMutation(api.lumiere.addComment);

  const [rating, setRating]       = useState(0);
  const [hoverStar, setHoverStar] = useState(0);
  const [text, setText]           = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!product) return (
    <div style={{ paddingTop: 80, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ color: "var(--text-light)" }}>Loading…</span>
    </div>
  );

  const submit = async () => {
    if (!currentUser) { navigate("login"); return; }
    if (!text.trim())  { showToast("请填写评论内容"); return; }
    if (!rating)       { showToast("请选择评分"); return; }
    setSubmitting(true);
    try {
      await addComment({ productId, rating, text });
      setText(""); setRating(0);
      showToast("评论已发布！");
    } catch { showToast("发布失败，请重试"); }
    finally { setSubmitting(false); }
  };

  return (
    <div style={{ paddingTop: 80, display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "100vh" }}>

      {/* ── LEFT: bottle gallery ──────────────── */}
      <div style={{
        background: "var(--cream)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 80, position: "sticky", top: 80, height: "calc(100vh - 80px)",
      }}>
        <div style={{ textAlign: "center" }}>
          <Bottle colorGradient={product.colorGradient} capGradient={product.capGradient} size="xl" float />
          <div style={{
            marginTop: 24, fontFamily: "'Cormorant Garamond', serif",
            fontSize: "0.88rem", fontStyle: "italic", color: "var(--deep-rose)",
          }}>
            {product.name} — {product.subtitle}
          </div>
        </div>
      </div>

      {/* ── RIGHT: content ───────────────────── */}
      <div style={{ padding: 80, overflowY: "auto" }}>

        {/* Breadcrumb */}
        <div style={{
          display: "flex", gap: 8, alignItems: "center",
          fontSize: "0.63rem", color: "var(--text-light)",
          letterSpacing: "0.1em", marginBottom: 36,
        }}>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("home")}>Home</span>
          <span style={{ color: "var(--border-mid)" }}>/</span>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("home")}>Collection</span>
          <span style={{ color: "var(--border-mid)" }}>/</span>
          <span>{product.name}</span>
        </div>

        {/* Category + name */}
        <div style={{ fontSize: "0.58rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--rose)", marginBottom: 10 }}>
          {product.category}
        </div>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(2.2rem, 3vw, 3.1rem)", fontWeight: 300,
          lineHeight: 1.1, color: "var(--bark)", marginBottom: 14,
        }}>{product.name}</h1>

        {/* Rating */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
          <span style={{ color: "var(--rose)" }}>
            {"★".repeat(Math.round(product.rating))}{"☆".repeat(5 - Math.round(product.rating))}
          </span>
          <span style={{ fontSize: "0.68rem", color: "var(--text-light)" }}>
            {product.rating} ({product.reviewCount} reviews)
          </span>
        </div>

        {/* Price */}
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.9rem", color: "var(--bark)", marginBottom: 26 }}>
          {product.price}
        </div>

        {/* Description */}
        <div style={{
          fontSize: "0.83rem", color: "var(--text-light)", lineHeight: 1.9,
          borderTop: "1px solid var(--border)", paddingTop: 26, marginBottom: 30,
        }}>{product.description}</div>

        {/* Ingredients */}
        <div style={{ marginBottom: 36 }}>
          <div style={{
            fontSize: "0.6rem", fontWeight: 500, letterSpacing: "0.2em",
            textTransform: "uppercase", color: "var(--text)", marginBottom: 9,
          }}>Key Ingredients</div>
          <div style={{ fontSize: "0.74rem", color: "var(--text-light)", lineHeight: 1.8 }}>
            {product.ingredients}
          </div>
        </div>

        {/* CTA */}
        <div style={{ display: "flex", gap: 14, marginBottom: 56 }}>
          <button onClick={() => showToast("已加入购物袋")} style={{
            flex: 1, fontFamily: "'Jost', sans-serif",
            fontSize: "0.63rem", fontWeight: 500, letterSpacing: "0.2em",
            textTransform: "uppercase", padding: "17px 28px",
            background: "var(--bark)", color: "var(--ivory)", border: "none", cursor: "pointer",
          }}>Add to Bag</button>
          <button style={{
            width: 54, height: 54, border: "1px solid var(--border-mid)",
            background: "transparent", color: "var(--rose)", fontSize: "1.1rem", cursor: "pointer",
          }}>♡</button>
        </div>

        {/* ── COMMENTS ─────────────────────────── */}
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: 38 }}>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.75rem", fontWeight: 300, color: "var(--bark)", marginBottom: 28,
          }}>Reviews</h2>

          {/* Form */}
          <div style={{ marginBottom: 38 }}>
            <div style={{
              fontSize: "0.6rem", fontWeight: 500, letterSpacing: "0.2em",
              textTransform: "uppercase", color: "var(--text-light)", marginBottom: 14,
            }}>Leave a Review</div>

            {!currentUser ? (
              <div style={{
                padding: "14px 18px", background: "var(--cream)",
                borderLeft: "2px solid var(--rose)",
                fontSize: "0.78rem", color: "var(--text-light)",
              }}>
                请{" "}
                <span onClick={() => navigate("login")}
                  style={{ color: "var(--rose)", cursor: "pointer", textDecoration: "underline" }}>
                  登录
                </span>
                {" "}后发表评论
              </div>
            ) : (
              <>
                {/* Stars */}
                <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
                  {[1,2,3,4,5].map(v => (
                    <span key={v}
                      onClick={() => setRating(v)}
                      onMouseEnter={() => setHoverStar(v)}
                      onMouseLeave={() => setHoverStar(0)}
                      style={{
                        fontSize: "1.35rem", cursor: "pointer",
                        color: v <= (hoverStar || rating) ? "var(--rose)" : "var(--border-mid)",
                        transition: "color 0.15s",
                      }}>★</span>
                  ))}
                </div>
                <textarea value={text} onChange={e => setText(e.target.value)}
                  placeholder="分享你对这款产品的体验…"
                  style={{
                    width: "100%", padding: "13px 15px",
                    background: "var(--cream)", border: "1px solid var(--border)",
                    fontFamily: "'Jost', sans-serif", fontSize: "0.8rem",
                    fontWeight: 300, color: "var(--text)",
                    resize: "none", height: 96, marginBottom: 12, outline: "none",
                  }}
                />
                <button onClick={submit} disabled={submitting} style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "0.62rem", fontWeight: 500, letterSpacing: "0.2em",
                  textTransform: "uppercase", padding: "13px 30px",
                  background: submitting ? "var(--text-light)" : "var(--rose)",
                  color: "var(--white)", border: "none", cursor: submitting ? "not-allowed" : "pointer",
                }}>
                  {submitting ? "发布中…" : "Post Review"}
                </button>
              </>
            )}
          </div>

          {/* List */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {!comments
              ? <span style={{ fontSize: "0.78rem", color: "var(--text-light)" }}>Loading…</span>
              : comments.length === 0
                ? <span style={{ fontSize: "0.78rem", color: "var(--text-light)", fontStyle: "italic" }}>
                    暂无评论，成为第一个分享体验的人吧。
                  </span>
                : comments.map(c => <CommentCard key={c._id} comment={c} />)
            }
          </div>
        </div>
      </div>
    </div>
  );
}

function CommentCard({ comment: c }) {
  const date = new Date(c._creationTime).toLocaleDateString("zh-CN", {
    year: "numeric", month: "long", day: "numeric",
  });
  return (
    <div style={{ padding: "20px 22px", background: "var(--cream)", borderLeft: "2px solid var(--blush)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          {c.authorImage
            ? <img src={c.authorImage} style={{ width: 26, height: 26, borderRadius: "50%", objectFit: "cover" }} />
            : (
              <div style={{
                width: 26, height: 26, borderRadius: "50%",
                background: "var(--blush)", display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: "0.58rem", color: "var(--bark)",
              }}>
                {(c.authorName || "?")[0].toUpperCase()}
              </div>
            )
          }
          <span style={{ fontSize: "0.73rem", fontWeight: 500, color: "var(--bark)" }}>
            {c.authorName}
          </span>
        </div>
        <span style={{ fontSize: "0.62rem", color: "var(--text-light)" }}>{date}</span>
      </div>
      <div style={{ marginBottom: 8, fontSize: "0.8rem" }}>
        <span style={{ color: "var(--rose)" }}>{"★".repeat(c.rating)}</span>
        <span style={{ color: "var(--border-mid)" }}>{"★".repeat(5 - c.rating)}</span>
      </div>
      <p style={{ fontSize: "0.78rem", color: "var(--text-light)", lineHeight: 1.8 }}>{c.text}</p>
    </div>
  );
}
