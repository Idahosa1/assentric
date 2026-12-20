import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import hero from "../assets/hero-signin.png";
import { AuthLayout } from "../components/AuthLayout";
import { AuthTabs } from "../components/AuthTabs";
import { TextInput } from "../components/TextInput";
import { Button } from "../components/Button";
import { SocialButtons } from "../components/SocialButtons";
import { Toast } from "../components/Toast";
import { fakeRequest, nameFromEmail, validateEmail } from "../lib/demo";
import { useApp } from "../state/AppState";

type Errors = { email?: string; password?: string };

export default function SignIn() {
  const navigate = useNavigate();
  const { setUser, showToast } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [social, setSocial] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    // Demo: any well-formed email and any non-empty password signs in.
    const next: Errors = { email: validateEmail(email), password: password ? undefined : "Enter your password" };
    setErrors(next);
    if (next.email || next.password) return;
    setSubmitting(true);
    await fakeRequest();
    setUser({ name: nameFromEmail(email), email: email.trim() });
    showToast("Signed in");
    navigate("/dashboard");
  }

  async function onSocial(provider: "Google" | "Apple") {
    setSocial(provider);
    await fakeRequest();
    setUser({ name: "Kingsley Iyamu", email: "Idahosaiyamu@gmail.com" });
    showToast(`Signed in with ${provider}`);
    navigate("/dashboard");
  }

  const edit = (key: keyof Errors, set: (v: string) => void) => (v: string) => {
    set(v);
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
  };

  return (
    <AuthLayout hero={hero} onFooterLink={(l) => setToast(`${l} is not part of this demo yet`)}>
      <AuthTabs active="sign-in" />
      <form className="auth__form" onSubmit={onSubmit} noValidate>
        <div className="auth__heading">
          <h1 className="auth__title">Welcome back!</h1>
          <p className="auth__subtitle">Sign In to your account</p>
        </div>
        <div className="auth__fields">
          <TextInput label="Email Address" placeholder="Enter your email address" type="email" value={email} onChange={edit("email", setEmail)} autoComplete="email" error={errors.email} />
          <TextInput label="Password" placeholder="Enter your password" type="password" value={password} onChange={edit("password", setPassword)} autoComplete="current-password" error={errors.password} />
        </div>
        <Button type="submit" loading={submitting} disabled={submitting || !!social}>
          {submitting ? "Signing you in" : "Sign in"}
        </Button>
      </form>
      <hr className="auth__divider" />
      <SocialButtons busy={social} onSelect={onSocial} />
      <Toast message={toast} onClose={() => setToast(null)} />
    </AuthLayout>
  );
}
