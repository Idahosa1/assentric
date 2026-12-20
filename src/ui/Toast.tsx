import { useEffect } from "react";
import { useApp } from "../state/AppState";

export function AppToast() {
  const { toast, clearToast } = useApp();
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(clearToast, 3200);
    return () => clearTimeout(t);
  }, [toast, clearToast]);
  if (!toast) return null;
  return (
    <div className="toast" role="status">
      {toast}
    </div>
  );
}
