"use client";

import { useEffect, useState } from "react";

type AnimationsMode = "on" | "off";

const STORAGE_KEY = "simhair-animations";

export function AnimationToggle() {
  const [mode, setMode] = useState<AnimationsMode>("on");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as AnimationsMode | null;
    const current = saved ?? "on";

    setMode(current);
    document.documentElement.setAttribute("data-animations", current);
  }, []);

  function toggleAnimations() {
    const next: AnimationsMode = mode === "on" ? "off" : "on";
    setMode(next);
    document.documentElement.setAttribute("data-animations", next);
    localStorage.setItem(STORAGE_KEY, next);
  }

  return (
    <button
      onClick={toggleAnimations}
      className="h-11 min-w-11 rounded-xl border border-[var(--border)] px-3 text-sm font-semibold"
      type="button"
      aria-label="Activer ou désactiver les animations"
    >
      {mode === "on" ? "Animations ON" : "Animations OFF"}
    </button>
  );
}
