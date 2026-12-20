import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { playResumeStrip, revealOnScroll } from "./courses/motion";
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import arrowRight from "../../assets/app/arrow-right.svg";
import infoCircle from "../../assets/app/info-circle.svg";
import { Icon } from "../../ui/Icon";
import { Gauge } from "../../ui/Gauge";
import { useApp } from "../../state/AppState";
import { availableCourses, continueLearning, type Course } from "../../data/courses";
import type { ShellContext } from "../../app/AppShell";
import "./courses.css";

const matches = (c: Course, q: string) => c.title.toLowerCase().includes(q.trim().toLowerCase());

export default function Courses() {
  const { query } = useOutletContext<ShellContext>();
  const scroller = useRef<HTMLDivElement>(null);
  const learning = continueLearning.filter((c) => matches(c, query));
  const available = availableCourses.filter((c) => matches(c, query));
  const nothing = learning.length === 0 && available.length === 0;

  // Motion plays once per visit to the page, not on every search keystroke.
  const pageRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const tl = playResumeStrip(root);
    const stop = revealOnScroll(root, ".course-card");
    return () => {
      tl.progress(1);
      stop();
    };
  }, []);

  // Each arrow, with its fade, appears only when there is more to see on its side.
  const [edges, setEdges] = useState({ left: false, right: false });
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const check = () => {
      const max = el.scrollWidth - el.clientWidth;
      setEdges({ left: el.scrollLeft > 2, right: max > 2 && el.scrollLeft < max - 2 });
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    el.addEventListener("scroll", check, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", check);
    };
  }, [learning.length]);

  const scrollByCard = (dir: 1 | -1) => scroller.current?.scrollBy({ left: dir * 322, behavior: "smooth" });

  return (
    <div className="page-card courses" ref={pageRef}>
      {nothing ? (
        <div className="empty">
          <p className="empty__title">No courses match "{query}"</p>
          <p className="empty__text">Check the spelling or try a shorter word, such as "HTML" or "Swift".</p>
        </div>
      ) : (
        <>
          {learning.length > 0 && (
            <section aria-label="Continue learning">
              <h2 className="courses__heading">
                Pick up from where you left off <span className="chip">{learning.length}</span>
              </h2>
              <div className="courses__strip">
                <div className="courses__scroller" ref={scroller}>
                  {learning.map((c) => (
                    <Link key={c.id} to={`/courses/${c.id}`} className="resume-card">
                      <span className="resume-card__head">
                        <img className="resume-card__img" src={c.image} alt="" />
                        <span className="resume-card__text">
                          <span className="resume-card__title">{c.title}</span>
                          <span className="resume-card__sub">Also taken by {c.takenBy} people</span>
                        </span>
                      </span>
                      <span className="resume-card__progress">
                        <Gauge done={c.done ?? 0} total={c.lessons} />
                        <span className="resume-card__meta">
                          <span>
                            <span data-motion="count" data-value={Math.round(((c.done ?? 0) / c.lessons) * 100)}>
                              {String(Math.round(((c.done ?? 0) / c.lessons) * 100))}
                            </span>
                            % complete
                          </span>
                          <span>
                            {c.done}/{c.lessons} lessons
                          </span>
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className={`courses__fade courses__fade--left${edges.left ? " is-on" : ""}`} aria-hidden={!edges.left}>
                  <button type="button" className="open-btn courses__next" aria-label="Previous courses" tabIndex={edges.left ? 0 : -1} onClick={() => scrollByCard(-1)}>
                    <Icon src={arrowRight} size={16} style={{ transform: "scaleX(-1)" }} />
                  </button>
                </div>
                <div className={`courses__fade courses__fade--right${edges.right ? " is-on" : ""}`} aria-hidden={!edges.right}>
                  <button type="button" className="open-btn courses__next" aria-label="More courses" tabIndex={edges.right ? 0 : -1} onClick={() => scrollByCard(1)}>
                    <Icon src={arrowRight} size={16} />
                  </button>
                </div>
              </div>
            </section>
          )}

          {available.length > 0 && (
            <section aria-label="Available courses" className="courses__available">
              <h2 className="page-title">Available Courses</h2>
              <p className="page-sub">Pick a course, learn and improve your skills</p>
              <div className="course-grid">
                {available.map((c) => (
                  <CourseCard key={c.id} course={c} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

function CourseCard({ course }: { course: Course }) {
  const { enrolled, toggleEnroll, showToast } = useApp();
  const navigate = useNavigate();
  const on = enrolled.has(course.id);
  return (
    <article className="course-card">
      <Link to={`/courses/${course.id}`} className="course-card__link">
        <img className="course-card__img" src={course.image} alt="" />
        <span className="course-card__sub">Also taken by {course.takenBy} people</span>
        <span className="course-card__title">{course.title}</span>
      </Link>
      <div className="course-card__ctas">
        <button
          type="button"
          className={`abtn abtn--sm ${on ? "abtn--done" : "abtn--primary"}`}
          onClick={() => {
            const now = toggleEnroll(course.id);
            showToast(now ? `You are enrolled in "${course.title}"` : "Enrollment cancelled");
          }}
        >
          {on ? "Enrolled ✓" : "Enroll for course"}
        </button>
        <button type="button" className="square-btn" aria-label={`About ${course.title}`} onClick={() => navigate(`/courses/${course.id}`)}>
          <Icon src={infoCircle} size={17.0333} />
        </button>
      </div>
    </article>
  );
}
