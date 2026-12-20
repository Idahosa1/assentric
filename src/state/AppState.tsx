import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { seedEvents, type CalEvent } from "../data/schedule";

// Everything lives in memory only. Refreshing the page resets the demo.

export type User = { name: string; email: string };

const DEFAULT_USER: User = { name: "Kingsley Iyamu", email: "Idahosaiyamu@gmail.com" };

type AppState = {
  user: User;
  setUser: (u: User) => void;
  signOut: () => void;
  events: CalEvent[];
  addEvent: (e: Omit<CalEvent, "id">) => void;
  removeEvent: (id: string) => void;
  joinedGroup: number | null;
  joinGroup: (id: number) => void;
  leaveGroup: () => void;
  enrolled: Set<string>;
  toggleEnroll: (id: string) => boolean;
  /** The dashboard starts empty; "Load demo stats" fills it. */
  statsLoaded: boolean;
  /** True from the moment stats load until the dashboard has played its intro. */
  statsIntro: boolean;
  /** Bumped on each replay so the dashboard remounts and plays again. */
  statsRun: number;
  loadStats: () => void;
  replayStats: () => void;
  clearStats: () => void;
  endStatsIntro: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
  clearToast: () => void;
};

const DEMO_KEY = "assentric-demo-stats";
function readDemoFlag() {
  try {
    return sessionStorage.getItem(DEMO_KEY) === "1";
  } catch {
    return false;
  }
}
function writeDemoFlag(on: boolean) {
  try {
    if (on) sessionStorage.setItem(DEMO_KEY, "1");
    else sessionStorage.removeItem(DEMO_KEY);
  } catch {
    /* storage can be blocked; the demo still works without it */
  }
}

const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(DEFAULT_USER);
  const [events, setEvents] = useState<CalEvent[]>(seedEvents);
  const [joinedGroup, setJoinedGroup] = useState<number | null>(null);
  const [enrolled, setEnrolled] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<string | null>(null);
  // Demo convenience: remember for this browser tab that stats were loaded, so a
  // page refresh replays the dashboard animation instead of going back to empty.
  const [statsLoaded, setStatsLoaded] = useState(() => readDemoFlag());
  const [statsIntro, setStatsIntro] = useState(() => readDemoFlag());
  const [statsRun, setStatsRun] = useState(0);

  const addEvent = useCallback((e: Omit<CalEvent, "id">) => {
    setEvents((prev) => [...prev, { ...e, id: `u${Date.now()}` }]);
  }, []);
  const removeEvent = useCallback((id: string) => setEvents((prev) => prev.filter((e) => e.id !== id)), []);

  const toggleEnroll = useCallback(
    (id: string) => {
      const next = new Set(enrolled);
      const now = !next.has(id);
      if (now) next.add(id);
      else next.delete(id);
      setEnrolled(next);
      return now;
    },
    [enrolled],
  );

  const value = useMemo<AppState>(
    () => ({
      user,
      setUser,
      signOut: () => {
        setUser(DEFAULT_USER);
        setStatsLoaded(false);
        writeDemoFlag(false);
      },
      events,
      addEvent,
      removeEvent,
      joinedGroup,
      joinGroup: setJoinedGroup,
      leaveGroup: () => setJoinedGroup(null),
      enrolled,
      toggleEnroll,
      statsLoaded,
      statsIntro,
      statsRun,
      loadStats: () => {
        setStatsLoaded(true);
        setStatsIntro(true);
        writeDemoFlag(true);
      },
      replayStats: () => {
        setStatsRun((n) => n + 1);
        setStatsIntro(true);
      },
      clearStats: () => {
        setStatsLoaded(false);
        setStatsIntro(false);
        writeDemoFlag(false);
      },
      endStatsIntro: () => setStatsIntro(false),
      toast,
      showToast: setToast,
      clearToast: () => setToast(null),
    }),
    [user, events, addEvent, removeEvent, joinedGroup, enrolled, toggleEnroll, toast, statsLoaded, statsIntro, statsRun],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be used inside AppStateProvider");
  return v;
}

export const firstNameOf = (name: string) => name.trim().split(/\s+/)[0] || "there";
