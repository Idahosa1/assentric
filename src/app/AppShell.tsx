import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import logoLayer from "../assets/app/logo-layer-white.svg";
import searchIcon from "../assets/app/search.svg";
import commandIcon from "../assets/app/command.svg";
import bellIcon from "../assets/app/bell.svg";
import moonIcon from "../assets/app/moon.svg";
import arrowDown from "../assets/app/arrow-down.svg";
import avatar from "../assets/app/avatar-kingsley.png";
import bellDuotone from "../assets/app/bell-duotone.svg";
import navOverview from "../assets/app/nav-overview.svg";
import navOverviewLinear from "../assets/app/nav-overview-linear.svg";
import navCourses from "../assets/app/nav-courses.svg";
import navCoursesBold from "../assets/app/nav-courses-bold.svg";
import navSchedule from "../assets/app/nav-schedule.svg";
import navPractice from "../assets/app/nav-practice.svg";
import navGroups from "../assets/app/nav-groups.svg";
import { Icon } from "../ui/Icon";
import { AppToast } from "../ui/Toast";
import { useClickOutside } from "../ui/useClickOutside";
import { useApp } from "../state/AppState";
import "./shell.css";
import "../ui/ui.css";

export type ShellContext = { query: string };

const tabs = [
  { to: "/dashboard", label: "Overview", on: navOverview, off: navOverviewLinear, tintOn: false },
  { to: "/courses", label: "Courses", on: navCoursesBold, off: navCourses, tintOn: false },
  { to: "/schedule", label: "Schedule", on: navSchedule, off: navSchedule, tintOn: true },
  { to: "/practice", label: "Practice Test", on: navPractice, off: navPractice, tintOn: true, disabled: true },
  { to: "/groups", label: "Project Groups", on: navGroups, off: navGroups, tintOn: true },
];

const placeholders: Record<string, string> = {
  "/dashboard": "Search anything",
  "/courses": "Search course or test",
  "/schedule": "Search events or participants",
  "/groups": "Search project groups",
};

export function AppShell() {
  const { user, signOut, showToast, statsLoaded, clearStats } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const section = "/" + (location.pathname.split("/")[1] ?? "");
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState<"bell" | "profile" | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const bellRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const isCourseDetail = /^\/courses\/.+/.test(location.pathname);

  useClickOutside(bellRef, menu === "bell", () => setMenu(null));
  useClickOutside(profileRef, menu === "profile", () => setMenu(null));

  // Each section has its own search; clear it when moving between them.
  // A search typed on the overview arrives as navigation state.
  useEffect(() => setQuery((location.state as { query?: string } | null)?.query ?? ""), [section]); // eslint-disable-line react-hooks/exhaustive-deps

  // Cmd/Ctrl + K focuses search, as the shortcut hint promises.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function onSearchKey(e: React.KeyboardEvent<HTMLInputElement>) {
    // On the overview, Enter sends the search to the courses page.
    if (e.key === "Enter" && section === "/dashboard" && query.trim()) {
      navigate("/courses", { state: { query } });
    }
  }

  return (
    <div className="shell">
      <header className="topbar">
        <NavLink to="/dashboard" className="topbar__logo" aria-label="Assentric home">
          <span className="topbar__logo-mark">
            <img src={logoLayer} width={14} height={14} alt="" />
          </span>
          <span className="topbar__logo-text">Assentric</span>
        </NavLink>

        <div className="topbar__middle">
          {!isCourseDetail ? (
            <label className="search">
              <Icon src={searchIcon} />
              <input
                ref={searchRef}
                className="search__input"
                placeholder={placeholders[section] ?? "Search anything"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onSearchKey}
                aria-label="Search"
              />
              {query ? (
                <button type="button" className="search__clear" onClick={() => setQuery("")} aria-label="Clear search">
                  ×
                </button>
              ) : (
                <span className="search__kbd" aria-hidden="true">
                  <Icon src={commandIcon} size={16} />K
                </span>
              )}
            </label>
          ) : (
            <span />
          )}

          <div className="topbar__icons">
            <div className="popover-anchor" ref={bellRef}>
              <button
                type="button"
                className="round-btn"
                aria-label="Notifications"
                aria-expanded={menu === "bell"}
                onClick={() => setMenu(menu === "bell" ? null : "bell")}
              >
                <Icon src={bellIcon} size={24} />
              </button>
              {menu === "bell" && (
                <div className="popover popover--bell">
                  <p className="popover__title">Notifications</p>
                  <div className="empty empty--small">
                    <Icon src={bellDuotone} size={40} />
                    <p className="empty__title">No notifications yet</p>
                    <p className="empty__text">Exam invites and group updates will show up here.</p>
                  </div>
                </div>
              )}
            </div>
            <button type="button" className="round-btn" aria-label="Dark mode" onClick={() => showToast("Dark mode is not part of this demo yet")}>
              <Icon src={moonIcon} size={24} />
            </button>
          </div>
        </div>

        <div className="popover-anchor" ref={profileRef}>
          <button
            type="button"
            className="profile"
            aria-expanded={menu === "profile"}
            onClick={() => setMenu(menu === "profile" ? null : "profile")}
          >
            <img className="profile__img" src={avatar} width={32} height={32} alt="" />
            <span className="profile__details">
              <span className="profile__name">{user.name}</span>
              <span className="profile__email">{user.email}</span>
            </span>
            <Icon src={arrowDown} size={16} className={menu === "profile" ? "flip" : ""} />
          </button>
          {menu === "profile" && (
            <div className="popover popover--menu" role="menu">
              <button type="button" role="menuitem" className="menu-item" onClick={() => { setMenu(null); showToast("Profile settings are not part of this demo yet"); }}>
                Profile settings
              </button>
              {statsLoaded && (
                <button
                  type="button"
                  role="menuitem"
                  className="menu-item"
                  onClick={() => {
                    setMenu(null);
                    clearStats();
                    navigate("/dashboard");
                  }}
                >
                  Clear demo stats
                </button>
              )}
              <button
                type="button"
                role="menuitem"
                className="menu-item menu-item--danger"
                onClick={() => {
                  signOut();
                  navigate("/sign-in");
                }}
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </header>

      <nav className="tabs-bar" aria-label="Main">
        <div className="tabs-bar__inner">
          {tabs.map((t) =>
            t.disabled ? (
              <span key={t.to} className="nav-tab nav-tab--disabled" aria-disabled="true" title="Practice tests are coming soon">
                <Icon src={t.off} />
                {t.label}
              </span>
            ) : (
              <NavLink key={t.to} to={t.to} className={({ isActive }) => `nav-tab${isActive ? " nav-tab--active" : ""}`}>
                {({ isActive }) =>
                  isActive ? (
                    <>
                      {t.tintOn ? <Icon src={t.on} tint="#fff" /> : <Icon src={t.on} />}
                      {t.label}
                    </>
                  ) : (
                    <>
                      <Icon src={t.off} />
                      {t.label}
                    </>
                  )
                }
              </NavLink>
            ),
          )}
        </div>
      </nav>

      <main className="page">
        <Outlet context={{ query } satisfies ShellContext} />
      </main>
      <AppToast />
    </div>
  );
}
