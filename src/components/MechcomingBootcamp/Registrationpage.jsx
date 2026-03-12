// // Registration.jsx
// import React from "react";
// import Form from "./Form"; // ✅ adjust path if needed

// export default function Registration() {
//   const [open, setOpen] = React.useState(false);

//   // ESC close + body scroll lock (same behavior as hero)
//   React.useEffect(() => {
//     if (!open) return;

//     const onKey = (e) => {
//       if (e.key === "Escape") setOpen(false);
//     };

//     document.body.style.overflow = "hidden";
//     window.addEventListener("keydown", onKey);

//     return () => {
//       document.body.style.overflow = "";
//       window.removeEventListener("keydown", onKey);
//     };
//   }, [open]);

//   return (
//     <>
//       <section className="w-full bg-[#e9fbf5]">
//         <div className="mx-auto max-w-5xl px-6 py-16 text-center sm:py-20">
//           {/* Heading */}
//           <h2 className="text-[30px] font-semibold leading-[1.2] tracking-tight text-slate-900 sm:text-[36px]">
//             Ready to Stop Fighting With Your Energy Equation?
//           </h2>

//           {/* Subtext */}
//           <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-[26px] text-slate-700 sm:mt-6 sm:text-[16px] sm:leading-[28px]">
//             Join engineers who want clarity, not confusion. Limited spots available—register now
//             to secure your seat.
//           </p>

//           {/* CTA Button -> opens popup */}
//           <div className="mt-7 flex justify-center sm:mt-10">
//             <button
//               type="button"
//               onClick={() => setOpen(true)}
//               className="inline-flex items-center gap-2 rounded-xl bg-[#0a8f74] px-7 py-3 text-[14px] font-semibold text-white shadow-sm transition hover:brightness-105 sm:px-10 sm:py-4 sm:text-[16px]"
//             >
//               Register for Free Now
//               <ArrowRight className="h-5 w-5" />
//             </button>
//           </div>

//           {/* Date & Time */}
//           <div className="mt-7 text-[13px] font-medium text-slate-700 sm:mt-10 sm:text-[14px]">
//             February 27, 2026 • 7:00 PM IST • 2:30 PM CET • 1:30 PM GMT
//           </div>

//           {/* Footer note */}
//           <div className="mt-2 text-[12px] text-slate-600 sm:mt-4 sm:text-[13px]">
//             Webinar link sent 24 hours before. Case files included for registered participants.
//           </div>
//         </div>
//       </section>

//       {/* ✅ Popup Modal with SAME Form */}
//       <Modal open={open} onClose={() => setOpen(false)} title="Register Now">
//         <Form />
//       </Modal>
//     </>
//   );
// }

// /* ----------------------------- Modal (same) ----------------------------- */

// function Modal({ open, onClose, title, children }) {
//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
//       {/* Backdrop */}
//       <button
//         type="button"
//         aria-label="Close modal"
//         onClick={onClose}
//         className="absolute inset-0 cursor-default bg-black/40"
//       />

//       {/* Dialog */}
//       <div
//         role="dialog"
//         aria-modal="true"
//         className="relative w-full max-w-[520px]"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
//           <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
//             <div className="text-[14px] font-semibold text-slate-900">{title}</div>
//             <button
//               type="button"
//               onClick={onClose}
//               className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100"
//               aria-label="Close"
//             >
//               ✕
//             </button>
//           </div>

//           <div className="px-4 py-4">{children}</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ----------------------------- Icon ----------------------------- */

// function ArrowRight({ className = "" }) {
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


// Registration.jsx
import React from "react";
import Form from "./Form"; // ✅ adjust path if needed

export default function Registration() {
  const [open, setOpen] = React.useState(false);

  // ESC close + body scroll lock (same behavior as hero)
  React.useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <section className="w-full bg-[#e9fbf5]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 text-center">
          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[36px] font-semibold leading-tight sm:leading-[1.2] tracking-tight text-slate-900">
            Ready to Stop Fighting With Your Energy Equation?
          </h2>

          {/* Subtext */}
          <p className="mx-auto mt-3 sm:mt-4 md:mt-6 max-w-3xl text-sm sm:text-base md:text-[16px] leading-relaxed sm:leading-7 md:leading-[28px] text-slate-700">
            Join engineers who want clarity, not confusion. Limited spots available—register now
            to secure your seat.
          </p>

          {/* CTA Button -> opens popup */}
          <div className="mt-5 sm:mt-7 md:mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0a8f74] px-5 sm:px-7 md:px-10 py-2.5 sm:py-3 md:py-4 text-xs sm:text-sm md:text-[16px] font-semibold text-white shadow-sm transition hover:brightness-105 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-[#0a8f74]/30"
            >
              Register for Free Now
              <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
            </button>
          </div>

          {/* Date & Time */}
          <div className="mt-4 sm:mt-6 md:mt-10 text-xs sm:text-sm md:text-[14px] font-medium text-slate-700">
            March 13, 2026 • 7:00 PM IST • 2:30 PM CET • 1:30 PM GMT
          </div>

          {/* Footer note */}
          <div className="mt-1.5 sm:mt-2 md:mt-4 text-[10px] sm:text-xs md:text-[13px] text-slate-600">
            Webinar link sent 24 hours before. Case files included for registered participants.
          </div>
        </div>
      </section>

      {/* ✅ Popup Modal with SAME Form */}
      <Modal open={open} onClose={() => setOpen(false)} title="Register Now">
        <Form />
      </Modal>
    </>
  );
}

/* ----------------------------- Modal (responsive) ----------------------------- */

function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/40 backdrop-blur-sm"
      />

      {/* Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-[90%] sm:max-w-[480px] md:max-w-[520px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-100 px-3 sm:px-4 py-2.5 sm:py-3">
            <div className="text-xs sm:text-sm md:text-[14px] font-semibold text-slate-900">{title}</div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-300"
              aria-label="Close"
            >
              <span className="text-sm sm:text-base">✕</span>
            </button>
          </div>

          <div className="px-3 sm:px-4 py-3 sm:py-4 max-h-[70vh] overflow-y-auto">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- Icon ----------------------------- */

function ArrowRight({ className = "" }) {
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