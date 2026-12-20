import type { ReactNode } from "react";
import { HeroPanel } from "./HeroPanel";
import "./auth.css";

type Props = {
  hero: string;
  children: ReactNode;
  onFooterLink: (label: string) => void;
};

export function AuthLayout({ hero, children, onFooterLink }: Props) {
  return (
    <div className="auth">
      <main className="auth__form-side">
        <div className="auth__form-inner">{children}</div>
        <footer className="auth__footer">
          <button type="button" className="auth__footer-link" onClick={() => onFooterLink("Privacy policy")}>
            Privacy policy
          </button>
          <button type="button" className="auth__footer-link" onClick={() => onFooterLink("Terms & conditions")}>
            Terms &amp; conditions
          </button>
        </footer>
      </main>
      <HeroPanel image={hero} />
    </div>
  );
}
