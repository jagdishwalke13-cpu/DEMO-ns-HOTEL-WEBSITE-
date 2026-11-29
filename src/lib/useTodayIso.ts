"use client";

import { useEffect, useState } from "react";

export function useTodayIso(): string | undefined {
  const [todayIso, setTodayIso] = useState<string | undefined>(undefined);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setTodayIso(new Date().toISOString().split("T")[0]);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  return todayIso;
}
