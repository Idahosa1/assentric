export function Gauge({ done, total }: { done: number; total: number }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  const state = pct >= 100 ? "complete" : pct === 0 ? "empty" : "progress";
  return (
    <div className={`gauge gauge--${state}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${pct}% complete`}>
      {pct > 0 && <div className="gauge__fill" style={{ width: `calc(${pct}% - 2px)` }} />}
      {state === "complete" && (
        <svg className="gauge__check" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <circle cx="6" cy="6" r="5.5" fill="#fff" stroke="#77c87a" />
          <path d="M3.6 6.2l1.6 1.6 3.2-3.4" fill="none" stroke="#77c87a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}
