"use client";

import { useEffect, useState } from "react";

/**
 * Live local time in Dhaka. Renders a placeholder on the server / during
 * hydration so the static export stays deterministic.
 */
export default function LocalClock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());

    // Deferred to the next frame so we never set state during the effect body.
    const raf = window.requestAnimationFrame(() => setTime(format()));
    const id = window.setInterval(() => setTime(format()), 30_000);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {time ?? "--:--"}
    </span>
  );
}
