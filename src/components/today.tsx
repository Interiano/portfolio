"use client";
import { useEffect, useState } from "react";
// Day 1 = February 17, 2026, counted in Pacific time.
export function Today() {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()).split("-").map(Number);
    setN(Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 1, 17)) / 864e5) + 1);
  }, []);
  return <>{n ?? 313}</>;
}
