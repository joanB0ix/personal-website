"use client";

import { useEffect, useState } from "react";
import { cn, formatTimeInZone } from "@/lib/format";

export interface MadridClockProps {
  location: string;
  timeZone: string;
  className?: string;
}

/** Displays static location on initial render, then hydrates live local time in the target timezone. */
export function MadridClock({ location, timeZone, className }: MadridClockProps) {
  const [formattedTime, setFormattedTime] = useState<string | null>(null);

  useEffect(() => {
    const updateClock = () => {
      setFormattedTime(formatTimeInZone(new Date(), timeZone));
    };
    updateClock();
    const intervalId = setInterval(updateClock, 30_000);
    return () => clearInterval(intervalId);
  }, [timeZone]);

  return (
    <span
      className={cn(
        "font-mono text-[11px] tabular-nums text-fg-subtle",
        className
      )}
    >
      {formattedTime ? `${location} · ${formattedTime}` : location}
    </span>
  );
}
