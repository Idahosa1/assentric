import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import statClock from "../../assets/app/stat-clock.svg";
import statGps from "../../assets/app/stat-gps.svg";
import statPercent from "../../assets/app/stat-percent.svg";
import statAward from "../../assets/app/stat-award.svg";
import calendarIcon from "../../assets/app/calendar-dark.svg";
import arrowLeft from "../../assets/app/arrow-left.svg";
import arrowRight from "../../assets/app/arrow-right.svg";
import awardIcon from "../../assets/app/award-dark.svg";
import arrowUp from "../../assets/app/arrow-up.svg";
import arrowUpSmall from "../../assets/app/arrow-up-small.svg";
import proficiencyIcon from "../../assets/app/proficiency.svg";
import chevronSmall from "../../assets/app/chevron-small.svg";
import gpsIcon from "../../assets/app/gps-dark.svg";
import awardGreen from "../../assets/app/award-green.svg";
import menuDots from "../../assets/app/menu-dots.svg";
import bellBlue from "../../assets/app/bell-blue.svg";
import bellDuotone from "../../assets/app/bell-duotone.svg";
import { Icon } from "../../ui/Icon";
import { Gauge } from "../../ui/Gauge";
import { useClickOutside } from "../../ui/useClickOutside";
import { PHONE_QUERY, useMediaQuery } from "../../ui/useMediaQuery";
import { firstNameOf, useApp } from "../../state/AppState";
import { continueLearning } from "../../data/courses";
import { history, type Badge } from "../../data/history";
import { backend, frontend } from "../../data/proficiency";
import {
  DEMO_TODAY,
  addDays,
  dayShort,
  formatHour,
  monthLabel,
  pad2,
  parseDate,
  startOfWeek,
  toKey,
  weekDays,
  weekOfMonth,
} from "../../data/schedule";
import { EmptyIllustration } from "./dashboard/EmptyIllustration";
import { playDashboardIntro, playEmptyExit } from "./dashboard/intro";
import "./dashboard.css";

export default function Dashboard() {
  const { user, statsLoaded, statsIntro, statsRun, loadStats, replayStats, endStatsIntro } = useApp();
  const navigate = useNavigate();
  const first = firstNameOf(user.name);
  const completed = history.length;
  const bodyRef = useRef<HTMLDivElement>(null);
  const phone = useMediaQuery(PHONE_QUERY);
  const startExam = () => navigate(`/exam?name=${encodeURIComponent(first)}`);

  // Play the load-in once, right after "Load demo stats", before the first paint.
  const introRef = useRef<ReturnType<typeof playDashboardIntro> | null>(null);
  useLayoutEffect(() => {
    if (!statsLoaded || !statsIntro || !bodyRef.current) return;
    introRef.current = playDashboardIntro(bodyRef.current);
    endStatsIntro();
  }, [statsLoaded, statsIntro, statsRun, endStatsIntro]);
  // Leaving mid-intro snaps everything to its final state.
  useLayoutEffect(() => () => void introRef.current?.progress(1), []);

  return (
    <div className={`page-card dash${phone ? " dash--phone" : ""}`}>
      <div className="dash__top">
        <div>
          <h1 className="page-title">Welcome {first}! 🖐</h1>
          <p className="page-sub">
            {statsLoaded
              ? `Well done! You have completed ${completed} tests. Keep learning and improving your skill!`
              : "Your dashboard fills up as you take exams, join groups and start courses."}
          </p>
        </div>
        <div className="dash__actions">
          {statsLoaded && (
            <button type="button" className="demo-pill" onClick={replayStats} title="Demo only: play the load animation again">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M13.5 8A5.5 5.5 0 1 1 11.9 4.1M13.5 2.5V5.5H10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Replay animation
            </button>
          )}
          {!phone && (
            <button type="button" className="abtn abtn--primary abtn--lg dash__cta" onClick={startExam}>
              Start an exam
            </button>
          )}
        </div>
      </div>

      {statsLoaded && phone ? (
        <div ref={bodyRef} key={statsRun} className="dash-m">
          <div className="dash__stats">
            <Stat icon={statClock} label="Total Time spent (mins)" value={360} />
            <Stat icon={statGps} label="No. of tests taken" value={completed} />
            <Stat icon={statPercent} label="Average score (%)" value={80} suffix="%" extra="(484/600)" />
            <Stat icon={statAward} label="Courses taken" value={continueLearning.length} />
          </div>
          <PhoneSections />
          <HistoryList />
          <Alerts />
        </div>
      ) : statsLoaded ? (
        <div ref={bodyRef} key={statsRun}>
          <div className="dash__grid">
            <div className="dash__stats">
              <Stat icon={statClock} label="Total Time spent (mins)" value={360} />
              <Stat icon={statGps} label="No. of tests taken" value={completed} />
              <Stat icon={statPercent} label="Average score (%)" value={80} suffix="%" extra="(484/600)" />
              <Stat icon={statAward} label="Courses taken" value={continueLearning.length} />
            </div>
            <MiniSchedule />
            <Proficiency />
            <Learning />
          </div>

          <div className="dash__bottom">
            <History />
            <Alerts />
          </div>
        </div>
      ) : (
        <EmptyDashboard onLoad={loadStats} />
      )}

      {phone && (
        <div className="dash-m__cta">
          <button type="button" className="abtn abtn--primary abtn--lg" onClick={startExam}>
            Start an exam
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- Phone layout ---------- */

const SECTIONS = ["Schedule", "Proficiency", "Learning"] as const;
type Section = (typeof SECTIONS)[number];

// On phones, schedule, proficiency and learning share one slot behind tabs.
function PhoneSections() {
  const [tab, setTab] = useState<Section>("Schedule");
  const index = SECTIONS.indexOf(tab);
  const slotRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const firstRun = useRef(true);

  // The first panel arrives with the dashboard intro; later switches play their own entrance.
  useLayoutEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (!slotRef.current) return;
    const tl = playDashboardIntro(slotRef.current);
    return () => void tl.progress(1);
  }, [tab]);

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + SECTIONS.length) % SECTIONS.length;
    setTab(SECTIONS[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="segment">
      <div className="segment__tabs" role="tablist" aria-label="Dashboard sections" onKeyDown={onKey} data-motion="item">
        {SECTIONS.map((s, i) => (
          <button
            key={s}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`seg-tab-${s}`}
            aria-selected={s === tab}
            aria-controls="seg-panel"
            tabIndex={s === tab ? 0 : -1}
            className={`segment__tab${s === tab ? " segment__tab--on" : ""}`}
            onClick={() => setTab(s)}
          >
            {s}
          </button>
        ))}
        <span className="segment__ink" style={{ transform: `translateX(${index * 100}%)` }} aria-hidden="true" />
      </div>
      <div ref={slotRef} id="seg-panel" role="tabpanel" aria-labelledby={`seg-tab-${tab}`} className="segment__panel" key={tab}>
        {tab === "Schedule" ? <MiniSchedule /> : tab === "Proficiency" ? <Proficiency /> : <Learning />}
      </div>
    </div>
  );
}

// History without a table: each test is one row, and tapping it opens its actions.
function HistoryList() {
  const { showToast } = useApp();
  const [all, setAll] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const rows = all ? history : history.slice(0, 4);

  return (
    <section className="panel history history--list" aria-label="History" data-motion="container">
      <div className="panel__top">
        <span className="panel__label">
          <Icon src={gpsIcon} />
          History
        </span>
        <button type="button" className="open-btn open-btn--pill" onClick={() => setAll(!all)}>
          {all ? "Show less" : "View All"}
          <Icon src={arrowUpSmall} size={12} className={all ? "" : "icon-45"} />
        </button>
      </div>
      <ul className="hlist">
        {rows.map((r) => (
          <HistoryRow
            key={r.id}
            name={r.name}
            content={r.content}
            percentile={r.percentile}
            open={menu === r.id}
            onToggle={() => setMenu(menu === r.id ? null : r.id)}
            onClose={() => setMenu(null)}
            onPick={(label) => {
              setMenu(null);
              showToast(`${label} for "${r.name}" is not part of this demo yet`);
            }}
          />
        ))}
      </ul>
    </section>
  );
}

function HistoryRow({
  name,
  content,
  percentile,
  open,
  onToggle,
  onClose,
  onPick,
}: {
  name: string;
  content: string;
  percentile: number;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onPick: (l: string) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  useClickOutside(ref, open, onClose);
  return (
    <li ref={ref} className="hlist__row popover-anchor" data-motion="item">
      <button type="button" className="hlist__btn" aria-expanded={open} aria-haspopup="menu" onClick={onToggle}>
        <span className="hlist__text">
          <span className="hlist__name">{name}</span>
          <span className="hlist__content">{content}</span>
        </span>
        <span className="hlist__score">{percentile}%</span>
      </button>
      {open && (
        <div className="popover hlist__menu" role="menu">
          {["View result", "Retake test", "Share result"].map((l) => (
            <button key={l} type="button" role="menuitem" className="menu-item" onClick={() => onPick(l)}>
              {l}
            </button>
          ))}
        </div>
      )}
    </li>
  );
}

function EmptyDashboard({ onLoad }: { onLoad: () => void }) {
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLElement>(null);

  const load = () => {
    if (loading) return;
    setLoading(true);
    // A short pretend fetch, then the empty state steps aside for the stats.
    window.setTimeout(() => {
      if (!ref.current) return onLoad();
      playEmptyExit(ref.current).then(onLoad);
    }, 900);
  };

  return (
    <section ref={ref} className="dash-empty" aria-labelledby="dash-empty-title">
      <EmptyIllustration />
      <h2 id="dash-empty-title" className="dash-empty__title">
        Nothing to show yet
      </h2>
      <p className="dash-empty__text">Your scores, schedule, skills and courses will appear here after your first exam.</p>
      <button type="button" className="demo-pill dash-empty__demo" onClick={load} disabled={loading} aria-live="polite">
        {loading ? (
          <>
            <span className="spinner" aria-hidden="true" /> Loading stats
          </>
        ) : (
          "Load demo stats"
        )}
      </button>
    </section>
  );
}

function Stat({ icon, label, value, suffix = "", extra }: { icon: string; label: string; value: number; suffix?: string; extra?: string }) {
  return (
    <div className="stat" data-motion="container">
      <div className="stat__label">
        <span className="stat__icon">
          <Icon src={icon} size={16} />
        </span>
        {label}
      </div>
      <p className="stat__value">
        <span data-motion="count" data-value={value} data-suffix={suffix}>
          {`${value}${suffix}`}
        </span>
        {extra && <span className="stat__extra">{extra}</span>}
      </p>
    </div>
  );
}

function MiniSchedule() {
  const { events } = useApp();
  const [monday, setMonday] = useState(() => startOfWeek(parseDate(DEMO_TODAY)));
  const [selected, setSelected] = useState(DEMO_TODAY);
  const days = weekDays(monday);

  const dayEvents = useMemo(
    () => events.filter((e) => e.date === selected).sort((a, b) => a.start - b.start),
    [events, selected],
  );

  const shift = (n: number) => {
    const next = addDays(monday, n * 7);
    setMonday(next);
    setSelected(toKey(next));
  };

  return (
    <section className="panel mini-sched" aria-label="Schedule" data-motion="container">
      <div className="panel__top">
        <span className="panel__label">
          <Icon src={calendarIcon} />
          {monthLabel(parseDate(selected))}
        </span>
        <div className="mini-sched__arrows">
          <span className="mini-sched__week">Week {weekOfMonth(monday)}</span>
          <button type="button" className="open-btn" aria-label="Previous week" onClick={() => shift(-1)}>
            <Icon src={arrowLeft} size={16} />
          </button>
          <button type="button" className="open-btn" aria-label="Next week" onClick={() => shift(1)}>
            <Icon src={arrowRight} size={16} />
          </button>
        </div>
      </div>

      <div className="mini-sched__days" role="tablist" aria-label="Days">
        {days.map((d) => {
          const key = toKey(d);
          const on = key === selected;
          const has = events.some((e) => e.date === key);
          return (
            <button key={key} type="button" role="tab" aria-selected={on} className={`day-pill${on ? " day-pill--on" : ""}`} data-motion="item" onClick={() => setSelected(key)}>
              <span className="day-pill__name">{dayShort(d)}</span>
              <span className="day-pill__num">{pad2(d.getDate())}</span>
              {has && !on && <span className="day-pill__dot" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <div className="mini-sched__list">
        {dayEvents.length === 0 ? (
          <div className="empty empty--small">
            <p className="empty__title">Nothing scheduled</p>
            <Link className="empty__text link" to="/schedule">
              Plan this day in your schedule
            </Link>
          </div>
        ) : (
          dayEvents.map((e) => (
            <Link key={e.id} to="/schedule" className="mini-sched__item" data-motion="item">
              <span className="mini-sched__time">
                {formatHour(e.start, "long")} - {formatHour(e.end, "long")}
              </span>
              <span className="mini-sched__title">{e.title}</span>
            </Link>
          ))
        )}
      </div>
    </section>
  );
}

function Proficiency() {
  const [view, setView] = useState<"Frontend language" | "Backend language">("Frontend language");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, open, () => setOpen(false));
  const data = view === "Frontend language" ? frontend : backend;

  return (
    <section className="panel prof" aria-label="Proficiency" data-motion="container">
      <div className="panel__top">
        <span className="panel__label">
          <Icon src={proficiencyIcon} />
          Proficiency
        </span>
        <div className="popover-anchor" ref={ref}>
          <button type="button" className="select-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
            {view}
            <Icon src={chevronSmall} size={8} className={open ? "flip" : ""} />
          </button>
          {open && (
            <div className="popover" role="menu">
              {(["Frontend language", "Backend language"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  role="menuitemradio"
                  aria-checked={v === view}
                  className={`menu-item${v === view ? " menu-item--selected" : ""}`}
                  onClick={() => {
                    setView(v);
                    setOpen(false);
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="prof__chart">
        <div className="prof__axis" aria-hidden="true">
          {[100, 80, 60, 40, 20, 0].map((n) => (
            <span key={n}>{n}%</span>
          ))}
        </div>
        <div className="prof__plot">
          <div className="prof__lines" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <span key={n} />
            ))}
          </div>
          <div className="prof__bars">
            {data.map((s, i) => (
              <div key={i} className="prof__col">
                <div className="prof__track" tabIndex={0} aria-label={`${s.name}: ${s.value}%`}>
                  <div className="prof__fill" data-motion="bar" style={{ height: `calc(${s.value}% - 2px)` }} />
                  <span className="prof__tip">
                    {s.name} · {s.value}%
                  </span>
                </div>
                <span key={s.name} className="prof__icon-wrap" title={s.name}>
                  <Icon src={s.icon} w={s.w} h={s.h} className="prof__icon" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Learning() {
  return (
    <section className="panel learning" aria-label="Learning" data-motion="container">
      <div className="panel__top">
        <span className="panel__label">
          <Icon src={awardIcon} />
          Learning
        </span>
        <Link to="/courses" className="open-btn" aria-label="Open courses">
          <Icon src={arrowUp} size={16} className="icon-45" />
        </Link>
      </div>
      <div className="learning__list">
        {continueLearning.map((c) => (
          <Link key={c.id} to={`/courses/${c.id}`} className="learn-row" data-motion="item">
            <img className="learn-row__img" src={c.image} alt="" />
            <span className="learn-row__text">
              <span className="learn-row__title">{c.title}</span>
              <span className="learn-row__sub">Also taken by {c.takenBy} people</span>
            </span>
            <span className="learn-row__gauge">
              <Gauge done={c.done ?? 0} total={c.lessons} />
              <span className="learn-row__lessons">
                {c.done}/{c.lessons} lessons
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

const badgeClass: Record<Badge, string> = {
  Excellent: "chip--green",
  "Very good": "chip--green",
  Good: "chip--yellow",
  Fair: "chip--red",
};

function History() {
  const { showToast } = useApp();
  const [all, setAll] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const rows = all ? history : history.slice(0, 4);

  return (
    <section className="panel history" aria-label="History" data-motion="container">
      <div className="panel__top">
        <span className="panel__label">
          <Icon src={gpsIcon} />
          History
        </span>
        <button type="button" className="open-btn open-btn--pill" onClick={() => setAll(!all)}>
          {all ? "Show less" : "View All"}
          <Icon src={arrowUpSmall} size={12} className={all ? "" : "icon-45"} />
        </button>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Test Name</th>
              <th>Content</th>
              <th>Test Type</th>
              <th>Percentile</th>
              <th>Badge</th>
              <th>Date</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} data-motion="item">
                <td className="table__ellipsis">{r.name}</td>
                <td className="table__ellipsis table__content">{r.content}</td>
                <td>
                  <span className={`chip${r.type === "Exam" ? " chip--blue" : ""}`}>{r.type}</span>
                </td>
                <td>{r.percentile}%</td>
                <td>
                  <span className={`chip ${badgeClass[r.badge]}`}>
                    {(r.badge === "Excellent" || r.badge === "Very good") && <Icon src={awardGreen} size={16} />}
                    {r.badge}
                  </span>
                </td>
                <td className="table__date">{r.date}</td>
                <td className="table__action">
                  <RowMenu
                    open={menu === r.id}
                    onToggle={() => setMenu(menu === r.id ? null : r.id)}
                    onClose={() => setMenu(null)}
                    onPick={(label) => {
                      setMenu(null);
                      showToast(`${label} for "${r.name}" is not part of this demo yet`);
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function RowMenu({ open, onToggle, onClose, onPick }: { open: boolean; onToggle: () => void; onClose: () => void; onPick: (l: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, open, onClose);
  return (
    <div className="popover-anchor" ref={ref}>
      <button type="button" className="dots-btn" aria-label="Test actions" aria-expanded={open} onClick={onToggle}>
        <Icon src={menuDots} style={{ transform: "rotate(-90deg)" }} />
      </button>
      {open && (
        <div className="popover" role="menu">
          {["View result", "Retake test", "Share result"].map((l) => (
            <button key={l} type="button" role="menuitem" className="menu-item" onClick={() => onPick(l)}>
              {l}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Alerts() {
  const { showToast } = useApp();
  return (
    <section className="panel alerts" aria-label="Alerts" data-motion="container">
      <div className="panel__top">
        <span className="panel__label">
          <Icon src={bellBlue} />
          Alerts
        </span>
        <button type="button" className="open-btn" aria-label="Open alerts" onClick={() => showToast("You are all caught up")}>
          <Icon src={arrowUp} size={16} className="icon-45" />
        </button>
      </div>
      <div className="empty alerts__empty">
        <Icon src={bellDuotone} size={48} />
        <p className="empty__title">No notifications yet</p>
      </div>
    </section>
  );
}
