// import { useEffect, useState } from "react";

// // ✅ Bootcamp date — 6th March 2026, 5:00 PM IST
// const BOOTCAMP_DATE = new Date("2026-03-06T17:00:00+05:30").getTime();

// function getTimeLeft() {
//   const now = Date.now();
//   const diff = BOOTCAMP_DATE - now;

//   if (diff <= 0) {
//     return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
//   }

//   // ✅ Use Math.floor to prevent rounding errors
//   return {
//     days: Math.floor(diff / (1000 * 60 * 60 * 24)),
//     hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
//     minutes: Math.floor((diff / (1000 * 60)) % 60),
//     seconds: Math.floor((diff / 1000) % 60),
//     expired: false,
//   };
// }

// export function WebinarCountdownTimer({ variant = "large" }) {
//   const [timeLeft, setTimeLeft] = useState(getTimeLeft);

//   useEffect(() => {
//     const interval = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
//     return () => clearInterval(interval);
//   }, []);

//   if (timeLeft.expired) {
//     return (
//       <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-2">
//         <span className="relative flex h-2.5 w-2.5">
//           <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
//           <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
//         </span>
//         <span className="text-sm font-bold text-emerald-100">
//           Bootcamp is LIVE!
//         </span>
//       </div>
//     );
//   }

//   const units = [
//     { label: "Days", value: timeLeft.days },
//     { label: "Hours", value: timeLeft.hours },
//     { label: "Mins", value: timeLeft.minutes },
//     { label: "Secs", value: timeLeft.seconds },
//   ];

//   // ✅ Compact variant (used in FloatingCTA)
//   if (variant === "compact") {
//     return (
//       <div className="flex items-center gap-2">
//         {units.map((unit, i) => (
//           <span key={unit.label} className="flex items-center gap-1">
//             <span className="font-mono text-sm font-extrabold tabular-nums text-white">
//               {String(unit.value).padStart(2, "0")}
//             </span>
//             <span className="text-[10px] uppercase tracking-wide text-white/80">
//               {unit.label}
//             </span>
//             {i < units.length - 1 && (
//               <span className="mx-0.5 text-white/40">:</span>
//             )}
//           </span>
//         ))}
//       </div>
//     );
//   }

//   // ✅ Large variant (main page)
//   return (
//     <div className="flex items-center justify-center gap-3 sm:gap-4">
//       {units.map((unit, i) => (
//         <div key={unit.label} className="flex items-center gap-3 sm:gap-4">
//           <div className="flex flex-col items-center">
//             <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/10 bg-white/95 shadow-sm sm:h-20 sm:w-20">
//               <span className="font-mono text-2xl font-extrabold tabular-nums text-gray-900 sm:text-3xl">
//                 {String(unit.value).padStart(2, "0")}
//               </span>
//             </div>
//             <span className="mt-2 text-[10px] font-semibold uppercase tracking-widest text-white/80">
//               {unit.label}
//             </span>
//           </div>

//           {i < units.length - 1 && (
//             <span className="mb-5 text-xl font-bold text-white/30">:</span>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }
import { useEffect, useState } from "react";

// ✅ Updated Webinar date — 11th March 2026, 5:00 PM IST
const WEBINAR_DATE = new Date("2026-03-11T17:00:00+05:30").getTime();

function getTimeLeft() {
  const now = Date.now();
  const diff = WEBINAR_DATE - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: false,
  };
}

export function CountdownTimer({ variant = "large" }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const interval = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (timeLeft.expired) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
        </span>
        <span className="text-sm font-bold text-emerald-100">
          Webinar is LIVE!
        </span>
      </div>
    );
  }

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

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

// ✅ Backward compatibility
export const WebinarCountdownTimer = CountdownTimer;