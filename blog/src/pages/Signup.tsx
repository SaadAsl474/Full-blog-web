// cspell:words yup lucide reach backdrop webkit clamp bezier gradient neumorphic glassmorphism fullname onblur onchange abortearly cse
import { useState } from "react";
import type { InputHTMLAttributes, ReactNode, CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import * as yup from "yup";
import { useAuth } from "../components/AuthContext";

// npm install yup lucide-react

const small = { fontSize: "clamp(9px,2.6vw,10.5px)" } as const;

interface Theme {
  pageGradient: string; blobs: [string, string, string]; blobBlend: "multiply" | "screen"; blobOpacity: number;
  text: string; subtext: string; muted: string; accentFrom: string; accentTo: string; error: string;
  glassBg: string; glassBorder: string; glassShadow: string; inputBg: string; inputBorder: string; focus: string;
}

const THEMES: Record<"light" | "dark", Theme> = {
  light: {
    pageGradient: "linear-gradient(135deg,#e9f1ff 0%,#fdfbff 45%,#f3e6ff 100%)",
    blobs: ["#8ec5fc", "#ffb199", "#8ff0c8"], blobBlend: "multiply", blobOpacity: 0.55,
    text: "#2c2b3d", subtext: "rgba(44,43,61,.62)", muted: "rgba(44,43,61,.45)",
    accentFrom: "#7b6bff", accentTo: "#ff6fa5", error: "#c9366a",
    glassBg: "rgba(255,255,255,.38)", glassBorder: "rgba(255,255,255,.75)", glassShadow: "0 20px 60px rgba(90,90,160,.25)",
    inputBg: "rgba(255,255,255,.4)", inputBorder: "rgba(255,255,255,.65)", focus: "#7b6bff",
  },
  dark: {
    pageGradient: "linear-gradient(135deg,#0e0b22 0%,#201a3a 50%,#2c1f4a 100%)",
    blobs: ["#00f5d4", "#f7418c", "#ffb703"], blobBlend: "screen", blobOpacity: 0.5,
    text: "#f4f2fb", subtext: "rgba(244,242,251,.65)", muted: "rgba(244,242,251,.48)",
    accentFrom: "#00f5d4", accentTo: "#a663ff", error: "#ff7aa8",
    glassBg: "rgba(255,255,255,.07)", glassBorder: "rgba(255,255,255,.22)", glassShadow: "0 20px 60px rgba(0,0,0,.55)",
    inputBg: "rgba(255,255,255,.06)", inputBorder: "rgba(255,255,255,.18)", focus: "#00f5d4",
  },
};

// shared glass-style helpers (this is what shrinks the JSX below)
const glass = (t: Theme, blur = 28): CSSProperties => ({
  background: t.glassBg, backdropFilter: `blur(${blur}px) saturate(160%)`, WebkitBackdropFilter: `blur(${blur}px) saturate(160%)`,
  border: `1px solid ${t.glassBorder}`,
});
const cssVars = (vars: Record<string, string>) => vars as CSSProperties;

// ---------- yup schemas ----------
const loginSchema = yup.object({
  username: yup.string().required("Username is required").min(3, "At least 3 characters"),
  password: yup.string().required("Password is required").min(6, "At least 6 characters"),
});
const signupSchema = yup.object({
  fullName: yup.string().required("Full name is required").min(2, "At least 2 characters"),
  email: yup.string().required("Email is required").email("Enter a valid email"),
  password: yup.string().required("Password is required").min(6, "At least 6 characters").matches(/[0-9]/, "Include a number"),
});
type LoginValues = yup.InferType<typeof loginSchema>;
type SignupValues = yup.InferType<typeof signupSchema>;
type Errors<T> = Partial<Record<keyof T, string>>;
type Touched<T> = Partial<Record<keyof T, boolean>>;

interface FieldConfig<T> { name: keyof T & string; icon: LucideIcon; type: string; placeholder: string }
const loginFields: FieldConfig<LoginValues>[] = [
  { name: "username", icon: User, type: "text", placeholder: "Username" },
  { name: "password", icon: Lock, type: "password", placeholder: "Password" },
];
const signupFields: FieldConfig<SignupValues>[] = [
  { name: "fullName", icon: User, type: "text", placeholder: "Full name" },
  { name: "email", icon: Mail, type: "email", placeholder: "Email" },
  { name: "password", icon: Lock, type: "password", placeholder: "Password" },
];

// ---------- generic yup-backed form hook ----------
function useForm<T extends Record<string, string>>(schema: yup.ObjectSchema<T>, initial: T) {
  const [values, setValues] = useState<T>(initial);
  const [errors, setErrors] = useState<Errors<T>>({});
  const [touched, setTouched] = useState<Touched<T>>({});
  const [submitted, setSubmitted] = useState(false);

  const validateField = async (field: keyof T, value: string) => {
    try {
      await (yup.reach(schema, field as string) as yup.AnySchema).validate(value);
      return undefined;
    } catch (err) {
      return err instanceof yup.ValidationError ? err.message : "Invalid value";
    }
  };
  const onChange = (field: keyof T, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    validateField(field, value).then((msg) => setErrors((er) => ({ ...er, [field]: msg })));
  };
  const onBlur = (field: keyof T) => {
    setTouched((tt) => ({ ...tt, [field]: true }));
    validateField(field, values[field]).then((msg) => setErrors((er) => ({ ...er, [field]: msg })));
  };
  const submit = async (onValid: () => Promise<void>) => {
    setSubmitted(true);
    try {
      await schema.validate(values, { abortEarly: false });
      setErrors({});
      await onValid();
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        const next: Errors<T> = {};
        err.inner.forEach((e) => e.path && (next[e.path as keyof T] = e.message));
        setErrors(next);
      }
    }
  };
  const shownError = (field: keyof T) => (touched[field] || submitted ? errors[field] : undefined);
  return { values, onChange, onBlur, submit, shownError };
}

function GlassStyles() {
  return (
    <style>{`
      @keyframes floatA{0%{transform:translate(0,0) scale(1)}50%{transform:translate(6%,-8%) scale(1.12)}100%{transform:translate(-5%,5%) scale(.94)}}
      @keyframes floatB{0%{transform:translate(0,0) scale(1)}50%{transform:translate(-7%,6%) scale(.9)}100%{transform:translate(6%,-4%) scale(1.08)}}
      @keyframes floatC{0%{transform:translate(0,0) scale(1)}50%{transform:translate(4%,7%) scale(1.06)}100%{transform:translate(-6%,-6%) scale(.96)}}
      .lg-blob-a{animation:floatA 22s ease-in-out infinite alternate}
      .lg-blob-b{animation:floatB 26s ease-in-out infinite alternate}
      .lg-blob-c{animation:floatC 19s ease-in-out infinite alternate}
      @media (prefers-reduced-motion: reduce){.lg-blob-a,.lg-blob-b,.lg-blob-c{animation:none}}
      .lg-input::placeholder{color:var(--lg-placeholder);opacity:1}
      .lg-input:focus,.lg-btn:focus-visible,.lg-toggle:focus-visible,.lg-switch:focus-visible{outline:2px solid var(--lg-focus);outline-offset:2px}
      .lg-btn,.lg-toggle{transition:transform .15s ease,filter .15s ease}
      .lg-btn:hover{filter:brightness(1.08);transform:translateY(-1px)}
      .lg-btn:active{transform:translateY(0);filter:brightness(.97)}
      .lg-toggle:hover{filter:brightness(1.1);transform:scale(1.05)}
      .lg-link{transition:opacity .15s ease}
      .lg-link:hover{opacity:.75}
    `}</style>
  );
}

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> { icon: LucideIcon; error?: string; t: Theme }
function Field({ icon: Icon, error, t, ...props }: FieldProps) {
  return (
    <div style={{ marginBottom: error ? 4 : "clamp(8px,3vw,12px)" }}>
      <div style={{ position: "relative" }}>
        <Icon size={16} color={t.subtext} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", zIndex: 1 }} />
        <input
          {...props}
          className="lg-input"
          style={{
            ...glass(t, 10), width: "100%", height: "clamp(32px,10vw,38px)", borderRadius: 20, outline: "none",
            border: `1px solid ${error ? t.error : t.inputBorder}`, padding: "0 14px 0 38px",
            fontSize: "clamp(11px,3vw,12px)", color: t.text, boxSizing: "border-box",
            ...cssVars({ "--lg-placeholder": t.muted, "--lg-focus": t.focus }),
          }}
        />
      </div>
      {error && <p style={{ margin: "4px 2px clamp(8px,3vw,12px)", ...small, color: t.error, textAlign: "left" }}>{error}</p>}
    </div>
  );
}

function Button({ children, onClick, t, disabled }: { children: ReactNode; onClick?: () => void; t: Theme; disabled?: boolean }) {
  return (
    <button
      type="submit" onClick={onClick} className="lg-btn" disabled={disabled}
      style={{
        width: "100%", height: "clamp(34px,10vw,40px)", borderRadius: 20, border: "1px solid rgba(255,255,255,.4)",
        background: disabled ? "rgba(100,100,100,0.4)" : `linear-gradient(135deg,${t.accentFrom},${t.accentTo})`,
        boxShadow: "0 8px 24px rgba(0,0,0,.2), inset 0 1px 1px rgba(255,255,255,.5)",
        color: "#fff", fontSize: "clamp(11px,3vw,12px)", fontWeight: 700, letterSpacing: 1,
        textTransform: "uppercase", cursor: disabled ? "not-allowed" : "pointer", marginBottom: "clamp(10px,4vw,14px)",
        opacity: disabled ? 0.7 : 1,
        ...cssVars({ "--lg-focus": t.focus }),
      }}
    >
      {children}
    </button>
  );
}

interface FaceProps<T extends Record<string, string>> {
  back?: boolean; title: string; subtitle: string; fields: FieldConfig<T>[];
  form: ReturnType<typeof useForm<T>>; footer: ReactNode; children?: ReactNode; t: Theme;
  serverError?: string;
}
function Face<T extends Record<string, string>>({ back, title, subtitle, fields, form, footer, children, t, serverError }: FaceProps<T>) {
  return (
    <div
      style={{
        position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
        transform: back ? "rotateY(180deg)" : undefined, borderRadius: "24px", ...glass(t),
        boxShadow: `${t.glassShadow}, inset 0 1px 1px rgba(255,255,255,.4)`,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "0 clamp(24px,11vw,44px)", boxSizing: "border-box", textAlign: "center", overflow: "hidden",
      }}
    >
      <div aria-hidden style={{
        position: "absolute", top: "-8%", left: "5%", width: "65%", height: "45%", borderRadius: "50%",
        pointerEvents: "none", mixBlendMode: "overlay",
        background: "radial-gradient(circle at 30% 30%,rgba(255,255,255,.6),transparent 65%)",
      }} />
      <div style={{ width: "100%", overflowY: "auto", position: "relative" }}>
        <h1 style={{ margin: 0, fontSize: "clamp(18px,6vw,26px)", fontWeight: 700, color: t.text }}>{title}</h1>
        <p style={{ margin: "4px 0 clamp(12px,5vw,20px)", ...small, color: t.subtext }}>{subtitle}</p>
        {serverError && (
          <div style={{
            backgroundColor: "rgba(239,68,68,0.2)", border: "1px solid rgba(239,68,68,0.4)",
            borderRadius: 12, padding: "8px 14px", color: "#fca5a5",
            fontSize: "clamp(10px,2.8vw,11px)", marginBottom: 12, textAlign: "left",
          }}>
            {serverError}
          </div>
        )}
        <form style={{ width: "100%" }} noValidate onSubmit={(e) => e.preventDefault()}>
          {fields.map((f) => (
            <Field
              key={f.name} t={t} icon={f.icon} type={f.type} placeholder={f.placeholder}
              value={form.values[f.name]} error={form.shownError(f.name)}
              onChange={(e) => form.onChange(f.name, e.target.value)}
              onBlur={() => form.onBlur(f.name)}
            />
          ))}
          {children}
          {footer}
        </form>
      </div>
    </div>
  );
}

function Blobs({ t }: { t: Theme }) {
  const pos: { top?: string; left?: string; bottom?: string; right?: string; w: number; h: number; cls: string }[] = [
    { top: "8%", left: "10%", w: 320, h: 320, cls: "lg-blob-a" },
    { bottom: "5%", right: "8%", w: 360, h: 300, cls: "lg-blob-b" },
    { top: "40%", right: "25%", w: 260, h: 260, cls: "lg-blob-c" },
  ];
  return (
    <div aria-hidden style={{ position: "fixed", inset: 0, overflow: "hidden", zIndex: 0 }}>
      {pos.map((p, i) => (
        <div key={p.cls} className={p.cls} style={{
          position: "absolute", borderRadius: "50%", filter: "blur(70px)", opacity: t.blobOpacity,
          mixBlendMode: t.blobBlend, pointerEvents: "none", width: p.w, height: p.h, background: t.blobs[i],
          top: p.top, left: p.left, bottom: p.bottom, right: p.right,
        }} />
      ))}
    </div>
  );
}

// ---------- main ----------
export default function LiquidGlassAuth() {
  const t = THEMES.dark; // Permanently Dark Theme
  const [flipped, setFlipped] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [signupError, setSignupError] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);
  const [signupBusy, setSignupBusy] = useState(false);
  const navigate = useNavigate();
  const { login: loginUser, signup: signupUser } = useAuth();

  const login = useForm<LoginValues>(loginSchema, { username: "", password: "" });
  const signup = useForm<SignupValues>(signupSchema, { fullName: "", email: "", password: "" });

  const handleLogin = async () => {
    setLoginError("");
    setLoginBusy(true);
    try {
      await loginUser(login.values.username, login.values.password);
      navigate("/");
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : "Login failed. Please try again.");
    } finally {
      setLoginBusy(false);
    }
  };

  const handleSignup = async () => {
    setSignupError("");
    setSignupBusy(true);
    try {
      await signupUser(signup.values.fullName.trim(), signup.values.email, signup.values.password);
      navigate("/");
    } catch (error) {
      setSignupError(error instanceof Error ? error.message : "Signup failed. Please try again.");
    } finally {
      setSignupBusy(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", width: "100%", display: "flex",
      alignItems: "center", justifyContent: "center", padding: "clamp(12px,5vw,24px)",
      boxSizing: "border-box", fontFamily: "'Poppins','Segoe UI',-apple-system,sans-serif",
      position: "relative", overflow: "hidden",
    }}>
      {/* Background Image */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0,
        backgroundImage: `url("/pic1.jpeg")`,
        backgroundSize: "cover", backgroundPosition: "center",
      }} />
      {/* Dark overlay */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 1,
        background: "linear-gradient(135deg,rgba(10,8,30,0.72) 0%,rgba(30,15,55,0.65) 50%,rgba(20,10,40,0.78) 100%)",
        backdropFilter: "blur(2px)", WebkitBackdropFilter: "blur(2px)",
      }} />
      <GlassStyles />
      
      {/* Back to Home Button */}
      <button
        onClick={() => navigate("/")}
        aria-label="Back to home"
        className="lg-toggle"
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          height: 40,
          padding: "0 16px",
          borderRadius: 20,
          ...glass(t, 16),
          boxShadow: "0 6px 18px rgba(0,0,0,.3)",
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontSize: "12px",
          fontWeight: 600,
          color: t.text,
          cursor: "pointer",
          zIndex: 999,
          border: `1px solid ${t.glassBorder}`,
          ...cssVars({ "--lg-focus": t.focus }),
        }}
      >
        ← Home
      </button>

      <div style={{ width: "clamp(300px,90vw,420px)", minHeight: "clamp(420px,60vh,520px)", height: "auto", perspective: 1600, position: "relative", zIndex: 1, padding: "10px 0" }}>
        <div style={{
          position: "relative", width: "100%", minHeight: "clamp(420px,60vh,520px)", transformStyle: "preserve-3d",
          transition: "transform .7s cubic-bezier(.4,.2,.2,1)", transform: flipped ? "rotateY(180deg)" : "none",
        }}>
          <Face
            t={t} title="Login" subtitle="Sign in to your account" fields={loginFields} form={login}
            serverError={loginError}
            footer={
              <p style={{ margin: 0, ...small, color: t.muted }}>
                Don&apos;t have an account?{" "}
                <span className="lg-link" style={{ color: t.accentFrom, fontWeight: 700, cursor: "pointer" }} onClick={() => setFlipped(true)}>Sign up</span>
              </p>
            }
          >
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 6, margin: "2px 0 clamp(12px,5vw,18px)" }}>
              <label style={{ display: "flex", alignItems: "center", gap: 6, ...small, color: t.subtext, cursor: "pointer" }}>
                <span
                  role="switch" tabIndex={0} aria-checked={remember} className="lg-switch"
                  onClick={() => setRemember((v) => !v)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setRemember((v) => !v)}
                  style={{
                    width: 30, height: 16, borderRadius: 10, background: t.inputBg, backdropFilter: "blur(6px)",
                    border: `1px solid ${t.inputBorder}`, display: "flex", alignItems: "center",
                    justifyContent: remember ? "flex-end" : "flex-start", padding: 2, boxSizing: "border-box",
                    ...cssVars({ "--lg-focus": t.focus }),
                  }}
                >
                  <span style={{ width: 12, height: 12, borderRadius: "50%", background: `linear-gradient(135deg,${t.accentFrom},${t.accentTo})` }} />
                </span>
                Remember me
              </label>
              <a href="#" className="lg-link" style={{ ...small, color: t.accentFrom, textDecoration: "none", fontWeight: 500 }}>Forgot password?</a>
            </div>
            <Button t={t} disabled={loginBusy} onClick={() => login.submit(handleLogin)}>
              {loginBusy ? "Signing in..." : "Sign in"}
            </Button>
          </Face>

          <Face
            back t={t} title="Sign up" subtitle="Create your account" fields={signupFields} form={signup}
            serverError={signupError}
            footer={
              <p style={{ margin: 0, ...small, color: t.muted }}>
                Already have an account?{" "}
                <span className="lg-link" style={{ color: t.accentFrom, fontWeight: 700, cursor: "pointer" }} onClick={() => setFlipped(false)}>Login</span>
              </p>
            }
          >
            <Button t={t} disabled={signupBusy} onClick={() => signup.submit(handleSignup)}>
              {signupBusy ? "Creating account..." : "Create account"}
            </Button>
          </Face>
        </div>
      </div>
    </div>
  );
}