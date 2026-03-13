// import { useState, useEffect } from "react";
// import { ArrowRight, CheckCircle2, ChevronDown, User, Mail, Phone, Check, CalendarCheck } from "lucide-react";
// import axios from "axios";
// const qualifications = [
//   "Diploma", "B.E / B.Tech", "B.Sc", "BCA", "B.Com",
//   "BA", "M.E / M.Tech", "M.Sc", "MCA", "MBA", "Other"
// ];

// const getNextThreeDays = () => {
//   const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
//   const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
//   return Array.from({ length: 3 }, (_, i) => {
//     const d = new Date();
//     d.setDate(d.getDate() + i);
//     return {
//       date: d.getDate(),
//       month: months[d.getMonth()],
//       day: days[d.getDay()],
//       fullDate: d
//     };
//   });
// };

// const timeSlots = ["9am–12pm", "12pm–3pm", "3pm–6pm", "6pm–9pm"];

// function InputField({ label, type = "text", placeholder, value, onChange, icon: Icon, valid, required = false }) {
//   return (
//     <div className="relative mb-3">
//       <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
//         {label} {required && <span className="text-red-500 text-lg ml-0.5">*</span>}
//       </label>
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

//   // Form 2 validation - all fields optional now
//   const form2Valid = true; // Always true since fields are optional

//   const handleContinue = () => { if (form1Valid) setStep(2); };
// const handleSchedule = async () => {
//   try {

//     const payload = {
//       name,
//       email,
//       phone,
//       role,
//       qualification,
//       gradYear,
//       preferredDate:
//         selectedDate !== null
//           ? `${days[selectedDate].date} ${days[selectedDate].month}`
//           : "",
//       preferredTime: selectedTime,
//     };

//     await axios.post(
//       "http://localhost:5000/api/hero-counselling",
//       payload,
//       { timeout: 5000 } // prevents infinite loading
//     );

//     setShowSuccess(true);

//   } catch (error) {
//     console.error("Form submission error:", error);

//     // still show popup so user not stuck
//     setShowSuccess(true);
//   }
// };
//   const bullets = [
//     "Become job-ready with structured learning paths",
//     "Work on projects similar to what top engineers and developers build",
//     "Learn from mentors with real industry and teaching experience",
//     "Career support and interview preparation included",
//     "Industry-recognised completion certificate upon successful completion",
//   ];

//   // Generate years from 1990 to current year + 4
//   const currentYear = new Date().getFullYear();
//   const years = Array.from({ length: currentYear - 1990 + 5 }, (_, i) => 1990 + i);

//   return (
//    <section
//   id="hero-form"
//   className="bg-gradient-to-br from-emerald-50 to-cyan-50 relative overflow-hidden min-h-screen flex items-center"
// >

//   {/* Background blobs */}
//   <div className="absolute inset-0 overflow-hidden">
//     <div className="absolute -top-20 -right-40 w-80 h-80 bg-emerald-200 rounded-full blur-3xl opacity-60"></div>
//     <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200 rounded-full blur-3xl opacity-60"></div>
//   </div>

//   <div className="relative z-10 w-full max-w-[1400px] mx-auto px-[5%]">

//     {/* FLEX CONTAINER */}
//     <div className="flex flex-col lg:flex-row items-stretch gap-10">

//       {/* LEFT CONTENT — 60% */}
//       <div className="w-full lg:w-[60%] ">

//         <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 text-xs font-bold px-4 py-2 rounded-full mb-4 uppercase">
//           <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
//           Now Enrolling - Limited Seats
//         </div>

//         <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-gray-900 leading-tight mb-5">
//           Learn the Skills{" "}
//           <span className="text-emerald-600 underline decoration-emerald-400">
//             Companies
//           </span>{" "}
//           Are Hiring For
//         </h1>

//         <p className="text-lg text-gray-600 mb-6 max-w-2xl">
//           Master in-demand skills and get hands-on experience that prepares
//           you for real careers. Join thousands of learners who have transformed
//           their futures.
//         </p>

//         <ul className="space-y-3 mb-8">

//           <li className="flex gap-3 items-start">
//             <CheckCircle2 className="text-emerald-500 mt-1" size={20}/>
//             <span>Personally curated curriculum with hands-on training</span>
//           </li>

//           <li className="flex gap-3 items-start">
//             <CheckCircle2 className="text-emerald-500 mt-1" size={20}/>
//             <span>1:1 mentorship with industry experts and leaders</span>
//           </li>

//           <li className="flex gap-3 items-start">
//             <CheckCircle2 className="text-emerald-500 mt-1" size={20}/>
//             <span>Career guidance and job placement support</span>
//           </li>

//           <li className="flex gap-3 items-start">
//             <CheckCircle2 className="text-emerald-500 mt-1" size={20}/>
//             <span>Flexible learning schedules with lifetime access</span>
//           </li>

//         </ul>

//         <button className="bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:bg-emerald-700 transition">
//           Get Started
//           <ArrowRight size={18}/>
//         </button>

//       </div>

//       {/* RIGHT CONTAINER — 30% */}
//       {/* RIGHT CONTAINER — 40% */}
// {/* RIGHT CONTAINER */}
// <div className="w-full lg:w-[38%] flex justify-center">

//   <div className="w-full max-w-[520px] bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden relative">

//     {/* HEADER */}
//     <div className="bg-gradient-to-r from-emerald-600 to-cyan-600 px-6 py-4">
//       <h3 className="text-white text-lg font-semibold">
//         Book a Free 1:1 Session with a Career Expert
//       </h3>
//     </div>

//     <div className="px-6 py-5 relative">

//       {/* STEP 1 */}
//       <div
//         className="transition-all duration-500"
//         style={{
//           transform: step === 1 ? "translateX(0)" : "translateX(-110%)",
//           opacity: step === 1 ? 1 : 0,
//           position: step === 1 ? "relative" : "absolute",
//           width: "100%",
//           top: 0
//         }}
//       >

//         <InputField
//           label="Full Name"
//           placeholder="e.g. Rahul Sharma"
//           value={name}
//           onChange={(e)=>setName(e.target.value)}
//           icon={User}
//           valid={validateName}
//           required
//         />

//         <InputField
//           label="Email Address"
//           type="email"
//           placeholder="you@example.com"
//           value={email}
//           onChange={(e)=>setEmail(e.target.value)}
//           icon={Mail}
//           valid={validateEmail}
//           required
//         />

//         <InputField
//           label="Phone Number"
//           type="tel"
//           placeholder="10-digit mobile number"
//           value={phone}
//           onChange={(e)=>setPhone(e.target.value.replace(/\D/g,"").slice(0,10))}
//           icon={Phone}
//           valid={validatePhone}
//           required
//         />

//         <button
//           onClick={handleContinue}
//           disabled={!form1Valid}
//           className={`w-full mt-3 py-3 rounded-lg font-semibold flex items-center justify-center gap-2
//           ${
//             form1Valid
//               ? "bg-gradient-to-r from-emerald-600 to-cyan-600 text-white"
//               : "bg-gray-100 text-gray-400"
//           }`}
//         >
//           Click to Know More
//           <ArrowRight size={16}/>
//         </button>

//         <p className="text-center text-xs text-gray-400 mt-3">
//           🔒 Your details are safe and never shared.
//         </p>

//       </div>


//       {/* STEP 2 */}
//       <div
//         className="transition-all duration-500"
//         style={{
//           transform: step === 2 ? "translateX(0)" : "translateX(110%)",
//           opacity: step === 2 ? 1 : 0,
//           position: step === 2 ? "relative" : "absolute",
//           width: "100%",
//           top: 0
//         }}
//       >

//         {/* ROLE */}
//         <div className="mb-4">
//           <label className="text-xs font-semibold text-gray-500 uppercase block mb-2">
//             I am a
//           </label>

//           <div className="grid grid-cols-3 gap-2">
//             {["Working Professional","Job Seeker","Student"].map((r)=>(
//               <button
//                 key={r}
//                 onClick={()=>setRole(r)}
//                 className={`py-2 rounded-lg border text-xs font-semibold
//                 ${
//                   role===r
//                     ? "border-emerald-500 bg-emerald-50 text-emerald-700"
//                     : "border-gray-200 text-gray-600"
//                 }`}
//               >
//                 {r}
//               </button>
//             ))}
//           </div>
//         </div>


//         {/* QUALIFICATION */}
//         <div className="mb-4">

//           <label className="text-xs font-semibold text-gray-500 uppercase block mb-2">
//             Qualification
//           </label>

//           <select
//             value={qualification}
//             onChange={(e)=>setQualification(e.target.value)}
//             className="w-full border rounded-lg p-2 text-sm"
//           >
//             <option value="">Select</option>
//             {qualifications.map(q=>(
//               <option key={q}>{q}</option>
//             ))}
//           </select>

//         </div>


//         {/* GRAD YEAR */}
//         <div className="mb-4">

//           <label className="text-xs font-semibold text-gray-500 uppercase block mb-2">
//             Graduation Year
//           </label>

//           <select
//             value={gradYear}
//             onChange={(e)=>setGradYear(e.target.value)}
//             className="w-full border rounded-lg p-2 text-sm"
//           >
//             <option value="">Select</option>
//             {years.map(y=>(
//               <option key={y}>{y}</option>
//             ))}
//           </select>

//         </div>


//         {/* DATE */}
//         <div className="mb-4">
//           <label className="text-xs font-semibold text-gray-500 uppercase block mb-2">
//             Preferred Date
//           </label>

//           <div className="grid grid-cols-3 gap-2">
//             {days.map((d,i)=>(
//               <button
//                 key={i}
//                 onClick={()=>setSelectedDate(i)}
//                 className={`py-2 rounded-lg border text-xs font-semibold
//                 ${
//                   selectedDate===i
//                     ? "bg-emerald-600 text-white"
//                     : "border-gray-200"
//                 }`}
//               >
//                 {d.date} {d.month}
//               </button>
//             ))}
//           </div>
//         </div>


//         {/* TIME */}
//         <div className="mb-4">

//           <label className="text-xs font-semibold text-gray-500 uppercase block mb-2">
//             Preferred Time
//           </label>

//           <div className="grid grid-cols-2 gap-2">
//             {timeSlots.map((t)=>(
//               <button
//                 key={t}
//                 onClick={()=>setSelectedTime(t)}
//                 className={`py-2 rounded-lg border text-xs font-semibold
//                 ${
//                   selectedTime===t
//                     ? "border-emerald-500 bg-emerald-50 text-emerald-700"
//                     : "border-gray-200 text-gray-600"
//                 }`}
//               >
//                 {t}
//               </button>
//             ))}
//           </div>

//         </div>

//         <button
//           onClick={handleSchedule}
//           className="w-full py-3 rounded-lg font-semibold bg-gradient-to-r from-emerald-600 to-cyan-600 text-white"
//         >
//           Schedule My Session ✓
//         </button>

//       </div>


//       {/* SUCCESS POPUP */}
//      {showSuccess && (
//   <div className="absolute inset-0 bg-white flex items-center justify-center z-50">

//     <div className="bg-white rounded-2xl shadow-xl border px-8 py-7 text-center max-w-xs w-full">

//       <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center">
//         <CalendarCheck className="text-white" size={26} />
//       </div>

//       <h3 className="text-gray-900 text-lg font-bold mb-2">
//         Thank You for Registering!
//       </h3>

//       <p className="text-sm text-gray-500">
//         Our team will contact you shortly to confirm your session.
//       </p>

//     </div>

//   </div>
// )}

//     </div>

//   </div>

// </div>
//     </div>

//   </div>

// </section>
//   );
// }




import { useState, useEffect } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, User, Mail, Phone, Check, CalendarCheck } from "lucide-react";
import axios from "axios";

const qualifications = [
  "Diploma", "B.E / B.Tech", "B.Sc", "BCA", "B.Com",
  "BA", "M.E / M.Tech", "M.Sc", "MCA", "MBA", "Other"
];

const getNextThreeDays = () => {
  const days   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return Array.from({ length: 3 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return { date: d.getDate(), month: months[d.getMonth()], day: days[d.getDay()], fullDate: d };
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
  const [step, setStep]           = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [popupVisible, setPopupVisible] = useState(false); // controls scale animation

  const [name, setName]                   = useState("");
  const [email, setEmail]                 = useState("");
  const [phone, setPhone]                 = useState("");
  const [role, setRole]                   = useState("");
  const [qualification, setQualification] = useState("");
  const [gradYear, setGradYear]           = useState("");
  const [selectedDate, setSelectedDate]   = useState(null);
  const [selectedTime, setSelectedTime]   = useState("");

  const days = getNextThreeDays();
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1990 + 5 }, (_, i) => 1990 + i);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (name || email || phone) {
      window.history.replaceState(null, "", "#Form");
    }
  }, [name, email, phone]);

  // ── Success popup lifecycle ──
  // 1. mount overlay (showSuccess=true)
  // 2. tiny delay → trigger scale-in (popupVisible=true)
  // 3. after 3s → scale-out (popupVisible=false)
  // 4. after fade-out animation → unmount & reset form
  useEffect(() => {
    if (!showSuccess) return;

    // step 2: animate in after 1 frame
    const inTimer = setTimeout(() => setPopupVisible(true), 30);

    // step 3: animate out after 3s
    const outTimer = setTimeout(() => setPopupVisible(false), 3000);

    // step 4: unmount + reset after out animation finishes (300ms)
    const resetTimer = setTimeout(() => {
      setShowSuccess(false);
      setStep(1);
      setName(""); setEmail(""); setPhone("");
      setRole(""); setQualification(""); setGradYear("");
      setSelectedDate(null); setSelectedTime("");
    }, 3400);

    return () => {
      clearTimeout(inTimer);
      clearTimeout(outTimer);
      clearTimeout(resetTimer);
    };
  }, [showSuccess]);

  const validateName  = name.trim().length >= 2 ? true : name.length > 0 ? false : null;
  const validateEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? true : email.length > 0 ? false : null;
  const validatePhone = /^[6-9]\d{9}$/.test(phone) ? true : phone.length > 0 ? false : null;
  const form1Valid    = validateName === true && validateEmail === true && validatePhone === true;

  const handleContinue = () => { if (form1Valid) setStep(2); };

const handleSchedule = async () => {

  try {

    await axios.post(
      "http://localhost:5000/api/hero-counselling",
      {
        name,
        email,
        phone,
        role,
        qualification,
        gradYear,
        preferredDate:
          selectedDate !== null
            ? `${days[selectedDate].date} ${days[selectedDate].month}`
            : "",
        preferredTime: selectedTime
      },
      { timeout: 5000 }
    );

  } catch (error) {
    console.error("Form submission error:", error);
  }

  // show success popup
  setShowSuccess(true);

  // download curriculum if requested
  const file = sessionStorage.getItem("curriculumFile");

  if (file) {

    setTimeout(() => {

      const link = document.createElement("a");
      link.href = file;
      link.download = file.split("/").pop();
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      sessionStorage.removeItem("curriculumFile");

    }, 1500);

  }

};

  return (
    <>
      <style>{`
        @keyframes blob {
          0%,100% { transform:translate(0,0) scale(1); }
          33%      { transform:translate(28px,-44px) scale(1.08); }
          66%      { transform:translate(-18px,22px) scale(0.93); }
        }
        .h-blob  { animation: blob 8s infinite ease-in-out; filter: blur(56px); }
        .h-blob2 { animation-delay: 2.5s; }

        /* Popup scale animations */
        @keyframes popIn {
          0%   { transform: scale(0.75) translateY(16px); opacity: 0; }
          60%  { transform: scale(1.04) translateY(-2px); opacity: 1; }
          100% { transform: scale(1) translateY(0);       opacity: 1; }
        }
        @keyframes popOut {
          0%   { transform: scale(1)    translateY(0);    opacity: 1; }
          100% { transform: scale(0.85) translateY(12px); opacity: 0; }
        }
        .popup-in  { animation: popIn  0.38s cubic-bezier(0.34,1.56,0.64,1) forwards; }
        .popup-out { animation: popOut 0.28s ease-in forwards; }

        /* Checkmark bounce */
        @keyframes checkBounce {
          0%,100% { transform: scale(1); }
          40%     { transform: scale(1.25); }
          70%     { transform: scale(0.9); }
        }
        .check-bounce { animation: checkBounce 0.6s ease 0.3s both; }

        /* Confetti dots */
        @keyframes confettiDrop {
          0%   { transform: translateY(0) rotate(0deg);   opacity: 1; }
          100% { transform: translateY(60px) rotate(360deg); opacity: 0; }
        }
        .conf { position:absolute; width:6px; height:6px; border-radius:50%; animation: confettiDrop 0.8s ease 0.35s both; }
      `}</style>
<section
  id="hero-form"
  className="bg-gradient-to-br from-emerald-50 to-cyan-50 relative overflow-hidden py-10 lg:py-16"
>
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="h-blob h-blob2 absolute -top-40 -right-40 w-80 h-80 bg-emerald-200 rounded-full opacity-60" />
          <div className="h-blob absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200 rounded-full opacity-60" />
        </div>

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-[5%]">
          <div className="flex flex-col lg:flex-row items-stretch gap-10">

            {/* ── LEFT ── */}
            <div
              className={`w-full lg:w-[60%]  transition-all duration-700
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 text-xs font-bold px-4 py-2 rounded-full mb-4 uppercase">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Now Enrolling - Limited Seats
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-gray-900 leading-tight mb-5">
                Learn the Skills{" "}
                <span className="text-emerald-600 underline decoration-emerald-400">Companies</span>{" "}
                Are Hiring For
              </h1>

              <p className="text-lg text-gray-600 mb-6 max-w-2xl">
                Master in-demand skills and get hands-on experience that prepares you for real careers.
                Join thousands of learners who have transformed their futures.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  "Personally curated curriculum with hands-on training",
                  "1:1 mentorship with industry experts and leaders",
                  "Career guidance and job placement support",
                  "Flexible learning schedules with lifetime access",
                ].map((b, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <CheckCircle2 className="text-emerald-500 mt-1 flex-shrink-0" size={20} />
                    <span className="text-gray-700 text-sm font-medium">{b}</span>
                  </li>
                ))}
              </ul>

              <button className="bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:bg-emerald-700 active:scale-[0.98] transition-all">
                Get Started
                <ArrowRight size={18} />
              </button>
            </div>

            {/* ── RIGHT — form card ── */}
            <div
              className={`w-full lg:w-[38%] flex justify-center transition-all duration-700 delay-200
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {/* Outer container */}
              <div className="w-full max-w-[520px] rounded-2xl bg-white/50 border border-white/80 shadow-2xl shadow-emerald-100/50 p-2.5 backdrop-blur-sm">

                {/* Inner white card */}
                <div className="bg-white rounded-xl border border-gray-100 overflow-hidden relative">

                  {/* Header */}
                  <div className="bg-gradient-to-r from-emerald-600 to-cyan-600 px-6 py-4">
                    <h3 className="text-white text-lg font-semibold">
                      Book a Free 1:1 Session with a Career Expert
                    </h3>
                    {/* Step indicator */}

                  </div>

                  {/* Form body */}
                  <div className="px-6 py-5 relative overflow-hidden">

                    {/* ── BLUR OVERLAY — shown when success is active ── */}
                    <div
                      className="absolute inset-0 z-10 transition-all duration-300"
                      style={{
                        backdropFilter: showSuccess ? "blur(6px)" : "blur(0px)",
                        WebkitBackdropFilter: showSuccess ? "blur(6px)" : "blur(0px)",
                        backgroundColor: showSuccess ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0)",
                        pointerEvents: showSuccess ? "all" : "none",
                      }}
                    />

                    {/* ── SUCCESS POPUP — floats above blur ── */}
                    {showSuccess && (
                      <div className="absolute inset-0 z-20 flex items-center justify-center px-4">
                        <div className={`relative bg-white rounded-2xl shadow-2xl border border-emerald-100 px-8 py-8 text-center w-full max-w-[280px] ${popupVisible ? "popup-in" : "popup-out"}`}>

                          {/* Confetti dots */}
                          {["#10b981","#06b6d4","#f59e0b","#ef4444","#8b5cf6"].map((c, i) => (
                            <span
                              key={i}
                              className="conf"
                              style={{
                                background: c,
                                top: "20px",
                                left: `${20 + i * 15}%`,
                                animationDelay: `${0.3 + i * 0.07}s`,
                              }}
                            />
                          ))}

                          {/* Icon */}
                          <div className="check-bounce w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-200">
                            <CalendarCheck className="text-white" size={30} strokeWidth={2} />
                          </div>

                          <h3 className="text-gray-900 text-lg font-extrabold mb-2">
                            Thank You! 🎉
                          </h3>
                          <p className="text-gray-500 text-sm leading-relaxed">
                            Our team will contact you shortly to confirm your session.
                          </p>

                          {/* Progress bar — drains over 3s */}
                          <div className="mt-4 h-1 rounded-full bg-gray-100 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
                              style={{
                                width: popupVisible ? "0%" : "100%",
                                transition: popupVisible ? "width 3s linear" : "none",
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ── STEP 1 ── */}
                    <div
                      className="transition-all duration-500"
                      style={{
                        transform: step === 1 ? "translateX(0)" : "translateX(-110%)",
                        opacity:   step === 1 ? 1 : 0,
                        position:  step === 1 ? "relative" : "absolute",
                        width: "100%", top: 0,
                      }}
                    >
                      <InputField label="Full Name" placeholder="e.g. Rahul Sharma"
                        value={name} onChange={e => setName(e.target.value)}
                        icon={User} valid={validateName} required />
                      <InputField label="Email Address" type="email" placeholder="you@example.com"
                        value={email} onChange={e => setEmail(e.target.value)}
                        icon={Mail} valid={validateEmail} required />
                      <InputField label="Phone Number" type="tel" placeholder="10-digit mobile number"
                        value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        icon={Phone} valid={validatePhone} required />

                      <button
                        onClick={handleContinue}
                        disabled={!form1Valid}
                        className={`w-full mt-3 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300
                          ${form1Valid
                            ? "bg-gradient-to-r from-emerald-600 to-cyan-600 text-white hover:shadow-lg hover:scale-[1.01] active:scale-[0.98]"
                            : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
                      >
                        Click to Know More <ArrowRight size={16} />
                      </button>

                      <p className="text-center text-xs text-gray-400 mt-3">
                        🔒 Your details are safe and never shared.
                      </p>
                    </div>

                    {/* ── STEP 2 ── */}
                    <div
                      className="transition-all duration-500"
                      style={{
                        transform: step === 2 ? "translateX(0)" : "translateX(110%)",
                        opacity:   step === 2 ? 1 : 0,
                        position:  step === 2 ? "relative" : "absolute",
                        width: "100%", top: 0,
                      }}
                    >
                      {/* Role */}
                      <div className="mb-4">
                        <label className="text-xs font-semibold text-gray-500 uppercase block mb-2">I am a</label>
                        <div className="grid grid-cols-3 gap-2">
                          {["Working Professional", "Job Seeker", "Student"].map(r => (
                            <button key={r} onClick={() => setRole(r)}
                              className={`py-2 rounded-lg border text-xs font-semibold transition-all
                                ${role === r ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-gray-200 text-gray-600 hover:border-emerald-300"}`}>
                              {r}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Qualification */}
                      <div className="mb-4">
                        <label className="text-xs font-semibold text-gray-500 uppercase block mb-2">Qualification</label>
                        <select value={qualification} onChange={e => setQualification(e.target.value)}
                          className="w-full border border-gray-200 rounded-lg p-2 text-sm outline-none focus:border-emerald-400">
                          <option value="">Select</option>
                          {qualifications.map(q => <option key={q}>{q}</option>)}
                        </select>
                      </div>

                      {/* Grad Year */}
                      <div className="mb-4">
                        <label className="text-xs font-semibold text-gray-500 uppercase block mb-2">Graduation Year</label>
                        <select value={gradYear} onChange={e => setGradYear(e.target.value)}
                          className="w-full border border-gray-200 rounded-lg p-2 text-sm outline-none focus:border-emerald-400">
                          <option value="">Select</option>
                          {years.map(y => <option key={y}>{y}</option>)}
                        </select>
                      </div>

                      {/* Date */}
                      <div className="mb-4">
                        <label className="text-xs font-semibold text-gray-500 uppercase block mb-2">Preferred Date</label>
                        <div className="grid grid-cols-3 gap-2">
                          {days.map((d, i) => (
                            <button key={i} onClick={() => setSelectedDate(i)}
                              className={`py-2 rounded-lg border text-xs font-semibold transition-all
                                ${selectedDate === i ? "bg-emerald-600 text-white border-emerald-600" : "border-gray-200 text-gray-700 hover:border-emerald-300"}`}>
                              {d.date} {d.month}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Time */}
                      <div className="mb-5">
                        <label className="text-xs font-semibold text-gray-500 uppercase block mb-2">Preferred Time</label>
                        <div className="grid grid-cols-2 gap-2">
                          {timeSlots.map(t => (
                            <button key={t} onClick={() => setSelectedTime(t)}
                              className={`py-2 rounded-lg border text-xs font-semibold transition-all
                                ${selectedTime === t ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-gray-200 text-gray-600 hover:border-emerald-300"}`}>
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button onClick={handleSchedule}
                        className="w-full py-3 rounded-lg font-semibold bg-gradient-to-r from-emerald-600 to-cyan-600 text-white hover:shadow-lg hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2">
                        Schedule My Session ✓
                      </button>
                    </div>

                  </div>{/* /form body */}
                </div>{/* /inner white card */}
              </div>{/* /outer container */}
            </div>
            {/* ── END RIGHT ── */}

          </div>
        </div>
      </section>
    </>
  );
}
