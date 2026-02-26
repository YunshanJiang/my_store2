import { useState, useContext } from "react";
import { useAuthActions } from "@convex-dev/auth/react";
import { AppCtx } from "../App.jsx";
import {
  AuthShell, Field, Input, SubmitBtn, GoogleBtn, Divider, ErrBox, OkBox,
} from "../components/AuthShell.jsx";

export default function RegisterPage() {
  const { navigate, showToast } = useContext(AppCtx);
  const { signIn } = useAuthActions();

  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [err, setErr]   = useState("");
  const [ok, setOk]     = useState("");
  const [loading, setLoading]   = useState(false);
  const [gLoading, setGLoading] = useState(false);

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email, password } = form;
    if (!firstName || !lastName || !email || !password) { setErr("请填写所有字段"); return; }
    if (password.length < 8) { setErr("密码至少需要 8 位"); return; }
    setLoading(true); setErr("");
    try {
      await signIn("password", {
        email, password,
        name: `${firstName} ${lastName}`,
        flow: "signUp",
      });
      setOk(`欢迎，${firstName}！账号已创建。`);
      showToast(`欢迎加入 Lumière，${firstName}！`);
      setTimeout(() => navigate("home"), 1000);
    } catch (e) {
      setErr(e.message?.includes("already") ? "该邮箱已注册，请直接登录" : "注册失败，请重试");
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
      <h1 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "2.2rem", fontWeight: 300, color: "var(--bark)", marginBottom: 6,
      }}>Create account</h1>
      <p style={{ fontSize: "0.78rem", color: "var(--text-light)", marginBottom: 42 }}>
        已有账号？{" "}
        <span onClick={() => navigate("login")}
          style={{ color: "var(--rose)", cursor: "pointer", textDecoration: "underline" }}>
          登录
        </span>
      </p>

      {/* Google */}
      <GoogleBtn onClick={handleGoogle} loading={gLoading} />
      <Divider />

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <ErrBox msg={err} />
        <OkBox msg={ok} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Field label="名字">
            <Input type="text" placeholder="Jane" value={form.firstName} onChange={set("firstName")} />
          </Field>
          <Field label="姓氏">
            <Input type="text" placeholder="Doe" value={form.lastName} onChange={set("lastName")} />
          </Field>
        </div>

        <Field label="邮箱">
          <Input type="email" placeholder="your@email.com" value={form.email} onChange={set("email")} />
        </Field>

        <Field label="密码（至少 8 位）">
          <Input type="password" placeholder="••••••••" value={form.password} onChange={set("password")} />
        </Field>

        <SubmitBtn disabled={loading || !!ok}>
          {loading ? "创建中..." : "创建账号"}
        </SubmitBtn>
      </form>
    </AuthShell>
  );
}
