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
import "./courses.css";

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
              {courseDescription.map((p, i) => (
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
                        {ch.lessons.map((l, j) => (
                          <li key={l}>
                            <span>{l}</span>
                            <span>{4 + ((j * 3) % 9)} min</span>
                          </li>
                        ))}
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
