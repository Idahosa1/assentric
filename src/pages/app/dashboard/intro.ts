import gsap from "gsap";

// Motion tokens for the dashboard's first load. Timings follow the code-motion
// tokens; easing and scale follow Emil Kowalski's rules: ease-out for anything
// entering, never from scale(0), stagger 30 to 80ms, transform and opacity
// (plus clip-path for fills) only.
const T = {
  container: { at: 0, dur: 0.5, per: 0.06, ease: "power4.out" },
  item: { at: 0.32, dur: 0.45, per: 0.035, ease: "power3.out" },
  count: { at: 0.3, dur: 1.2, per: 0.06, ease: "expo.out" },
  bars: { at: 0.4, dur: 1.1, per: 0.05, ease: "expo.out" },
  gauge: { at: 0.5, dur: 1.1, per: 0.07, ease: "expo.out" },
  maxSpread: 0.5,
  blur: 6,
};

const spread = (n: number, per: number) => (n > 1 ? Math.min(per, T.maxSpread / (n - 1)) : 0);
const all = (root: HTMLElement, sel: string) => [...root.querySelectorAll<HTMLElement>(sel)];

/** Plays the dashboard's load-in. The markup already holds the final values. */
export function playDashboardIntro(root: HTMLElement) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tl = gsap.timeline();

  const containers = all(root, '[data-motion~="container"]');
  if (reduced) {
    // Gentler, not zero: a short fade, no movement, numbers shown as they are.
    tl.from(containers, { opacity: 0, duration: 0.25, ease: "power1.out", clearProps: "opacity" });
    return tl;
  }

  tl.from(
    containers,
    {
      opacity: 0,
      scale: 0.97,
      filter: `blur(${T.blur}px)`,
      duration: T.container.dur,
      ease: T.container.ease,
      stagger: spread(containers.length, T.container.per),
      clearProps: "opacity,transform,filter",
    },
    T.container.at,
  );

  const items = all(root, '[data-motion~="item"]');
  tl.from(
    items,
    {
      opacity: 0,
      y: 8,
      duration: T.item.dur,
      ease: T.item.ease,
      stagger: spread(items.length, T.item.per),
      clearProps: "opacity,transform",
    },
    T.item.at,
  );

  // Numbers count up inside React's own text node, ending on the exact markup value.
  all(root, '[data-motion~="count"]').forEach((el, i, list) => {
    const node = el.firstChild;
    if (!node) return;
    const final = node.nodeValue ?? "";
    const to = parseFloat(el.dataset.value ?? "0");
    const suffix = el.dataset.suffix ?? "";
    const state = { v: 0 };
    node.nodeValue = `0${suffix}`;
    tl.to(
      state,
      {
        v: to,
        duration: T.count.dur,
        ease: T.count.ease,
        onUpdate: () => (node.nodeValue = `${Math.round(state.v)}${suffix}`),
        onComplete: () => (node.nodeValue = final),
      },
      T.count.at + i * spread(list.length, T.count.per),
    );
  });

  // Bars and gauges are revealed with clip-path, so their stripes never stretch.
  const bars = all(root, '[data-motion~="bar"]');
  tl.fromTo(
    bars,
    { clipPath: "inset(100% 0 0 0 round 99px)" },
    { clipPath: "inset(0% 0 0 0 round 99px)", duration: T.bars.dur, ease: T.bars.ease, stagger: spread(bars.length, T.bars.per), clearProps: "clipPath" },
    T.bars.at,
  );

  const gauges = all(root, '[data-motion~="gauge"], .learning .gauge__fill');
  tl.fromTo(
    gauges,
    { clipPath: "inset(0 100% 0 0 round 99px)" },
    { clipPath: "inset(0 0% 0 0 round 99px)", duration: T.gauge.dur, ease: T.gauge.ease, stagger: spread(gauges.length, T.gauge.per), clearProps: "clipPath" },
    T.gauge.at,
  );

  const pops = all(root, '[data-motion~="pop"], .learning .gauge__check, .day-pill__dot');
  tl.from(pops, { opacity: 0, scale: 0.5, duration: 0.35, ease: "back.out(2)", stagger: 0.05, clearProps: "opacity,transform" }, T.gauge.at + 0.6);

  return tl;
}

/** The empty state leaves quickly, at about 60 percent of an entrance. */
export function playEmptyExit(el: HTMLElement) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return gsap.to(el, reduced ? { opacity: 0, duration: 0.15 } : { opacity: 0, scale: 0.98, filter: "blur(4px)", duration: 0.25, ease: "power2.out" });
}
