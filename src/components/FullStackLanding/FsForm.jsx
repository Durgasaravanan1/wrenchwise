// // import React, { useState } from "react";

// // export default function FSForm() {

// //   const [formData, setFormData] = useState({
// //     name: "",
// //     email: "",
// //     phone: "",
// //     profile: ""
// //   });

// //   const [loading, setLoading] = useState(false);
// //   const [showPopup, setShowPopup] = useState(false);

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;

// //     setFormData(prev => ({
// //       ...prev,
// //       [name]: value
// //     }));
// //   };

// //   /* ================= SUBMIT ================= */

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     if (!formData.profile) return;

// //     try {

// //       setLoading(true);

// //       const res = await fetch(
// //         "https://wrenchwisefinal.onrender.com/",
// //         {
// //           method: "POST",
// //           headers: {
// //             "Content-Type": "application/json"
// //           },
// //           body: JSON.stringify(formData)
// //         }
// //       );

// //       const data = await res.json();

// //       if (data.success) {

// //         setShowPopup(true);

// //         setFormData({
// //           name: "",
// //           email: "",
// //           phone: "",
// //           profile: ""
// //         });

// //         setTimeout(() => {
// //           setShowPopup(false);
// //         }, 3000);

// //       }

// //     } catch (error) {
// //       console.error("Submit Error:", error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <>
// //       <div className="w-[450px] bg-white rounded-xl shadow-2xl overflow-hidden border border-[#2563EB]/20">

// //         {/* Header */}
// //         <div className="bg-gradient-to-r from-[#2563EB] to-[#1E4B8F] px-6 py-5 text-center">
// //           <h2 className="text-2xl font-bold text-white">
// //             Full Stack 4.0
// //           </h2>

// //           <p className="text-[#F1F5F9] text-sm opacity-90">
// //             Enroll Now • Limited Seats
// //           </p>
// //         </div>

// //         {/* Form */}
// //         <form onSubmit={handleSubmit} className="p-6 space-y-4">

// //           {/* Name */}
// //           <div>
// //             <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
// //               Full Name
// //             </label>

// //             <input
// //               type="text"
// //               name="name"
// //               required
// //               value={formData.name}
// //               onChange={handleChange}
// //               placeholder="Enter your full name"
// //               className="w-full px-4 py-3 text-sm rounded-lg border border-[#2563EB]/20 focus:border-[#2563EB] focus:outline-none bg-[#F1F5F9]/50"
// //             />
// //           </div>

// //           {/* Email */}
// //           <div>
// //             <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
// //               Email Address
// //             </label>

// //             <input
// //               type="email"
// //               name="email"
// //               required
// //               value={formData.email}
// //               onChange={handleChange}
// //               placeholder="you@example.com"
// //               className="w-full px-4 py-3 text-sm rounded-lg border border-[#2563EB]/20 focus:border-[#2563EB] focus:outline-none bg-[#F1F5F9]/50"
// //             />
// //           </div>

// //           {/* Phone */}
// //           <div>
// //             <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
// //               Phone Number
// //             </label>

// //             <input
// //               type="tel"
// //               name="phone"
// //               required
// //               value={formData.phone}
// //               onChange={handleChange}
// //               placeholder="+91 98765 43210"
// //               className="w-full px-4 py-3 text-sm rounded-lg border border-[#2563EB]/20 focus:border-[#2563EB] focus:outline-none bg-[#F1F5F9]/50"
// //             />
// //           </div>

// //           {/* Profile */}
// //           <div>

// //             <label className="block text-sm font-semibold text-[#1E293B] mb-2">
// //               Select Your Profile
// //             </label>

// //             <div className="grid grid-cols-3 gap-3">

// //               {/* Learner */}
// //               <button
// //                 type="button"
// //                 onClick={() =>
// //                   setFormData(prev => ({ ...prev, profile: "learner" }))
// //                 }
// //                 className={`flex flex-col items-center justify-center px-3 py-4 rounded-lg border transition-all ${
// //                   formData.profile === "learner"
// //                     ? "bg-[#2563EB] text-white border-[#2563EB] shadow-md scale-105"
// //                     : "border-[#2563EB]/20 bg-[#F1F5F9]/50 text-[#1E293B] hover:border-[#2563EB]"
// //                 }`}
// //               >
// //                 <span className="text-xl mb-1">🎓</span>
// //                 <span className="text-xs font-semibold">Learner</span>
// //               </button>

// //               {/* Professional */}
// //               <button
// //                 type="button"
// //                 onClick={() =>
// //                   setFormData(prev => ({ ...prev, profile: "professional" }))
// //                 }
// //                 className={`flex flex-col items-center justify-center px-3 py-4 rounded-lg border transition-all ${
// //                   formData.profile === "professional"
// //                     ? "bg-[#2563EB] text-white border-[#2563EB] shadow-md scale-105"
// //                     : "border-[#2563EB]/20 bg-[#F1F5F9]/50 text-[#1E293B] hover:border-[#2563EB]"
// //                 }`}
// //               >
// //                 <span className="text-xl mb-1">💼</span>
// //                 <span className="text-xs font-semibold">Professional</span>
// //               </button>

// //               {/* Career Starter */}
// //               <button
// //                 type="button"
// //                 onClick={() =>
// //                   setFormData(prev => ({ ...prev, profile: "career_starter" }))
// //                 }
// //                 className={`flex flex-col items-center justify-center px-3 py-4 rounded-lg border transition-all ${
// //                   formData.profile === "career_starter"
// //                     ? "bg-[#2563EB] text-white border-[#2563EB] shadow-md scale-105"
// //                     : "border-[#2563EB]/20 bg-[#F1F5F9]/50 text-[#1E293B] hover:border-[#2563EB]"
// //                 }`}
// //               >
// //                 <span className="text-xl mb-1">🚀</span>
// //                 <span className="text-xs font-semibold">Career Starter</span>
// //               </button>

// //             </div>

// //           </div>

// //           {/* Submit */}
// //           <button
// //             type="submit"
// //             disabled={!formData.profile || loading}
// //             className={`w-full mt-4 bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] text-[#1E293B] font-semibold py-3.5 rounded-lg shadow hover:shadow-md transition-transform hover:scale-105 ${
// //               (!formData.profile || loading) ? "opacity-50 cursor-not-allowed" : ""
// //             }`}
// //           >
// //             {loading ? "Submitting..." : "Submit Application"}
// //           </button>

// //         </form>
// //       </div>

// //       {/* Success Popup */}
// //       {showPopup && (

// //         <div className="fixed inset-0 flex items-center justify-center z-50 px-4">

// //           <div
// //             className="absolute inset-0 bg-black/50 backdrop-blur-sm"
// //             onClick={() => setShowPopup(false)}
// //           ></div>

// //           <div className="relative bg-white rounded-xl shadow-2xl w-[350px] p-6 text-center">

// //             <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-[#10B981] to-[#059669] rounded-full mb-3 text-white text-3xl">
// //               ✓
// //             </div>

// //             <h3 className="text-xl font-bold text-[#1E293B] mb-2">
// //               Successfully Submitted!
// //             </h3>

// //             <p className="text-sm text-[#1E293B]/60">
// //               We'll contact you soon.
// //             </p>

// //             <button
// //               onClick={() => setShowPopup(false)}
// //               className="absolute top-3 right-3 text-[#1E293B]/40 hover:text-[#1E293B]"
// //             >
// //               ✕
// //             </button>

// //           </div>

// //         </div>
// //       )}
// //     </>
// //   );
// // }


// import React, { useState } from "react";

// export default function FSForm({ onClose }) {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     profile: "",
//     src: "Fullstack 4.O" // Added src field
//   });

//   const [loading, setLoading] = useState(false);
//   const [showPopup, setShowPopup] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   /* ================= SUBMIT ================= */
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.profile) return;

//     try {
//       setLoading(true);

//       const res = await fetch(
//         "https://wrenchwisefinal.onrender.com/",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json"
//           },
//           body: JSON.stringify(formData) // This now includes src: "Fullstack 4.O"
//         }
//       );

//       const data = await res.json();

//       if (data.success) {
//         setShowPopup(true);

//         setFormData({
//           name: "",
//           email: "",
//           phone: "",
//           profile: "",
//           src: "Fullstack 4.O" // Preserve src when resetting
//         });

//         setTimeout(() => {
//           setShowPopup(false);
//           if (onClose) onClose(); // Close the form after success
//         }, 3000);
//       }
//     } catch (error) {
//       console.error("Submit Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       {/* Original form dimensions preserved */}
//       <div className="w-[450px] bg-white rounded-xl shadow-2xl overflow-hidden border border-[#2563EB]/20">
        
//         {/* Header */}
//         <div className="bg-gradient-to-r from-[#2563EB] to-[#1E4B8F] px-6 py-5 text-center">
//           <h2 className="text-2xl font-bold text-white">
//             Full Stack 4.0
//           </h2>
//           <p className="text-[#F1F5F9] text-sm opacity-90">
//             Enroll Now • Limited Seats
//           </p>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
//           {/* Name */}
//           <div>
//             <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
//               Full Name
//             </label>
//             <input
//               type="text"
//               name="name"
//               required
//               value={formData.name}
//               onChange={handleChange}
//               placeholder="Enter your full name"
//               className="w-full px-4 py-3 text-sm rounded-lg border border-[#2563EB]/20 focus:border-[#2563EB] focus:outline-none bg-[#F1F5F9]/50"
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
//               Email Address
//             </label>
//             <input
//               type="email"
//               name="email"
//               required
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="you@example.com"
//               className="w-full px-4 py-3 text-sm rounded-lg border border-[#2563EB]/20 focus:border-[#2563EB] focus:outline-none bg-[#F1F5F9]/50"
//             />
//           </div>

//           {/* Phone */}
//           <div>
//             <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
//               Phone Number
//             </label>
//             <input
//               type="tel"
//               name="phone"
//               required
//               value={formData.phone}
//               onChange={handleChange}
//               placeholder="+91 98765 43210"
//               className="w-full px-4 py-3 text-sm rounded-lg border border-[#2563EB]/20 focus:border-[#2563EB] focus:outline-none bg-[#F1F5F9]/50"
//             />
//           </div>

//           {/* Profile */}
//           <div>
//             <label className="block text-sm font-semibold text-[#1E293B] mb-2">
//               Select Your Profile
//             </label>
//             <div className="grid grid-cols-3 gap-3">
              
//               {/* Learner */}
//               <button
//                 type="button"
//                 onClick={() => setFormData(prev => ({ ...prev, profile: "learner" }))}
//                 className={`flex flex-col items-center justify-center px-3 py-4 rounded-lg border transition-all ${
//                   formData.profile === "learner"
//                     ? "bg-[#2563EB] text-white border-[#2563EB] shadow-md scale-105"
//                     : "border-[#2563EB]/20 bg-[#F1F5F9]/50 text-[#1E293B] hover:border-[#2563EB]"
//                 }`}
//               >
//                 <span className="text-xl mb-1">🎓</span>
//                 <span className="text-xs font-semibold">Learner</span>
//               </button>

//               {/* Professional */}
//               <button
//                 type="button"
//                 onClick={() => setFormData(prev => ({ ...prev, profile: "professional" }))}
//                 className={`flex flex-col items-center justify-center px-3 py-4 rounded-lg border transition-all ${
//                   formData.profile === "professional"
//                     ? "bg-[#2563EB] text-white border-[#2563EB] shadow-md scale-105"
//                     : "border-[#2563EB]/20 bg-[#F1F5F9]/50 text-[#1E293B] hover:border-[#2563EB]"
//                 }`}
//               >
//                 <span className="text-xl mb-1">💼</span>
//                 <span className="text-xs font-semibold">Professional</span>
//               </button>

//               {/* Career Starter */}
//               <button
//                 type="button"
//                 onClick={() => setFormData(prev => ({ ...prev, profile: "career_starter" }))}
//                 className={`flex flex-col items-center justify-center px-3 py-4 rounded-lg border transition-all ${
//                   formData.profile === "career_starter"
//                     ? "bg-[#2563EB] text-white border-[#2563EB] shadow-md scale-105"
//                     : "border-[#2563EB]/20 bg-[#F1F5F9]/50 text-[#1E293B] hover:border-[#2563EB]"
//                 }`}
//               >
//                 <span className="text-xl mb-1">🚀</span>
//                 <span className="text-xs font-semibold">Career Starter</span>
//               </button>
//             </div>
//           </div>

//           {/* Hidden src field */}
//           <input type="hidden" name="src" value={formData.src} />

//           {/* Submit Button */}
//           <button
//             type="submit"
//             disabled={!formData.profile || loading}
//             className={`w-full mt-4 bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] text-[#1E293B] font-semibold py-3.5 rounded-lg shadow hover:shadow-md transition-transform hover:scale-105 ${
//               (!formData.profile || loading) ? "opacity-50 cursor-not-allowed" : ""
//             }`}
//           >
//             {loading ? "Submitting..." : "Submit Application"}
//           </button>
//         </form>
//       </div>

//       {/* Success Popup */}
//       {showPopup && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 px-4">
//           <div
//             className="absolute inset-0 bg-black/50 backdrop-blur-sm"
//             onClick={() => {
//               setShowPopup(false);
//               if (onClose) onClose();
//             }}
//           ></div>
//           <div className="relative bg-white rounded-xl shadow-2xl w-[350px] p-6 text-center">
//             <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-[#10B981] to-[#059669] rounded-full mb-3 text-white text-3xl">
//               ✓
//             </div>
//             <h3 className="text-xl font-bold text-[#1E293B] mb-2">
//               Successfully Submitted!
//             </h3>
//             <p className="text-sm text-[#1E293B]/60 mb-2">
//               We'll contact you soon.
//             </p>
//             <p className="text-xs text-[#2563EB]/60">
//               Reference: Fullstack 4.O
//             </p>
//             <button
//               onClick={() => {
//                 setShowPopup(false);
//                 if (onClose) onClose();
//               }}
//               className="absolute top-3 right-3 text-[#1E293B]/40 hover:text-[#1E293B]"
//             >
//               ✕
//             </button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }


import React, { useState } from "react";

export default function FSForm({ onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    profile: "",
    src: "Fullstack 4.O"
  });

  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.profile) return;

    try {
      setLoading(true);

      const res = await fetch(
        "https://wrenchwisefinal.onrender.com//api/fs-checkout",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await res.json();

      if (data.success) {
        setShowPopup(true);

        setFormData({
          name: "",
          email: "",
          phone: "",
          profile: "",
          src: "Fullstack 4.O"
        });

        setTimeout(() => {
          setShowPopup(false);
          if (onClose) onClose();
        }, 3000);
      }
    } catch (error) {
      console.error("Submit Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Responsive Form Container - Reduced size on mobile */}
      <div className="w-[calc(100vw-40px)] max-w-[350px] sm:max-w-[400px] md:max-w-[450px] bg-white rounded-xl shadow-2xl overflow-hidden border border-[#2563EB]/20 mx-auto">
        
        {/* Header - Smaller on mobile */}
        <div className="bg-gradient-to-r from-[#2563EB] to-[#1E4B8F] px-3 sm:px-6 py-3 sm:py-5 text-center">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white">
            Full Stack 4.0
          </h2>
          <p className="text-[#F1F5F9] text-[10px] sm:text-xs md:text-sm opacity-90">
            Enroll Now • Limited Seats
          </p>
        </div>

        {/* Form - Tighter spacing on mobile */}
        <form onSubmit={handleSubmit} className="p-3 sm:p-5 md:p-6 space-y-2 sm:space-y-3 md:space-y-4">
          
          {/* Name */}
          <div>
            <label className="block text-[10px] sm:text-xs md:text-sm font-semibold text-[#1E293B] mb-0.5 sm:mb-1">
              Full Name <span className="text-[#2563EB]">*</span>
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full px-2.5 sm:px-3 py-2 sm:py-2.5 text-xs sm:text-sm rounded-lg border border-[#2563EB]/20 focus:border-[#2563EB] focus:outline-none bg-[#F1F5F9]/50"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-[10px] sm:text-xs md:text-sm font-semibold text-[#1E293B] mb-0.5 sm:mb-1">
              Email Address <span className="text-[#2563EB]">*</span>
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-2.5 sm:px-3 py-2 sm:py-2.5 text-xs sm:text-sm rounded-lg border border-[#2563EB]/20 focus:border-[#2563EB] focus:outline-none bg-[#F1F5F9]/50"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-[10px] sm:text-xs md:text-sm font-semibold text-[#1E293B] mb-0.5 sm:mb-1">
              Phone Number <span className="text-[#2563EB]">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full px-2.5 sm:px-3 py-2 sm:py-2.5 text-xs sm:text-sm rounded-lg border border-[#2563EB]/20 focus:border-[#2563EB] focus:outline-none bg-[#F1F5F9]/50"
            />
          </div>

          {/* Profile */}
          <div>
            <label className="block text-[10px] sm:text-xs md:text-sm font-semibold text-[#1E293B] mb-1.5 sm:mb-2">
              Select Your Profile <span className="text-[#2563EB]">*</span>
            </label>
            
            {/* Mobile: 3 columns grid - no scroll */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2 md:gap-3">
              
              {/* Learner */}
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, profile: "learner" }))}
                className={`flex flex-col items-center justify-center px-1 py-2 sm:py-3 rounded-lg border transition-all ${
                  formData.profile === "learner"
                    ? "bg-[#2563EB] text-white border-[#2563EB] shadow-sm"
                    : "border-[#2563EB]/20 bg-[#F1F5F9]/50 text-[#1E293B] hover:border-[#2563EB]"
                }`}
              >
                <span className="text-base sm:text-lg md:text-xl mb-0.5">🎓</span>
                <span className="text-[9px] sm:text-[10px] md:text-xs font-semibold">Learner</span>
              </button>

              {/* Professional */}
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, profile: "professional" }))}
                className={`flex flex-col items-center justify-center px-1 py-2 sm:py-3 rounded-lg border transition-all ${
                  formData.profile === "professional"
                    ? "bg-[#2563EB] text-white border-[#2563EB] shadow-sm"
                    : "border-[#2563EB]/20 bg-[#F1F5F9]/50 text-[#1E293B] hover:border-[#2563EB]"
                }`}
              >
                <span className="text-base sm:text-lg md:text-xl mb-0.5">💼</span>
                <span className="text-[9px] sm:text-[10px] md:text-xs font-semibold">Professional</span>
              </button>

              {/* Career Starter */}
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, profile: "career_starter" }))}
                className={`flex flex-col items-center justify-center px-1 py-2 sm:py-3 rounded-lg border transition-all ${
                  formData.profile === "career_starter"
                    ? "bg-[#2563EB] text-white border-[#2563EB] shadow-sm"
                    : "border-[#2563EB]/20 bg-[#F1F5F9]/50 text-[#1E293B] hover:border-[#2563EB]"
                }`}
              >
                <span className="text-base sm:text-lg md:text-xl mb-0.5">🚀</span>
                <span className="text-[9px] sm:text-[10px] md:text-xs font-semibold">Career Starter</span>
              </button>
            </div>
          </div>

          {/* Hidden src field */}
          <input type="hidden" name="src" value={formData.src} />

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!formData.profile || loading}
            className={`w-full mt-1 sm:mt-2 md:mt-3 bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] text-[#1E293B] font-semibold py-2 sm:py-2.5 md:py-3 text-xs sm:text-sm rounded-lg shadow hover:shadow-md transition-all ${
              (!formData.profile || loading) ? "opacity-50 cursor-not-allowed" : "hover:scale-[1.02]"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-1.5">
                <svg className="animate-spin h-3.5 w-3.5 text-[#1E293B]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Submitting...</span>
              </span>
            ) : (
              "Submit Application"
            )}
          </button>
        </form>
      </div>

      {/* Success Popup - Smaller on mobile */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-3">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => {
              setShowPopup(false);
              if (onClose) onClose();
            }}
          ></div>
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-[260px] sm:max-w-[300px] md:w-[350px] p-4 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-r from-[#10B981] to-[#059669] rounded-full mb-2 text-white text-xl sm:text-2xl">
              ✓
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#1E293B] mb-1">
              Successfully Submitted!
            </h3>
            <p className="text-xs sm:text-sm text-[#1E293B]/60 mb-1">
              We'll contact you soon.
            </p>
            <p className="text-[9px] sm:text-xs text-[#2563EB]/60">
              Reference: Fullstack 4.O
            </p>
            <button
              onClick={() => {
                setShowPopup(false);
                if (onClose) onClose();
              }}
              className="absolute top-1.5 right-1.5 text-[#1E293B]/40 hover:text-[#1E293B] text-base"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}