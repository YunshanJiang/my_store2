import { useState, useContext } from "react";
import { useAuthActions } from "@convex-dev/auth/react";
import { AppCtx } from "../App.jsx";
import {
  AuthShell, Field, Input, SubmitBtn, GoogleBtn, Divider, ErrBox,
} from "../components/AuthShell.jsx";

export default function LoginPage() {
  const { navigate, showToast } = useContext(AppCtx);
  const { signIn } = useAuthActions();

  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr]           = useState("");
  const [loading, setLoading]   = useState(false);
  const [gLoading, setGLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { setErr("请填写邮箱和密码"); return; }
    setLoading(true); setErr("");
    try {
      await signIn("password", { email, password, flow: "signIn" });
      showToast("欢迎回来！");
      navigate("home");
    } catch {
      setErr("邮箱或密码不正确，请重试");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGLoading(true);
    try { await signIn("google"); }
    catch { setErr("Google 登录失败，请重试"); setGLoading(false); }
  };

  return (
    <AuthShell>
      {/* Title */}
      <h1 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "2.2rem", fontWeight: 300, color: "var(--bark)", marginBottom: 6,
      }}>Welcome back</h1>
      <p style={{ fontSize: "0.78rem", color: "var(--text-light)", marginBottom: 42 }}>
        还没有账号？{" "}
        <span onClick={() => navigate("register")}
          style={{ color: "var(--rose)", cursor: "pointer", textDecoration: "underline" }}>
          立即注册
        </span>
      </p>

      {/* Google */}
      <GoogleBtn onClick={handleGoogle} loading={gLoading} />

      <Divider />

      {/* Email form */}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <ErrBox msg={err} />

        <Field label="邮箱">
          <Input type="email" placeholder="your@email.com"
            value={email} onChange={e => setEmail(e.target.value)} />
        </Field>

        <Field label="密码">
          <Input type="password" placeholder="••••••••"
            value={password} onChange={e => setPassword(e.target.value)} />
        </Field>

        <SubmitBtn disabled={loading}>
          {loading ? "登录中..." : "登 录"}
        </SubmitBtn>
      </form>

      <div style={{ marginTop: 22, textAlign: "center" }}>
        <span onClick={() => navigate("home")}
          style={{ fontSize: "0.73rem", color: "var(--text-light)", cursor: "pointer" }}>
          以游客身份继续 →
        </span>
      </div>
    </AuthShell>
  );
}
