// // BootcampHero.jsx
// // ✅ Removed the "Ready to Stop Fighting With Your Energy Equation?" section completely
// // ✅ Only Hero + Modal popup with your separate <Form />
// // ✅ Same modal behavior (centered, backdrop click close, ESC close, body scroll lock)

// import React, { useEffect, useMemo, useState } from "react";
// import Form from "./Form"; // <-- adjust path

// export default function BootcampHero() {
//   const target = useMemo(() => new Date("2026-02-27T10:00:00"), []);
//   const [timeLeft, setTimeLeft] = useState(() => diffParts(target));
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     const id = setInterval(() => setTimeLeft(diffParts(target)), 250);
//     return () => clearInterval(id);
//   }, [target]);

//   // modal: lock scroll + ESC close
//   useEffect(() => {
//     if (!open) return;

//     const onKey = (e) => {
//       if (e.key === "Escape") setOpen(false);
//     };

//     window.addEventListener("keydown", onKey);
//     document.body.style.overflow = "hidden";

//     return () => {
//       window.removeEventListener("keydown", onKey);
//       document.body.style.overflow = "";
//     };
//   }, [open]);

//   return (
//     <>
//       <section className="w-full bg-[#f3fbf8]">
//         {/* Top announcement bar */}
//         <div className="bg-[#0b8f73] text-white">
//           {/* <div className="flex items-center justify-center gap-2 py-3 text-center text-sm font-medium">
//             <LightningIcon className="h-4 w-4" />
//             <span>Only 24 seats remaining • Early bird bonus: Templates included</span>
//           </div> */}
//         </div>

//         {/* Main container */}
//         <div className="mx-auto max-w-[1240px] px-6 py-10 sm:py-14 lg:px-0">
//           <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
//             {/* Left content */}
//             <div className="pt-2">
//               <span className="inline-flex items-center rounded-full border border-[#10b981]/60 bg-[#e9fbf5] px-5 py-2 text-sm font-semibold text-[#0b8f73]">
//                 Live Webinar • Feb 27, 2026
//               </span>

//               <h1 className="mt-8 text-[56px] font-extrabold leading-[1.02] tracking-tight text-slate-900 sm:text-[72px]">
//                 Master Thermal <br />
//                 <span className="text-[#0b8f73]">CFD</span> in 90 Minutes
//               </h1>

//               <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
//                 From heat injection to complex conjugate heat transfer. Stop debugging OpenFOAM.
//                 Start understanding it. Live hands-on with a real engineer.
//               </p>

//               <ul className="mt-8 space-y-5 text-base text-slate-700">
//                 <li className="flex items-start gap-3">
//                   <CheckIcon className="mt-0.5 h-6 w-6 text-[#0b8f73]" />
//                   <span>Live terminal walkthrough of real OpenFOAM 2506 setup</span>
//                 </li>
//                 <li className="flex items-start gap-3">
//                   <CheckIcon className="mt-0.5 h-6 w-6 text-[#0b8f73]" />
//                   <span>30 minutes of direct Q&amp;A for your specific use cases</span>
//                 </li>
//                 <li className="flex items-start gap-3">
//                   <CheckIcon className="mt-0.5 h-6 w-6 text-[#0b8f73]" />
//                   <span>Downloadable case files &amp; configuration templates</span>
//                 </li>
//               </ul>

//               {/* Registered card */}
              
//             </div>

//             {/* Right card */}
//             <div className="lg:pt-10">
//               <div className="rounded-[28px] border-2 border-[#10b981]/35 bg-white px-6 py-7 shadow-[0_18px_60px_rgba(2,44,34,0.10)] sm:px-10 sm:py-10">
//                 <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
//                   Secure Your Spot
//                 </h2>
//                 <p className="mt-2 text-base text-slate-600">Free registration • 90 minutes live</p>

//                 {/* Countdown */}
//                 <div className="mt-8 rounded-2xl border border-[#10b981]/35 bg-[#e9fbf5] px-6 py-7">
//                   <div className="grid grid-cols-3 gap-4 text-center">
//                     <CountdownCell value={pad2(timeLeft.hours)} label="Hours" />
//                     <CountdownCell value={pad2(timeLeft.minutes)} label="Minutes" />
//                     <CountdownCell value={pad2(timeLeft.seconds)} label="Seconds" />
//                   </div>
//                 </div>

//                 {/* Email */}
                

//                 {/* CTA -> opens popup */}
//                 <button
//                   type="button"
//                   onClick={() => setOpen(true)}
//                   className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-[#0b8f73] px-6 py-4 text-base font-bold text-white shadow-[0_10px_25px_rgba(11,143,115,0.30)] transition hover:brightness-110 focus:outline-none focus:ring-4 focus:ring-[#10b981]/35"
//                 >
//                   Register Free
//                   <ArrowRightIcon className="h-5 w-5" />
//                 </button>

//                 <p className="mt-4 text-center text-sm text-slate-500">
//                   We&apos;ll send the Zoom link 24 hours before the webinar. No spam, ever.
//                 </p>

//                 {/* Seats left alert */}
                
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Popup -> uses your existing Form component */}
//       <Modal open={open} onClose={() => setOpen(false)} title="Register Now">
//         <Form />
//       </Modal>
//     </>
//   );
// }

// /* ----------------------------- Modal ----------------------------- */

// function Modal({ open, onClose, title, children }) {
//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-[999]">
//       {/* Backdrop */}
//       <div className="absolute inset-0 bg-black/40" onClick={onClose} />

//       {/* Centering */}
//       <div className="relative flex min-h-full items-center justify-center p-4">
//         <div
//           role="dialog"
//           aria-modal="true"
//           onClick={(e) => e.stopPropagation()}
//           className="w-full max-w-[520px] rounded-2xl border border-[#10b981]/25 bg-white shadow-[0_30px_80px_rgba(2,44,34,0.25)]"
//         >
//           <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
//             <div className="text-[16px] font-semibold text-slate-900">{title}</div>
//             <button
//               type="button"
//               onClick={onClose}
//               className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100"
//               aria-label="Close"
//             >
//               ✕
//             </button>
//           </div>

//           <div className="px-5 py-5">{children}</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ----------------------------- helpers/ui ----------------------------- */

// function CountdownCell({ value, label }) {
//   return (
//     <div>
//       <div className="text-4xl font-extrabold tracking-tight text-[#0b8f73]">{value}</div>
//       <div className="mt-1 text-sm font-medium text-[#0b8f73]">{label}</div>
//     </div>
//   );
// }

// function AvatarDot() {
//   return (
//     <div className="h-12 w-12 rounded-full bg-[#0ad3a5] shadow-[0_8px_18px_rgba(10,211,165,0.22)]" />
//   );
// }

// function pad2(n) {
//   const v = Math.max(0, Number.isFinite(n) ? n : 0);
//   return String(v).padStart(2, "0");
// }

// function diffParts(targetDate) {
//   const now = new Date();
//   const diff = Math.max(0, targetDate.getTime() - now.getTime());
//   const totalSeconds = Math.floor(diff / 1000);
//   const hours = Math.floor(totalSeconds / 3600);
//   const minutes = Math.floor((totalSeconds % 3600) / 60);
//   const seconds = totalSeconds % 60;
//   return { hours, minutes, seconds };
// }

// /* ----------------------------- icons (svg) ---------------------------- */

// function LightningIcon({ className = "" }) {
//   return (
//     <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
//       <path
//         d="M13 2 3 14h8l-1 8 11-14h-8l0-6Z"
//         stroke="currentColor"
//         strokeWidth="2"
//         strokeLinejoin="round"
//       />
//     </svg>
//   );
// }

// function CheckIcon({ className = "" }) {
//   return (
//     <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
//       <path
//         d="M20 6 9 17l-5-5"
//         stroke="currentColor"
//         strokeWidth="2.5"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//     </svg>
//   );
// }

// function UsersIcon({ className = "" }) {
//   return (
//     <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
//       <path
//         d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
//         stroke="currentColor"
//         strokeWidth="2"
//         strokeLinecap="round"
//       />
//       <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" stroke="currentColor" strokeWidth="2" />
//       <path
//         d="M22 21v-2a4 4 0 0 0-3-3.87"
//         stroke="currentColor"
//         strokeWidth="2"
//         strokeLinecap="round"
//       />
//       <path
//         d="M16 3.13a4 4 0 0 1 0 7.75"
//         stroke="currentColor"
//         strokeWidth="2"
//         strokeLinecap="round"
//       />
//     </svg>
//   );
// }

// function MailIcon({ className = "" }) {
//   return (
//     <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
//       <path d="M4 6h16v12H4V6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
//       <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
//     </svg>
//   );
// }

// function ArrowRightIcon({ className = "" }) {
//   return (
//     <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
//       <path d="M5 12h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
//       <path
//         d="m13 6 6 6-6 6"
//         stroke="currentColor"
//         strokeWidth="2"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//     </svg>
//   );
// }

// function ExclamationIcon({ className = "" }) {
//   return (
//     <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
//       <path d="M12 8v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
//       <path d="M12 17h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
//       <path
//         d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"
//         stroke="currentColor"
//         strokeWidth="2"
//       />
//     </svg>
//   );
// }


// BootcampHero.jsx
// ✅ Removed the "Ready to Stop Fighting With Your Energy Equation?" section completely
// ✅ Only Hero + Modal popup with your separate <Form />
// ✅ Same modal behavior (centered, backdrop click close, ESC close, body scroll lock)
import React, { useEffect, useMemo, useState } from "react";
import Form from "./Form"; // <-- adjust path

export default function BootcampHero() {
  const target = useMemo(() => new Date("2026-03-13T10:00:00"), []); // Updated to March 13, 2026
  const [timeLeft, setTimeLeft] = useState(() => diffParts(target));
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(diffParts(target)), 250);
    return () => clearInterval(id);
  }, [target]);

  // modal: lock scroll + ESC close
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <section className="w-full bg-[#f3fbf8]">
        {/* Top announcement bar */}
        <div className="bg-[#0b8f73] text-white">
          {/* <div className="flex items-center justify-center gap-2 py-3 text-center text-sm font-medium">
            <LightningIcon className="h-4 w-4" />
            <span>Only 24 seats remaining • Early bird bonus: Templates included</span>
          </div> */}
        </div>

        {/* Main container */}
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12 lg:py-14">
          <div className="grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-2 lg:gap-12 lg:items-start">
            {/* Left content */}
            <div className="pt-0 md:pt-2">
              <span className="inline-flex items-center rounded-full border border-[#10b981]/60 bg-[#e9fbf5] px-4 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#0b8f73]">
                Live Webinar • March 13, 2026
              </span>

              <h1 className="mt-5 sm:mt-6 md:mt-8 text-4xl sm:text-5xl md:text-6xl lg:text-[56px] xl:text-[72px] font-extrabold leading-[1.1] sm:leading-[1.05] lg:leading-[1.02] tracking-tight text-slate-900">
                Master Thermal <br className="hidden sm:block" />
                <span className="text-[#0b8f73]">CFD</span> in 90 Minutes
              </h1>

              <p className="mt-4 sm:mt-5 md:mt-6 max-w-xl text-base sm:text-lg leading-7 sm:leading-8 text-slate-600">
                From heat injection to complex conjugate heat transfer. Stop debugging OpenFOAM.
                Start understanding it. Live hands-on with a real engineer.
              </p>

              <ul className="mt-6 sm:mt-7 md:mt-8 space-y-3 sm:space-y-4 md:space-y-5 text-sm sm:text-base text-slate-700">
                <li className="flex items-start gap-2 sm:gap-3">
                  <CheckIcon className="mt-0.5 h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0 text-[#0b8f73]" />
                  <span className="leading-relaxed">Live terminal walkthrough of real OpenFOAM 2506 setup</span>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <CheckIcon className="mt-0.5 h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0 text-[#0b8f73]" />
                  <span className="leading-relaxed">30 minutes of direct Q&amp;A for your specific use cases</span>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <CheckIcon className="mt-0.5 h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0 text-[#0b8f73]" />
                  <span className="leading-relaxed">Downloadable case files &amp; configuration templates</span>
                </li>
              </ul>

              {/* Registered card */}
              
            </div>

            {/* Right card */}
            <div className="lg:pt-10">
              <div className="rounded-2xl sm:rounded-[28px] border-2 border-[#10b981]/35 bg-white px-4 sm:px-6 md:px-8 lg:px-10 py-6 sm:py-7 md:py-8 lg:py-10 shadow-[0_18px_60px_rgba(2,44,34,0.10)]">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
                  Secure Your Spot
                </h2>
                <p className="mt-1 sm:mt-2 text-sm sm:text-base text-slate-600">Free registration • 90 minutes live</p>

                {/* Countdown */}
                <div className="mt-5 sm:mt-6 md:mt-8 rounded-xl sm:rounded-2xl border border-[#10b981]/35 bg-[#e9fbf5] px-4 sm:px-5 md:px-6 py-5 sm:py-6 md:py-7">
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 text-center">
                    <CountdownCell value={formatTimeValue(timeLeft.days)} label="Days" />
                    <CountdownCell value={formatTimeValue(timeLeft.hours)} label="Hours" />
                    <CountdownCell value={formatTimeValue(timeLeft.minutes)} label="Minutes" />
                  </div>
                  <div className="mt-2 text-center">
                    <span className="text-xs sm:text-sm text-[#0b8f73] font-medium">
                      and {formatTimeValue(timeLeft.seconds)} seconds
                    </span>
                  </div>
                </div>

                {/* Email */}
                

                {/* CTA -> opens popup */}
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="mt-5 sm:mt-6 inline-flex w-full items-center justify-center gap-2 sm:gap-3 rounded-xl sm:rounded-2xl bg-[#0b8f73] px-5 sm:px-6 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-white shadow-[0_10px_25px_rgba(11,143,115,0.30)] transition hover:brightness-110 focus:outline-none focus:ring-4 focus:ring-[#10b981]/35"
                >
                  Register Free
                  <ArrowRightIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>

                <p className="mt-3 sm:mt-4 text-center text-xs sm:text-sm text-slate-500">
                  We&apos;ll send the Zoom link 24 hours before the webinar. No spam, ever.
                </p>

                {/* Seats left alert */}
                
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popup -> uses your existing Form component */}
      <Modal open={open} onClose={() => setOpen(false)} title="Register Now">
        <Form />
      </Modal>
    </>
  );
}

/* ----------------------------- Modal ----------------------------- */

function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999]">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Centering */}
      <div className="relative flex min-h-full items-center justify-center p-3 sm:p-4">
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-[90%] sm:max-w-[480px] md:max-w-[520px] rounded-xl sm:rounded-2xl border border-[#10b981]/25 bg-white shadow-[0_30px_80px_rgba(2,44,34,0.25)]"
        >
          <div className="flex items-center justify-between border-b border-slate-100 px-4 sm:px-5 py-3 sm:py-4">
            <div className="text-sm sm:text-[16px] font-semibold text-slate-900">{title}</div>
            <button
              type="button"
              onClick={onClose}
              className="grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <div className="px-4 sm:px-5 py-4 sm:py-5 max-h-[70vh] overflow-y-auto">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- helpers/ui ----------------------------- */

function CountdownCell({ value, label }) {
  return (
    <div>
      <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#0b8f73]">{value}</div>
      <div className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-medium text-[#0b8f73]">{label}</div>
    </div>
  );
}

function AvatarDot() {
  return (
    <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-[#0ad3a5] shadow-[0_8px_18px_rgba(10,211,165,0.22)]" />
  );
}

function formatTimeValue(value) {
  const v = Math.max(0, Number.isFinite(value) ? value : 0);
  return String(v).padStart(2, "0");
}

function diffParts(targetDate) {
  const now = new Date();
  const diff = Math.max(0, targetDate.getTime() - now.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  
  const days = Math.floor(totalSeconds / 86400); // 24 * 60 * 60
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  
  return { days, hours, minutes, seconds };
}

/* ----------------------------- icons (svg) ---------------------------- */

function LightningIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M13 2 3 14h8l-1 8 11-14h-8l0-6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 6 9 17l-5-5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UsersIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" stroke="currentColor" strokeWidth="2" />
      <path
        d="M22 21v-2a4 4 0 0 0-3-3.87"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 3.13a4 4 0 0 1 0 7.75"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MailIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 6h16v12H4V6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRightIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M5 12h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="m13 6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExclamationIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 8v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 17h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}