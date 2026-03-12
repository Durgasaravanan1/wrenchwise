// Form.jsx
// ✅ Connected to backend
// ✅ Loading state
// ✅ Error handling
// ✅ Production ready

import React, { useState } from "react";

export default function Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      const response = await fetch(
        "https://wrenchwisefinal.onrender.com/api/thermalbootcamp-register",
        //  🔥 change in production
        // "https://wrenchwisefinal.onrender.com/api/thermalbootcamp-register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      // ✅ Success
      setShowPopup(true);
      setFormData({ name: "", email: "", phone: "" });
    } catch (err) {
      console.error("Submission error:", err);
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const closePopup = () => setShowPopup(false);

  const joinWhatsAppGroup = () => {
    window.open(
      "https://chat.whatsapp.com/BZzaEk8Rp13IMKOYfYdBRh",
      "_blank"
    );
    closePopup();
  };

  return (
    <>
      <div className="w-full max-w-md mx-auto">
        {/* Top Hint */}
        <div className="rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 px-4 py-3 shadow-lg">
          <p className="text-[13px] font-medium text-white text-center">
            🌱 Fill your details 
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {/* Name */}
          <div>
            <label className="mb-2 block text-[14px] font-bold text-green-800">
              👤 Full Name
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="h-12 w-full rounded-xl border-2 border-green-200 px-4 text-[14px] outline-none focus:border-green-600 focus:ring-4 focus:ring-green-200 shadow-md"
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-[14px] font-bold text-green-800">
              📧 Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@company.com"
              className="h-12 w-full rounded-xl border-2 border-green-200 px-4 text-[14px] outline-none focus:border-green-600 focus:ring-4 focus:ring-green-200 shadow-md"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-[14px] font-bold text-green-800">
              📱 Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="h-12 w-full rounded-xl border-2 border-green-200 px-4 text-[14px] outline-none focus:border-green-600 focus:ring-4 focus:ring-green-200 shadow-md"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="text-red-600 text-sm text-center bg-red-100 p-2 rounded-lg">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-[14px] font-bold text-white shadow-lg transition-all hover:scale-[1.02] disabled:opacity-60"
          >
            {loading ? "Submitting..." : "🌿 Submit Registration"}
          </button>

          {/* <p className="text-center text-[13px] text-green-700 bg-green-100 p-2 rounded-lg font-medium">
            ⚡ No spam. Unsubscribe anytime. ⚡
          </p> */}
        </form>
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">✅</span>
              </div>

              <h3 className="text-2xl font-bold text-green-800 mb-2">
                Registration Successful!
              </h3>

              <p className="text-green-600 mb-6">
                Thank you for registering! 🎉
              </p>

              {/* <div className="bg-green-50 p-6 rounded-xl mb-6 border-2 border-green-200">
                <p className="text-green-800 mb-4 font-medium">
                  Join our WhatsApp group for updates:
                </p>

                <button
                  onClick={joinWhatsAppGroup}
                  className="w-full bg-green-600 text-white font-bold py-4 px-6 rounded-xl text-lg shadow-lg hover:scale-[1.02] transition-all"
                >
                  💬 Join WhatsApp Group
                </button>
              </div> */}

              <button
                onClick={closePopup}
                className="text-green-600 hover:text-green-800 font-medium text-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}