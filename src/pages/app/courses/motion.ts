import gsap from "gsap";

// Same tokens as the dashboard intro: ease-out entrances from scale 0.97 with a
// soft blur, 30 to 80ms stagger, fills that settle with expo-out.
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const spread = (n: number, per: number, max = 0.5) => (n > 1 ? Math.min(per, max / (n - 1)) : 0);

/** The "Pick up from where you left off" strip: cards land, gauges fill, percentages count. */
export function playResumeStrip(root: HTMLElement) {
  const tl = gsap.timeline();
  const cards = [...root.querySelectorAll<HTMLElement>(".resume-card")];
  if (!cards.length) return tl;
  if (reduced()) return tl.from(cards, { opacity: 0, duration: 0.25, clearProps: "opacity" });

  tl.from(cards, {
    opacity: 0,
    scale: 0.97,
    filter: "blur(6px)",
    duration: 0.5,
    ease: "power4.out",
    stagger: spread(cards.length, 0.06),
    clearProps: "opacity,transform,filter",
  });

  const fills = cards.map((c) => c.querySelector<HTMLElement>(".gauge__fill")).filter(Boolean) as HTMLElement[];
  tl.fromTo(
    fills,
    { clipPath: "inset(0 100% 0 0 round 99px)" },
    { clipPath: "inset(0 0% 0 0 round 99px)", duration: 1.1, ease: "expo.out", stagger: spread(fills.length, 0.07), clearProps: "clipPath" },
    0.3,
  );

  cards.forEach((c, i) => {
    const el = c.querySelector<HTMLElement>('[data-motion="count"]');
    const node = el?.firstChild;
    if (!el || !node) return;
    const final = node.nodeValue ?? "";
    const to = parseFloat(el.dataset.value ?? "0");
    const state = { v: 0 };
    node.nodeValue = "0";
    tl.to(state, { v: to, duration: 1.1, ease: "expo.out", onUpdate: () => (node.nodeValue = String(Math.round(state.v))), onComplete: () => (node.nodeValue = final) }, 0.3 + i * spread(cards.length, 0.07));
  });

  const checks = cards.map((c) => c.querySelector(".gauge__check")).filter(Boolean);
  tl.from(checks, { opacity: 0, scale: 0.5, duration: 0.35, ease: "back.out(2)", clearProps: "opacity,transform" }, 1);
  return tl;
}

/**
 * Course cards rise in as they scroll into view, once each. Cards already on
 * screen go first, in a short stagger; the rest wait until they are reached.
 */
export function revealOnScroll(root: HTMLElement, selector: string) {
  const cards = [...root.querySelectorAll<HTMLElement>(selector)];
  if (!cards.length || reduced() || !("IntersectionObserver" in window)) return () => {};

  gsap.set(cards, { opacity: 0, y: 12, filter: "blur(6px)" });
  const io = new IntersectionObserver(
    (entries) => {
      const batch = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
      if (!batch.length) return;
      batch.forEach((el) => io.unobserve(el));
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.5,
        ease: "power3.out",
        stagger: spread(batch.length, 0.05, 0.4),
        delay: 0.15,
        clearProps: "opacity,transform,filter",
      });
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  cards.forEach((c) => io.observe(c));
  return () => {
    io.disconnect();
    gsap.set(cards, { clearProps: "opacity,transform,filter" });
  };
}
