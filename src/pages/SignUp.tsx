import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import hero from "../assets/hero-signup.png";
import { AuthLayout } from "../components/AuthLayout";
import { AuthTabs } from "../components/AuthTabs";
import { TextInput } from "../components/TextInput";
import { Button } from "../components/Button";
import { SocialButtons } from "../components/SocialButtons";
import { Toast } from "../components/Toast";
import { fakeRequest, firstName, validateEmail, validateName, validatePassword } from "../lib/demo";
import { useApp } from "../state/AppState";

type Errors = { name?: string; email?: string; password?: string };

export default function SignUp() {
  const navigate = useNavigate();
  const { setUser, showToast } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [social, setSocial] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const busy = submitting || !!social;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Errors = { name: validateName(name), email: validateEmail(email), password: validatePassword(password) };
    setErrors(next);
    if (next.name || next.email || next.password) return;
    setSubmitting(true);
    await fakeRequest();
    setUser({ name: name.trim(), email: email.trim() });
    showToast(`Welcome to Assentric, ${firstName(name)}`);
    navigate("/dashboard");
  }

  async function onSocial(provider: "Google" | "Apple") {
    setSocial(provider);
    await fakeRequest();
    setUser({ name: "Kingsley Iyamu", email: "Idahosaiyamu@gmail.com" });
    showToast(`Signed up with ${provider}`);
    navigate("/dashboard");
  }

  // Clear a field's error as soon as the user edits it.
  const edit = (key: keyof Errors, set: (v: string) => void) => (v: string) => {
    set(v);
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
  };

  return (
    <AuthLayout hero={hero} onFooterLink={(l) => setToast(`${l} is not part of this demo yet`)}>
      <AuthTabs active="sign-up" />
      <form className="auth__form" onSubmit={onSubmit} noValidate>
        <div className="auth__heading">
          <h1 className="auth__title">Create an account</h1>
          <p className="auth__subtitle">Please enter your details to create an account</p>
        </div>
        <div className="auth__fields">
          <TextInput label="Full Name" placeholder="Enter your full name" value={name} onChange={edit("name", setName)} autoComplete="name" error={errors.name} />
          <TextInput label="Email Address" placeholder="Enter your email address" type="email" value={email} onChange={edit("email", setEmail)} autoComplete="email" error={errors.email} />
          <TextInput label="Password" placeholder="Enter your password" type="password" value={password} onChange={edit("password", setPassword)} autoComplete="new-password" error={errors.password} />
        </div>
        <Button type="submit" loading={submitting} disabled={busy}>
          {submitting ? "Creating your account" : "Create an account"}
        </Button>
      </form>
      <hr className="auth__divider" />
      <SocialButtons busy={social} onSelect={onSocial} />
      <Toast message={toast} onClose={() => setToast(null)} />
    </AuthLayout>
  );
}
