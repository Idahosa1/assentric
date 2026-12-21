import { useSyncExternalStore } from "react";

/** Phone layouts switch at the same width as the CSS breakpoint in shell.css. */
export const PHONE_QUERY = "(max-width: 760px)";

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
