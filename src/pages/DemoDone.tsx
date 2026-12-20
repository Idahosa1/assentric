import { Link, Navigate, useLocation } from "react-router-dom";
import hero from "../assets/hero-signin.png";
import { AuthLayout } from "../components/AuthLayout";
import type { DoneState } from "../lib/demo";

const copy: Record<DoneState["kind"], (s: DoneState) => { title: string; body: string }> = {
  "signed-up": (s) => ({
    title: s.name === "there" ? "Your account is ready" : `Welcome to Assentric, ${s.name}`,
    body: s.via ? `You signed up with ${s.via}.` : `We would send a confirmation to ${s.email}.`,
  }),
  "signed-in": (s) => ({
    title: s.name === "there" ? "Welcome back" : `Welcome back, ${s.name}`,
    body: s.via ? `You signed in with ${s.via}.` : `Signed in as ${s.email}.`,
  }),
  exam: (s) => ({
    title: `You are all set, ${s.name}`,
    body: `${s.via === "your exam" ? "Your exam" : s.via} is ready for ${s.email}. Your result will be saved to your history when you finish.`,
  }),
};

// Shown after the exam onboarding, until the exam screen is designed.
export default function DemoDone() {
  const { state } = useLocation() as { state: DoneState | null };
  if (!state) return <Navigate to="/sign-up" replace />;
  const { title, body } = copy[state.kind](state);

  return (
    <AuthLayout hero={hero} onFooterLink={() => {}}>
      <div className="done">
        <div className="done__check" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="auth__heading">
          <h1 className="auth__title">{title}</h1>
          <p className="auth__subtitle">{body}</p>
        </div>
        <p className="done__note">
          This is a demo, so nothing you typed was saved. The exam screen itself is not designed yet, so your dashboard is the next stop.
        </p>
        <div className="done__links">
          <Link className="btn btn--primary" to="/dashboard">
            Go to your dashboard
          </Link>
          <Link className="btn btn--social" to="/sign-up">
            Back to sign up
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
