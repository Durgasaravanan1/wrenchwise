import { useEffect, useState } from "react";

/* ============================================================
   ✅ Bootcamp Countdown Timer
   Bootcamp Dates:
   27th Feb 2026 → 4:00 AM IST (Start)
   28th Feb 2026 → 9:00 PM IST (End)
============================================================ */

// Bootcamp start time
const BOOTCAMP_START = new Date(
  "2026-02-27T04:00:00+05:30"
).getTime();

// Bootcamp end time
const BOOTCAMP_END = new Date(
  "2026-02-28T21:00:00+05:30"
).getTime();

/* ============================================================
   Helper Function: Calculate Time Left
============================================================ */
function getBootcampTimeLeft() {
  const now = Date.now();

  // ✅ Bootcamp is LIVE
  if (now >= BOOTCAMP_START && now <= BOOTCAMP_END) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      status: "live",
    };
  }

  // ✅ Bootcamp Ended
  if (now > BOOTCAMP_END) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      status: "ended",
    };
  }

  // ✅ Countdown before Bootcamp Starts
  const diff = BOOTCAMP_START - now;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    status: "upcoming",
  };
}

/* ============================================================
   Main Component
============================================================ */
export function BootcampCountdownTimer({ variant = "large" }) {
  const [timeLeft, setTimeLeft] = useState(getBootcampTimeLeft);

  useEffect(() => {
    const interval = setInterval(
      () => setTimeLeft(getBootcampTimeLeft()),
      1000
    );
    return () => clearInterval(interval);
  }, []);

  /* ===============================
     LIVE STATE
  =============================== */
  if (timeLeft.status === "live") {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
        </span>

        <span className="text-sm font-bold text-emerald-100">
          Bootcamp is LIVE!
        </span>
      </div>
    );
  }

  /* ===============================
     ENDED STATE
  =============================== */
  if (timeLeft.status === "ended") {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-slate-400/30 bg-white/5 px-4 py-2">
        <span className="text-sm font-bold text-slate-200">
          Bootcamp has ended.
        </span>
      </div>
    );
  }

  /* ===============================
     UPCOMING COUNTDOWN
  =============================== */
  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  /* ===============================
     COMPACT VARIANT
  =============================== */
  if (variant === "compact") {
    return (
      <div className="flex items-center gap-2">
        {units.map((unit, i) => (
          <span key={unit.label} className="flex items-center gap-1">
            <span className="font-mono text-sm font-extrabold tabular-nums text-white">
              {String(unit.value).padStart(2, "0")}
            </span>

            <span className="text-[10px] uppercase tracking-wide text-white/80">
              {unit.label}
            </span>

            {i < units.length - 1 && (
              <span className="mx-0.5 text-white/40">:</span>
            )}
          </span>
        ))}
      </div>
    );
  }

  /* ===============================
     LARGE VARIANT
  =============================== */
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4">
      {units.map((unit, i) => (
        <div key={unit.label} className="flex items-center gap-3 sm:gap-4">
          <div className="flex flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/10 bg-white/95 shadow-sm sm:h-20 sm:w-20">
              <span className="font-mono text-2xl font-extrabold tabular-nums text-gray-900 sm:text-3xl">
                {String(unit.value).padStart(2, "0")}
              </span>
            </div>

            <span className="mt-2 text-[10px] font-semibold uppercase tracking-widest text-white/80">
              {unit.label}
            </span>
          </div>

          {i < units.length - 1 && (
            <span className="mb-5 text-xl font-bold text-white/30">:</span>
          )}
        </div>
      ))}
    </div>
  );
}

/* ============================================================
   ✅ Export Alias Fix
   Now Hero section can still import CountdownTimer
============================================================ */
export { BootcampCountdownTimer as CountdownTimer };