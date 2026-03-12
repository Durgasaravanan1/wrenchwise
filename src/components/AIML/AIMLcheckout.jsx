import { useState, useEffect } from "react";
import {
  CheckCircle,
  Shield,
  Lock,
  Zap,
  Timer,
  ArrowLeft,
  Sparkles,
  Award,
  Brain,
  Rocket,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

// Default program data matching your pricingOption from main page
const defaultProgram = {
  type: "Full Program",
  price: "₹1,20,000",
  originalPrice: "₹1,50,000",
  description: "Complete 7-phase program with all capstone projects",
  features: [
    "15+ Skill-Based Mini Projects",
    "5+ Production Capstones",
    "1 Fully Deployed Industry AI Operating Platform",
    "ML + DL + GenAI + Agentic AI Integration",
    "Enterprise Architecture Exposure",
    "Industry-Ready Certification",
  ],
  outcome:
    "AI/ML 7.0 is designed to make the learner industry-ready, not course-complete",
  popular: true,
  icon: Award,
  gradient: "from-indigo-600 to-purple-600",
  lightGradient: "from-indigo-50 to-purple-50",
};

export default function AIMLCheckoutPage() {
  const location = useLocation();
  const [selectedProgram, setSelectedProgram] = useState(defaultProgram);
  const [selectedIndustry, setSelectedIndustry] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    experience: "",
    industry: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);

  // Get the selected program and industry from location state
  useEffect(() => {
    console.log("Location state:", location.state); // Debug log

    // Check if we have a selectedIndustry from the main page
    if (location.state?.selectedIndustry) {
      setSelectedIndustry(location.state.selectedIndustry);
      setFormData((prev) => ({
        ...prev,
        industry: location.state.selectedIndustry,
      }));
    }

    // Use the pricingOption from main page or default
    // The main page doesn't pass program data, so we use default
    setSelectedProgram(defaultProgram);
  }, [location.state]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setIsProcessing(true);

  //   try {
  //     const response = await fetch("https://wrenchwisefinal.onrender.com//api/aiml-checkout", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         ...formData,
  //         programType: selectedProgram.type,
  //         programPrice: selectedProgram.price,
  //       }),
  //     });

  //     const data = await response.json();

  //     if (data.success) {
  //       alert("Enquiry submitted successfully!");
  //       setFormData = {
  //         firstName: "",
  //         lastName: "",
  //         email: "",
  //         phone: "",
  //         country: "",
  //         experience: "",
  //         industry: "",
  //       };
  //     } else {
  //       alert("Submission failed.");
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     alert("Server error");
  //   }

  //   setIsProcessing(false);
  // };

  // Helper function to format price with proper error handling
  
  
  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsProcessing(true);

  try {
    const response = await fetch("https://wrenchwisefinal.onrender.com//api/aiml-checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        programType: selectedProgram.type,
        programPrice: selectedProgram.price,
      }),
    });

    const data = await response.json();

    if (data.success) {
      alert("Enquiry submitted successfully!");

      // ✅ Correct way to reset state
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        country: "",
        experience: "",
        industry: "",
      });

    } else {
      alert("Submission failed.");
    }
  } catch (error) {
    console.error(error);
    alert("Server error");
  }

  setIsProcessing(false);
};

  const formatPrice = (price) => {
    if (!price) return "₹0";

    // If it's already a string, return as is
    if (typeof price === "string") {
      return price;
    }

    // If it's a number, format it
    if (typeof price === "number") {
      try {
        return `₹${price.toLocaleString("en-IN")}`;
      } catch (e) {
        return `₹${price}`;
      }
    }

    // Fallback
    return "₹0";
  };

  // Safely get features array
  const features = selectedProgram?.features || defaultProgram.features;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <div className="mb-8">
            <Link
              to="/course/aiml"
              className="inline-flex items-center text-indigo-600 hover:text-indigo-700 transition-colors font-medium"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Program Details
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Enquiry Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-xl p-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                    <Lock className="mr-2 h-6 w-6 text-indigo-600" />
                    Program Enquiry Form
                  </h2>
                  <p className="text-gray-600">
                    Fill in your details and our team will contact you
                  </p>
                </div>

                {/* Selected Industry Badge (if any) */}
                {selectedIndustry && (
                  <div className="mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <Brain className="h-5 w-5 text-indigo-600" />
                      <div>
                        <p className="text-sm text-gray-600">
                          Selected Industry Path:
                        </p>
                        <p className="font-semibold text-indigo-700">
                          {selectedIndustry}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Personal Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="firstName"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          First Name *
                        </label>
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          placeholder="Enter your first name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="lastName"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Last Name *
                        </label>
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          placeholder="Enter your last name"
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          placeholder="you@example.com"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <label
                          htmlFor="country"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Country *
                        </label>
                        <select
                          id="country"
                          name="country"
                          required
                          value={formData.country}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        >
                          <option value="">Select Country</option>
                          <option value="IN">India</option>
                          <option value="US">United States</option>
                          <option value="UK">United Kingdom</option>
                          <option value="CA">Canada</option>
                          <option value="AU">Australia</option>
                          <option value="AE">UAE</option>
                          <option value="SG">Singapore</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="experience"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Programming Experience
                        </label>
                        <select
                          id="experience"
                          name="experience"
                          value={formData.experience}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        >
                          <option value="">Select Level</option>
                          <option value="beginner">Complete Beginner</option>
                          <option value="some">Some Experience</option>
                          <option value="intermediate">Intermediate</option>
                          <option value="advanced">Advanced</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Additional Message Field */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Message (Optional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message || ""}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="Tell us about your goals or any questions you have..."
                    />
                  </div>

                  {/* Privacy Note */}
                  <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
                    <Shield className="h-4 w-4 text-indigo-600 flex-shrink-0" />
                    <span>
                      Your information is secure and will only be used to
                      contact you about your enquiry.
                    </span>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-4 px-6 rounded-lg text-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-xl disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      {isProcessing ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Submitting Enquiry...
                        </div>
                      ) : (
                        <div className="flex items-center justify-center">
                          <Zap className="mr-2 h-6 w-6" />
                          Submit Enquiry
                        </div>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Program Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white border-2 border-indigo-200 rounded-xl shadow-xl sticky top-8">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-t-lg p-6">
                  <h2 className="text-2xl font-bold text-center">
                    Program Summary
                  </h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {selectedProgram.type}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {selectedProgram.description}
                      </p>
                    </div>

                    {/* Industry Path Display */}
                    {selectedIndustry && (
                      <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
                        <p className="text-xs text-indigo-600 font-medium">
                          Selected Industry Path
                        </p>
                        <p className="text-sm font-semibold text-indigo-800">
                          {selectedIndustry}
                        </p>
                      </div>
                    )}

                    {/* Most Popular Badge */}
                    {selectedProgram.popular && (
                      <div className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium inline-flex items-center gap-1">
                        <Sparkles className="h-3 w-3" />
                        Best Value
                      </div>
                    )}

                    <div className="space-y-2 pt-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700">Program Fee</span>
                        <span className="text-gray-500 line-through">
                          {formatPrice(selectedProgram.originalPrice)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-2xl font-bold text-indigo-600">
                        <span>Special Price</span>
                        <span>{formatPrice(selectedProgram.price)}</span>
                      </div>
                    </div>
                  </div>

                  {/* What's Included */}
                  <div className="mt-6">
                    <h3 className="font-semibold text-gray-900 mb-3">
                      What's Included:
                    </h3>
                    <div className="space-y-2">
                      {features.map((feature, index) => (
                        <div key={index} className="flex items-start text-sm">
                          <CheckCircle className="h-4 w-4 text-indigo-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Program Outcome Quote */}
                  {selectedProgram.outcome && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <div className="bg-indigo-50 rounded-lg p-4">
                        <p className="text-xs text-indigo-600 italic text-center">
                          "{selectedProgram.outcome}"
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Program Highlights */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Rocket className="h-4 w-4 text-indigo-600" />
                      Program Highlights:
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm">
                        <div className="h-2 w-2 bg-indigo-500 rounded-full mr-2"></div>
                        <span>7 Phases of Mastery</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <div className="h-2 w-2 bg-indigo-500 rounded-full mr-2"></div>
                        <span>Live Online + Mentorship</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <div className="h-2 w-2 bg-indigo-500 rounded-full mr-2"></div>
                        <span>Career Services Included</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <div className="h-2 w-2 bg-indigo-500 rounded-full mr-2"></div>
                        <span>Lifetime Access & Updates</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
