// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import axios from "axios";
// import { CheckCircle, Clock, Users, Award, Download, ArrowRight, CreditCard, MessageCircle, ChevronUp, ChevronDown, BookAIcon, Mail, Phone, User, Briefcase, GraduationCap, Search, Sparkles, X } from "lucide-react";

// const phases = [
//   {
//     phase: "Phase 0",
//     title: "Foundations of Full-Stack Development",
//     duration: "Days 1–30",
//     DSA: "",
//     prompt: "",
//     subheading: [{
//       title: "Capstone",
//       content: "Personal Blog Application"
//     }],
//     topics: [
//       "Introduction to Programming",
//       "HTML5 & CSS3 Basics",
//       "JavaScript Essentials",
//       "Version Control (Git/GitHub)",
//       "Responsive Web Design (Bootstrap)",
//       "Introduction to Node.js",
//       "Databases (MongoDB)",
//       "Basic Deployment",
//     ],
//     capstone: "Every student can select one option below.",
//     scroll: ["Personal Portfolio Website",
//       "Basic Blogging Platform",
//       "To-Do List Application",
//       "Weather App",
//       "Library Management System",
//       "Recipe Sharing Website",
//       "Interactive Quiz App",
//       "Basic E-commerce Product Listing",
//       "Fitness Tracker",
//       "Expense Tracker",
//     ],
//   },
//   {
//     phase: "Phase 1",
//     title: "Advanced MERN Stack Development",
//     duration: "Days 31–60",
//     DSA: "Arrays , strings , linked lists",
//     prompt: "",
//     subheading: [
//       {
//         title: "Capstone",
//         content: "Personal Blog Application"
//       },
//     ],
//     topics: [
//       "Advanced JavaScript",
//       "React.js Basics",
//       "Redux for State Management",
//       "Authentication & Authorization",
//       "Advanced Node.js & Express.js",
//     ],
//     capstone: "Every student can select one option below.",
//     scroll: [
//       "E-commerce Store",
//       "Social Media Application",
//       "Job Portal",
//       "Online Learning Platform",
//       "Chat Application",
//       "Expense Management System",
//       "Event Management App",
//       "Personal Finance Advisor",
//       "Task Management System",
//       "Content Management System(CMS)",
//     ]
//   },
//   {
//     phase: "Phase 2",
//     title: "AI/ML with Full Stack Integration",
//     duration: "Days 61–90",
//     DSA: "Sorting, Searching",
//     prompt: "AI debugging, API optimization using prompts.",
//     subheading: [
//       {
//         title: "Capstone",
//         content: "Personal Blog Application",
//       },
//     ],
//     topics: ["Python Basics for AI/ML", "Machine Learning Basics", "AI with TensorFlow", "Integrating AI with MERN"],
//     capstone: "Every student can select one option below.",
//     scroll: [
//       "IoT Home Automation Dashboard",
//       "Blockchain-based Voting System",
//       "Cybersecurity Threat Tracker",
//       "Cloud-Powered File Storage System",
//       "Smart Contract for Crowdfunding",
//       "Real-time Analytics Dashboard",
//       "Secure Payment Gateway",
//       "Kubernetes-Based Microservices App",
//       "Predictive Maintenance for IoT Devices",
//       "AR/VR Product Showcase",
//     ]
//   },
//   {
//     phase: "Phase 3",
//     title: "Future Tech & Industry Alignment",
//     duration: "Days 91–120",
//     DSA: "Dynamic Programming, Graphs",
//     prompt: "Deployment optimization and DevOps with AI prompts.",
//     subheading: [
//       {
//         title: "Capstone",
//         content: "IoT Dashboard for Smart Device Monitoring"
//       },
//     ],
//     topics: ["DevOps Basics", "Cloud Computing (AWS/GCP)", "Blockchain Basics", "Cybersecurity Essentials"],
//     capstone: "Every student can select one option below.",
//     scroll: [
//       "Cloud-Native Application",
//       "Microservices Architecture",
//       "Blockchain-Based Voting System",
//       "Smart Home Automation",
//       "Real-time Analytics Platform",
//       "Multi-cloud Deployment",
//       "Secure Payment Gateway",
//       "IoT Health Monitoring",
//       "Decentralized Application (dApp)",
//       "AI-Ops Monitoring System"
//     ]
//   },
// ];

// const pricingOptions = [
//   {
//     type: "Full Program",
//     price: "₹90,000",
//     originalPrice: "₹1,20,000",
//     description: "Complete 4-phase program with all capstone projects",
//     features: ["All 4 Phases", "4 Capstone Projects", "Career Services", "Lifetime Access", "Future Tech Included", "AI/ML Integration Included"],
//     popular: true,
//   },
//   {
//     type: "Individual Phase",
//     price: "₹25,000",
//     originalPrice: "₹30,000",
//     description: `You can choose any single phase based on your needs`,
//     features: ["1 Phase Access", "Phase Capstone", "Community Access", "30-day Support"],
//     popular: false,
//   },
// ];

// export default function FullStackPage() {
//   const [isVisible, setIsVisible] = useState(false);
//   const [viewStates, setViewStates] = useState({});
//   const [showPopup, setShowPopup] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     profile: ""
//   });
//   const [statusError, setStatusError] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   useEffect(() => {
//     setIsVisible(true);

//     // Title
//     document.title =
//       "Full Stack 4.0 Program – MERN + AI Integration | Wrench Wise";

//     // Meta Description
//     let descriptionTag = document.querySelector("meta[name='description']");
//     if (!descriptionTag) {
//       descriptionTag = document.createElement("meta");
//       descriptionTag.setAttribute("name", "description");
//       document.head.appendChild(descriptionTag);
//     }
//     descriptionTag.setAttribute(
//       "content",
//       "Master MERN stack, AI integration, DevOps, and real-world deployment in Wrench Wise Full Stack 4.0. Build production-ready applications and GitHub portfolio."
//     );

//     // Keywords
//     let keywordsTag = document.querySelector("meta[name='keywords']");
//     if (!keywordsTag) {
//       keywordsTag = document.createElement("meta");
//       keywordsTag.setAttribute("name", "keywords");
//       document.head.appendChild(keywordsTag);
//     }
//     keywordsTag.setAttribute(
//       "content",
//       "full stack development course India, MERN stack bootcamp, AI integration training, coding bootcamp Chennai, real deployment training"
//     );
//   }, []);

//   const toggleView = (phaseIndex) => {
//     setViewStates(prev => ({
//       ...prev,
//       [phaseIndex]: !prev[phaseIndex]
//     }));
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//     if (name === "status") {
//       setStatusError(false);
//     }
//   };

//   const validateForm = () => {
//     if (!formData.profile) {
//       setStatusError(true);
//       return false;
//     }
//     return true;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Prevent double submission
//     if (isSubmitting) return;

//     // Validate form data
//     if (!formData.name || !formData.email || !formData.phone) {
//       alert("Please fill in all fields");
//       return;
//     }

//     if (!validateForm()) {
//       alert("Please select your status");
//       return;
//     }

//     setIsSubmitting(true);

//     // Based on the error message "Required fields missing", the server expects specific field names
//     // Common field names that servers expect:
//     // const submissionData = {
//     //   // Try different variations that servers commonly expect
//     //   Name: formData.name.trim(),
//     //   Email: formData.email.trim().toLowerCase(),
//     //   phone: formData.phone.trim(),
//     //   Profile: formData.profile, // or 'role' or 'status'
      
//     //   // Add timestamp for tracking
//     //   submittedAt: new Date().toISOString(),
//     //   // Add source to track where the submission came from
//     //   source: "full_stack_program_page"
//     // };

//      const submissionData = {
//   name: formData.name.trim(),
//   email: formData.email.trim().toLowerCase(),
//   phone: formData.phone.trim(),
//   profile: formData.profile
// };

//     console.log("Submitting data:", submissionData);

//     try {
//       const response = await axios.post(
//                 "https://wrenchwisefinal.onrender.com//api/fsmain-register",
//         submissionData,
//         {
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           timeout: 10000, // 10 second timeout
//         }
//       );

//       console.log("Server response:", response.data);

//       // Check for successful response (status 200-299 or success flag)
//       if (response.status >= 200 && response.status < 300) {
//         setShowPopup(true);

//         // Reset form
//         setFormData({
//           name: "",
//           email: "",
//           phone: "",
//           status: ""
//         });
//         setStatusError(false);

//         // Auto hide popup after 5 seconds
//         setTimeout(() => {
//           setShowPopup(false);
//         }, 5000);
//       } else {
//         alert(response.data.message || "Registration failed. Please try again.");
//       }

//     } catch (error) {
//       console.error("Submission error details:", error);
      
//       // Handle different types of errors
//       if (error.code === 'ERR_NETWORK') {
//         alert("Network error. Please check if the server is running.");
//       } else if (error.response) {
//         // The server responded with an error status
//         console.error("Server error response:", error.response.data);
        
//         // Show specific error message from server
//         const errorMessage = error.response.data.message || 
//                             error.response.data.error || 
//                             `Server error: ${error.response.status}`;
//         alert(errorMessage);
        
//         // Log the full error for debugging
//         console.error("Full server error:", error.response.data);
//       } else if (error.request) {
//         // The request was made but no response was received
//         alert("No response from server. Please check your internet connection.");
//       } else {
//         // Something else happened
//         alert("An error occurred. Please try again.");
//       }
//     } finally {
//       setIsSubmitting(false);
//     }
//   };
  
//   const statusOptions = [
//     { value: "student", label: "Student", icon: GraduationCap },
//     { value: "professional", label: "Professional", icon: Briefcase },
//     { value: "jobseeker", label: "Job Seeker", icon: Search }
//   ];

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Success Popup */}
//       {showPopup && (
//         <div className="fixed top-5 right-5 z-50 animate-slide-down">
//           <div className="bg-emerald-600 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3">
//             <CheckCircle className="h-6 w-6 text-white" />
//             <div>
//               <h4 className="font-bold text-lg">Thank You for Registering! 🎉</h4>
//               <p className="text-sm text-emerald-100">Our team will contact you shortly.</p>
//             </div>
//             <button 
//               onClick={() => setShowPopup(false)}
//               className="ml-4 hover:bg-emerald-700 p-1 rounded-full transition-colors"
//             >
//               <X className="h-5 w-5" />
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Hero Section - Fixed Alignment */}
//       <section className="py-8 md:py-10 bg-gradient-to-br from-emerald-50 to-cyan-50 relative overflow-hidden">
//         {/* Animated background elements */}
//         <div className="absolute inset-0 overflow-hidden">
//           <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
//           <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
//         </div>

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//           <div className="grid lg:grid-cols-2 gap-8 items-start">
//             {/* Left Side - Exact Existing Content */}
//             <div className={`space-y-4 transition-all duration-800 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//               <span className="bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full text-xs font-medium inline-block">
//                 Full Stack 4.0 @ <span className="font-bold g1">Wrench</span><span className="font-bold g2">Wise</span>
//               </span>
              
//               <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
//                 The Code. The Craft. <br />The Career.
//               </h1>
              
//               <div className={`transition-all duration-800 ease-out delay-300`}>
//                 <p className="text-base md:text-lg text-gray-600">
//                   From Frontend to Future-Tech. This isn't just full stack-it's Full Stack 4.0.
//                 </p>
//               </div>
              
//               <div className={`transition-all duration-800 ease-out delay-500`}>
//                 <p className="text-sm text-gray-500">
//                   Welcome to the Full Stack 4.0 program-<span className="g1">Wrench</span> <span className="g2">Wise's</span> flagship course that blends MERN Stack expertise, AI Integration, and Future Tech readiness.
//                 </p>
//               </div>
              
//               {/* Key Benefits Pills */}
//               <div className="flex flex-wrap gap-2 pt-2">
//                 <span className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium text-emerald-700 shadow-sm border border-emerald-100">
//                   120 Days Program
//                 </span>
//                 <span className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium text-emerald-700 shadow-sm border border-emerald-100">
//                   4 Capstone Projects
//                 </span>
//                 <span className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium text-emerald-700 shadow-sm border border-emerald-100">
//                   AI/ML Integration
//                 </span>
//                 <span className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium text-emerald-700 shadow-sm border border-emerald-100">
//                   Career Support
//                 </span>
//               </div>
//             </div>

//             {/* Right Side - Wider Form with Reduced Height */}
//             <div className="flex justify-end">
//               <div className="bg-white rounded-xl shadow-2xl overflow-hidden w-[440px]">
//                 {/* Form Header - Reduced Padding */}
//                 <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 px-5 py-3">
//                   <h3 className="text-base font-bold text-white flex items-center gap-2">
//                     <Sparkles className="h-3.5 w-3.5" />
//                     Get Free Consultation
//                   </h3>
//                   <p className="text-emerald-50 text-[10px] mt-0.5">
//                     Fill in your details 
//                   </p>
//                 </div>

//                 {/* Form Fields - Reduced Spacing */}
//                 <form onSubmit={handleSubmit} className="p-4 space-y-2.5" noValidate>
//                   {/* Name Field */}
//                   <div>
//                     <label className="block text-[10px] font-medium text-gray-700 mb-0.5">
//                       Full Name <span className="text-red-500">*</span>
//                     </label>
//                     <div className="relative">
//                       <User className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gray-400" />
//                       <input
//                         type="text"
//                         name="name"
//                         value={formData.name}
//                         onChange={handleInputChange}
//                         required
//                         placeholder="John Doe"
//                         className="w-full pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
//                       />
//                     </div>
//                   </div>

//                   {/* Email Field */}
//                   <div>
//                     <label className="block text-[10px] font-medium text-gray-700 mb-0.5">
//                       Email Address <span className="text-red-500">*</span>
//                     </label>
//                     <div className="relative">
//                       <Mail className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gray-400" />
//                       <input
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleInputChange}
//                         required
//                         placeholder="john@example.com"
//                         className="w-full pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
//                       />
//                     </div>
//                   </div>

//                   {/* Phone Field */}
//                   <div>
//                     <label className="block text-[10px] font-medium text-gray-700 mb-0.5">
//                       Phone Number <span className="text-red-500">*</span>
//                     </label>
//                     <div className="relative">
//                       <Phone className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gray-400" />
//                       <input
//                         type="tel"
//                         name="phone"
//                         value={formData.phone}
//                         onChange={handleInputChange}
//                         required
//                         placeholder="+91 98765 43210"
//                         className="w-full pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
//                       />
//                     </div>
//                   </div>

//                   {/* Status Field - Fixed */}
//                   <div>
//                     <label className="block text-[10px] font-medium text-gray-700 mb-1">
//                       I am a <span className="text-red-500">*</span>
//                     </label>
//                     <div className="grid grid-cols-3 gap-1.5">
//                       {statusOptions.map((option) => {
//                         const Icon = option.icon;
//                         const isSelected = formData.profile === option.value;
                        
//                         return (
//                           <label
//                             key={option.value}
//                             className={`
//                               relative flex flex-col items-center p-1.5 rounded-lg border-2 cursor-pointer
//                               transition-all duration-200
//                               ${isSelected 
//                                 ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-200' 
//                                 : 'border-gray-200 hover:border-emerald-200 bg-gray-50'
//                               }
//                               ${statusError && !formData.profile ? 'border-red-300 bg-red-50' : ''}
//                             `}
//                           >
//                             {/* Make the radio input visible but positioned absolutely for accessibility */}
//                             <input
//                               type="radio"
//                               name="status"
//                               value={option.value}
//                               checked={isSelected}
//                               onChange={handleInputChange}
//                               required
//                               className="absolute opacity-0 w-0 h-0"
//                               tabIndex={-1}
//                             />
//                             <Icon className={`h-3.5 w-3.5 mb-0.5 ${isSelected ? 'text-emerald-600' : 'text-gray-500'}`} />
//                             <span className={`text-[9px] font-medium ${isSelected ? 'text-emerald-700' : 'text-gray-600'}`}>
//                               {option.label}
//                             </span>
//                           </label>
//                         );
//                       })}
//                     </div>
//                     {statusError && !formData.status && (
//                       <p className="text-[8px] text-red-500 mt-1">Please select your status</p>
//                     )}
//                   </div>

//                   {/* Submit Button - Reduced Size */}
//                   <button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className={`w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-semibold py-2 px-3 rounded-lg transition-all duration-300 hover:shadow-lg transform hover:scale-[1.02] flex items-center justify-center gap-1.5 mt-1 text-xs ${
//                       isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
//                     }`}
//                   >
//                     {isSubmitting ? (
//                       <>Submitting...</>
//                     ) : (
//                       <>Get a Free Consultation</>
//                     )}
//                   </button>

//                   {/* Trust Badge */}
//                   <div className="text-[8px] text-center text-gray-400 flex items-center justify-center gap-1.5 pt-0.5">
//                     <span>✓ Our Team will reach out to you shortly</span>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Program Structure */}
//       <section className="py-16 md:py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
//               Program Structure: 4 Phases of Mastery
//             </h2>
//           </div>

//           <div className="space-y-8">
//             {phases.map((phase, index) => (
//               <div key={index} className="hover:shadow-2xl transition-all duration-300 bg-white rounded-lg shadow-lg p-6 border border-gray-200">
//                 <div className="flex items-center justify-between mb-6">
//                   <span className="bg-emerald-500 text-white text-lg px-4 py-2 rounded-full font-medium">
//                     {phase.phase}
//                   </span>
//                   <span className="text-sm text-gray-500 flex items-center">
//                     <Clock className="h-4 w-4 mr-1" />
//                     {phase.duration}
//                   </span>
//                 </div>
//                 <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">{phase.title}</h3>

//                 <div className="grid md:grid-cols-2 gap-8">
//                   <div className="space-y-4">
//                     <h4 className="font-semibold text-gray-900 text-lg">Topics Covered:</h4>
//                     <ul className="space-y-3">
//                       {phase.topics.map((topic, topicIndex) => (
//                         <li key={topicIndex} className="flex items-center text-gray-600">
//                           <CheckCircle className="h-4 w-4 text-emerald-600 mr-3 flex-shrink-0" />
//                           {topic}
//                         </li>
//                       ))}
//                     </ul>

//                     {phase.DSA && phase.DSA.length >= 1 && (
//                       <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200 mt-6">
//                         <h4 className="font-bold text-lg text-emerald-900 mb-2">DSA Topics:</h4>
//                         <p className="text-emerald-800 font-medium">{phase.DSA}</p>
//                         {phase.prompt && phase.prompt.length >= 1 && (
//                           <div className="mt-4">
//                             <h4 className="font-bold text-lg text-emerald-900 mb-2">Prompt Engineering Topics:</h4>
//                             <p className="text-emerald-800 font-medium">{phase.prompt}</p>
//                           </div>
//                         )}
//                       </div>
//                     )}
//                   </div>

//                   {/* Scroll Bar Section */}
//                   <div className="space-y-4">
//                     <div className="bg-emerald-100 rounded-lg border border-emerald-300 overflow-hidden">
//                       <div className="s-top p-4 flex justify-between items-center cursor-pointer hover:bg-emerald-200 transition-colors"
//                         onClick={() => toggleView(index)}>
//                         <div className="s-t-left">
//                           <h4 className="font-semibold text-gray-900 text-lg mb-1">Capstone Project</h4>
//                           <p className="text-emerald-800 font-medium">{phase.capstone}</p>
//                         </div>
//                         <button className="cursor-pointer rounded-lg p-1 hover:bg-emerald-300 transition-colors">
//                           {viewStates[index] ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
//                         </button>
//                       </div>

//                       {/* Scroll Bar - Conditionally Rendered */}
//                       {viewStates[index] && phase.scroll && phase.scroll.length > 0 && (
//                         <div className="border-t border-emerald-300">
//                           <div className="p-4 scroll overflow-y-auto max-h-60">
//                             <div className="space-y-2">
//                               {phase.scroll.map((item, i) => (
//                                 <div key={i} className="flex items-center text-sm text-gray-700 py-1">
//                                   <CheckCircle className="h-3 w-3 text-emerald-600 mr-2 flex-shrink-0" />
//                                   <span className="text-sm">{item}</span>
//                                 </div>
//                               ))}
//                             </div>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Outcomes */}
//       <section className="py-16 md:py-20 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Outcomes of Full Stack 4.0</h2>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
//             <div className="flex items-center p-4 bg-white rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
//               <CheckCircle className="h-5 w-5 text-emerald-600 mr-3 flex-shrink-0" />
//               <span className="font-medium text-gray-900">Hands-on MERN Stack development</span>
//             </div>
//             <div className="flex items-center p-4 bg-white rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
//               <CheckCircle className="h-5 w-5 text-emerald-600 mr-3 flex-shrink-0" />
//               <span className="font-medium text-gray-900">AI-enhanced applications</span>
//             </div>
//             <div className="flex items-center p-4 bg-white rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
//               <CheckCircle className="h-5 w-5 text-emerald-600 mr-3 flex-shrink-0" />
//               <span className="font-medium text-gray-900">Real deployment experience</span>
//             </div>
//           </div>

//           <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
//             <div className="flex items-center p-4 bg-white rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
//               <CheckCircle className="h-5 w-5 text-emerald-600 mr-3 flex-shrink-0" />
//               <span className="font-medium text-gray-900">Project-based GitHub portfolio</span>
//             </div>
//             <div className="flex items-center p-4 bg-white rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
//               <CheckCircle className="h-5 w-5 text-emerald-600 mr-3 flex-shrink-0" />
//               <span className="font-medium text-gray-900">Interview-readiness</span>
//             </div>
//           </div>

//           <div className="mt-12 text-center">
//             <div className="bg-white rounded-lg p-8 shadow-lg max-w-2xl mx-auto">
//               <h3 className="text-2xl font-bold text-gray-900 mb-6">Program Details</h3>
//               <div className="grid md:grid-cols-2 gap-6 text-left">
//                 <div className="flex items-center">
//                   <Clock className="h-5 w-5 text-gray-400 mr-3" />
//                   <div>
//                     <div className="font-medium">Duration</div>
//                     <div className="text-sm text-gray-600">120 Days</div>
//                   </div>
//                 </div>
//                 <div className="flex items-center">
//                   <Users className="h-5 w-5 text-gray-400 mr-3" />
//                   <div>
//                     <div className="font-medium">Mode</div>
//                     <div className="text-sm text-gray-600">Live Online + Mentorship</div>
//                   </div>
//                 </div>
//                 <div className="flex items-center">
//                   <Award className="h-5 w-5 text-gray-400 mr-3" />
//                   <div>
//                     <div className="font-medium">Projects</div>
//                     <div className="text-sm text-gray-600">4 Capstones + Mini Challenges</div>
//                   </div>
//                 </div>
//                 <div className="flex items-center">
//                   <Users className="h-5 w-5 text-gray-400 mr-3" />
//                   <div>
//                     <div className="font-medium">Career Services</div>
//                     <div className="text-sm text-gray-600">Resume, Mock Interviews, Job Referrals</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Pricing */}
//       <section className="py-16 md:py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Choose Your Learning Path</h2>
//             <p className="text-xl text-gray-600">Flexible options to match your goals and budget</p>
//           </div>

//           <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
//             {pricingOptions.map((option, index) => (
//               <div
//                 key={index}
//                 className={`relative bg-white rounded-lg shadow-lg p-6 border-2 transition-all duration-300 hover:shadow-2xl ${
//                   option.popular ? "border-emerald-500 transform -translate-y-2" : "border-gray-200"
//                 }`}
//               >
//                 {option.popular && (
//                   <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-sm font-medium">
//                     Most Popular
//                   </span>
//                 )}

//                 <div className="text-center mb-6">
//                   <h3 className="text-2xl font-bold text-gray-900 mb-4">{option.type}</h3>
//                   <div className="mt-4">
//                     <span className="text-4xl font-bold text-emerald-600">{option.price}</span>
//                     <span className="text-lg text-gray-500 line-through ml-2">{option.originalPrice}</span>
//                   </div>
//                   <p className="text-gray-600 mt-2">{option.description}</p>
//                 </div>

//                 <div className="space-y-4">
//                   <ul className="space-y-3 mb-6">
//                     {option.features.map((feature, featureIndex) => (
//                       <li key={featureIndex} className="flex items-center">
//                         <CheckCircle className="h-5 w-5 text-emerald-600 mr-3" />
//                         <span className="text-gray-700">{feature}</span>
//                       </li>
//                     ))}
//                   </ul>

//                   <div className="space-y-4">
//                     <Link
//                       to="/checkout"
//                       state={{
//                         selectedProgram: option
//                       }}
//                     >
//                       <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-lg font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center">
//                         <BookAIcon className="mr-2 h-4 w-4" />
//                         Enroll Now
//                       </button>
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="text-center mt-12">
//             <p className="text-gray-600 mb-4">Ready to unlock Full Stack 4.0?</p>
//             <p className="text-lg font-semibold text-gray-900 mb-6">
//               Code it. Build it. Ship it. That's the <span className="font-bold g1">Wrench</span> <span className="font-bold g2">Wise</span> way.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <Link to="/contact">
//                 <button className="bg-cyan-600 hover:bg-cyan-700 text-white py-3 px-6 rounded-lg font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center">
//                   <ArrowRight className="mr-2 h-5 w-5" />
//                   Book a Demo
//                 </button>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Animation Styles */}
//       <style>{`
//         @keyframes blob {
//           0% { transform: translate(0px, 0px) scale(1); }
//           33% { transform: translate(30px, -50px) scale(1.1); }
//           66% { transform: translate(-20px, 20px) scale(0.9); }
//           100% { transform: translate(0px, 0px) scale(1); }
//         }
        
//         @keyframes slide-down {
//           from {
//             opacity: 0;
//             transform: translateY(-20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
        
//         .animate-blob {
//           animation: blob 7s infinite;
//         }
        
//         .animate-slide-down {
//           animation: slide-down 0.3s ease-out forwards;
//         }
        
//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }
        
//         .filter {
//           filter: blur(40px);
//         }
        
//         .delay-300 {
//           transition-delay: 300ms;
//         }
        
//         .delay-500 {
//           transition-delay: 500ms;
//         }

//         .g1 {
//           color: #059669;
//         }

//         .g2 {
//           color: #0d9488;
//         }
//       `}</style>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { CheckCircle, Clock, Users, Award, Download, ArrowRight, CreditCard, MessageCircle, ChevronUp, ChevronDown, BookAIcon, Mail, Phone, User, Briefcase, GraduationCap, Search, Sparkles, X } from "lucide-react";

const phases = [
  {
    phase: "Phase 0",
    title: "Foundations of Full-Stack Development",
    duration: "Days 1–30",
    DSA: "",
    prompt: "",
    subheading: [{
      title: "Capstone",
      content: "Personal Blog Application"
    }],
    topics: [
      "Introduction to Programming",
      "HTML5 & CSS3 Basics",
      "JavaScript Essentials",
      "Version Control (Git/GitHub)",
      "Responsive Web Design (Bootstrap)",
      "Introduction to Node.js",
      "Databases (MongoDB)",
      "Basic Deployment",
    ],
    capstone: "Every student can select one option below.",
    scroll: ["Personal Portfolio Website",
      "Basic Blogging Platform",
      "To-Do List Application",
      "Weather App",
      "Library Management System",
      "Recipe Sharing Website",
      "Interactive Quiz App",
      "Basic E-commerce Product Listing",
      "Fitness Tracker",
      "Expense Tracker",
    ],
  },
  {
    phase: "Phase 1",
    title: "Advanced MERN Stack Development",
    duration: "Days 31–60",
    DSA: "Arrays , strings , linked lists",
    prompt: "",
    subheading: [
      {
        title: "Capstone",
        content: "Personal Blog Application"
      },
    ],
    topics: [
      "Advanced JavaScript",
      "React.js Basics",
      "Redux for State Management",
      "Authentication & Authorization",
      "Advanced Node.js & Express.js",
    ],
    capstone: "Every student can select one option below.",
    scroll: [
      "E-commerce Store",
      "Social Media Application",
      "Job Portal",
      "Online Learning Platform",
      "Chat Application",
      "Expense Management System",
      "Event Management App",
      "Personal Finance Advisor",
      "Task Management System",
      "Content Management System(CMS)",
    ]
  },
  {
    phase: "Phase 2",
    title: "AI/ML with Full Stack Integration",
    duration: "Days 61–90",
    DSA: "Sorting, Searching",
    prompt: "AI debugging, API optimization using prompts.",
    subheading: [
      {
        title: "Capstone",
        content: "Personal Blog Application",
      },
    ],
    topics: ["Python Basics for AI/ML", "Machine Learning Basics", "AI with TensorFlow", "Integrating AI with MERN"],
    capstone: "Every student can select one option below.",
    scroll: [
      "IoT Home Automation Dashboard",
      "Blockchain-based Voting System",
      "Cybersecurity Threat Tracker",
      "Cloud-Powered File Storage System",
      "Smart Contract for Crowdfunding",
      "Real-time Analytics Dashboard",
      "Secure Payment Gateway",
      "Kubernetes-Based Microservices App",
      "Predictive Maintenance for IoT Devices",
      "AR/VR Product Showcase",
    ]
  },
  {
    phase: "Phase 3",
    title: "Future Tech & Industry Alignment",
    duration: "Days 91–120",
    DSA: "Dynamic Programming, Graphs",
    prompt: "Deployment optimization and DevOps with AI prompts.",
    subheading: [
      {
        title: "Capstone",
        content: "IoT Dashboard for Smart Device Monitoring"
      },
    ],
    topics: ["DevOps Basics", "Cloud Computing (AWS/GCP)", "Blockchain Basics", "Cybersecurity Essentials"],
    capstone: "Every student can select one option below.",
    scroll: [
      "Cloud-Native Application",
      "Microservices Architecture",
      "Blockchain-Based Voting System",
      "Smart Home Automation",
      "Real-time Analytics Platform",
      "Multi-cloud Deployment",
      "Secure Payment Gateway",
      "IoT Health Monitoring",
      "Decentralized Application (dApp)",
      "AI-Ops Monitoring System"
    ]
  },
];

const pricingOptions = [
  {
    type: "Full Program",
    price: "₹90,000",
    originalPrice: "₹1,20,000",
    description: "Complete 4-phase program with all capstone projects",
    features: ["All 4 Phases", "4 Capstone Projects", "Career Services", "Lifetime Access", "Future Tech Included", "AI/ML Integration Included"],
    popular: true,
  },
  {
    type: "Individual Phase",
    price: "₹25,000",
    originalPrice: "₹30,000",
    description: `You can choose any single phase based on your needs`,
    features: ["1 Phase Access", "Phase Capstone", "Community Access", "30-day Support"],
    popular: false,
  },
];

export default function FullStackPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [viewStates, setViewStates] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    profile: ""
  });
  const [profileError, setProfileError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    // Title
    document.title =
      "Full Stack 4.0 Program – MERN + AI Integration | Wrench Wise";

    // Meta Description
    let descriptionTag = document.querySelector("meta[name='description']");
    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.setAttribute("name", "description");
      document.head.appendChild(descriptionTag);
    }
    descriptionTag.setAttribute(
      "content",
      "Master MERN stack, AI integration, DevOps, and real-world deployment in Wrench Wise Full Stack 4.0. Build production-ready applications and GitHub portfolio."
    );

    // Keywords
    let keywordsTag = document.querySelector("meta[name='keywords']");
    if (!keywordsTag) {
      keywordsTag = document.createElement("meta");
      keywordsTag.setAttribute("name", "keywords");
      document.head.appendChild(keywordsTag);
    }
    keywordsTag.setAttribute(
      "content",
      "full stack development course India, MERN stack bootcamp, AI integration training, coding bootcamp Chennai, real deployment training"
    );
  }, []);

  const toggleView = (phaseIndex) => {
    setViewStates(prev => ({
      ...prev,
      [phaseIndex]: !prev[phaseIndex]
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (name === "profile") {
      setProfileError(false);
    }
  };

  const validateForm = () => {
    if (!formData.profile) {
      setProfileError(true);
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please fill in all fields");
      return;
    }

    if (!validateForm()) {
      alert("Please select your profile");
      return;
    }

    setIsSubmitting(true);

    const submissionData = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      profile: formData.profile
    };

    console.log("Submitting data:", submissionData);

    try {
      const response = await axios.post(
        "https://wrenchwisefinal.onrender.com//api/fsmain-register",
        submissionData,
        {
          headers: {
            'Content-Type': 'application/json',
          },
          timeout: 10000,
        }
      );

      console.log("Server response:", response.data);

      if (response.status >= 200 && response.status < 300) {
        setShowPopup(true);

        setFormData({
          name: "",
          email: "",
          phone: "",
          profile: ""
        });
        setProfileError(false);

        setTimeout(() => {
          setShowPopup(false);
        }, 5000);
      } else {
        alert(response.data.message || "Registration failed. Please try again.");
      }

    } catch (error) {
      console.error("Submission error details:", error);
      
      if (error.code === 'ERR_NETWORK') {
        alert("Network error. Please check if the server is running.");
      } else if (error.response) {
        console.error("Server error response:", error.response.data);
        const errorMessage = error.response.data.message || 
                            error.response.data.error || 
                            `Server error: ${error.response.status}`;
        alert(errorMessage);
        console.error("Full server error:", error.response.data);
      } else if (error.request) {
        alert("No response from server. Please check your internet connection.");
      } else {
        alert("An error occurred. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const profileOptions = [
    { value: "student", label: "Student", icon: GraduationCap },
    { value: "professional", label: "Professional", icon: Briefcase },
    { value: "jobseeker", label: "Job Seeker", icon: Search }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Success Popup */}
      {showPopup && (
        <div className="fixed top-4 right-4 left-4 md:left-auto md:right-5 z-50 animate-slide-down">
          <div className="bg-emerald-600 text-white px-4 md:px-6 py-3 md:py-4 rounded-xl shadow-2xl flex items-center gap-2 md:gap-3">
            <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-white flex-shrink-0" />
            <div className="flex-1">
              <h4 className="font-bold text-base md:text-lg">Thank You for Registering! 🎉</h4>
              <p className="text-xs md:text-sm text-emerald-100">Our team will contact you shortly.</p>
            </div>
            <button 
              onClick={() => setShowPopup(false)}
              className="ml-2 hover:bg-emerald-700 p-1 rounded-full transition-colors flex-shrink-0"
            >
              <X className="h-4 w-4 md:h-5 md:w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="py-6 md:py-10 bg-gradient-to-br from-emerald-50 to-cyan-50 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-60 md:w-80 h-60 md:h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-60 md:w-80 h-60 md:h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start">
            {/* Left Side */}
            <div className={`space-y-3 md:space-y-4 transition-all duration-800 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <span className="bg-cyan-100 text-cyan-800 px-2 md:px-3 py-1 rounded-full text-xs font-medium inline-block">
                Full Stack 4.0 @ <span className="font-bold g1">Wrench</span><span className="font-bold g2">Wise</span>
              </span>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                The Code. The Craft. <br className="hidden sm:block" />The Career.
              </h1>
              
              <div className={`transition-all duration-800 ease-out delay-300`}>
                <p className="text-sm sm:text-base md:text-lg text-gray-600">
                  From Frontend to Future-Tech. This isn't just full stack-it's Full Stack 4.0.
                </p>
              </div>
              
              <div className={`transition-all duration-800 ease-out delay-500`}>
                <p className="text-xs sm:text-sm text-gray-500">
                  Welcome to the Full Stack 4.0 program-<span className="g1">Wrench</span> <span className="g2">Wise's</span> flagship course that blends MERN Stack expertise, AI Integration, and Future Tech readiness.
                </p>
              </div>
              
              {/* Key Benefits Pills */}
              <div className="flex flex-wrap gap-1.5 md:gap-2 pt-2">
                <span className="bg-white/90 backdrop-blur-sm px-2 md:px-3 py-1 md:py-1.5 rounded-full text-[10px] md:text-xs font-medium text-emerald-700 shadow-sm border border-emerald-100">
                  120 Days Program
                </span>
                <span className="bg-white/90 backdrop-blur-sm px-2 md:px-3 py-1 md:py-1.5 rounded-full text-[10px] md:text-xs font-medium text-emerald-700 shadow-sm border border-emerald-100">
                  4 Capstone Projects
                </span>
                <span className="bg-white/90 backdrop-blur-sm px-2 md:px-3 py-1 md:py-1.5 rounded-full text-[10px] md:text-xs font-medium text-emerald-700 shadow-sm border border-emerald-100">
                  AI/ML Integration
                </span>
                <span className="bg-white/90 backdrop-blur-sm px-2 md:px-3 py-1 md:py-1.5 rounded-full text-[10px] md:text-xs font-medium text-emerald-700 shadow-sm border border-emerald-100">
                  Career Support
                </span>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex justify-center lg:justify-end">
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden w-full max-w-[440px]">
                {/* Form Header */}
                <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 px-4 md:px-5 py-2.5 md:py-3">
                  <h3 className="text-sm md:text-base font-bold text-white flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5" />
                    Get Free Consultation
                  </h3>
                  <p className="text-emerald-50 text-[10px] md:text-xs mt-0.5">
                    Fill in your details 
                  </p>
                </div>

                {/* Form Fields */}
                <form onSubmit={handleSubmit} className="p-3 md:p-4 space-y-2.5" noValidate>
                  {/* Name Field */}
                  <div>
                    <label className="block text-[10px] md:text-xs font-medium text-gray-700 mb-0.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="John Doe"
                        className="w-full pl-8 pr-3 py-1.5 md:py-2 text-xs md:text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="block text-[10px] md:text-xs font-medium text-gray-700 mb-0.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="john@example.com"
                        className="w-full pl-8 pr-3 py-1.5 md:py-2 text-xs md:text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone Field */}
                  <div>
                    <label className="block text-[10px] md:text-xs font-medium text-gray-700 mb-0.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="+91 98765 43210"
                        className="w-full pl-8 pr-3 py-1.5 md:py-2 text-xs md:text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Profile Field */}
                  <div>
                    <label className="block text-[10px] md:text-xs font-medium text-gray-700 mb-1">
                      I am a <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {profileOptions.map((option) => {
                        const Icon = option.icon;
                        const isSelected = formData.profile === option.value;
                        
                        return (
                          <label
                            key={option.value}
                            className={`
                              relative flex flex-col items-center p-1.5 md:p-2 rounded-lg border-2 cursor-pointer
                              transition-all duration-200
                              ${isSelected 
                                ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-200' 
                                : 'border-gray-200 hover:border-emerald-200 bg-gray-50'
                              }
                              ${profileError && !formData.profile ? 'border-red-300 bg-red-50' : ''}
                            `}
                          >
                            <input
                              type="radio"
                              name="profile"
                              value={option.value}
                              checked={isSelected}
                              onChange={handleInputChange}
                              required
                              className="absolute opacity-0 w-0 h-0"
                              tabIndex={-1}
                            />
                            <Icon className={`h-3.5 w-3.5 md:h-4 md:w-4 mb-0.5 ${isSelected ? 'text-emerald-600' : 'text-gray-500'}`} />
                            <span className={`text-[9px] md:text-xs font-medium ${isSelected ? 'text-emerald-700' : 'text-gray-600'}`}>
                              {option.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {profileError && !formData.profile && (
                      <p className="text-[8px] md:text-xs text-red-500 mt-1">Please select your profile</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-semibold py-2 md:py-2.5 px-3 rounded-lg transition-all duration-300 hover:shadow-lg transform hover:scale-[1.02] flex items-center justify-center gap-1.5 mt-2 text-xs md:text-sm ${
                      isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    {isSubmitting ? (
                      <>Submitting...</>
                    ) : (
                      <>Get a Free Consultation</>
                    )}
                  </button>

                  {/* Trust Badge */}
                  <div className="text-[8px] md:text-xs text-center text-gray-400 flex items-center justify-center gap-1.5 pt-0.5">
                    <span>✓ Our Team will reach out to you shortly</span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Structure */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
              Program Structure: 4 Phases of Mastery
            </h2>
          </div>

          <div className="space-y-6 md:space-y-8">
            {phases.map((phase, index) => (
              <div key={index} className="hover:shadow-2xl transition-all duration-300 bg-white rounded-lg shadow-lg p-4 md:p-6 border border-gray-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 md:mb-6 gap-3">
                  <span className="bg-emerald-500 text-white text-base md:text-lg px-3 md:px-4 py-1.5 md:py-2 rounded-full font-medium w-fit">
                    {phase.phase}
                  </span>
                  <span className="text-xs md:text-sm text-gray-500 flex items-center">
                    <Clock className="h-3 w-3 md:h-4 md:w-4 mr-1" />
                    {phase.duration}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-center text-gray-900 mb-4 md:mb-6">{phase.title}</h3>

                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                  <div className="space-y-3 md:space-y-4">
                    <h4 className="font-semibold text-gray-900 text-base md:text-lg">Topics Covered:</h4>
                    <ul className="space-y-2 md:space-y-3">
                      {phase.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="flex items-center text-xs md:text-sm text-gray-600">
                          <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-emerald-600 mr-2 md:mr-3 flex-shrink-0" />
                          {topic}
                        </li>
                      ))}
                    </ul>

                    {phase.DSA && phase.DSA.length >= 1 && (
                      <div className="bg-emerald-50 p-3 md:p-4 rounded-lg border border-emerald-200 mt-4 md:mt-6">
                        <h4 className="font-bold text-sm md:text-lg text-emerald-900 mb-1 md:mb-2">DSA Topics:</h4>
                        <p className="text-xs md:text-sm text-emerald-800 font-medium">{phase.DSA}</p>
                        {phase.prompt && phase.prompt.length >= 1 && (
                          <div className="mt-2 md:mt-4">
                            <h4 className="font-bold text-sm md:text-lg text-emerald-900 mb-1 md:mb-2">Prompt Engineering Topics:</h4>
                            <p className="text-xs md:text-sm text-emerald-800 font-medium">{phase.prompt}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Scroll Bar Section */}
                  <div className="space-y-3 md:space-y-4">
                    <div className="bg-emerald-100 rounded-lg border border-emerald-300 overflow-hidden">
                      <div className="s-top p-3 md:p-4 flex justify-between items-center cursor-pointer hover:bg-emerald-200 transition-colors"
                        onClick={() => toggleView(index)}>
                        <div className="s-t-left flex-1 pr-2">
                          <h4 className="font-semibold text-gray-900 text-sm md:text-lg mb-1">Capstone Project</h4>
                          <p className="text-xs md:text-sm text-emerald-800 font-medium">{phase.capstone}</p>
                        </div>
                        <button className="cursor-pointer rounded-lg p-1 hover:bg-emerald-300 transition-colors flex-shrink-0">
                          {viewStates[index] ? <ChevronUp className="h-4 w-4 md:h-5 md:w-5" /> : <ChevronDown className="h-4 w-4 md:h-5 md:w-5" />}
                        </button>
                      </div>

                      {/* Scroll Bar - Conditionally Rendered */}
                      {viewStates[index] && phase.scroll && phase.scroll.length > 0 && (
                        <div className="border-t border-emerald-300">
                          <div className="p-3 md:p-4 scroll overflow-y-auto max-h-40 md:max-h-60">
                            <div className="space-y-1.5 md:space-y-2">
                              {phase.scroll.map((item, i) => (
                                <div key={i} className="flex items-center text-xs md:text-sm text-gray-700 py-0.5 md:py-1">
                                  <CheckCircle className="h-2.5 w-2.5 md:h-3 md:w-3 text-emerald-600 mr-1.5 md:mr-2 flex-shrink-0" />
                                  <span className="text-xs md:text-sm">{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">Outcomes of Full Stack 4.0</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-4 md:mb-6">
            <div className="flex items-center p-3 md:p-4 bg-white rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-emerald-600 mr-2 md:mr-3 flex-shrink-0" />
              <span className="text-xs md:text-sm font-medium text-gray-900">Hands-on MERN Stack development</span>
            </div>
            <div className="flex items-center p-3 md:p-4 bg-white rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-emerald-600 mr-2 md:mr-3 flex-shrink-0" />
              <span className="text-xs md:text-sm font-medium text-gray-900">AI-enhanced applications</span>
            </div>
            <div className="flex items-center p-3 md:p-4 bg-white rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-emerald-600 mr-2 md:mr-3 flex-shrink-0" />
              <span className="text-xs md:text-sm font-medium text-gray-900">Real deployment experience</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-6 md:mb-8">
            <div className="flex items-center p-3 md:p-4 bg-white rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-emerald-600 mr-2 md:mr-3 flex-shrink-0" />
              <span className="text-xs md:text-sm font-medium text-gray-900">Project-based GitHub portfolio</span>
            </div>
            <div className="flex items-center p-3 md:p-4 bg-white rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-emerald-600 mr-2 md:mr-3 flex-shrink-0" />
              <span className="text-xs md:text-sm font-medium text-gray-900">Interview-readiness</span>
            </div>
          </div>

          <div className="mt-8 md:mt-12 text-center">
            <div className="bg-white rounded-lg p-4 md:p-6 lg:p-8 shadow-lg max-w-2xl mx-auto">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Program Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 text-left">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 md:h-5 md:w-5 text-gray-400 mr-2 md:mr-3 flex-shrink-0" />
                  <div>
                    <div className="text-xs md:text-sm font-medium">Duration</div>
                    <div className="text-xs md:text-sm text-gray-600">120 Days</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 md:h-5 md:w-5 text-gray-400 mr-2 md:mr-3 flex-shrink-0" />
                  <div>
                    <div className="text-xs md:text-sm font-medium">Mode</div>
                    <div className="text-xs md:text-sm text-gray-600">Live Online + Mentorship</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Award className="h-4 w-4 md:h-5 md:w-5 text-gray-400 mr-2 md:mr-3 flex-shrink-0" />
                  <div>
                    <div className="text-xs md:text-sm font-medium">Projects</div>
                    <div className="text-xs md:text-sm text-gray-600">4 Capstones + Mini Challenges</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 md:h-5 md:w-5 text-gray-400 mr-2 md:mr-3 flex-shrink-0" />
                  <div>
                    <div className="text-xs md:text-sm font-medium">Career Services</div>
                    <div className="text-xs md:text-sm text-gray-600">Resume, Mock Interviews, Job Referrals</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">Choose Your Learning Path</h2>
            <p className="text-sm md:text-base lg:text-xl text-gray-600">Flexible options to match your goals and budget</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {pricingOptions.map((option, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-lg shadow-lg p-4 md:p-6 border-2 transition-all duration-300 hover:shadow-2xl ${
                  option.popular ? "border-emerald-500 md:-translate-y-2" : "border-gray-200"
                }`}
              >
                {option.popular && (
                  <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-white px-3 md:px-4 py-1 rounded-full text-xs md:text-sm font-medium whitespace-nowrap">
                    Most Popular
                  </span>
                )}

                <div className="text-center mb-4 md:mb-6">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">{option.type}</h3>
                  <div className="mt-3 md:mt-4">
                    <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-emerald-600">{option.price}</span>
                    <span className="text-sm md:text-base lg:text-lg text-gray-500 line-through ml-1 md:ml-2">{option.originalPrice}</span>
                  </div>
                  <p className="text-xs md:text-sm text-gray-600 mt-1 md:mt-2">{option.description}</p>
                </div>

                <div className="space-y-3 md:space-y-4">
                  <ul className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                    {option.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-xs md:text-sm">
                        <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-emerald-600 mr-2 md:mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-3 md:space-y-4">
                    <Link
                      to="/checkout"
                      state={{
                        selectedProgram: option
                      }}
                    >
                      <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 md:py-3 px-3 md:px-4 rounded-lg font-medium text-xs md:text-sm transition-all duration-300 hover:scale-105 flex items-center justify-center">
                        <BookAIcon className="mr-1.5 md:mr-2 h-3 w-3 md:h-4 md:w-4" />
                        Enroll Now
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 md:mt-12">
            <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4">Ready to unlock Full Stack 4.0?</p>
            <p className="text-sm md:text-base lg:text-lg font-semibold text-gray-900 mb-4 md:mb-6">
              Code it. Build it. Ship it. That's the <span className="font-bold g1">Wrench</span> <span className="font-bold g2">Wise</span> way.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <Link to="/contact">
                <button className="bg-cyan-600 hover:bg-cyan-700 text-white py-2 md:py-3 px-4 md:px-6 rounded-lg font-medium text-xs md:text-sm transition-all duration-300 hover:scale-105 flex items-center justify-center">
                  <ArrowRight className="mr-1.5 md:mr-2 h-4 w-4 md:h-5 md:w-5" />
                  Book a Demo
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Animation Styles */}
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animate-slide-down {
          animation: slide-down 0.3s ease-out forwards;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .filter {
          filter: blur(40px);
        }
        
        .delay-300 {
          transition-delay: 300ms;
        }
        
        .delay-500 {
          transition-delay: 500ms;
        }

        .g1 {
          color: #059669;
        }

        .g2 {
          color: #0d9488;
        }

        /* Mobile optimizations */
        @media (max-width: 640px) {
          .animate-blob {
            animation: blob 10s infinite;
          }
        }
      `}</style>
    </div>
  );
}