import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import arrowLeft from "../../assets/app/arrow-left.svg";
import dUsers from "../../assets/app/d-users.svg";
import dAward from "../../assets/app/d-award.svg";
import dBook from "../../assets/app/d-book.svg";
import dTimer from "../../assets/app/d-timer.svg";
import dVolume from "../../assets/app/d-volume.svg";
import dCc from "../../assets/app/d-cc.svg";
import arrowDownGrey from "../../assets/app/arrow-down-grey.svg";
import arrowDownToc from "../../assets/app/arrow-down-toc.svg";
import docIcon from "../../assets/app/doc.svg";
import playIcon from "../../assets/app/play.svg";
import { Icon } from "../../ui/Icon";
import { useApp } from "../../state/AppState";
import { courseDescription, findCourse, naira } from "../../data/courses";
import { descriptions } from "../../data/descriptions";
import "./courses.css";

// Different crops of the course image give each lesson its own thumbnail.
const crops = ["50% 45%", "10% 15%", "90% 80%", "15% 85%", "85% 15%", "50% 95%", "0% 50%", "100% 45%"];

const resources = [
  { name: "Course workbook.pdf", size: "12.5MB" },
  { name: "Exercise files.zip", size: "35MB" },
  { name: "Lecture recordings.zip", size: "132MB" },
];

export default function CourseDetails() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { enrolled, toggleEnroll, showToast } = useApp();
  const course = findCourse(id);
  const [open, setOpen] = useState<Set<number>>(new Set([0]));

  if (!course) {
    return (
      <div className="page-card">
        <div className="empty">
          <p className="empty__title">We could not find that course</p>
          <p className="empty__text">It may have been removed, or the link is wrong.</p>
          <Link to="/courses" className="abtn abtn--primary abtn--sm" style={{ marginTop: 16 }}>
            Browse courses
          </Link>
        </div>
      </div>
    );
  }

  const on = enrolled.has(course.id) || course.done !== undefined;
  const started = course.done !== undefined;
  const allOpen = open.size === course.chapters.length;
  const off = Math.round((1 - course.price / course.oldPrice) * 100);

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Course link copied");
    } catch {
      showToast("Could not copy the link. Copy it from the address bar instead.");
    }
  };

  return (
    <div>
      <button type="button" className="back-btn" onClick={() => (window.history.length > 1 ? navigate(-1) : navigate("/courses"))}>
        <Icon src={arrowLeft} size={16} /> Back
      </button>

      <div className="detail">
        <article className="detail__main">
          <img className="detail__img" src={course.image} alt="" />
          <div>
            <h1 className="detail__title">{course.title}</h1>
            <div className="detail__desc">
              <h2 className="detail__desc-title">Description</h2>
              {(descriptions[course.id] ?? courseDescription).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <section aria-label="Table of content">
            <div className="section-head">
              <span className="section-head__label">TABLE OF CONTENT</span>
              <button
                type="button"
                className="soft-btn"
                onClick={() => setOpen(allOpen ? new Set() : new Set(course.chapters.map((_, i) => i)))}
              >
                {allOpen ? "Collapse all" : "Expand all"}
                <Icon src={arrowDownGrey} size={16} style={{ transform: allOpen ? "rotate(180deg)" : undefined }} />
              </button>
            </div>
            <div className="toc">
              {course.chapters.map((ch, i) => {
                const isOpen = open.has(i);
                return (
                  <div key={ch.title} className={`toc__item${isOpen ? " toc__item--open" : ""}`}>
                    <button type="button" className="toc__head" aria-expanded={isOpen} onClick={() => toggle(i)}>
                      <span className="toc__name">
                        <Icon src={playIcon} />
                        {ch.title}
                      </span>
                      <span className="toc__right">
                        <span className="chip chip--blue">{ch.lessons.length} lessons</span>
                        <Icon src={arrowDownToc} className="toc__arrow" />
                      </span>
                    </button>
                    {isOpen && (
                      <ul className="toc__lessons">
                        {ch.lessons.map((l, j) => {
                          const n = course.chapters.slice(0, i).reduce((t, c) => t + c.lessons.length, 0) + j;
                          const done = n < (course.done ?? 0);
                          const mins = 4 + ((n * 5) % 11);
                          return (
                            <li key={l}>
                              <button type="button" className="lesson" onClick={() => showToast(`Lesson videos are not part of this demo yet`)}>
                                <span className="lesson__thumb">
                                  <img src={course.image} alt="" style={{ transformOrigin: crops[n % crops.length], transform: `scale(${1.7 + (n % 3) * 0.35})` }} />
                                  <span className="lesson__play" aria-hidden="true">
                                    <svg width="10" height="10" viewBox="0 0 10 10">
                                      <path d="M2.5 1.6v6.8L8.4 5z" fill="currentColor" />
                                    </svg>
                                  </span>
                                  <span className="lesson__time">{mins}:{String((n * 17) % 60).padStart(2, "0")}</span>
                                </span>
                                <span className="lesson__text">
                                  <span className="lesson__title">{l}</span>
                                  <span className="lesson__meta">
                                    Lesson {n + 1} · {mins} min video
                                  </span>
                                </span>
                                {done ? (
                                  <span className="lesson__status lesson__status--done">
                                    <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true">
                                      <circle cx="6" cy="6" r="5.5" fill="#eeffef" stroke="#77c87a" />
                                      <path d="M3.6 6.2l1.6 1.6 3.2-3.4" fill="none" stroke="#77c87a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    Completed
                                  </span>
                                ) : (
                                  <span className="lesson__status">{n === (course.done ?? -1) ? "Up next" : ""}</span>
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </article>

        <aside className="detail__side">
          <div className="price-box">
            <div>
              <div className="price">
                <span className="price__now">
                  <small>NGN</small> {naira(course.price)}
                </span>
                <span className="price__old">
                  <span className="price__strike">NGN {naira(course.oldPrice)}</span>
                  <span className="price__off">{off}% OFF</span>
                </span>
              </div>
              <div className="deets">
                <Deet icon={dUsers} label="Participants" value={`Also taken by ${course.takenBy} persons`} />
                <Deet icon={dAward} label="Certificate" value="Available upon completion" />
                <Deet icon={dBook} label="No. of Lessons" value={String(course.lessons)} />
                <Deet icon={dTimer} label="Duration" value={course.duration} />
                <Deet icon={dVolume} label="Language" value="English" />
                <Deet icon={dCc} w={17.6667} h={16} label="Subtitle" value="English, Spanish, Pidgin" />
              </div>
            </div>
            <div className="price-box__ctas">
              <button
                type="button"
                className={`abtn abtn--md ${on ? "abtn--done" : "abtn--primary"}`}
                onClick={() => {
                  if (started) return navigate("/courses");
                  const now = toggleEnroll(course.id);
                  showToast(now ? `You are enrolled in "${course.title}"` : "Enrollment cancelled");
                }}
              >
                {started ? "Continue learning" : on ? "Enrolled ✓" : "Enroll now"}
              </button>
              <button type="button" className="abtn abtn--md abtn--soft" onClick={share}>
                Share course
              </button>
            </div>
          </div>

          <div className="res-box">
            <div className="section-head">
              <span className="section-head__label">
                RESOURCES <span className="chip">{resources.length}</span>
              </span>
              <button type="button" className="soft-btn" onClick={() => showToast("Downloads are not available in the demo")}>
                Download all
              </button>
            </div>
            <div className="docs">
              {resources.map((r) => (
                <div key={r.name} className="doc">
                  <span className="doc__info">
                    <Icon src={docIcon} w={37} h={45} />
                    <span>
                      <span className="doc__name">{r.name}</span>
                      <br />
                      <span className="doc__size">{r.size}</span>
                    </span>
                  </span>
                  <button
                    type="button"
                    className="doc__dl"
                    aria-label={`Download ${r.name}`}
                    onClick={() => showToast(`"${r.name}" is not available in the demo`)}
                  >
                    <Icon src={arrowDownGrey} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Deet({ icon, label, value, w, h }: { icon: string; label: string; value: string; w?: number; h?: number }) {
  return (
    <div className="deet">
      <Icon src={icon} w={w} h={h} />
      <b>{label}:</b> {value}
    </div>
  );
}
