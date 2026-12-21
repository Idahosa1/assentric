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
import hamburger from "../assets/app/hamburger.svg";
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
  "/schedule": "Search event or participant",
  "/groups": "Search project groups",
};

export function AppShell() {
  const { user, signOut, showToast, statsLoaded, clearStats } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const section = "/" + (location.pathname.split("/")[1] ?? "");
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState<"bell" | "profile" | null>(null);
  // Phones only: the nav collapses into a drawer and search hides behind an icon.
  const [navOpen, setNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const bellRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const isCourseDetail = /^\/courses\/.+/.test(location.pathname);

  useClickOutside(bellRef, menu === "bell", () => setMenu(null));
  useClickOutside(profileRef, menu === "profile", () => setMenu(null));

  // Each section has its own search; clear it when moving between them.
  // A search typed on the overview arrives as navigation state.
  useEffect(() => setQuery((location.state as { query?: string } | null)?.query ?? ""), [section]); // eslint-disable-line react-hooks/exhaustive-deps

  // Any route change closes the drawer.
  useEffect(() => setNavOpen(false), [location.pathname]);

  // While the drawer is open: Escape closes it and the page behind does not scroll.
  useEffect(() => {
    if (!navOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setNavOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [navOpen]);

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
      <header className={`topbar${searchOpen ? " topbar--search" : ""}`}>
        <button
          type="button"
          className="topbar__burger"
          aria-label="Open menu"
          aria-expanded={navOpen}
          aria-controls="mobile-nav"
          onClick={() => setNavOpen(true)}
        >
          <Icon src={hamburger} size={24} />
        </button>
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
            {!isCourseDetail && (
              <button
                type="button"
                className="round-btn topbar__search-btn"
                aria-label={searchOpen ? "Hide search" : "Search"}
                aria-expanded={searchOpen}
                onClick={() => {
                  const next = !searchOpen;
                  setSearchOpen(next);
                  if (next) requestAnimationFrame(() => searchRef.current?.focus());
                }}
              >
                <Icon src={searchIcon} size={16} />
              </button>
            )}
            <div className="popover-anchor" ref={bellRef}>
              <button
                type="button"
                className="round-btn"
                aria-label="Notifications"
                aria-expanded={menu === "bell"}
                onClick={() => setMenu(menu === "bell" ? null : "bell")}
              >
                <Icon src={bellIcon} size={24} className="topbar__bell-icon" />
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
            <button type="button" className="round-btn topbar__moon" aria-label="Dark mode" onClick={() => showToast("Dark mode is not part of this demo yet")}>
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

      <MobileNav
        open={navOpen}
        onClose={() => setNavOpen(false)}
        onSignOut={() => {
          signOut();
          navigate("/sign-in");
        }}
      />

      <main className="page">
        <Outlet context={{ query } satisfies ShellContext} />
      </main>
      <AppToast />
    </div>
  );
}

function MobileNav({ open, onClose, onSignOut }: { open: boolean; onClose: () => void; onSignOut: () => void }) {
  const { user } = useApp();
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  return (
    <div className={`mnav${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
      <div className="mnav__scrim" onClick={onClose} />
      <nav id="mobile-nav" className="mnav__panel" aria-label="Main">
        <div className="mnav__head">
          <span className="topbar__logo topbar__logo--plain">
            <span className="topbar__logo-mark">
              <img src={logoLayer} width={12} height={12} alt="" />
            </span>
            <span className="topbar__logo-text">Assentric</span>
          </span>
          <button ref={closeRef} type="button" className="round-btn mnav__close" aria-label="Close menu" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 4L12 12M12 4L4 12" stroke="#2E2E2E" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="mnav__user">
          <img src={avatar} width={36} height={36} alt="" />
          <span className="profile__details">
            <span className="profile__name">{user.name}</span>
            <span className="profile__email">{user.email}</span>
          </span>
        </div>

        <ul className="mnav__list">
          {tabs.map((t, i) => (
            <li key={t.to} style={{ "--i": i } as React.CSSProperties}>
              {t.disabled ? (
                <span className="mnav__item mnav__item--disabled" aria-disabled="true">
                  <Icon src={t.off} />
                  {t.label}
                  <span className="mnav__soon">Soon</span>
                </span>
              ) : (
                <NavLink to={t.to} className={({ isActive }) => `mnav__item${isActive ? " mnav__item--active" : ""}`}>
                  {({ isActive }) => (
                    <>
                      {isActive && t.tintOn ? <Icon src={t.on} tint="#fff" /> : <Icon src={isActive ? t.on : t.off} />}
                      {t.label}
                    </>
                  )}
                </NavLink>
              )}
            </li>
          ))}
        </ul>

        <button type="button" className="mnav__signout" onClick={onSignOut}>
          Sign out
        </button>
      </nav>
    </div>
  );
}
