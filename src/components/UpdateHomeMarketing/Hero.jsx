

// // import { useState, useEffect } from "react";
// // import { ArrowRight, CheckCircle2, ChevronDown, User, Mail, Phone, Check, CalendarCheck } from "lucide-react";

// // const qualifications = [
// //   "Diploma", "B.E / B.Tech", "B.Sc", "BCA", "B.Com",
// //   "BA", "M.E / M.Tech", "M.Sc", "MCA", "MBA", "Other"
// // ];

// // const getNextThreeDays = () => {
// //   const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// //   const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// //   const labels = ["Today", "Tomorrow", "Day After"];
// //   return Array.from({ length: 3 }, (_, i) => {
// //     const d = new Date();
// //     d.setDate(d.getDate() + i);
// //     return {
// //       label: labels[i],
// //       date: d.getDate(),
// //       month: months[d.getMonth()],
// //       day: days[d.getDay()],
// //     };
// //   });
// // };

// // const timeSlots = ["9am–12pm", "12pm–3pm", "3pm–6pm", "6pm–9pm"];

// // function InputField({ label, type = "text", placeholder, value, onChange, icon: Icon, valid }) {
// //   return (
// //     <div className="relative mb-3">
// //       <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{label}</label>
// //       <div className="relative">
// //         {Icon && (
// //           <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
// //             <Icon size={16} />
// //           </span>
// //         )}
// //         <input
// //           type={type}
// //           placeholder={placeholder}
// //           value={value}
// //           onChange={onChange}
// //           className={`w-full ${Icon ? "pl-9" : "pl-3"} pr-10 py-3 rounded-xl border-2 text-sm font-medium bg-white/80 outline-none transition-all duration-200
// //             ${valid === true ? "border-emerald-400 bg-emerald-50/60" : valid === false ? "border-red-300" : "border-gray-200 focus:border-emerald-400"}`}
// //         />
// //         {valid === true && (
// //           <span className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500">
// //             <Check size={16} strokeWidth={3} />
// //           </span>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // export default function HeroSection() {
// //   const [isVisible, setIsVisible] = useState(false);
// //   const [step, setStep] = useState(1);
// //   const [showSuccess, setShowSuccess] = useState(false);
// //   const [countdown, setCountdown] = useState(5);

// //   // Form 1
// //   const [name, setName] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [phone, setPhone] = useState("");

// //   // Form 2
// //   const [role, setRole] = useState("");
// //   const [qualification, setQualification] = useState("");
// //   const [gradYear, setGradYear] = useState("");
// //   const [selectedDate, setSelectedDate] = useState(null);
// //   const [selectedTime, setSelectedTime] = useState("");

// //   const days = getNextThreeDays();

// //   useEffect(() => {
// //     const t = setTimeout(() => setIsVisible(true), 100);
// //     return () => clearTimeout(t);
// //   }, []);

// //    useEffect(() => {
// //     if (name || email || phone) {
// //       window.history.replaceState(null, "", "#Form");
// //     }
// //   }, [name, email, phone]);

// //   // Countdown + auto-reset after submit
// //   useEffect(() => {
// //     if (!showSuccess) return;
// //     setCountdown(5);
// //     const interval = setInterval(() => {
// //       setCountdown((c) => {
// //         if (c <= 1) { clearInterval(interval); return 0; }
// //         return c - 1;
// //       });
// //     }, 1000);
// //     const resetTimer = setTimeout(() => {
// //       setShowSuccess(false);
// //       setStep(1);
// //       setName(""); setEmail(""); setPhone("");
// //       setRole(""); setQualification(""); setGradYear("");
// //       setSelectedDate(null); setSelectedTime("");
// //     }, 5000);
// //     return () => { clearInterval(interval); clearTimeout(resetTimer); };
// //   }, [showSuccess]);

// //   const validateName = name.trim().length >= 2 ? true : name.length > 0 ? false : null;
// //   const validateEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? true : email.length > 0 ? false : null;
// //   const validatePhone = /^[6-9]\d{9}$/.test(phone) ? true : phone.length > 0 ? false : null;
// //   const form1Valid = validateName === true && validateEmail === true && validatePhone === true;

// //   const handleContinue = () => { if (form1Valid) setStep(2); };
// //   const handleSchedule = () => setShowSuccess(true);

// //   const bullets = [
// //     "Become job-ready with structured learning paths",
// //     "Work on projects similar to what top engineers and developers build",
// //     "Learn from mentors with real industry and teaching experience",
// //     "Career support and interview preparation included",
// //     "Industry-recognised completion certificate upon successful completion",
// //   ];

// //   return (
// //     <section
// //     id="hero-form"
// //     className="bg-white relative overflow-hidden flex items-center py-8 px-4">
// //       <div className="absolute inset-0 overflow-hidden pointer-events-none">
// //         <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-50 rounded-full filter blur-3xl opacity-60" />
// //         <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-cyan-50 rounded-full filter blur-3xl opacity-60" />
// //         <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-emerald-50 rounded-full filter blur-3xl opacity-40" />
// //       </div>

// //       <div className="max-w-7xl mx-auto w-full relative z-10 px-8 lg:px-16">
// //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

// //           {/* LEFT */}
// //           <div className={`mt-14 transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
// //             <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full mb-3 tracking-wide uppercase">
// //               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
// //               Now Enrolling — Limited Seats
// //             </div>
// //             <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-3">
// //               Learn the Skills{" "}
// //               <span className="text-emerald-600 underline underline-offset-4 decoration-emerald-400 decoration-2">Companies</span>{" "}
// //               Are Hiring For
// //             </h1>
// //             <p className="text-base text-gray-600 font-medium mb-4 leading-relaxed">
// //               Career-focused programs in Tech and Engineering that{" "}
// //               <span className="text-gray-800 font-semibold">prepare you for real jobs.</span>
// //             </p>
// //             <ul className="space-y-2 mb-5">
// //               {bullets.map((b, i) => (
// //                 <li key={i} className="flex items-start gap-3 transition-all duration-500 ease-out"
// //                   style={{ transitionDelay: `${300 + i * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? "translateX(0)" : "translateX(-16px)" }}>
// //                   <span className="mt-0.5 flex-shrink-0"><CheckCircle2 size={19} className="text-emerald-500" strokeWidth={2.5} /></span>
// //                   <span className="text-gray-700 text-sm font-medium leading-snug">{b}</span>
// //                 </li>
// //               ))}
// //             </ul>
// //             <div className="flex items-center gap-4 mt-2">
// //               <div className="flex -space-x-2">
// //                 {["#10b981", "#0891b2", "#6366f1", "#f59e0b"].map((c, i) => (
// //                   <div key={i} className="w-8 h-8 rounded-full border-2 border-white" style={{ backgroundColor: c, zIndex: 4 - i }} />
// //                 ))}
// //               </div>
// //               <p className="text-sm text-gray-500 font-medium">
// //                 <span className="text-gray-800 font-bold">2,400+</span> students already enrolled
// //               </p>
// //             </div>
// //           </div>

// //           {/* RIGHT: Form Card */}
// //           <div className={`transition-all duration-700 ease-out delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
// //             <div className="relative min-h-[560px] bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-emerald-100/60 border border-white/70 overflow-hidden">

// //               {/* Card header */}
// //               <div className="bg-gradient-to-r from-emerald-600 to-cyan-600 px-6 py-4">
       
// //                 <h3 className="text-white text-xl font-bold">Book a Free 1:1 Session with a Career Expert</h3>
                
// //               </div>

// //               {/* Form body */}
// //               <div className="px-6 pb-5 pt-3 relative overflow-hidden">

// //                 {/* Blur overlay when success is showing */}
// //                 {showSuccess && (
// //                   <div className="absolute inset-0 backdrop-blur-sm bg-white/40 z-10 rounded-b-3xl" />
// //                 )}

// //                 {/* Form 1 */}
// //                 <div className="transition-all duration-500 ease-in-out"
// //                   style={{
// //                     transform: step === 1 ? "translateX(0)" : "translateX(-110%)",
// //                     opacity: step === 1 ? 1 : 0,
// //                     position: step === 1 ? "relative" : "absolute",
// //                     width: "100%", top: 0, left: 0,
// //                     paddingRight: step === 1 ? 0 : "28px",
// //                     paddingLeft: step === 1 ? 0 : "28px",
// //                   }}>
// //                   <InputField label="Full Name" placeholder="e.g. Rahul Sharma" value={name} onChange={e => setName(e.target.value)} icon={User} valid={validateName} />
// //                   <InputField label="Email Address" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} icon={Mail} valid={validateEmail} />
// //                   <InputField label="Phone Number" type="tel" placeholder="10-digit mobile number" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} icon={Phone} valid={validatePhone} />
// //                   <button onClick={handleContinue} disabled={!form1Valid}
// //                     className={`w-full mt-2 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300
// //                       ${form1Valid ? "bg-gradient-to-r from-emerald-600 to-cyan-600 text-white shadow-lg shadow-emerald-200 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
// //                     Click to Know More <ArrowRight size={16} strokeWidth={2.5} />
// //                   </button>
// //                   <p className="text-center text-xs text-gray-400 mt-3">🔒 Your details are safe and never shared.</p>
// //                 </div>

// //                 {/* Form 2 */}
// //                 <div className="transition-all duration-500 ease-in-out"
// //                   style={{
// //                     transform: step === 2 ? "translateX(0)" : "translateX(110%)",
// //                     opacity: step === 2 ? 1 : 0,
// //                     position: step === 2 ? "relative" : "absolute",
// //                     width: "100%", top: 0, left: step === 2 ? 0 : "28px",
// //                   }}>
// //                   <div className="mb-4">
// //                     <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">I am a</label>
// //                     <div className="grid grid-cols-3 gap-2">
// //                       {["Working Professional", "Job Seeker", "Student"].map((r) => (
// //                         <button key={r} onClick={() => setRole(r)}
// //                           className={`py-2.5 px-2 rounded-xl border-2 text-xs font-bold text-center transition-all duration-200
// //                             ${role === r ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm shadow-emerald-100" : "border-gray-200 text-gray-500 hover:border-emerald-300 hover:text-emerald-600"}`}>
// //                           {r}
// //                         </button>
// //                       ))}
// //                     </div>
// //                   </div>

// //                   <div className="grid grid-cols-2 gap-3 mb-4">
// //                     <div>
// //                       <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Qualification</label>
// //                       <div className="relative">
// //                         <select value={qualification} onChange={e => setQualification(e.target.value)}
// //                           className={`w-full pl-3 pr-7 py-2.5 rounded-xl border-2 text-xs font-semibold bg-white outline-none appearance-none transition-all duration-200
// //                             ${qualification ? "border-emerald-400 text-gray-800" : "border-gray-200 text-gray-400"}`}>
// //                           <option value="">Select</option>
// //                           {qualifications.map(q => <option key={q} value={q}>{q}</option>)}
// //                         </select>
// //                         <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
// //                         {qualification && <span className="absolute right-6 top-1/2 -translate-y-1/2 text-emerald-500"><Check size={11} strokeWidth={3} /></span>}
// //                       </div>
// //                     </div>
// //                     <div>
// //                       <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Grad Year</label>
// //                       <div className="relative">
// //                         <select value={gradYear} onChange={e => setGradYear(e.target.value)}
// //                           className={`w-full pl-3 pr-7 py-2.5 rounded-xl border-2 text-xs font-semibold bg-white outline-none appearance-none transition-all duration-200
// //                             ${gradYear ? "border-emerald-400 text-gray-800" : "border-gray-200 text-gray-400"}`}>
// //                           <option value="">Select</option>
// //                           {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - 4 + i).map(y => (
// //                             <option key={y} value={y}>{y}</option>
// //                           ))}
// //                         </select>
// //                         <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
// //                         {gradYear && <span className="absolute right-6 top-1/2 -translate-y-1/2 text-emerald-500"><Check size={11} strokeWidth={3} /></span>}
// //                       </div>
// //                     </div>
// //                   </div>

// //                   <div className="mb-4">
// //                     <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Preferred Date</label>
// //                     <div className="grid grid-cols-3 gap-2">
// //                       {days.map((d, i) => (
// //                         <button key={i} onClick={() => setSelectedDate(i)}
// //                           className={`py-2.5 rounded-xl border-2 text-center transition-all duration-200
// //                             ${selectedDate === i ? "border-emerald-500 bg-gradient-to-b from-emerald-500 to-emerald-600 text-white shadow-md shadow-emerald-200" : "border-gray-200 bg-white hover:border-emerald-300"}`}>
// //                           <div className={`text-[10px] font-bold uppercase tracking-wide ${selectedDate === i ? "text-emerald-100" : "text-emerald-500"}`}>{d.label}</div>
// //                           <div className={`text-sm font-extrabold mt-0.5 ${selectedDate === i ? "text-white" : "text-gray-800"}`}>{d.date} {d.month}</div>
// //                           <div className={`text-[10px] mt-0.5 ${selectedDate === i ? "text-emerald-100" : "text-gray-400"}`}>{d.day}</div>
// //                         </button>
// //                       ))}
// //                     </div>
// //                   </div>

// //                   <div className="mb-5">
// //                     <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Preferred Time</label>
// //                     <div className="grid grid-cols-2 gap-2">
// //                       {timeSlots.map((t) => (
// //                         <button key={t} onClick={() => setSelectedTime(t)}
// //                           className={`py-2.5 rounded-xl border-2 text-xs font-bold transition-all duration-200
// //                             ${selectedTime === t ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm" : "border-gray-200 text-gray-500 hover:border-emerald-300 hover:text-emerald-600"}`}>
// //                           {t}
// //                         </button>
// //                       ))}
// //                     </div>
// //                   </div>

// //                   <button onClick={handleSchedule}
// //                     className="w-full py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-600 to-cyan-600 text-white shadow-lg shadow-emerald-200 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2">
// //                     Schedule My Session ✓
// //                   </button>
// //                 </div>
// //               </div>

// //               {/* SUCCESS POPUP */}
// //               <div className={`absolute inset-0 z-20 flex items-center justify-center px-6 transition-all duration-500
// //                 ${showSuccess ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-90 pointer-events-none"}`}>
// //                 <div className="bg-white rounded-2xl shadow-2xl shadow-emerald-100 border border-emerald-100 px-8 py-8 text-center w-full max-w-xs mx-auto">
// //                   <div className="flex items-center justify-center mb-4">
// //                     <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-200 animate-bounce">
// //                       <CalendarCheck size={30} className="text-white" strokeWidth={2} />
// //                     </div>
// //                   </div>
// //                   <h3 className="text-gray-900 text-lg font-extrabold mb-2">Thank You for Registering! 🎉</h3>
// //                   <p className="text-gray-500 text-sm leading-relaxed">
// //                     Our team will contact you shortly to confirm your session.
// //                   </p>
// //                 </div>
// //               </div>

// //             </div>
// //           </div>

// //         </div>
// //       </div>
// //     </section>
// //   );
// // }


// import { useState, useEffect } from "react";
// import { ArrowRight, CheckCircle2, ChevronDown, User, Mail, Phone, Check, CalendarCheck } from "lucide-react";

// const qualifications = [
//   "Diploma", "B.E / B.Tech", "B.Sc", "BCA", "B.Com",
//   "BA", "M.E / M.Tech", "M.Sc", "MCA", "MBA", "Other"
// ];

// const getNextThreeDays = () => {
//   const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
//   const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
//   const labels = ["Today", "Tomorrow", "Day After"];
//   return Array.from({ length: 3 }, (_, i) => {
//     const d = new Date();
//     d.setDate(d.getDate() + i);
//     return {
//       label: labels[i],
//       date: d.getDate(),
//       month: months[d.getMonth()],
//       day: days[d.getDay()],
//     };
//   });
// };

// const timeSlots = ["9am–12pm", "12pm–3pm", "3pm–6pm", "6pm–9pm"];

// function InputField({ label, type = "text", placeholder, value, onChange, icon: Icon, valid }) {
//   return (
//     <div className="relative mb-3">
//       <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{label}</label>
//       <div className="relative">
//         {Icon && (
//           <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
//             <Icon size={16} />
//           </span>
//         )}
//         <input
//           type={type}
//           placeholder={placeholder}
//           value={value}
//           onChange={onChange}
//           className={`w-full ${Icon ? "pl-9" : "pl-3"} pr-10 py-3 rounded-xl border-2 text-sm font-medium bg-white/80 outline-none transition-all duration-200
//             ${valid === true ? "border-emerald-400 bg-emerald-50/60" : valid === false ? "border-red-300" : "border-gray-200 focus:border-emerald-400"}`}
//         />
//         {valid === true && (
//           <span className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500">
//             <Check size={16} strokeWidth={3} />
//           </span>
//         )}
//       </div>
//     </div>
//   );
// }

// export default function HeroSection() {
//   const [isVisible, setIsVisible] = useState(false);
//   const [step, setStep] = useState(1);
//   const [showSuccess, setShowSuccess] = useState(false);
//   const [countdown, setCountdown] = useState(5);

//   // Form 1
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");

//   // Form 2
//   const [role, setRole] = useState("");
//   const [qualification, setQualification] = useState("");
//   const [gradYear, setGradYear] = useState("");
//   const [selectedDate, setSelectedDate] = useState(null);
//   const [selectedTime, setSelectedTime] = useState("");

//   const days = getNextThreeDays();

//   useEffect(() => {
//     const t = setTimeout(() => setIsVisible(true), 100);
//     return () => clearTimeout(t);
//   }, []);

//   useEffect(() => {
//     if (name || email || phone) {
//       window.history.replaceState(null, "", "#Form");
//     }
//   }, [name, email, phone]);

//   // Countdown + auto-reset after submit
//   useEffect(() => {
//     if (!showSuccess) return;
//     setCountdown(5);
//     const interval = setInterval(() => {
//       setCountdown((c) => {
//         if (c <= 1) { clearInterval(interval); return 0; }
//         return c - 1;
//       });
//     }, 1000);
//     const resetTimer = setTimeout(() => {
//       setShowSuccess(false);
//       setStep(1);
//       setName(""); setEmail(""); setPhone("");
//       setRole(""); setQualification(""); setGradYear("");
//       setSelectedDate(null); setSelectedTime("");
//     }, 5000);
//     return () => { clearInterval(interval); clearTimeout(resetTimer); };
//   }, [showSuccess]);

//   const validateName = name.trim().length >= 2 ? true : name.length > 0 ? false : null;
//   const validateEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? true : email.length > 0 ? false : null;
//   const validatePhone = /^[6-9]\d{9}$/.test(phone) ? true : phone.length > 0 ? false : null;
//   const form1Valid = validateName === true && validateEmail === true && validatePhone === true;

//   const handleContinue = () => { if (form1Valid) setStep(2); };
//   const handleSchedule = () => setShowSuccess(true);

//   const bullets = [
//     "Become job-ready with structured learning paths",
//     "Work on projects similar to what top engineers and developers build",
//     "Learn from mentors with real industry and teaching experience",
//     "Career support and interview preparation included",
//     "Industry-recognised completion certificate upon successful completion",
//   ];

//   return (
//     <section
//       id="hero-form"
//       className="bg-gradient-to-br from-emerald-50 to-cyan-50 relative overflow-hidden flex items-center py-8 px-4 min-h-screen"
//     >
//       {/* Animated Background Elements - Exact match from CSEPage */}
//       <div className="absolute inset-0 overflow-hidden">
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
//         <div className="absolute top-40 left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
//       </div>

//       {/* Animation Styles */}
//       <style>{`
//         @keyframes blob {
//           0% { transform: translate(0px, 0px) scale(1); }
//           33% { transform: translate(30px, -50px) scale(1.1); }
//           66% { transform: translate(-20px, 20px) scale(0.9); }
//           100% { transform: translate(0px, 0px) scale(1); }
//         }
        
//         .animate-blob {
//           animation: blob 7s infinite;
//         }
        
//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }
        
//         .animation-delay-4000 {
//           animation-delay: 4s;
//         }
        
//         .filter {
//           filter: blur(40px);
//         }
//       `}</style>

//       <div className="max-w-7xl mx-auto w-full relative z-10 px-8 lg:px-16">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
//           {/* LEFT */}
//           <div className={`mt-14 transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
//             <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full mb-3 tracking-wide uppercase">
//               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
//               Now Enrolling — Limited Seats
//             </div>
//             <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-3">
//               Learn the Skills{" "}
//               <span className="text-emerald-600 underline underline-offset-4 decoration-emerald-400 decoration-2">Companies</span>{" "}
//               Are Hiring For
//             </h1>
//             <p className="text-base text-gray-600 font-medium mb-4 leading-relaxed">
//               Career-focused programs in Tech and Engineering that{" "}
//               <span className="text-gray-800 font-semibold">prepare you for real jobs.</span>
//             </p>
//             <ul className="space-y-2 mb-5">
//               {bullets.map((b, i) => (
//                 <li key={i} className="flex items-start gap-3 transition-all duration-500 ease-out"
//                   style={{ transitionDelay: `${300 + i * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? "translateX(0)" : "translateX(-16px)" }}>
//                   <span className="mt-0.5 flex-shrink-0"><CheckCircle2 size={19} className="text-emerald-500" strokeWidth={2.5} /></span>
//                   <span className="text-gray-700 text-sm font-medium leading-snug">{b}</span>
//                 </li>
//               ))}
//             </ul>
//             <div className="flex items-center gap-4 mt-2">
//               <div className="flex -space-x-2">
//                 {["#10b981", "#0891b2", "#6366f1", "#f59e0b"].map((c, i) => (
//                   <div key={i} className="w-8 h-8 rounded-full border-2 border-white" style={{ backgroundColor: c, zIndex: 4 - i }} />
//                 ))}
//               </div>
//               <p className="text-sm text-gray-500 font-medium">
//                 <span className="text-gray-800 font-bold">2,400+</span> students already enrolled
//               </p>
//             </div>
//           </div>

//           {/* RIGHT: Form Card */}
//           <div className={`transition-all duration-700 ease-out delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
//             <div className="relative min-h-[560px] bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-emerald-100/60 border border-white/70 overflow-hidden">
//               {/* Card header */}
//               <div className="bg-gradient-to-r from-emerald-600 to-cyan-600 px-6 py-4">
//                 <h3 className="text-white text-xl font-bold">Book a Free 1:1 Session with a Career Expert</h3>
//               </div>

//               {/* Form body */}
//               <div className="px-6 pb-5 pt-3 relative overflow-hidden">
//                 {/* Blur overlay when success is showing */}
//                 {showSuccess && (
//                   <div className="absolute inset-0 backdrop-blur-sm bg-white/40 z-10 rounded-b-3xl" />
//                 )}

//                 {/* Form 1 */}
//                 <div className="transition-all duration-500 ease-in-out"
//                   style={{
//                     transform: step === 1 ? "translateX(0)" : "translateX(-110%)",
//                     opacity: step === 1 ? 1 : 0,
//                     position: step === 1 ? "relative" : "absolute",
//                     width: "100%", top: 0, left: 0,
//                     paddingRight: step === 1 ? 0 : "28px",
//                     paddingLeft: step === 1 ? 0 : "28px",
//                   }}>
//                   <InputField label="Full Name" placeholder="e.g. Rahul Sharma" value={name} onChange={e => setName(e.target.value)} icon={User} valid={validateName} />
//                   <InputField label="Email Address" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} icon={Mail} valid={validateEmail} />
//                   <InputField label="Phone Number" type="tel" placeholder="10-digit mobile number" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} icon={Phone} valid={validatePhone} />
//                   <button onClick={handleContinue} disabled={!form1Valid}
//                     className={`w-full mt-2 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300
//                       ${form1Valid ? "bg-gradient-to-r from-emerald-600 to-cyan-600 text-white shadow-lg shadow-emerald-200 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
//                     Click to Know More <ArrowRight size={16} strokeWidth={2.5} />
//                   </button>
//                   <p className="text-center text-xs text-gray-400 mt-3">🔒 Your details are safe and never shared.</p>
//                 </div>

//                 {/* Form 2 */}
//                 <div className="transition-all duration-500 ease-in-out"
//                   style={{
//                     transform: step === 2 ? "translateX(0)" : "translateX(110%)",
//                     opacity: step === 2 ? 1 : 0,
//                     position: step === 2 ? "relative" : "absolute",
//                     width: "100%", top: 0, left: step === 2 ? 0 : "28px",
//                   }}>
//                   <div className="mb-4">
//                     <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">I am a</label>
//                     <div className="grid grid-cols-3 gap-2">
//                       {["Working Professional", "Job Seeker", "Student"].map((r) => (
//                         <button key={r} onClick={() => setRole(r)}
//                           className={`py-2.5 px-2 rounded-xl border-2 text-xs font-bold text-center transition-all duration-200
//                             ${role === r ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm shadow-emerald-100" : "border-gray-200 text-gray-500 hover:border-emerald-300 hover:text-emerald-600"}`}>
//                           {r}
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-2 gap-3 mb-4">
//                     <div>
//                       <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Qualification</label>
//                       <div className="relative">
//                         <select value={qualification} onChange={e => setQualification(e.target.value)}
//                           className={`w-full pl-3 pr-7 py-2.5 rounded-xl border-2 text-xs font-semibold bg-white outline-none appearance-none transition-all duration-200
//                             ${qualification ? "border-emerald-400 text-gray-800" : "border-gray-200 text-gray-400"}`}>
//                           <option value="">Select</option>
//                           {qualifications.map(q => <option key={q} value={q}>{q}</option>)}
//                         </select>
//                         <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
//                         {qualification && <span className="absolute right-6 top-1/2 -translate-y-1/2 text-emerald-500"><Check size={11} strokeWidth={3} /></span>}
//                       </div>
//                     </div>
//                     <div>
//                       <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Grad Year</label>
//                       <div className="relative">
//                         <select value={gradYear} onChange={e => setGradYear(e.target.value)}
//                           className={`w-full pl-3 pr-7 py-2.5 rounded-xl border-2 text-xs font-semibold bg-white outline-none appearance-none transition-all duration-200
//                             ${gradYear ? "border-emerald-400 text-gray-800" : "border-gray-200 text-gray-400"}`}>
//                           <option value="">Select</option>
//                           {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - 4 + i).map(y => (
//                             <option key={y} value={y}>{y}</option>
//                           ))}
//                         </select>
//                         <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
//                         {gradYear && <span className="absolute right-6 top-1/2 -translate-y-1/2 text-emerald-500"><Check size={11} strokeWidth={3} /></span>}
//                       </div>
//                     </div>
//                   </div>

//                   <div className="mb-4">
//                     <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Preferred Date</label>
//                     <div className="grid grid-cols-3 gap-2">
//                       {days.map((d, i) => (
//                         <button key={i} onClick={() => setSelectedDate(i)}
//                           className={`py-2.5 rounded-xl border-2 text-center transition-all duration-200
//                             ${selectedDate === i ? "border-emerald-500 bg-gradient-to-b from-emerald-500 to-emerald-600 text-white shadow-md shadow-emerald-200" : "border-gray-200 bg-white hover:border-emerald-300"}`}>
//                           <div className={`text-[10px] font-bold uppercase tracking-wide ${selectedDate === i ? "text-emerald-100" : "text-emerald-500"}`}>{d.label}</div>
//                           <div className={`text-sm font-extrabold mt-0.5 ${selectedDate === i ? "text-white" : "text-gray-800"}`}>{d.date} {d.month}</div>
//                           <div className={`text-[10px] mt-0.5 ${selectedDate === i ? "text-emerald-100" : "text-gray-400"}`}>{d.day}</div>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   <div className="mb-5">
//                     <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Preferred Time</label>
//                     <div className="grid grid-cols-2 gap-2">
//                       {timeSlots.map((t) => (
//                         <button key={t} onClick={() => setSelectedTime(t)}
//                           className={`py-2.5 rounded-xl border-2 text-xs font-bold transition-all duration-200
//                             ${selectedTime === t ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm" : "border-gray-200 text-gray-500 hover:border-emerald-300 hover:text-emerald-600"}`}>
//                           {t}
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   <button onClick={handleSchedule}
//                     className="w-full py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-600 to-cyan-600 text-white shadow-lg shadow-emerald-200 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2">
//                     Schedule My Session ✓
//                   </button>
//                 </div>
//               </div>

//               {/* SUCCESS POPUP */}
//               <div className={`absolute inset-0 z-20 flex items-center justify-center px-6 transition-all duration-500
//                 ${showSuccess ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-90 pointer-events-none"}`}>
//                 <div className="bg-white rounded-2xl shadow-2xl shadow-emerald-100 border border-emerald-100 px-8 py-8 text-center w-full max-w-xs mx-auto">
//                   <div className="flex items-center justify-center mb-4">
//                     <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-200 animate-bounce">
//                       <CalendarCheck size={30} className="text-white" strokeWidth={2} />
//                     </div>
//                   </div>
//                   <h3 className="text-gray-900 text-lg font-extrabold mb-2">Thank You for Registering! 🎉</h3>
//                   <p className="text-gray-500 text-sm leading-relaxed">
//                     Our team will contact you shortly to confirm your session.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


import { useState, useEffect } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, User, Mail, Phone, Check, CalendarCheck } from "lucide-react";

const qualifications = [
  "Diploma", "B.E / B.Tech", "B.Sc", "BCA", "B.Com",
  "BA", "M.E / M.Tech", "M.Sc", "MCA", "MBA", "Other"
];

const getNextThreeDays = () => {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return Array.from({ length: 3 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      date: d.getDate(),
      month: months[d.getMonth()],
      day: days[d.getDay()],
      fullDate: d
    };
  });
};

const timeSlots = ["9am–12pm", "12pm–3pm", "3pm–6pm", "6pm–9pm"];

function InputField({ label, type = "text", placeholder, value, onChange, icon: Icon, valid, required = false }) {
  return (
    <div className="relative mb-3">
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
        {label} {required && <span className="text-red-500 text-lg ml-0.5">*</span>}
      </label>
      <div className="relative">
        {Icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Icon size={16} />
          </span>
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full ${Icon ? "pl-9" : "pl-3"} pr-10 py-3 rounded-xl border-2 text-sm font-medium bg-white/80 outline-none transition-all duration-200
            ${valid === true ? "border-emerald-400 bg-emerald-50/60" : valid === false ? "border-red-300" : "border-gray-200 focus:border-emerald-400"}`}
        />
        {valid === true && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500">
            <Check size={16} strokeWidth={3} />
          </span>
        )}
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [countdown, setCountdown] = useState(5);

  // Form 1
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Form 2
  const [role, setRole] = useState("");
  const [qualification, setQualification] = useState("");
  const [gradYear, setGradYear] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");

  const days = getNextThreeDays();

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (name || email || phone) {
      window.history.replaceState(null, "", "#Form");
    }
  }, [name, email, phone]);

  // Countdown + auto-reset after submit
  useEffect(() => {
    if (!showSuccess) return;
    setCountdown(5);
    const interval = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) { clearInterval(interval); return 0; }
        return c - 1;
      });
    }, 1000);
    const resetTimer = setTimeout(() => {
      setShowSuccess(false);
      setStep(1);
      setName(""); setEmail(""); setPhone("");
      setRole(""); setQualification(""); setGradYear("");
      setSelectedDate(null); setSelectedTime("");
    }, 5000);
    return () => { clearInterval(interval); clearTimeout(resetTimer); };
  }, [showSuccess]);

  const validateName = name.trim().length >= 2 ? true : name.length > 0 ? false : null;
  const validateEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? true : email.length > 0 ? false : null;
  const validatePhone = /^[6-9]\d{9}$/.test(phone) ? true : phone.length > 0 ? false : null;
  const form1Valid = validateName === true && validateEmail === true && validatePhone === true;

  // Form 2 validation - all fields optional now
  const form2Valid = true; // Always true since fields are optional

  const handleContinue = () => { if (form1Valid) setStep(2); };
const handleSchedule = () => {

  setShowSuccess(true);

  const shouldDownload = sessionStorage.getItem("downloadCurriculum");
  const file = sessionStorage.getItem("curriculumFile");

  if (shouldDownload === "true" && file) {

    setTimeout(() => {

      const link = document.createElement("a");
      link.href = file;
      link.download = "curriculum.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      sessionStorage.removeItem("downloadCurriculum");
      sessionStorage.removeItem("curriculumFile");

    }, 1500);

  }

};
  const bullets = [
    "Become job-ready with structured learning paths",
    "Work on projects similar to what top engineers and developers build",
    "Learn from mentors with real industry and teaching experience",
    "Career support and interview preparation included",
    "Industry-recognised completion certificate upon successful completion",
  ];

  // Generate years from 1990 to current year + 4
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1990 + 5 }, (_, i) => 1990 + i);

  return (
    <section
      id="hero-form"
      className="bg-gradient-to-br from-emerald-50 to-cyan-50 relative overflow-hidden flex items-center py-8 px-4 min-h-screen"
    >
      {/* Animated Background Elements - Exact match from CSEPage */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .filter {
          filter: blur(40px);
        }
      `}</style>

      <div className="max-w-7xl mx-auto w-full relative z-10 px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* LEFT */}
          <div className={`mt-14 transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full mb-3 tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
              Now Enrolling - Limited Seats
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-3">
              Learn the Skills{" "}
              <span className="text-emerald-600 underline underline-offset-4 decoration-emerald-400 decoration-2">Companies</span>{" "}
              Are Hiring For
            </h1>
            <p className="text-base text-gray-600 font-medium mb-4 leading-relaxed">
              Career-focused programs in Tech and Engineering that{" "}
              <span className="text-gray-800 font-semibold">prepare you for real jobs.</span>
            </p>
            <ul className="space-y-2 mb-5">
              {bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3 transition-all duration-500 ease-out"
                  style={{ transitionDelay: `${300 + i * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? "translateX(0)" : "translateX(-16px)" }}>
                  <span className="mt-0.5 flex-shrink-0"><CheckCircle2 size={19} className="text-emerald-500" strokeWidth={2.5} /></span>
                  <span className="text-gray-700 text-sm font-medium leading-snug">{b}</span>
                </li>
              ))}
            </ul>
           
          </div>

          {/* RIGHT: Form Card */}
          <div className={`transition-all duration-700 ease-out delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="relative min-h-[560px] bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-emerald-100/60 border border-white/70 overflow-hidden">
              {/* Card header - Removed bold */}
              <div className="bg-gradient-to-r from-emerald-600 to-cyan-600 px-6 py-4">
                <h3 className="text-white text-xl font-normal">Book a Free 1:1 Session with a Career Expert</h3>
              </div>

              {/* Form body */}
              <div className="px-6 pb-5 pt-3 relative overflow-hidden">
                {/* Blur overlay when success is showing */}
                {showSuccess && (
                  <div className="absolute inset-0 backdrop-blur-sm bg-white/40 z-10 rounded-b-3xl" />
                )}

                {/* Form 1 */}
                <div className="transition-all duration-500 ease-in-out"
                  style={{
                    transform: step === 1 ? "translateX(0)" : "translateX(-110%)",
                    opacity: step === 1 ? 1 : 0,
                    position: step === 1 ? "relative" : "absolute",
                    width: "100%", top: 0, left: 0,
                    paddingRight: step === 1 ? 0 : "28px",
                    paddingLeft: step === 1 ? 0 : "28px",
                  }}>
                  <InputField label="Full Name" placeholder="e.g. Rahul Sharma" value={name} onChange={e => setName(e.target.value)} icon={User} valid={validateName} required={true} />
                  <InputField label="Email Address" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} icon={Mail} valid={validateEmail} required={true} />
                  <InputField label="Phone Number" type="tel" placeholder="10-digit mobile number" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} icon={Phone} valid={validatePhone} required={true} />
                  <button onClick={handleContinue} disabled={!form1Valid}
                    className={`w-full mt-2 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300
                      ${form1Valid ? "bg-gradient-to-r from-emerald-600 to-cyan-600 text-white shadow-lg shadow-emerald-200 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
                    Click to Know More <ArrowRight size={16} strokeWidth={2.5} />
                  </button>
                  <p className="text-center text-xs text-gray-400 mt-3">🔒 Your details are safe and never shared.</p>
                </div>

                {/* Form 2 - No mandatory fields */}
                <div className="transition-all duration-500 ease-in-out"
                  style={{
                    transform: step === 2 ? "translateX(0)" : "translateX(110%)",
                    opacity: step === 2 ? 1 : 0,
                    position: step === 2 ? "relative" : "absolute",
                    width: "100%", top: 0, left: step === 2 ? 0 : "28px",
                  }}>
                  <div className="mb-4">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                      I am a
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Working Professional", "Job Seeker", "Student"].map((r) => (
                        <button key={r} onClick={() => setRole(r)}
                          className={`py-2.5 px-2 rounded-xl border-2 text-xs font-bold text-center transition-all duration-200
                            ${role === r ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm shadow-emerald-100" : "border-gray-200 text-gray-500 hover:border-emerald-300 hover:text-emerald-600"}`}>
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                        Qualification
                      </label>
                      <div className="relative">
                        <select value={qualification} onChange={e => setQualification(e.target.value)}
                          className={`w-full pl-3 pr-7 py-2.5 rounded-xl border-2 text-xs font-semibold bg-white outline-none appearance-none transition-all duration-200
                            ${qualification ? "border-emerald-400 text-gray-800" : "border-gray-200 text-gray-400"}`}>
                          <option value="">Select</option>
                          {qualifications.map(q => <option key={q} value={q}>{q}</option>)}
                        </select>
                        <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        {qualification && <span className="absolute right-6 top-1/2 -translate-y-1/2 text-emerald-500"><Check size={11} strokeWidth={3} /></span>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                        Grad Year
                      </label>
                      <div className="relative">
                        <select value={gradYear} onChange={e => setGradYear(e.target.value)}
                          className={`w-full pl-3 pr-7 py-2.5 rounded-xl border-2 text-xs font-semibold bg-white outline-none appearance-none transition-all duration-200
                            ${gradYear ? "border-emerald-400 text-gray-800" : "border-gray-200 text-gray-400"}`}>
                          <option value="">Select</option>
                          {years.map(y => (
                            <option key={y} value={y}>{y}</option>
                          ))}
                        </select>
                        <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        {gradYear && <span className="absolute right-6 top-1/2 -translate-y-1/2 text-emerald-500"><Check size={11} strokeWidth={3} /></span>}
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                      Preferred Date
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {days.map((d, i) => (
                        <button key={i} onClick={() => setSelectedDate(i)}
                          className={`py-2.5 rounded-xl border-2 text-center transition-all duration-200
                            ${selectedDate === i ? "border-emerald-500 bg-gradient-to-b from-emerald-500 to-emerald-600 text-white shadow-md shadow-emerald-200" : "border-gray-200 bg-white hover:border-emerald-300"}`}>
                          <div className={`text-sm font-extrabold ${selectedDate === i ? "text-white" : "text-gray-800"}`}>{d.date} {d.month}</div>
                          <div className={`text-[10px] mt-0.5 ${selectedDate === i ? "text-emerald-100" : "text-gray-400"}`}>{d.day}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-5">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                      Preferred Time
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {timeSlots.map((t) => (
                        <button key={t} onClick={() => setSelectedTime(t)}
                          className={`py-2.5 rounded-xl border-2 text-xs font-bold transition-all duration-200
                            ${selectedTime === t ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm" : "border-gray-200 text-gray-500 hover:border-emerald-300 hover:text-emerald-600"}`}>
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button onClick={handleSchedule}
                    className="w-full py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-600 to-cyan-600 text-white shadow-lg shadow-emerald-200 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2">
                    Schedule My Session ✓
                  </button>
                </div>
              </div>

              {/* SUCCESS POPUP */}
              <div className={`absolute inset-0 z-20 flex items-center justify-center px-6 transition-all duration-500
                ${showSuccess ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-90 pointer-events-none"}`}>
                <div className="bg-white rounded-2xl shadow-2xl shadow-emerald-100 border border-emerald-100 px-8 py-8 text-center w-full max-w-xs mx-auto">
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-200 animate-bounce">
                      <CalendarCheck size={30} className="text-white" strokeWidth={2} />
                    </div>
                  </div>
                  <h3 className="text-gray-900 text-lg font-extrabold mb-2">Thank You for Registering! 🎉</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Our team will contact you shortly to confirm your session.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}