import { useNavigate } from "react-router-dom";
import signUpActive from "../assets/tab-signup-active.svg";
import signUpInactive from "../assets/tab-signup-inactive.svg";
import signInActive from "../assets/tab-signin-active.svg";
import signInInactive from "../assets/tab-signin-inactive.svg";

type Tab = "sign-up" | "sign-in";

export function AuthTabs({ active }: { active: Tab }) {
  const navigate = useNavigate();
  const tabs = [
    { id: "sign-up" as const, label: "Sign Up", on: signUpActive, off: signUpInactive, w: 13.4667, h: 14.1333 },
    { id: "sign-in" as const, label: "Sign In", on: signInActive, off: signInInactive, w: 12.8, h: 14.132 },
  ];

  return (
    <div className="tabs" role="tablist" aria-label="Account">
      {tabs.map((t) => {
        const selected = t.id === active;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={selected}
            className={`tabs__tab${selected ? " tabs__tab--selected" : ""}`}
            onClick={() => !selected && navigate(`/${t.id}`)}
          >
            <span className="tabs__icon">
              <img src={selected ? t.on : t.off} width={t.w} height={t.h} alt="" />
            </span>
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
