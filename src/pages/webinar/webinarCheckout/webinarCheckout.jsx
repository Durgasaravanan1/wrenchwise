import { useState } from "react";
import { Lock, Shield, CreditCard, Loader2, CheckCircle, XCircle } from "lucide-react";
import Confetti from 'react-confetti';

// Vite uses import.meta.env
const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY;
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "https://wrenchwisefinal.onrender.com/";

export default function WebinarCheckoutPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "IN",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [paymentStatus, setPaymentStatus] = useState(null); // 'success', 'failure', null
  const [showConfetti, setShowConfetti] = useState(false);

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    setPaymentStatus(null);

    // Validate form
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
      setError("Please fill all required fields");
      setIsSubmitting(false);
      return;
    }

    try {
      // 1. Create order on backend
      const orderResponse = await fetch(`${BACKEND_URL}/api/payments/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          amount: 3000,
          customer: formData
        })
      });

      const orderData = await orderResponse.json();
      
      if (!orderData.success) {
        throw new Error(orderData.message || "Failed to create order");
      }

      // 2. Load Razorpay script
      if (!window.Razorpay) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }

      // 3. Configure Razorpay
      const options = {
        key: RAZORPAY_KEY,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "TypeScript & React Bootcamp",
        description: "Complete Bootcamp Registration",
        order_id: orderData.orderId,
        handler: async (response) => {
          // Verify payment
          const verifyResponse = await fetch(`${BACKEND_URL}/api/payments/verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response)
          });

          const verifyData = await verifyResponse.json();
          
          if (verifyData.success) {
            setPaymentStatus('success');
            setShowConfetti(true);
            // Auto-hide confetti after 8 seconds
            setTimeout(() => setShowConfetti(false), 8000);
          } else {
            setPaymentStatus('failure');
          }
          setIsSubmitting(false);
        },
        prefill: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          contact: formData.phone
        },
        theme: { color: "#7C3AED" },
        modal: {
          ondismiss: () => {
            setIsSubmitting(false);
          }
        }
      };

      // 4. Open Razorpay
      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      console.error("Payment error:", error);
      setError(error.message || "Payment failed. Please try again.");
      setIsSubmitting(false);
    }
  };

  // Reset payment status to allow new purchase
  const resetPayment = () => {
    setPaymentStatus(null);
    setShowConfetti(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {showConfetti && <Confetti 
        recycle={false}
        numberOfPieces={200}
        gravity={0.1}
        onConfettiComplete={() => setShowConfetti(false)}
      />}
      
      <div className="py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Payment Success Modal */}
          {paymentStatus === 'success' && (
            <div className="fixed inset-0 z-50 overflow-y-auto">
              <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                {/* Background overlay */}
                <div className="fixed inset-0 bg-black/50 transition-opacity" aria-hidden="true"></div>
                
                {/* Modal */}
                <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                  <div className="bg-white px-8 pt-10 pb-8 sm:p-10">
                    <div className="flex flex-col items-center">
                      {/* Success Icon Animation */}
                      <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-gradient-to-r from-green-400 to-emerald-600 mb-6 animate-pulse">
                        <CheckCircle className="h-16 w-16 text-white animate-bounce" />
                      </div>
                      
                      <h3 className="text-3xl font-extrabold text-gray-900 mb-4">
                        🎉 Payment Successful!
                      </h3>
                      
                      <div className="text-center mb-8">
                        <p className="text-xl text-gray-600 mb-2">
                          Congratulations, <span className="font-bold text-purple-600">{formData.firstName}!</span>
                        </p>
                        <p className="text-gray-600">
                          You are now enrolled in the TypeScript & React Bootcamp
                        </p>
                      </div>
                      
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl w-full mb-8 border border-green-200">
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Name:</span>
                            <span className="font-semibold">{formData.firstName} {formData.lastName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Email:</span>
                            <span className="font-semibold">{formData.email}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Amount Paid:</span>
                            <span className="font-bold text-green-600">₹3,000</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="w-full space-y-3">
                        <button
                          onClick={resetPayment}
                          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition transform hover:-translate-y-0.5"
                        >
                          Continue to Dashboard
                        </button>
                        <p className="text-sm text-gray-500">
                          Check your email for enrollment details and access instructions
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Payment Failure Modal */}
          {paymentStatus === 'failure' && (
            <div className="fixed inset-0 z-50 overflow-y-auto">
              <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                {/* Background overlay */}
                <div className="fixed inset-0 bg-black/50 transition-opacity" aria-hidden="true"></div>
                
                {/* Modal */}
                <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                  <div className="bg-white px-8 pt-10 pb-8 sm:p-10">
                    <div className="flex flex-col items-center">
                      {/* Failure Icon Animation */}
                      <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-gradient-to-r from-red-400 to-rose-600 mb-6">
                        <XCircle className="h-16 w-16 text-white animate-pulse" />
                      </div>
                      
                      <h3 className="text-3xl font-extrabold text-gray-900 mb-4">
                        ⚠️ Payment Failed
                      </h3>
                      
                      <div className="text-center mb-8">
                        <p className="text-xl text-gray-600 mb-2">
                          We couldn't process your payment
                        </p>
                        <p className="text-gray-600">
                          Please check your payment details and try again
                        </p>
                      </div>
                      
                      <div className="bg-gradient-to-r from-red-50 to-rose-50 p-6 rounded-xl w-full mb-8 border border-red-200">
                        <ul className="space-y-2 text-left">
                          <li className="flex items-center">
                            <div className="h-2 w-2 bg-red-500 rounded-full mr-2"></div>
                            Check if your card details are correct
                          </li>
                          <li className="flex items-center">
                            <div className="h-2 w-2 bg-red-500 rounded-full mr-2"></div>
                            Ensure sufficient balance in your account
                          </li>
                          <li className="flex items-center">
                            <div className="h-2 w-2 bg-red-500 rounded-full mr-2"></div>
                            Try using a different payment method
                          </li>
                        </ul>
                      </div>
                      
                      <div className="w-full space-y-3">
                        <button
                          onClick={resetPayment}
                          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition"
                        >
                          Try Payment Again
                        </button>
                        <button
                          onClick={resetPayment}
                          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 px-6 rounded-lg font-semibold transition"
                        >
                          Go Back to Form
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg animate-fade-in">
              <p className="text-red-700 font-medium">⚠️ {error}</p>
            </div>
          )}

          {/* Header - Hidden during payment status */}
          {!paymentStatus && (
            <>
              <div className="text-center mb-8">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                  Hands-on TypeScript & React Bootcamp
                </h1>
                <p className="mt-2 text-sm sm:text-base text-gray-600">
                  Complete your registration and secure your seat for ₹3,000.
                </p>
              </div>

              {/* Form */}
              <div className="bg-white rounded-xl shadow-xl p-6 sm:p-8 animate-fade-in-up">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-gray-900 flex items-center">
                    <Lock className="mr-2 h-6 w-6 text-green-600" />
                    Secure Checkout Form
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        First Name *
                      </label>
                      <input
                        name="firstName"
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Last Name *
                      </label>
                      <input
                        name="lastName"
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email *
                      </label>
                      <input
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone *
                      </label>
                      <input
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Country *
                    </label>
                    <select
                      name="country"
                      required
                      value={formData.country}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                    >
                      <option value="IN">India</option>
                      <option value="US">United States</option>
                      <option value="UK">United Kingdom</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                    </select>
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-all transform hover:-translate-y-0.5 disabled:opacity-70 disabled:transform-none disabled:cursor-not-allowed flex items-center justify-center shadow-lg hover:shadow-xl"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Complete Purchase - ₹3,000"
                      )}
                    </button>

                    {/* Security Info */}
                    <div className="mt-4 text-center text-sm text-gray-600">
                      <div className="flex items-center justify-center space-x-4">
                        <div className="flex items-center">
                          <Shield className="h-4 w-4 text-green-600 mr-1" />
                          <span>SSL Secured</span>
                        </div>
                        <div className="flex items-center">
                          <CreditCard className="h-4 w-4 text-blue-600 mr-1" />
                          <span>Razorpay</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}