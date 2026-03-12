// import { useEffect, useState } from "react";
// import { ArrowRight } from "lucide-react";
// import WebinarRegisterPopup from "./WebinarForm";
// import { CountdownTimer } from "../../../components/Mech-Bootcamp/countdowntimer";

// export function FloatingCTA() {
//   const [visible, setVisible] = useState(false);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [showSuccessPopup, setShowSuccessPopup] = useState(false);

//   const sessionTitle = "AI Website Builder Bootcamp (Tamil)";
//   const webinarTargetISO = "2026-02-25T00:00:00+05:30";

//   useEffect(() => {
//     const handleScroll = () => setVisible(window.scrollY > 600);
//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <>
//       {/* Floating Bar */}
//       <div
//         className={`fixed bottom-0 left-0 right-0 z-50 border-t border-white/15 bg-gradient-to-r from-purple-950/95 via-indigo-950/95 to-purple-950/95 backdrop-blur-xl transition-transform duration-300 ${
//           visible ? "translate-y-0" : "translate-y-full"
//         }`}
//       >
//         <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">
//           {/* Left side (Desktop) */}
//           <div className="hidden items-center gap-4 sm:flex">
//             <span className="text-xs font-bold uppercase tracking-wider text-white/90">
//               Starts in
//             </span>
//             <div className="rounded-lg bg-white/10 px-3 py-1.5">
//               <CountdownTimer variant="compact" targetISO={webinarTargetISO} />
//             </div>
//           </div>

//           {/* Left side (Mobile) */}
//           <div className="flex items-center gap-3 sm:hidden">
//             <span className="relative flex h-2 w-2">
//               <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-400 opacity-75"></span>
//               <span className="relative inline-flex h-2 w-2 rounded-full bg-pink-500"></span>
//             </span>
//             <span className="text-xs font-semibold text-white/90">
//               Free Live Webinar
//             </span>
//           </div>

//           {/* CTA Button */}
//           <button
//             onClick={() => setIsModalOpen(true)}
//             className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-2 text-sm font-semibold text-white shadow-lg hover:brightness-110 transition"
//           >
//             <span className="hidden sm:inline">Join Free Now</span>
//             <span className="sm:hidden">Register</span>
//             <ArrowRight className="h-4 w-4" />
//           </button>
//         </div>
//       </div>

//       {/* Popup Form */}
//       <WebinarRegisterPopup
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         sessionTitle={sessionTitle}
//         onSuccess={() => setShowSuccessPopup(true)}
//       />

//       {/* ✅ Stylish Success Popup (same as all other sections) */}
//       {showSuccessPopup && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-[999] px-4 backdrop-blur-sm"
//           onClick={() => setShowSuccessPopup(false)}
//         >
//           <div
//             className="bg-gradient-to-br from-gray-900 to-indigo-950 rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl transform transition-all"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Success Icon */}
//             <div className="flex justify-center mb-6">
//               <div className="relative">
//                 <div className="absolute inset-0 bg-green-500/20 rounded-full blur-xl animate-pulse"></div>
//                 <div className="relative bg-gradient-to-br from-green-400 to-emerald-600 rounded-full p-4 shadow-lg shadow-green-500/30">
//                   <svg
//                     className="h-12 w-12 text-white"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M5 13l4 4L19 7"
//                     />
//                   </svg>
//                 </div>
//               </div>
//             </div>

//             {/* Message */}
//             <h3 className="text-2xl font-bold text-center mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
//               Registration Successful!
//             </h3>
//             <p className="text-center text-white/70 mb-6">
//               You're all set for the webinar
//             </p>

//             {/* WhatsApp Card */}
//             <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 mb-6 border border-white/20">
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="bg-green-500/20 rounded-full p-2">
//                   <svg
//                     className="h-5 w-5 text-green-400"
//                     fill="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
//                     <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.118 1.524 5.85L.044 24l6.326-1.46C8.084 23.444 10.004 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.856 0-3.638-.498-5.174-1.424l-.371-.222-3.758.869.986-3.64-.242-.392C2.45 15.868 2 13.99 2 12 2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
//                   </svg>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-white">
//                     Join WhatsApp Community
//                   </h4>
//                   <p className="text-xs text-white/60">
//                     Get updates, session links & network
//                   </p>
//                 </div>
//               </div>

//               <a
//                 href="https://chat.whatsapp.com/BZzaEk8Rp13IMKOYfYdBRh?mode=gi_t"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="group flex items-center justify-between w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl px-5 py-3 font-semibold transition-all duration-300 shadow-lg shadow-green-500/30"
//               >
//                 <span className="flex items-center gap-2">
//                   <svg
//                     className="h-5 w-5"
//                     viewBox="0 0 24 24"
//                     fill="currentColor"
//                   >
//                     <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
//                   </svg>
//                   <span>Join WhatsApp Group</span>
//                 </span>
//                 <svg
//                   className="h-4 w-4 group-hover:translate-x-1 transition-transform"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M9 5l7 7-7 7"
//                   />
//                 </svg>
//               </a>
//             </div>

//             <div className="text-center mb-6">
//               <p className="text-sm text-white/50">
//                 You'll receive session details on your email & WhatsApp
//               </p>
//             </div>

//             <button
//               onClick={() => setShowSuccessPopup(false)}
//               className="w-full rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-2 group"
//               type="button"
//             >
//               <span>Close</span>
//               <svg
//                 className="h-4 w-4 group-hover:rotate-90 transition-transform"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               </svg>
//             </button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }


// import { useEffect, useState } from "react";
// import { ArrowRight } from "lucide-react";
// import WebinarRegisterPopup from "./WebinarForm";
// import { CountdownTimer } from "../../../components/Mech-Bootcamp/countdowntimer";

// export function FloatingCTA() {
//   const [visible, setVisible] = useState(false);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [showSuccessPopup, setShowSuccessPopup] = useState(false);

//   const sessionTitle = "AI Website Builder Bootcamp (Tamil)";
//   const webinarTargetISO = "2026-02-25T00:00:00+05:30";

//   useEffect(() => {
//     const handleScroll = () => setVisible(window.scrollY > 600);
//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <>
//       {/* Floating Bar */}
//       <div
//         className={`fixed bottom-0 left-0 right-0 z-50 border-t border-white/15 bg-gradient-to-r from-purple-950/95 via-indigo-950/95 to-purple-950/95 backdrop-blur-xl transition-transform duration-300 ${
//           visible ? "translate-y-0" : "translate-y-full"
//         }`}
//       >
//         {/* ✅ Responsive layout + increased height */}
//         <div className="mx-auto w-full max-w-7xl px-4 py-4 lg:px-8">
//           <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
//             {/* Left: Desktop */}
//             <div className="hidden items-center gap-4 sm:flex">
//               <span className="text-xs font-bold uppercase tracking-wider text-white/90">
//                 Starts in
//               </span>
//               <div className="rounded-lg bg-white/10 px-3 py-1.5">
//                 <CountdownTimer variant="compact" targetISO={webinarTargetISO} />
//               </div>
//             </div>

//             {/* Left: Mobile (Timer + label) */}
//             <div className="flex items-start gap-3 sm:hidden">
//               <span className="relative mt-1 flex h-2 w-2 shrink-0">
//                 <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-400 opacity-75"></span>
//                 <span className="relative inline-flex h-2 w-2 rounded-full bg-pink-500"></span>
//               </span>

//               <div className="flex min-w-0 flex-1 flex-col">
//                 <span className="text-xs font-semibold text-white/90">
//                   Free Live Webinar
//                 </span>
//                 {/* ✅ wraps nicely on small screens */}
//                 <div className="mt-1 w-fit max-w-full overflow-hidden rounded-lg bg-white/10 px-2.5 py-1">
//                   <CountdownTimer variant="compact" targetISO={webinarTargetISO} />
//                 </div>
//               </div>
//             </div>

//             {/* CTA: full-width on mobile, auto on desktop */}
//             <button
//               onClick={() => setIsModalOpen(true)}
//               className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 sm:w-auto sm:py-2"
//             >
//               <span className="hidden sm:inline">Join Free Now</span>
//               <span className="sm:hidden">Register Now</span>
//               <ArrowRight className="h-4 w-4" />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Popup Form */}
//       <WebinarRegisterPopup
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         sessionTitle={sessionTitle}
//         onSuccess={() => setShowSuccessPopup(true)}
//       />

//       {/* ✅ Responsive Success Popup */}
//       {showSuccessPopup && (
//         <div
//           className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 px-4 py-8 backdrop-blur-sm"
//           onClick={() => setShowSuccessPopup(false)}
//         >
//           <div
//             className="w-full max-w-md transform rounded-3xl border border-white/20 bg-gradient-to-br from-gray-900 to-indigo-950 p-6 shadow-2xl transition-all sm:p-8"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Success Icon */}
//             <div className="mb-5 flex justify-center sm:mb-6">
//               <div className="relative">
//                 <div className="absolute inset-0 animate-pulse rounded-full bg-green-500/20 blur-xl"></div>
//                 <div className="relative rounded-full bg-gradient-to-br from-green-400 to-emerald-600 p-4 shadow-lg shadow-green-500/30">
//                   <svg
//                     className="h-10 w-10 text-white sm:h-12 sm:w-12"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M5 13l4 4L19 7"
//                     />
//                   </svg>
//                 </div>
//               </div>
//             </div>

//             {/* Message */}
//             <h3 className="mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-center text-xl font-bold text-transparent sm:text-2xl">
//               Registration Successful!
//             </h3>
//             <p className="mb-5 text-center text-sm text-white/70 sm:mb-6 sm:text-base">
//               You're all set for the webinar
//             </p>

//             {/* WhatsApp Card */}
//             <div className="mb-5 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-xl sm:mb-6 sm:p-6">
//               <div className="mb-4 flex items-center gap-3">
//                 <div className="rounded-full bg-green-500/20 p-2">
//                   <svg
//                     className="h-5 w-5 text-green-400"
//                     fill="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
//                     <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.118 1.524 5.85L.044 24l6.326-1.46C8.084 23.444 10.004 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.856 0-3.638-.498-5.174-1.424l-.371-.222-3.758.869.986-3.64-.242-.392C2.45 15.868 2 13.99 2 12 2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
//                   </svg>
//                 </div>

//                 <div className="min-w-0">
//                   <h4 className="truncate font-semibold text-white">
//                     Join WhatsApp Community
//                   </h4>
//                   <p className="text-xs text-white/60 sm:text-sm">
//                     Get updates, session links & network
//                   </p>
//                 </div>
//               </div>

//               <a
//                 href="https://chat.whatsapp.com/BZzaEk8Rp13IMKOYfYdBRh?mode=gi_t"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="group flex w-full items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 px-4 py-3 font-semibold text-white shadow-lg shadow-green-500/30 transition-all duration-300 hover:from-green-600 hover:to-emerald-700 sm:px-5"
//               >
//                 <span className="flex min-w-0 items-center gap-2">
//                   <svg
//                     className="h-5 w-5 shrink-0"
//                     viewBox="0 0 24 24"
//                     fill="currentColor"
//                   >
//                     <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
//                   </svg>
//                   <span className="truncate">Join WhatsApp Group</span>
//                 </span>

//                 <svg
//                   className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M9 5l7 7-7 7"
//                   />
//                 </svg>
//               </a>
//             </div>

//             <div className="mb-5 text-center sm:mb-6">
//               <p className="text-sm text-white/50">
//                 You'll receive session details on your email & WhatsApp
//               </p>
//             </div>

//             <button
//               onClick={() => setShowSuccessPopup(false)}
//               className="group flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10"
//               type="button"
//             >
//               <span>Close</span>
//               <svg
//                 className="h-4 w-4 transition-transform group-hover:rotate-90"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               </svg>
//             </button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import WebinarRegisterPopup from "./WebinarForm";
import { CountdownTimer } from "./webinarcountdowntimer";

export function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const sessionTitle = "AI Website Builder Bootcamp (Tamil)";
  const webinarTargetISO = "2026-02-25T00:00:00+05:30";

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Floating Bar */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 border-t border-white/15 bg-gradient-to-r from-purple-950/95 via-indigo-950/95 to-purple-950/95 backdrop-blur-xl transition-transform duration-300 ${
          visible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        {/* Responsive layout */}
        <div className="mx-auto w-full max-w-7xl px-3 py-2 sm:px-4 sm:py-3 lg:px-8">
          <div className="flex items-center justify-between gap-1 sm:gap-4">
            {/* Left: Desktop Timer */}
            <div className="hidden items-center gap-4 sm:flex">
              <span className="text-xs font-bold uppercase tracking-wider text-white/90">
                Starts in
              </span>
              <div className="rounded-lg bg-white/10 px-3 py-1.5">
                <CountdownTimer variant="compact" targetISO={webinarTargetISO} />
              </div>
            </div>

            {/* Left: Mobile - Free Webinar with dot */}
            <div className="flex items-center gap-1.5 sm:hidden">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-pink-500"></span>
              </span>
              <span className="text-xs font-semibold text-white">
                Free Live Webinar
              </span>
            </div>

            {/* CTA - Reserve Your Spot Now */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 px-3 py-1.5 text-xs font-semibold text-white shadow-lg transition hover:brightness-110 whitespace-nowrap sm:px-5 sm:py-2 sm:text-sm"
            >
              <span>Reserve Your Spot</span>
              <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Popup Form */}
      <WebinarRegisterPopup
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        sessionTitle={sessionTitle}
        onSuccess={() => setShowSuccessPopup(true)}
      />

      {/* Responsive Success Popup */}
      {showSuccessPopup && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 px-4 py-8 backdrop-blur-sm"
          onClick={() => setShowSuccessPopup(false)}
        >
          <div
            className="w-full max-w-md transform rounded-3xl border border-white/20 bg-gradient-to-br from-gray-900 to-indigo-950 p-6 shadow-2xl transition-all sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Success Icon */}
            <div className="mb-5 flex justify-center sm:mb-6">
              <div className="relative">
                <div className="absolute inset-0 animate-pulse rounded-full bg-green-500/20 blur-xl"></div>
                <div className="relative rounded-full bg-gradient-to-br from-green-400 to-emerald-600 p-4 shadow-lg shadow-green-500/30">
                  <svg
                    className="h-10 w-10 text-white sm:h-12 sm:w-12"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Message */}
            <h3 className="mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-center text-xl font-bold text-transparent sm:text-2xl">
              Registration Successful!
            </h3>
            <p className="mb-5 text-center text-sm text-white/70 sm:mb-6 sm:text-base">
              You're all set for the webinar
            </p>

            {/* WhatsApp Card */}
            <div className="mb-5 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-xl sm:mb-6 sm:p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-full bg-green-500/20 p-2">
                  <svg
                    className="h-5 w-5 text-green-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.118 1.524 5.85L.044 24l6.326-1.46C8.084 23.444 10.004 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.856 0-3.638-.498-5.174-1.424l-.371-.222-3.758.869.986-3.64-.242-.392C2.45 15.868 2 13.99 2 12 2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
                  </svg>
                </div>

                <div className="min-w-0">
                  <h4 className="truncate font-semibold text-white">
                    Join WhatsApp Community
                  </h4>
                  <p className="text-xs text-white/60 sm:text-sm">
                    Get updates, session links & network
                  </p>
                </div>
              </div>

              <a
                href="https://chat.whatsapp.com/EpES3Vhlcg1Gub9VulcxKu?mode=gi_t"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 px-4 py-3 font-semibold text-white shadow-lg shadow-green-500/30 transition-all duration-300 hover:from-green-600 hover:to-emerald-700 sm:px-5"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <svg
                    className="h-5 w-5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  </svg>
                  <span className="truncate">Join WhatsApp Group</span>
                </span>

                <svg
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>

            <div className="mb-5 text-center sm:mb-6">
              <p className="text-sm text-white/50">
                You'll receive session details on your email & WhatsApp
              </p>
            </div>

            <button
              onClick={() => setShowSuccessPopup(false)}
              className="group flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10"
              type="button"
            >
              <span>Close</span>
              <svg
                className="h-4 w-4 transition-transform group-hover:rotate-90"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}