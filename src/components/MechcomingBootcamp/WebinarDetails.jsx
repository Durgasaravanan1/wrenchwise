// // webinardetails.jsx
// import React, { useEffect, useState } from "react";
// import Form from "./Form"; // <-- adjust path if needed

// export default function WebinarDetails() {
//   const [open, setOpen] = useState(false);

//   // modal: lock scroll + ESC close
//   useEffect(() => {
//     if (!open) return;

//     const onKey = (e) => e.key === "Escape" && setOpen(false);
//     window.addEventListener("keydown", onKey);
//     document.body.style.overflow = "hidden";

//     return () => {
//       window.removeEventListener("keydown", onKey);
//       document.body.style.overflow = "";
//     };
//   }, [open]);

//   return (
//     <>
//       <section className="w-full bg-white">
//         <div className="mx-auto max-w-7xl px-8 py-20">
//           {/* Title */}
//           <h2 className="text-center text-[44px] font-extrabold tracking-tight text-slate-900">
//             Webinar Details
//           </h2>

//           {/* Cards wrapper */}
//           <div className="mx-auto mt-14 max-w-5xl space-y-10">
//             {/* Date */}
//             <InfoCard title="Date">
//               <div className="text-[34px] font-extrabold leading-tight text-slate-900">
//                 27 February 2026
//               </div>
//             </InfoCard>

//             {/* Time */}
//             <InfoCard title="Time (Multiple Timezones)">
//               <div className="space-y-4 text-[22px] leading-9 text-slate-900">
//                 <div>7:00 PM IST (India)</div>
//                 <div>02:30 PM CET (Central Europe)</div>
//                 <div>01:30 PM GMT (UK)</div>
//               </div>
//             </InfoCard>

//             {/* Duration */}
//             <InfoCard title="Duration &amp; Format">
//               <div className="space-y-6 text-[22px] leading-9 text-slate-900">
//                 <p>
//                   <span className="font-extrabold">90 Minutes Total:</span>{" "}
//                   60 minutes live build + 30 minutes Q&amp;A
//                 </p>

//                 <p>
//                   <span className="font-extrabold">Prerequisites:</span>{" "}
//                   Basic Linux terminal familiarity, understanding of OpenFOAM
//                   folder structure
//                 </p>

//                 <p className="text-[18px] leading-7 text-slate-600">
//                   Seats are limited to ensure we can answer real technical
//                   questions during the Q&amp;A.
//                 </p>
//               </div>
//             </InfoCard>

//             {/* ✅ Centered Register Button */}
//             <div className="pt-4 flex justify-center">
//               <button
//                 type="button"
//                 onClick={() => setOpen(true)}
//                 className="inline-flex items-center justify-center rounded-xl bg-[#0a8f74] px-10 py-4 text-[16px] font-semibold text-white shadow-sm transition hover:brightness-105"
//               >
//                 Register Now
//                 <span className="ml-2">→</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Modal */}
//       <Modal open={open} onClose={() => setOpen(false)} title="Register Now">
//         <Form />
//       </Modal>
//     </>
//   );
// }

// /* ----------------------------- Shared Card ----------------------------- */

// function InfoCard({ title, children }) {
//   return (
//     <div className="rounded-2xl border-2 border-[#3fe0a8] bg-[#eafff6] px-10 py-10">
//       <div className="text-[18px] font-extrabold text-[#067a5f]">{title}</div>
//       <div className="mt-4">{children}</div>
//     </div>
//   );
// }

// /* ----------------------------- Modal ----------------------------- */

// function Modal({ open, onClose, title, children }) {
//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-[999]">
//       {/* Backdrop */}
//       <div className="absolute inset-0 bg-black/40" onClick={onClose} />

//       {/* Centering container */}
//       <div className="relative flex min-h-full items-center justify-center p-4">
//         {/* Dialog */}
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


// webinardetails.jsx
import React, { useEffect, useState } from "react";
import Form from "./Form"; // <-- adjust path if needed

export default function WebinarDetails() {
  const [open, setOpen] = useState(false);

  // modal: lock scroll + ESC close
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
          {/* Title */}
          <h2 className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-[44px] font-extrabold tracking-tight text-slate-900">
            Webinar Details
          </h2>

          {/* Cards wrapper */}
          <div className="mx-auto mt-8 sm:mt-10 md:mt-12 lg:mt-14 max-w-5xl space-y-6 sm:space-y-8 md:space-y-10">
            {/* Date */}
            <InfoCard title="Date">
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-[34px] font-extrabold leading-tight text-slate-900">
                13th March 2026
              </div>
            </InfoCard>

            {/* Time */}
            <InfoCard title="Time (Multiple Timezones)">
              <div className="space-y-2 sm:space-y-3 md:space-y-4 text-base sm:text-lg md:text-xl lg:text-[22px] leading-relaxed sm:leading-8 md:leading-9 text-slate-900">
                <div>7:00 PM IST (India)</div>
                <div>02:30 PM CET (Central Europe)</div>
                <div>01:30 PM GMT (UK)</div>
              </div>
            </InfoCard>

            {/* Duration */}
            <InfoCard title="Duration &amp; Format">
              <div className="space-y-4 sm:space-y-5 md:space-y-6 text-base sm:text-lg md:text-xl lg:text-[22px] leading-relaxed sm:leading-8 md:leading-9 text-slate-900">
                <p>
                  <span className="font-extrabold">90 Minutes Total:</span>{" "}
                  60 minutes live build + 30 minutes Q&amp;A
                </p>

                <p>
                  <span className="font-extrabold">Prerequisites:</span>{" "}
                  Basic Linux terminal familiarity, understanding of OpenFOAM
                  folder structure
                </p>

                <p className="text-sm sm:text-base md:text-lg lg:text-[18px] leading-relaxed sm:leading-7 text-slate-600">
                  Seats are limited to ensure we can answer real technical
                  questions during the Q&amp;A.
                </p>
              </div>
            </InfoCard>

            {/* ✅ Centered Register Button */}
            <div className="pt-2 sm:pt-3 md:pt-4 flex justify-center">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex items-center justify-center rounded-xl bg-[#0a8f74] px-6 sm:px-8 md:px-10 py-3 sm:py-3.5 md:py-4 text-sm sm:text-base md:text-[16px] font-semibold text-white shadow-sm transition hover:brightness-105 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-[#0a8f74]/30"
              >
                Register Now
                <span className="ml-2 text-lg sm:text-xl md:text-2xl">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <Modal open={open} onClose={() => setOpen(false)} title="Register Now">
        <Form />
      </Modal>
    </>
  );
}

/* ----------------------------- Shared Card ----------------------------- */

function InfoCard({ title, children }) {
  return (
    <div className="rounded-xl sm:rounded-2xl border-2 border-[#3fe0a8] bg-[#eafff6] px-4 sm:px-6 md:px-8 lg:px-10 py-5 sm:py-6 md:py-8 lg:py-10">
      <div className="text-sm sm:text-base md:text-lg lg:text-[18px] font-extrabold text-[#067a5f]">
        {title}
      </div>
      <div className="mt-2 sm:mt-3 md:mt-4">{children}</div>
    </div>
  );
}

/* ----------------------------- Modal ----------------------------- */

function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999]">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Centering container */}
      <div className="relative flex min-h-full items-center justify-center p-3 sm:p-4">
        {/* Dialog */}
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-[90%] sm:max-w-[480px] md:max-w-[520px] rounded-xl sm:rounded-2xl border border-[#10b981]/25 bg-white shadow-[0_30px_80px_rgba(2,44,34,0.25)]"
        >
          <div className="flex items-center justify-between border-b border-slate-100 px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 md:py-4">
            <div className="text-sm sm:text-base md:text-[16px] font-semibold text-slate-900">{title}</div>
            <button
              type="button"
              onClick={onClose}
              className="grid h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-300"
              aria-label="Close"
            >
              <span className="text-sm sm:text-base">✕</span>
            </button>
          </div>

          <div className="px-3 sm:px-4 md:px-5 py-3 sm:py-4 md:py-5 max-h-[70vh] overflow-y-auto">{children}</div>
        </div>
      </div>
    </div>
  );
}