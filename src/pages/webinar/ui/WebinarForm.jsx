// import React, { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { toast } from "react-toastify";
// import axios from "axios";

// export default function WebinarRegisterPopup({
//   isOpen,
//   onClose,
//   sessionTitle,
//   onSuccess,
// }) {
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     reset,
//     trigger,
//   } = useForm({
//     mode: "onChange",
//     defaultValues: {
//       name: "",
//       email: "",
//       phone: "",
//       sessionTitle,
//     },
//   });

//   const validationRules = {
//     name: { required: "Name is required" },
//     email: { required: "Email is required" },
//     phone: { required: "Phone is required" },
//   };

//   useEffect(() => {
//     if (isOpen) {
//       reset({
//         name: "",
//         email: "",
//         phone: "",
//         sessionTitle,
//       });
//     }
//   }, [isOpen, sessionTitle, reset]);

//   const handleBlur = async (field) => {
//     await trigger(field);
//   };

//   const onSubmit = async (data) => {
//     setIsSubmitting(true);

//     try {
//       await axios.post("https://wrenchwisefinal.onrender.com//api/brevo/webinar", {
//         ...data,
//         type: "bootcamp-registration",
//         timestamp: new Date().toISOString(),
//       });

//       toast.success("Registration successful!");
//       onClose();
//       onSuccess?.();
//     } catch (error) {
//       toast.error("Something went wrong. Try again later.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div
//       className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
//       onClick={onClose}
//     >
//       <div
//         className="bg-gray-900 text-white rounded-3xl p-6 max-w-md w-full"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex justify-between items-start">
//           <div>
//             <h3 className="font-semibold">{sessionTitle}</h3>
//             <p className="text-sm text-white/70">
//               Register free - we’ll send updates & session link.
//             </p>
//           </div>
//           <button onClick={onClose} className="text-white/70">✕</button>
//         </div>

//         <form className="space-y-4 mt-5" onSubmit={handleSubmit(onSubmit)} noValidate>
//           <input type="hidden" {...register("sessionTitle")} />

//           <input
//             type="text"
//             placeholder="Full Name"
//             {...register("name", validationRules.name)}
//             onBlur={() => handleBlur("name")}
//             className="w-full rounded-xl border border-gray-600 bg-gray-900 px-3 py-2 text-sm"
//           />
//           {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}

//           <input
//             type="email"
//             placeholder="Email Address"
//             {...register("email", validationRules.email)}
//             onBlur={() => handleBlur("email")}
//             className="w-full rounded-xl border border-gray-600 bg-gray-900 px-3 py-2 text-sm"
//           />
//           {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}

//           <input
//             type="tel"
//             placeholder="Phone Number"
//             {...register("phone", validationRules.phone)}
//             onBlur={() => handleBlur("phone")}
//             className="w-full rounded-xl border border-gray-600 bg-gray-900 px-3 py-2 text-sm"
//           />
//           {errors.phone && <p className="text-xs text-red-400">{errors.phone.message}</p>}

//           <button
//             type="submit"
//             disabled={isSubmitting}
//             className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 py-3 font-semibold"
//           >
//             {isSubmitting ? "Submitting..." : "Submit (FREE)"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axios from "axios";

export default function WebinarRegisterPopup({
  isOpen,
  onClose,
  sessionTitle,
  onSuccess,
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ Use env if available, fallback to Render base
  const API_BASE ="https://wrenchwisefinal.onrender.com/";
  // const API_BASE="https://wrenchwisefinal.onrender.com/"
  const ENDPOINT = `${API_BASE}/api/aiwebinar/aiwebinar-email`;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    trigger,
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      sessionTitle: sessionTitle || "AI Website Builder Webinar (Tamil)",
    },
  });

  const validationRules = {
    name: { required: "Name is required" },
    email: {
      required: "Email is required",
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: "Enter a valid email",
      },
    },
    phone: {
      required: "Phone is required",
      pattern: {
        value: /^[0-9]{10}$/,
        message: "Enter a valid 10-digit phone number",
      },
    },
  };

  useEffect(() => {
    if (isOpen) {
      reset({
        name: "",
        email: "",
        phone: "",
        sessionTitle: sessionTitle || "AI Website Builder Webinar (Tamil)",
      });
    }
  }, [isOpen, sessionTitle, reset]);

  const handleBlur = async (field) => {
    await trigger(field);
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    try {
      // ✅ backend expects: { name, phone, email, sessionTitle }
      const payload = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        sessionTitle: data.sessionTitle || sessionTitle,
      };

      const res = await axios.post(ENDPOINT, payload);

      if (res?.data?.success) {
        toast.success("✅ Registration successful!");
        onClose?.();
        onSuccess?.();
        return;
      }

      toast.error(res?.data?.message || "Something went wrong. Try again.");
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong. Try again later.";
      toast.error(`❌ ${msg}`);
      console.error("AI Webinar API Error:", error?.response?.data || error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
      onClick={onClose}
    >
      <div
        className="bg-gray-900 text-white rounded-3xl p-6 max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold">{sessionTitle}</h3>
            <p className="text-sm text-white/70">
              Register free - we’ll send updates & session link.
            </p>
          </div>
          <button onClick={onClose} className="text-white/70" type="button">
            ✕
          </button>
        </div>

        <form className="space-y-4 mt-5" onSubmit={handleSubmit(onSubmit)} noValidate>
          <input
            type="hidden"
            {...register("sessionTitle")}
            value={sessionTitle}
          />

          <input
            type="text"
            placeholder="Full Name"
            {...register("name", validationRules.name)}
            onBlur={() => handleBlur("name")}
            className="w-full rounded-xl border border-gray-600 bg-gray-900 px-3 py-2 text-sm"
          />
          {errors.name && (
            <p className="text-xs text-red-400">{errors.name.message}</p>
          )}

          <input
            type="email"
            placeholder="Email Address"
            {...register("email", validationRules.email)}
            onBlur={() => handleBlur("email")}
            className="w-full rounded-xl border border-gray-600 bg-gray-900 px-3 py-2 text-sm"
          />
          {errors.email && (
            <p className="text-xs text-red-400">{errors.email.message}</p>
          )}

          <input
            type="tel"
            placeholder="Phone Number"
            {...register("phone", validationRules.phone)}
            onBlur={() => handleBlur("phone")}
            className="w-full rounded-xl border border-gray-600 bg-gray-900 px-3 py-2 text-sm"
          />
          {errors.phone && (
            <p className="text-xs text-red-400">{errors.phone.message}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 py-3 font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Submitting..." : "🎯 Secure My Free Seat"}
          </button>

          {/* <p className="text-[11px] text-white/60 text-center">
            API: <span className="font-mono">{ENDPOINT}</span>
          </p> */}
        </form>
      </div>
    </div>
  );
}