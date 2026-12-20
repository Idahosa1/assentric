import { useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import hero from "../assets/hero-signin.png";
import bookIcon from "../assets/book-bookmark.svg";
import { AuthLayout } from "../components/AuthLayout";
import { TextInput } from "../components/TextInput";
import { Button } from "../components/Button";
import { Toast } from "../components/Toast";
import { fakeRequest, validateEmail, type DoneState } from "../lib/demo";

// Reached from the exam invite email. The link carries the candidate's name,
// for example #/exam?name=Idahosa&exam=Frontend%20Fundamentals
export default function ExamOnboarding() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const name = params.get("name")?.trim() || "Idahosa";
  const exam = params.get("exam")?.trim() || "your exam";

  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const err = validateEmail(email);
    setError(err);
    if (err) return;
    setSubmitting(true);
    await fakeRequest();
    const state: DoneState = { kind: "exam", name, email: email.trim(), via: exam };
    navigate("/done", { state });
  }

  return (
    <AuthLayout hero={hero} onFooterLink={(l) => setToast(`${l} is not part of this demo yet`)}>
      <div className="badge">
        <span className="tabs__icon">
          <img src={bookIcon} width={11.6667} height={14.3333} alt="" />
        </span>
        Exam Onboarding
      </div>
      <form className="auth__form" onSubmit={onSubmit} noValidate>
        <div className="auth__heading">
          <h1 className="auth__title">Hello, {name} 👋</h1>
          <p className="auth__subtitle">
            Please sign in with the email this link was sent to. If you already have an Assentric account, your progress will be saved
          </p>
        </div>
        <TextInput
          label="Email Address"
          placeholder="Enter your email address"
          type="email"
          value={email}
          onChange={(v) => {
            setEmail(v);
            if (error) setError(undefined);
          }}
          autoComplete="email"
          error={error}
        />
        <Button type="submit" loading={submitting}>
          {submitting ? "Preparing your exam" : "Proceed to exam"}
        </Button>
      </form>
      <Toast message={toast} onClose={() => setToast(null)} />
    </AuthLayout>
  );
}
