import { useLayoutEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useOutletContext } from "react-router-dom";
import arrowLeft from "../../assets/app/arrow-left-20.svg";
import arrowRight from "../../assets/app/arrow-right-20.svg";
import arrowDown from "../../assets/app/arrow-down.svg";
import addIcon from "../../assets/app/add.svg";
import { Icon } from "../../ui/Icon";
import { Modal } from "../../ui/Modal";
import { useClickOutside } from "../../ui/useClickOutside";
import { useApp } from "../../state/AppState";
import {
  DEMO_TODAY,
  addDays,
  dayShort,
  formatHour,
  formatRange,
  monthLabel,
  pad2,
  parseDate,
  startOfWeek,
  toKey,
  weekDays,
  type CalEvent,
  type EventColor,
} from "../../data/schedule";
import type { ShellContext } from "../../app/AppShell";
import "./schedule.css";

type View = "Day" | "Week" | "Month";
// The full day is shown; the grid opens scrolled to the start of the working day.
const FIRST_HOUR = 0;
const LAST_HOUR = 24;
const OPEN_AT_HOUR = 8;
const HOUR_PX = 56;
const hours = Array.from({ length: LAST_HOUR - FIRST_HOUR }, (_, i) => FIRST_HOUR + i);
const colors: EventColor[] = ["blue", "purple", "green", "red", "yellow", "grey"];

export default function Schedule() {
  const { query } = useOutletContext<ShellContext>();
  const { events, addEvent, removeEvent, showToast } = useApp();
  const [view, setView] = useState<View>("Week");
  const [cursor, setCursor] = useState(() => parseDate(DEMO_TODAY));
  const [selected, setSelected] = useState(DEMO_TODAY);
  const [menuOpen, setMenuOpen] = useState(false);
  const [adding, setAdding] = useState<string | null>(null);
  const [viewing, setViewing] = useState<CalEvent | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  useClickOutside(menuRef, menuOpen, () => setMenuOpen(false));

  const q = query.trim().toLowerCase();
  const visible = useMemo(() => events.filter((e) => !q || e.title.toLowerCase().includes(q)), [events, q]);
  const byDay = useMemo(() => {
    const m = new Map<string, CalEvent[]>();
    for (const e of visible) m.set(e.date, [...(m.get(e.date) ?? []), e]);
    for (const list of m.values()) list.sort((a, b) => a.start - b.start);
    return m;
  }, [visible]);

  const days = view === "Day" ? [cursor] : weekDays(startOfWeek(cursor));

  // Open the day grid at 8am; earlier and later hours are a scroll away.
  useLayoutEffect(() => {
    if (view !== "Month" && scrollRef.current) scrollRef.current.scrollTop = (OPEN_AT_HOUR - FIRST_HOUR) * HOUR_PX - 8;
  }, [view]);

  const step = (dir: 1 | -1) => {
    if (view === "Month") setCursor((c) => new Date(c.getFullYear(), c.getMonth() + dir, 1));
    else setCursor((c) => addDays(c, dir * (view === "Day" ? 1 : 7)));
  };

  const shown = view === "Month" ? null : days.map(toKey);
  const noMatches = q && (shown ? shown.every((k) => !byDay.get(k)?.length) : visible.length === 0);

  return (
    <div className="page-card sched">
      <header className="sched__top">
        <div className="sched__arrows">
          <button type="button" className="round-btn" aria-label={`Previous ${view.toLowerCase()}`} onClick={() => step(-1)}>
            <Icon src={arrowLeft} />
          </button>
          <button type="button" className="round-btn" aria-label={`Next ${view.toLowerCase()}`} onClick={() => step(1)}>
            <Icon src={arrowRight} />
          </button>
          <button
            type="button"
            className="sched__today"
            onClick={() => {
              setCursor(parseDate(DEMO_TODAY));
              setSelected(DEMO_TODAY);
            }}
          >
            Today
          </button>
        </div>
        <h1 className="sched__month">{monthLabel(view === "Month" ? cursor : days[0])}</h1>
        <div className="popover-anchor" ref={menuRef}>
          <button type="button" className="sched__view" aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
            {view} <Icon src={arrowDown} size={16} className={menuOpen ? "flip" : ""} />
          </button>
          {menuOpen && (
            <div className="popover" role="menu">
              {(["Day", "Week", "Month"] as View[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  role="menuitemradio"
                  aria-checked={v === view}
                  className={`menu-item${v === view ? " menu-item--selected" : ""}`}
                  onClick={() => {
                    setView(v);
                    if (v === "Day") setCursor(parseDate(selected));
                    setMenuOpen(false);
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {noMatches && (
        <p className="sched__notice" role="status">
          Nothing in this {view.toLowerCase()} matches "{query}". Try another {view === "Month" ? "month" : "week"} or clear the search.
        </p>
      )}

      {view === "Month" ? (
        <MonthGrid
          cursor={cursor}
          byDay={byDay}
          selected={selected}
          onPick={(k) => {
            setSelected(k);
            setCursor(parseDate(k));
            setView("Day");
          }}
        />
      ) : (
        <div className={`cal${days.length > 1 ? " cal--multi" : ""}`} style={{ ["--cols" as string]: days.length }}>
          <div className="cal__days">
            <span />
            {days.map((d) => {
              const k = toKey(d);
              return (
                <button
                  key={k}
                  type="button"
                  className={`cal__day${k === selected ? " cal__day--on" : ""}`}
                  aria-pressed={k === selected}
                  onClick={() => setSelected(k)}
                >
                  <span className="cal__dow">{dayShort(d)}</span>
                  <span className="cal__date">{pad2(d.getDate())}</span>
                </button>
              );
            })}
          </div>
          <div className="cal__scroll" ref={scrollRef}>
          <div className="cal__body">
            <div className="cal__times">
              {hours.map((h) => (
                <span key={h} style={{ top: (h - FIRST_HOUR) * HOUR_PX }}>
                  {formatHour(h).toUpperCase()}
                </span>
              ))}
            </div>
            {days.map((d) => {
              const k = toKey(d);
              return (
                <div
                  key={k}
                  className="cal__col"
                  onDoubleClick={(e) => {
                    const y = e.clientY - e.currentTarget.getBoundingClientRect().top;
                    setAdding(`${k}|${Math.min(LAST_HOUR - 1, FIRST_HOUR + Math.floor(y / HOUR_PX))}`);
                  }}
                >
                  {(byDay.get(k) ?? []).map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      className={`cal-ev cal-ev--${ev.color}`}
                      style={{
                        top: (Math.max(ev.start, FIRST_HOUR) - FIRST_HOUR) * HOUR_PX + 4,
                        height: Math.max(28, (Math.min(ev.end, LAST_HOUR) - Math.max(ev.start, FIRST_HOUR)) * HOUR_PX - 8),
                      }}
                      onClick={() => setViewing(ev)}
                    >
                      <span className="cal-ev__title">{ev.title}</span>
                      <span className="cal-ev__time">{formatRange(ev)}</span>
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
          </div>
        </div>
      )}

      <button type="button" className="sched__add" aria-label="Add to your schedule" onClick={() => setAdding(`${selected}|9`)}>
        <Icon src={addIcon} size={36} />
      </button>

      {adding && (
        <AddEventModal
          initial={adding}
          onClose={() => setAdding(null)}
          onSave={(e) => {
            addEvent(e);
            setAdding(null);
            setSelected(e.date);
            setCursor(parseDate(e.date));
            showToast(`"${e.title}" added to your schedule`);
          }}
        />
      )}

      {viewing && (
        <Modal title="Event details" width={460} onClose={() => setViewing(null)}>
          <div className="ev-detail">
            <span className={`ev-detail__swatch cal-ev--${viewing.color}`} />
            <div>
              <p className="ev-detail__title">{viewing.title}</p>
              <p className="ev-detail__when">
                {parseDate(viewing.date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })},{" "}
                {formatRange(viewing)}
              </p>
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="abtn abtn--md abtn--soft" onClick={() => setViewing(null)}>
              Close
            </button>
            <button
              type="button"
              className="abtn abtn--md abtn--danger"
              onClick={() => {
                removeEvent(viewing.id);
                setViewing(null);
                showToast(`"${viewing.title}" removed`);
              }}
            >
              Delete event
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function MonthGrid({
  cursor,
  byDay,
  selected,
  onPick,
}: {
  cursor: Date;
  byDay: Map<string, CalEvent[]>;
  selected: string;
  onPick: (k: string) => void;
}) {
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const start = startOfWeek(first);
  const cells = Array.from({ length: 42 }, (_, i) => addDays(start, i));
  return (
    <div className="month">
      {weekDays(start).map((d) => (
        <span key={d.getDay()} className="month__dow">
          {dayShort(d)}
        </span>
      ))}
      {cells.map((d) => {
        const k = toKey(d);
        const list = byDay.get(k) ?? [];
        const out = d.getMonth() !== cursor.getMonth();
        return (
          <button
            key={k}
            type="button"
            className={`month__cell${out ? " month__cell--out" : ""}${k === selected ? " month__cell--on" : ""}`}
            onClick={() => onPick(k)}
            aria-label={`${d.toDateString()}, ${list.length} events`}
          >
            <span className="month__num">{d.getDate()}</span>
            {list.slice(0, 2).map((e) => (
              <span key={e.id} className={`month__ev cal-ev--${e.color}`}>
                {e.title}
              </span>
            ))}
            {list.length > 2 && <span className="month__more">+{list.length - 2} more</span>}
          </button>
        );
      })}
    </div>
  );
}

function AddEventModal({
  initial,
  onClose,
  onSave,
}: {
  initial: string;
  onClose: () => void;
  onSave: (e: Omit<CalEvent, "id">) => void;
}) {
  const [d, h] = initial.split("|");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(d);
  const [start, setStart] = useState(`${pad2(Number(h))}:00`);
  const [end, setEnd] = useState(`${pad2(Number(h) + 1)}:00`);
  const [color, setColor] = useState<EventColor>("blue");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const toNum = (t: string) => {
    const [hh, mm] = t.split(":").map(Number);
    return hh + (mm || 0) / 60;
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!title.trim()) next.title = "Give the event a name";
    if (!date) next.date = "Pick a date";
    const s = toNum(start);
    const en = toNum(end);
    if (en <= s) next.end = "End time must be after the start time";
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave({ title: title.trim(), date, start: s, end: en, color });
  };

  return (
    <Modal title="Add to schedule" width={480} onClose={onClose}>
      <form className="ev-form" onSubmit={submit} noValidate>
        <label className={`afield${errors.title ? " afield--error" : ""}`}>
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Study session with Aisha" />
          {errors.title && <span className="afield__error">{errors.title}</span>}
        </label>
        <label className={`afield${errors.date ? " afield--error" : ""}`}>
          Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          {errors.date && <span className="afield__error">{errors.date}</span>}
        </label>
        <div className="ev-form__row">
          <label className="afield">
            Starts
            <input type="time" step={900} value={start} onChange={(e) => setStart(e.target.value)} />
          </label>
          <label className={`afield${errors.end ? " afield--error" : ""}`}>
            Ends
            <input type="time" step={900} value={end} onChange={(e) => setEnd(e.target.value)} />
          </label>
        </div>
        {errors.end && <span className="afield__error ev-form__err">{errors.end}</span>}
        <fieldset className="ev-form__colors">
          <legend>Colour</legend>
          {colors.map((c) => (
            <button
              key={c}
              type="button"
              className={`swatch cal-ev--${c}${c === color ? " swatch--on" : ""}`}
              aria-label={c}
              aria-pressed={c === color}
              onClick={() => setColor(c)}
            />
          ))}
        </fieldset>
        <div className="modal-actions">
          <button type="button" className="abtn abtn--md abtn--soft" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="abtn abtn--md abtn--primary">
            Add event
          </button>
        </div>
      </form>
    </Modal>
  );
}
