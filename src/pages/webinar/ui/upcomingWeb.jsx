// // import React, { useState } from "react";
// // import { useForm } from "react-hook-form";
// // import { toast, ToastContainer } from "react-toastify";
// // import "react-toastify/dist/ReactToastify.css";
// // import fsd from "../../../assets/model.jpeg";
// // import ts from "../../../assets/ts.jpeg";
// // import axios from "axios";
// // import { useNavigate } from "react-router-dom";
// // /**
// //  * Sessions Data
// //  * ✅ Webinar added in Upcoming (same format as Past)
// //  */
// // const sessions = {
// //   upcoming: [
// //     {
// //       id: 2,
// //       img: ts,
// //       title: "AI Website Builder Webinar (Tamil)",
// //       date: "Feb 2026 (1 Day)",
// //       time: "2 Hours per day",
// //       duration: "Live Online (Hands-on)",
// //       description:
// //         "A 1-day intensive Webinar designed to build structured, type-safe React applications with real workflows.",
     
// //     },
// //   ],

// //   past: [
// //     {
// //       id: 1,
// //       img: fsd,
// //       title: "Full Stack + AI Masterclass",
// //       date: "3rd 4th & 5th Feb 2026",
// //       time: "7.30 pm to 9 pm",
// //       duration: "1:30 hours",
// //       description:
// //         "Wise Sessions by Wrench Wise - Live Expert-Led Micro Sessions: The Skill Combo That Gets You Hired in 2026",
// //       seats: 120,
// //     },
// //   ],

// //   "about-to-come": [],
// // };

// // export default function WebinarsSection() {
// //   const [activeTab, setActiveTab] = useState("upcoming");
// //   const [isModalOpen, setIsModalOpen] = useState(false);
// //   const [selectedSession, setSelectedSession] = useState(null);
// //   const [isSubmitting, setIsSubmitting] = useState(false);
// //   const [showSuccessPopup, setShowSuccessPopup] = useState(false);

// //   const {
// //     register,
// //     handleSubmit,
// //     reset,
// //   } = useForm({
// //     mode: "onChange",
// //     defaultValues: {
// //       name: "",
// //       email: "",
// //       phone: "",
// //       sessionTitle: "",
// //       sessionDate: "",
// //       sessionTime: "",
// //     },
// //   });

// //   const validationRules = {
// //     name: { required: "Full name is required" },
// //     email: { required: "Email is required" },
// //     phone: { required: "Phone number is required" },
// //   };

// //   const list = sessions[activeTab] || [];

// //   const navigate = useNavigate();

// //   const handleRegister = () => {
// //     navigate("/webinar/checkout");
// //   };
// //   const openBookingForm = (session) => {
// //     setSelectedSession(session);

// //     reset({
// //       name: "",
// //       email: "",
// //       phone: "",
// //       sessionTitle: session.title,
// //       sessionDate: session.date,
// //       sessionTime: session.time,
// //     });

// //     setIsModalOpen(true);
// //   };

// //   const closeModal = () => {
// //     setIsModalOpen(false);
// //     setSelectedSession(null);
// //     reset();
// //   };

// //   const onSubmit = async (data) => {
// //     setIsSubmitting(true);

// //     try {
// //       await axios.post("https://wrenchwisefinal.onrender.com//api/brevo/webinar", {
// //         ...data,
// //         type: "webinar-registration",
// //         timestamp: new Date().toISOString(),
// //       });

// //       toast.success("🎉 Success! Your seat has been booked.");
// //       closeModal();
// //       setShowSuccessPopup(true);
// //       reset();
// //     } catch {
// //       toast.error("❌ Something went wrong. Try again.");
// //     } finally {
// //       setIsSubmitting(false);
// //     }
// //   };

// //   return (
// //     <>
// //       {/* MAIN SECTION */}
// //       <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3b0dab] via-[#142c85] to-[#1b0d54] py-16 shadow-2xl">
// //         {/* Glow blobs */}
// //         <div className="pointer-events-none absolute inset-0">
// //           <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-pink-500/40 blur-3xl" />
// //           <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-indigo-500/40 blur-3xl" />
// //         </div>

// //         {/* Success Popup */}
// //         {showSuccessPopup && (
// //           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
// //             <div className="rounded-3xl bg-white p-6 text-center max-w-sm">
// //               <h3 className="text-xl font-semibold mb-2">
// //                 🎉 Registration Successful!
// //               </h3>
// //               <p className="text-gray-600 text-sm mb-5">
// //                 Join our WhatsApp group for updates.
// //               </p>
// //               <a
// //                 href="https://chat.whatsapp.com/IBnTT8Jt4vH5cSP0Qr0pOO?mode=gi_t"
// //                 target="_blank"
// //                 rel="noopener noreferrer"
// //                 className="rounded-full bg-green-500 px-6 py-3 text-white font-semibold inline-block"
// //               >
// //                 Join WhatsApp Group
// //               </a>
// //             </div>
// //           </div>
// //         )}

// //         <div className="relative mx-auto max-w-6xl px-4">
// //           {/* Heading */}
// //           <div className="text-center mb-10">
// //             <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
// //               Wise Sessions by Wrench Wise
// //             </h2>
// //           </div>

// //           {/* Tabs */}
// //           <div className="mb-8 flex justify-center gap-3 flex-wrap">
// //             <TabButton
// //               label={`Upcoming (${sessions.upcoming.length})`}
// //               active={activeTab === "upcoming"}
// //               onClick={() => setActiveTab("upcoming")}
// //             />
// //             <TabButton
// //               label="Past Sessions"
// //               active={activeTab === "past"}
// //               onClick={() => setActiveTab("past")}
// //             />
// //           </div>

// //           {/* Cards */}
// //           <div className="mx-auto max-w-4xl space-y-4">
// //             {list.length > 0 ? (
// //               list.map((session) => (
// //                 <SessionCard
// //                   key={session.id}
// //                   session={session}
// //                   type={activeTab}
// //                   onBook={() => openBookingForm(session)}
// //                 />
// //               ))
// //             ) : (
// //               <EmptyState message="No sessions available yet." />
// //             )}
// //           </div>
// //         </div>
// //       </section>

// //       <ToastContainer position="top-center" autoClose={4000} />

// //       {/* Modal */}
// //       {isModalOpen && (
// //         <div
// //           className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
// //           onClick={closeModal}
// //         >
// //           <div
// //             className="w-full max-w-md rounded-3xl bg-white p-6"
// //             onClick={(e) => e.stopPropagation()}
// //           >
// //             <h3 className="text-lg font-bold mb-4">
// //               Register for {selectedSession?.title}
// //             </h3>

// //             <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
// //               <input type="hidden" {...register("sessionTitle")} />
// //               <input type="hidden" {...register("sessionDate")} />
// //               <input type="hidden" {...register("sessionTime")} />

// //               <input
// //                 placeholder="Name"
// //                 {...register("name", validationRules.name)}
// //                 className="w-full border rounded-xl px-3 py-2"
// //               />

// //               <input
// //                 placeholder="Email"
// //                 {...register("email", validationRules.email)}
// //                 className="w-full border rounded-xl px-3 py-2"
// //               />

// //               <input
// //                 placeholder="Phone"
// //                 {...register("phone", validationRules.phone)}
// //                 className="w-full border rounded-xl px-3 py-2"
// //               />

// //               <button
// //                 type="submit"
// //                 disabled={isSubmitting}
// //                 className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 py-3 text-white font-semibold"
// //               >
// //                 {isSubmitting ? "Booking..." : "Submit & Book Seat"}
// //               </button>
// //             </form>
// //           </div>
// //         </div>
// //       )}
// //     </>
// //   );
// // }

// // /* Session Card (Same for Upcoming + Past)
// //    ✅ Past has NO button (View Videos removed)
// // */
// // function SessionCard({ session, type, onBook }) {
// //   const isPast = type === "past";
// //   const navigate = useNavigate();
// //     const handleRegister = () => {
// //       navigate("/webinar/checkout");
// //     };

// //   return (
// //     <div className="flex flex-col md:flex-row gap-4 rounded-3xl border border-white/20 bg-white/10 px-5 py-5 shadow-lg backdrop-blur-2xl">
// //       <div className="md:w-40 flex-shrink-0">
// //         <img
// //           src={session.img}
// //           alt={session.title}
// //           className="rounded-2xl object-cover w-full h-full"
// //         />
// //       </div>

// //       <div className="flex-1">
// //         <h3 className="text-lg font-semibold text-white">{session.title}</h3>

// //         <p className="text-sm text-blue-100/80">
// //           {session.date} • {session.time} • {session.duration}
// //         </p>

// //         <p className="mt-3 text-sm text-blue-100/80">{session.description}</p>

// //         {/* ✅ Only Upcoming shows button */}
// //         {!isPast && (
// //           <button
// //             onClick={handleRegister}
// //             className="mt-4 rounded-full px-4 py-2 text-sm font-semibold bg-indigo-500 text-white hover:bg-indigo-700 transition"
// //           >
// //             Register Now
// //           </button>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // /* Tab Button */
// // function TabButton({ label, active, onClick }) {
// //   return (
// //     <button
// //       onClick={onClick}
// //       className={`rounded-full px-5 py-2 text-sm font-medium ${
// //         active
// //           ? "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white"
// //           : "border border-white/25 bg-white/10 text-white"
// //       }`}
// //     >
// //       {label}
// //     </button>
// //   );
// // }

// // /* Empty State */
// // function EmptyState({ message }) {
// //   return (
// //     <div className="rounded-2xl border border-white/20 bg-white/10 px-5 py-6 text-center text-sm text-blue-100/80 shadow-lg backdrop-blur-2xl">
// //       {message}
// //     </div>
// //   );
// // }
// import React, { useState } from "react";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import fsd from "../../../assets/model.jpeg";
// import ts from "../../../assets/ts.jpeg";
// import WebinarRegisterPopup from "./WebinarForm"; // ✅ adjust path if needed

// /**
//  * Sessions Data
//  */
// const sessions = {
//   upcoming: [
//     {
//       id: 2,
//       img: ts,
//       title: "Build & Deploy Your Personal Portfolio using AI (Tamil)",
//       date: "25th Feb 2026 (Every Wednesday)",
//       time: "2:30hrs",
//       duration: "Live Online (Hands-on)",
//       description:
//         "A One-day intensive Webinar designed to build structured, type-safe React applications with real workflows.",
//     },
//   ],

//   past: [
//     {
//       id: 1,
//       img: fsd,
//       title: "Full Stack + AI Masterclass",
//       date: "3rd 4th & 5th Feb 2026",
//       time: "7.30 pm to 9 pm",
//       duration: "1:30 hours",
//       description:
//         "Wise Sessions by Wrench Wise - Live Expert-Led Micro Sessions: The Skill Combo That Gets You Hired in 2026",
//       seats: 120,
//     },
//   ],

//   "about-to-come": [],
// };

// export default function WebinarsSection() {
//   const [activeTab, setActiveTab] = useState("upcoming");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedSession, setSelectedSession] = useState(null);
//   const [showSuccessPopup, setShowSuccessPopup] = useState(false);

//   const list = sessions[activeTab] || [];

//   const openBookingForm = (session) => {
//     setSelectedSession(session);
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setSelectedSession(null);
//   };

//   return (
//     <>
//       {/* MAIN SECTION */}
//       <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3b0dab] via-[#142c85] to-[#1b0d54] py-16 shadow-2xl">
//         {/* Glow blobs */}
//         <div className="pointer-events-none absolute inset-0">
//           <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-pink-500/40 blur-3xl" />
//           <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-indigo-500/40 blur-3xl" />
//         </div>

//         {/* Success Popup */}
//         {showSuccessPopup && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
//             <div className="rounded-3xl bg-white p-6 text-center max-w-sm">
//               <h3 className="text-xl font-semibold mb-2">
//                 🎉 Registration Successful!
//               </h3>
//               <p className="text-gray-600 text-sm mb-5">
//                 Join our WhatsApp group for updates.
//               </p>

//               <a
//                 href="https://chat.whatsapp.com/IBnTT8Jt4vH5cSP0Qr0pOO?mode=gi_t"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="rounded-full bg-green-500 px-6 py-3 text-white font-semibold inline-block"
//               >
//                 Join WhatsApp Group
//               </a>

//               <button
//                 onClick={() => setShowSuccessPopup(false)}
//                 className="mt-4 w-full rounded-full border border-gray-300 px-6 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition"
//                 type="button"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         )}

//         <div className="relative mx-auto max-w-6xl px-4">
//           {/* Heading */}
//           <div className="text-center mb-10">
//             <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
//               Wise Sessions by Wrench Wise
//             </h2>
//           </div>

//           {/* Tabs */}
//           <div className="mb-8 flex justify-center gap-3 flex-wrap">
//             <TabButton
//               label={`Upcoming (${sessions.upcoming.length})`}
//               active={activeTab === "upcoming"}
//               onClick={() => setActiveTab("upcoming")}
//             />
//             <TabButton
//               label="Past Sessions"
//               active={activeTab === "past"}
//               onClick={() => setActiveTab("past")}
//             />
//           </div>

//           {/* Cards */}
//           <div className="mx-auto max-w-4xl space-y-4">
//             {list.length > 0 ? (
//               list.map((session) => (
//                 <SessionCard
//                   key={session.id}
//                   session={session}
//                   type={activeTab}
//                   onBook={() => openBookingForm(session)}
//                 />
//               ))
//             ) : (
//               <EmptyState message="No sessions available yet." />
//             )}
//           </div>
//         </div>
//       </section>

//       <ToastContainer position="top-center" autoClose={4000} />

//       {/* ✅ Webinar Popup Form (same as other pages) */}
//       <WebinarRegisterPopup
//         isOpen={isModalOpen}
//         onClose={closeModal}
//         sessionTitle={selectedSession?.title || "Webinar"}
//         onSuccess={() => setShowSuccessPopup(true)}
//       />
//     </>
//   );
// }

// /* Session Card */
// function SessionCard({ session, type, onBook }) {
//   const isPast = type === "past";

//   return (
//     <div className="flex flex-col md:flex-row gap-4 rounded-3xl border border-white/20 bg-white/10 px-5 py-5 shadow-lg backdrop-blur-2xl">
//       <div className="md:w-40 flex-shrink-0">
//         <img
//           src={session.img}
//           alt={session.title}
//           className="rounded-2xl object-cover w-full h-full"
//         />
//       </div>

//       <div className="flex-1">
//         <h3 className="text-lg font-semibold text-white">{session.title}</h3>

//         <p className="text-sm text-blue-100/80">
//           {session.date} • {session.time} • {session.duration}
//         </p>

//         <p className="mt-3 text-sm text-blue-100/80">{session.description}</p>

//         {/* ✅ Only Upcoming shows button */}
//         {!isPast && (
//           <button
//             onClick={onBook}
//             className="mt-4 rounded-full px-4 py-2 text-sm font-semibold bg-indigo-500 text-white hover:bg-indigo-700 transition"
//           >
//             Register Now
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }

// /* Tab Button */
// function TabButton({ label, active, onClick }) {
//   return (
//     <button
//       onClick={onClick}
//       className={`rounded-full px-5 py-2 text-sm font-medium ${
//         active
//           ? "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white"
//           : "border border-white/25 bg-white/10 text-white"
//       }`}
//     >
//       {label}
//     </button>
//   );
// }

// /* Empty State */
// function EmptyState({ message }) {
//   return (
//     <div className="rounded-2xl border border-white/20 bg-white/10 px-5 py-6 text-center text-sm text-blue-100/80 shadow-lg backdrop-blur-2xl">
//       {message}
//     </div>
//   );
// }
import React, { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import fsd from "../../../assets/model.jpeg";
import ts from "../../../assets/ts.jpeg";
import WebinarRegisterPopup from "./WebinarForm"; // ✅ adjust path if needed

const sessions = {
  upcoming: [
    {
      id: 2,
      img: ts,
      title: "Build & Deploy Your Personal Portfolio using AI (Tamil)",
      date: "Coming Wednesday",
      time: "2hrs",
      duration: "Live Online (Hands-on)",
      description:
        "A One-day intensive Webinar designed to build structured, type-safe React applications with real workflows.",
    },
  ],

  past: [
    {
      id: 1,
      img: fsd,
      title: "Full Stack + AI Masterclass",
      date: "3rd 4th & 5th Feb 2026",
      time: "7.30 pm to 9 pm",
      duration: "1:30 hours",
      description:
        "Wise Sessions by Wrench Wise - Live Expert-Led Micro Sessions: The Skill Combo That Gets You Hired in 2026",
      seats: 120,
    },
  ],

  "about-to-come": [],
};

export default function WebinarsSection() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const list = sessions[activeTab] || [];

  const openBookingForm = (session) => {
    setSelectedSession(session);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedSession(null);
  };

  return (
    <>
      {/* MAIN SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3b0dab] via-[#142c85] to-[#1b0d54] py-16 shadow-2xl">
        {/* Glow blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-pink-500/40 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-indigo-500/40 blur-3xl" />
        </div>

        {/* ✅ Stylish Success Popup (from Hero) */}
        {showSuccessPopup && (
          <div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4 backdrop-blur-sm"
            onClick={() => setShowSuccessPopup(false)}
          >
            <div
              className="bg-gradient-to-br from-gray-900 to-indigo-950 rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl transform transition-all"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Success Icon with Animation */}
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-green-500/20 rounded-full blur-xl animate-pulse"></div>
                  <div className="relative bg-gradient-to-br from-green-400 to-emerald-600 rounded-full p-4 shadow-lg shadow-green-500/30">
                    <svg
                      className="h-12 w-12 text-white"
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

              {/* Thank You Message */}
              <h3 className="text-2xl font-bold text-center mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Registration Successful!
              </h3>

              <p className="text-center text-white/70 mb-6">
                You're all set for the webinar
              </p>

              {/* WhatsApp Card */}
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 mb-6 border border-white/20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-green-500/20 rounded-full p-2">
                    <svg
                      className="h-5 w-5 text-green-400"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.118 1.524 5.85L.044 24l6.326-1.46C8.084 23.444 10.004 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.856 0-3.638-.498-5.174-1.424l-.371-.222-3.758.869.986-3.64-.242-.392C2.45 15.868 2 13.99 2 12 2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">
                      Join WhatsApp Community
                    </h4>
                    <p className="text-xs text-white/60">
                      Get updates, session links & network
                    </p>
                  </div>
                </div>

                <a
                  href="https://chat.whatsapp.com/EpES3Vhlcg1Gub9VulcxKu?mode=gi_t"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl px-5 py-3 font-semibold transition-all duration-300 shadow-lg shadow-green-500/30"
                >
                  <span className="flex items-center gap-2">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.118 1.524 5.85L.044 24l6.326-1.46C8.084 23.444 10.004 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.856 0-3.638-.498-5.174-1.424l-.371-.222-3.758.869.986-3.64-.242-.392C2.45 15.868 2 13.99 2 12 2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
                    </svg>
                    <span>Join WhatsApp Group</span>
                  </span>
                  <svg
                    className="h-4 w-4 group-hover:translate-x-1 transition-transform"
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

              <div className="text-center mb-6">
                <p className="text-sm text-white/50">
                  You'll receive session details on your email & WhatsApp
                </p>
              </div>

              <button
                onClick={() => setShowSuccessPopup(false)}
                className="w-full rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-2 group"
                type="button"
              >
                <span>Close</span>
                <svg
                  className="h-4 w-4 group-hover:rotate-90 transition-transform"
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

        {/* Main Content */}
        <div className="relative mx-auto max-w-6xl px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Wise Sessions by Wrench Wise
            </h2>
          </div>

          <div className="mb-8 flex justify-center gap-3 flex-wrap">
            <TabButton
              label={`Upcoming (${sessions.upcoming.length})`}
              active={activeTab === "upcoming"}
              onClick={() => setActiveTab("upcoming")}
            />
            <TabButton
              label="Past Sessions"
              active={activeTab === "past"}
              onClick={() => setActiveTab("past")}
            />
          </div>

          <div className="mx-auto max-w-4xl space-y-4">
            {list.length > 0 ? (
              list.map((session) => (
                <SessionCard
                  key={session.id}
                  session={session}
                  type={activeTab}
                  onBook={() => openBookingForm(session)}
                />
              ))
            ) : (
              <EmptyState message="No sessions available yet." />
            )}
          </div>
        </div>
      </section>

      <ToastContainer position="top-center" autoClose={4000} />

      {/* ✅ Webinar Popup Form */}
      <WebinarRegisterPopup
        isOpen={isModalOpen}
        onClose={closeModal}
        sessionTitle={selectedSession?.title || "Webinar"}
        onSuccess={() => setShowSuccessPopup(true)}
      />
    </>
  );
}

/* Session Card */
function SessionCard({ session, type, onBook }) {
  const isPast = type === "past";
  return (
    <div className="flex flex-col md:flex-row gap-4 rounded-3xl border border-white/20 bg-white/10 px-5 py-5 shadow-lg backdrop-blur-2xl">
      <div className="md:w-40 flex-shrink-0">
        <img
          src={session.img}
          alt={session.title}
          className="rounded-2xl object-cover w-full h-full"
        />
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-semibold text-white">{session.title}</h3>
        <p className="text-sm text-blue-100/80">
          {session.date} • {session.time} • {session.duration}
        </p>
        <p className="mt-3 text-sm text-blue-100/80">{session.description}</p>

        {!isPast && (
          <button
            onClick={onBook}
            className="mt-4 rounded-full px-4 py-2 text-sm font-semibold bg-indigo-500 text-white hover:bg-indigo-700 transition"
          >
           🎯 Secure My Free Seat 
          </button>
        )}
      </div>
    </div>
  );
}

/* Tab Button */
function TabButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-5 py-2 text-sm font-medium ${
        active
          ? "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white"
          : "border border-white/25 bg-white/10 text-white"
      }`}
    >
      {label}
    </button>
  );
}

/* Empty State */
function EmptyState({ message }) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 px-5 py-6 text-center text-sm text-blue-100/80 shadow-lg backdrop-blur-2xl">
      {message}
    </div>
  );
}
