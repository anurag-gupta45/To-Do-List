import { useEffect } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";

export type Accent = "grape" | "emerald" | "sky" | "rose" | "amber";

export function useAccent() {
  const [accent, setAccent] = useLocalStorage<Accent>("taskflow.accent", "grape");

  useEffect(() => {
    const root = document.documentElement;
    const classes: Accent[] = ["grape", "emerald", "sky", "rose", "amber"];
    classes.forEach((c) => root.classList.remove(`accent-${c}`));
    root.classList.add(`accent-${accent}`);
  }, [accent]);

  return { accent, setAccent } as const;
}
