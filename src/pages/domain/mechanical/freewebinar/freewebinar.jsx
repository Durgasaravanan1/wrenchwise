import React, { useState, useEffect } from 'react';
// import Confetti from 'react-confetti';
import { CheckCircle2, Zap, X, Download, Loader2, Flame, } from "lucide-react";
import Logo from "../../../../assets/Siddharthabg.png";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import {
    GraduationCap,
    BatteryCharging,
    Microscope,
    Wrench,
    FlaskConical,
} from "lucide-react";
export default function FreeWebinarPage() {
    const [popup, setPopup] = useState(true);
    const [isRegistering, setIsRegistering] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [timeLeft, setTimeLeft] = useState({ days: 5, hours: 12, minutes: 30, seconds: 0 });
    const [expandedIndex, setExpandedIndex] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        organization: "",
    });

    // Auto-close popup after 4 seconds (commented out as requested)
    useEffect(function () {
        setTimeout(() => {
            setPopup(false);
        }, 4000)
    }, []);

    // Countdown timer logic
    const targetDate = new Date("2026-02-06T19:29:59").getTime();

    useEffect(() => {
        const updateCountdown = () => {
            const now = new Date().getTime();
            const difference = targetDate - now;

            if (difference > 0) {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                const hours = Math.floor(
                    (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
                );
                const minutes = Math.floor(
                    (difference % (1000 * 60 * 60)) / (1000 * 60)
                );
                const seconds = Math.floor((difference % (1000 * 60)) / 1000);

                setTimeLeft({ days, hours, minutes, seconds });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            }
        };

        updateCountdown();
        const timer = setInterval(updateCountdown, 1000);
        return () => clearInterval(timer);
    }, [targetDate]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email) {
            toast.error("Please fill in all required fields", {
                position: "top-center",
                theme: "dark",
            });
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            toast.error("Please enter a valid email address", {
                position: "top-center",
                theme: "dark",
            });
            return;
        }

        setIsLoading(true);

        try {
            console.log("Sending data:", formData);

            const response = await axios.post(
                // "https://wrenchwisefinal.onrender.com//freewebinar/freewebinar-email",
                "https://wrenchwisefinal.onrender.com//freewebinar/freewebinar-email",
                formData,
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            console.log("Email response:", response.data);

            if (response.data?.success) {
                setIsSubmitted(true);
                toast.success("Registration successful! Check your email.", {
                    position: "top-center",
                    autoClose: 3000,
                    theme: "dark",
                });

                setTimeout(() => {
                    setIsRegistering(false);
                    setIsSubmitted(false);
                    setFormData({ name: "", email: "", organization: "" });
                }, 3000);
            } else {
                toast.error(response.data?.message || "Registration failed", {
                    position: "top-center",
                    theme: "dark",
                });
            }

        } catch (error) {
            console.error("Registration failed:", error);

            let errorMessage = "Failed to send registration. Try again later.";

            if (error.response) {
                if (error.response.status === 401) {
                    errorMessage = "Unauthorized. Check your API key or backend setup.";
                } else if (error.response.status === 409) {
                    errorMessage = "You are already registered for the webinar.";
                } else {
                    errorMessage = error.response.data?.message || `Error: ${error.response.status}`;
                }
            } else if (error.request) {
                errorMessage = "No response from server. Please check your connection.";
            }

            toast.error(errorMessage, {
                position: "top-center",
                theme: "dark",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const formatNumber = (num) => String(num).padStart(2, "0");

    const whysection = [
        { title: 'The Problem', des: "Most thermal simulations stop at convection. However, in high-heat electronics, battery fires, or vacuum environments, ignoring radiation isn't just a simplification-it's a 30% margin of error." },
        { title: 'The Reality', des: `Radiation doesn't care about your velocity. It cares about surface chemistry and the fourth power of temperature (T⁴). If you aren't accounting for emissivity and view factors, your "validated" convection model is incomplete.` },
        { title: 'The Solution', des: ' We close the loop. This session takes our validated Conduction and Convection models and adds the final, most complex layer: Radiation. We will show you how to implement high-fidelity radiation models in OpenFOAM that account for every photon of energy loss.' },
    ]

    return (
        <>
            <main className='relative'>
                {/* Popup Component with close option */}
                {/* {popup && <WebinarPopup onClose={() => setPopup(false)} />} */}

                <div className="min-h-screen bg-slate-950">
                    {/* Hero Section */}
                    <ToastContainer />
                    <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 pt-20 pb-16">
                        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                                {/* Left Content */}
                                <div className="flex-1 flex flex-col gap-6">
                                    {/* FREE badge */}
                                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-900/50 rounded-full border border-cyan-500/50 w-fit">
                                        {/* <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div> */}
                                        <Flame className="w-4 h-4 text-cyan-400" />
                                        <span className="text-sm font-bold text-cyan-300">
                                            Advanced Thermal Analysis Series - Deep Dive
                                        </span>
                                    </div>

                                    {/* Main Headline */}
                                    <h1 className="text-5xl sm:text-6xl lg:text-5xl font-black text-white leading-tight">
                                        The Invisible Energy:{" "}<span className="text-cyan-400">Mastering Radiation in Thermal CFD</span>
                                        <br />
                                    </h1>


                                    {/* Subheadline */}
                                    <p className="text-lg text-slate-200 max-w-xl font-medium">
                                        Beyond Convection: Capturing the Reality in OpenFOAM. Master high-fidelity radiation models and close the energy balance loop.
                                    </p>

                                    {/* Urgency Badge */}
                                    {/* <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-900/30 border border-red-500/50 rounded-lg w-fit">
                                        <Zap className="w-4 h-4 text-red-400" />
                                        <span className="text-sm font-bold text-red-300">
                                            Only 27 spots remaining!
                                        </span>
                                    </div> */}

                                    {/* Feature List */}
                                    <div className="space-y-3">
                                        {[
                                            "Implement P1, fvDOM, and S2S radiation models in OpenFOAM",
                                            "Understand Stefan-Boltzmann Law, emissivity, and view factors",
                                            "Master numerical stability and avoid Floating Point Exceptions",
                                        ].map((item, idx) => (
                                            <div key={idx} className="flex items-start gap-3">
                                                <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                                                <span className="text-slate-200 text-sm">{item}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* CTA Button */}
                                    <button
                                        onClick={() => setIsRegistering(true)}
                                        className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-4 font-bold rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 w-fit text-lg"
                                    >
                                        Reserve My Free Spot
                                    </button>
                                </div>

                                {/* Right - Registration Info Card */}
                                <div className="flex-1 w-full">
                                    <div className="bg-slate-800/60 backdrop-blur border border-cyan-500/30 p-8 rounded-2xl">
                                        <div className="space-y-8">
                                            <div>
                                                <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-4">
                                                    Registration closes in
                                                </p>
                                                <div className="grid grid-cols-4 gap-3 ">
                                                    {[
                                                        { value: timeLeft.days, label: "Days" },
                                                        { value: timeLeft.hours, label: "Hours" },
                                                        { value: timeLeft.minutes, label: "Minutes" },
                                                        { value: timeLeft.seconds, label: "Seconds" },
                                                    ].map((item, idx) => (
                                                        <div
                                                            key={idx}
                                                            className="bg-gradient-to-br edit-mob1  from-cyan-600 to-blue-600 rounded-lg p-4 text-center"
                                                        >
                                                            <div className="text-4xl edit-mob lg:text-4xl sm:text-2xl font-black text-white">
                                                                {formatNumber(item.value)}
                                                            </div>
                                                            <div className="text-xs edit-mob2 lg:text-xs sm:text-[10px] font-semibold text-cyan-100 mt-2">
                                                                {item.label}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="border-t border-slate-700 pt-6 space-y-4">
                                                <div>
                                                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                                                        Date
                                                    </p>
                                                    <p className="text-xl font-black text-cyan-300">
                                                        February 6th, 2026
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                                                        Time
                                                    </p>
                                                    <p className="text-xl font-black text-cyan-300">
                                                        7:30 PM - 9:00 PM (IST)
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                                                        Duration
                                                    </p>
                                                    <p className="text-white font-bold">90 Minutes Live</p>
                                                </div>
                                                <div>
                                                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                                                        Capacity
                                                    </p>
                                                    <p className="text-white font-bold">
                                                        Limited to 100 Seats
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                                                        Format
                                                    </p>
                                                    <p className="text-white font-bold">
                                                        Online Interactive
                                                    </p>
                                                </div>

                                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-900/50 rounded-full border border-cyan-500/50 w-fit">
                                                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                                                    <span className="text-sm font-bold text-cyan-300">
                                                        Certificate will be provided after session completion
                                                    </span>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() => setIsRegistering(true)}
                                                        className="bg-gradient-to-r from-cyan-500 flex gap-2 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-4 font-bold rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 w-fit text-lg"
                                                    >
                                                        <Download /> Click to get the exclusive PDF{" "}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Why This Webinar Section */}
                    <section className="py-16 px-4 sm:px-6 lg:px-8  bg-blue-950">
                        <div className="max-w-4xl mx-auto ">
                            <div className='flex flex-col gap-2 items-center justify-center mb-8'>
                                <h2 className="text-3xl sm:text-4xl text-center font-black text-white  gap-3">
                                    Why This Webinar Matters
                                </h2>
                                <p className='text-white text-center'>In our last session, we mastered the Boundary Layer. But what happens when the air isn't enough?</p>
                            </div>
                            <div className="space-y-6 gap-2 text-slate-100">
                                {whysection.map((items, i) => {
                                    return (
                                        <>
                                            <div key={i + 1} className='bg-white/10 hover:scale-105 transition-all duration-200 rounded-md border px-4 py-2 flex flex-col gap-1 items-center justify-center border-white'>
                                                <h2 className='text-lg font-bold text-cyan-400'>{items.title}</h2>
                                                <p className=''>{items.des}</p>
                                            </div>
                                        </>
                                    )
                                })}
                            </div>
                        </div>
                    </section>
                    {/* What You Will Learn Section */}
                    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-950">
                        <div className="max-w-4xl mx-auto flex-col flex justify-center items-center">
                            <h2 className="text-3xl sm:text-4xl text-center font-black text-white mb-8">What You Will Learn (The Syllabus)</h2>

                            <div className="space-y-10">
                                {[
                                    {
                                        number: "1",
                                        title: "The Physics of the Photon (First Principles)",
                                        points: [
                                            "The Stefan-Boltzmann Law: Why radiation dominates at high temperatures",
                                            "Emissivity (ε): Why a shiny aluminium heat sink can be worse than painted black",
                                            "View Factors: Understanding why 'what the surface sees' is as important as 'what the air does'",
                                        ],
                                    },
                                    {
                                        number: "2",
                                        title: "Radiation Models in CFD (Choosing Your Weapon)",
                                        points: [
                                            "The P1 Model: Fast, diffusive, and perfect for thick, opaque environments.",
                                            "The fvDOM Model: High-fidelity, ray-tracing accuracy. How to capture shadows and directional heat.",
                                            "Surface-to-Surface (S2S): When the fluid is transparent, but the walls are talking.",
                                        ],
                                    },
                                    {
                                        number: "3",
                                        title: "The FPE Survival Guide (Numerical Stability)",
                                        points: [
                                            "The T⁴ Explosion: How radiation math can lead to negative temperatures and Floating Point Exceptions (FPE).",
                                            "Stabilization Tactics: Using fvOptions limiters and relaxation factors to keep your residuals under control.",
                                            "Validation: How radiation shifts the Pohlhausen curve and how to verify the energy balance.",
                                        ],
                                    },
                                ].map((section, idx) => (
                                    <div key={idx} className="space-y-3 border-l-2 border-cyan-500/50 pl-6">
                                        <h3 className="text-xl font-bold text-white flex items-center gap-3">
                                            <span className="text-cyan-400 font-black text-2xl">{section.number}</span>
                                            <span>{section.title}</span>
                                        </h3>
                                        <ul className="space-y-2 ml-6">
                                            {section.points.map((point, pIdx) => (
                                                <li key={pIdx} className="text-slate-300 flex items-start gap-3">
                                                    <span className="text-cyan-400 mt-1 flex-shrink-0 font-bold">•</span>
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                        </div>
                    </section>

                    {/* Who Should Attend Section */}
                    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-950">
                        <div className="max-w-4xl flex flex-col items-center justify-center mx-auto">
                            <h2 className="text-3xl sm:text-4xl font-black text-white mb-8">Who Should Attend?</h2>

                            <ul className="space-y-3 ml-6">
                                {[
                                    "Thermal Engineers: Designing high-density PCBs, LED lighting, or EV battery enclosures.",
                                    "Aerospace Engineers: Working on re-entry or high-altitude systems where air is thin.",
                                    "OpenFOAM Users: Who want to master chtMultiRegionSimpleFoam and the fvDOM library.",
                                ].map((item, idx) => (
                                    <li key={idx} className="text-slate-200 flex items-start gap-3">
                                        <span className="text-cyan-400 mt-1 font-bold">→</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="text-center mt-12">
                                <button
                                    onClick={() => setIsRegistering(true)}
                                    className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-3 font-bold rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50"
                                >
                                    Reserve My Free Spot
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* what make this webinar different */}
                    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-950">
                        <div className="max-w-4xl flex flex-col items-center justify-center mx-auto">
                            <h2 className="text-3xl text-center sm:text-4xl font-black text-white mb-8 flex items-center gap-3">
                                What Makes This Webinar Different?
                            </h2>

                            <div className="grid md:grid-cols-2 gap-6">
                                {[
                                    "Hands-on OpenFOAM implementation with live coding",
                                    "Physics-first approach: Stefan-Boltzmann to numerical stability",
                                    "Real-world validation: Energy balance and residual monitoring",
                                    "P1 vs fvDOM vs S2S: When to use each model",
                                    "FPE Survival Guide: Avoiding numerical disasters",
                                    "Q&A with the instructor",
                                ].map((item, idx) => (
                                    <div key={idx} className="flex hover:scale-105 transition-all duration-200 bg-white/10 rounded-md border border-white px-3 py-2 items-center gap-3">
                                        <span className="text-cyan-400 text-xl font-bold">✓</span>
                                        <span className="text-slate-100 font-semibold">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* What You'll Walk Away With Section */}
                    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-950">
                        <div className="max-w-4xl flex flex-col items-center justify-center mx-auto">
                            <h2 className="text-3xl text-center sm:text-4xl font-black text-white mb-8 flex items-center gap-3">
                                What You'll Walk Away With
                            </h2>

                            <div className="space-y-4">
                                {[
                                    "Deep understanding of Stefan-Boltzmann physics and how T⁴ drives thermal behavior",
                                    "Practical ability to implement P1, fvDOM, and S2S models in OpenFOAM",
                                    "Confidence to validate radiation models and close the energy balance loop",
                                    "Knowledge to avoid Floating Point Exceptions and numerical instabilities in CFD",
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-4 pb-4 border-b border-slate-800">
                                        <span className="text-cyan-400 text-2xl flex-shrink-0 font-bold">→</span>
                                        <span className="text-slate-100 text-lg font-semibold pt-1">{item}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-5 text-center">
                                <button
                                    onClick={() => setIsRegistering(true)}
                                    className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-3 font-bold rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50"
                                >
                                    Register Now
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Mentor Section */}
                    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-200">
                        <div className="max-w-3xl mx-auto ">
                            <h2 className="text-2xl font-black text-slate-950  mb-6 text-center">
                                Your Mentor
                            </h2>

                            <div className="bg-slate-950 border border-cyan-500/30 p-6 rounded-xl hover:scale-105 transition-all duration-300">
                                <div className="flex flex-col sm:flex-row items-center gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-20 overflow-hidden h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-lg">
                                            <img src={Logo} alt="siddhartha" />
                                        </div>
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="text-xl font-black text-white">Siddhartha</h3>
                                        <p className="text-sm font-bold text-cyan-400">
                                            BU Head – Mechanical Engineering
                                        </p>

                                        <p className="text-slate-300 text-xs leading-relaxed mt-2">
                                            MS in Aerospace Engineering, 4+ years hands-on CFD expertise.
                                            Specializes in combustion modeling, thermal systems, and
                                            OpenFOAM.
                                        </p>

                                        <div className="flex flex-wrap gap-2 mt-3">
                                            {["Combustion CFD", "Thermal Management"].map((tag, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-2 py-1 bg-cyan-500/20 text-cyan-300 font-semibold rounded text-xs border border-cyan-500/50"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Final CTA Section */}
                    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-cyan-600 to-blue-600">
                        <div className="max-w-4xl mx-auto text-center">
                            <h2 className="text-3xl font-black text-white mb-4">
                                Ready to Master Convection Physics?
                            </h2>
                            <p className="text-lg text-white/90 mb-8">
                                Join 100 engineers for this free 90-minute masterclass on 06th
                                February. Limited seats available.
                            </p>
                            <button
                                onClick={() => setIsRegistering(true)}
                                className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-4 font-bold rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg text-lg"
                            >
                                Claim Your Spot Now
                            </button>
                        </div>
                    </section>

                    {/* FAQ section */}
                    {/* <section className="py-13 px-4 sm:px-6 lg:px-8 bg-slate-950">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl text-center sm:text-4xl font-bold text-white mb-10">
                                Frequently Asked Questions
                            </h2>

                            <div className="space-y-8">
                                {[
                                    {
                                        question: "Do I need prior CFD experience?",
                                        answer: "Basic knowledge is helpful, but we start from First Principles.",
                                    },
                                    {
                                        question: "Will this cover OpenFOAM or Ansys?",
                                        answer: "The physics applies to all solvers. We will discuss mesh requirements (y+) that are universal.",
                                    },
                                ].map((faq, idx) => (
                                    <div key={idx} className="bg-gray-800/50 border border-neutral-800 rounded-2xl p-6 hover:border-neutral-700 transition-colors">
                                        <h3 className="text-lg font-bold text-white mb-3 flex items-start gap-3">
                                            <span className="text-cyan-400">Q:</span>
                                            {faq.question}
                                        </h3>
                                        <p className="text-neutral-400 flex items-start gap-3">
                                            <span className="text-neutral-500 font-semibold">A:</span>
                                            {faq.answer}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section> */}

                    {/* Registration Modal */}
                    {isRegistering && (
                        <div
                            onClick={() => setIsRegistering(false)}
                            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50"
                        >
                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="w-full max-w-md bg-slate-900 border border-cyan-500/50 rounded-2xl shadow-2xl relative"
                            >
                                <button
                                    onClick={() => setIsRegistering(false)}
                                    className="absolute top-4 right-4 p-2 hover:bg-slate-800 rounded-lg transition-all"
                                >
                                    <X className="w-5 h-5 text-slate-400" />
                                </button>

                                {isSubmitted ? (
                                    <div className="p-8 text-center">
                                        <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-cyan-500">
                                            <CheckCircle2 className="w-8 h-8 text-cyan-400" />
                                        </div>
                                        <h3 className="text-2xl font-black text-white mb-2">
                                            You're All Set!
                                        </h3>
                                        <p className="text-slate-300 mb-2">
                                            You will receive webinar details through mail.
                                        </p>
                                        <p className="text-sm text-slate-400">
                                            Check your inbox and mark your calendar for 30th January!
                                        </p>
                                    </div>
                                ) : (
                                    <div className="p-8">
                                        <h3 className="text-2xl font-black text-white mb-2">
                                            Join the Masterclass
                                        </h3>
                                        <p className="text-slate-300 mb-6 text-sm">
                                            Complete the form to reserve your free spot
                                        </p>

                                        {/* form section */}
                                        <form onSubmit={handleSubmit} className="space-y-4">
                                            <div>
                                                <label className="block text-sm font-bold text-slate-200 mb-2">
                                                    Full Name
                                                </label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    autoComplete='name'
                                                    required
                                                    value={formData.name}
                                                    onChange={(e) =>
                                                        setFormData({ ...formData, name: e.target.value })
                                                    }
                                                    className="w-full px-4 py-3 border border-cyan-500/30 bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white"
                                                    placeholder="John Doe"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-bold text-slate-200 mb-2">
                                                    Email Address
                                                </label>
                                                <input
                                                    type="email"
                                                    name='email'
                                                    autoComplete='email'
                                                    required
                                                    value={formData.email}
                                                    onChange={(e) =>
                                                        setFormData({ ...formData, email: e.target.value })
                                                    }
                                                    className="w-full px-4 py-3 border border-cyan-500/30 bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white"
                                                    placeholder="john@example.com"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-bold text-slate-200 mb-2">
                                                    Phone Number
                                                </label>
                                                <input
                                                    type="tel"
                                                    name='phone'
                                                    autoComplete='phone'
                                                    required
                                                    value={formData.phone}
                                                    onChange={(e) =>
                                                        setFormData({ ...formData, phone: e.target.value })
                                                    }
                                                    className="w-full px-4 py-3 border border-cyan-500/30 bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white"
                                                    placeholder="+91 95000 00000"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-bold text-slate-200 mb-2">
                                                    Organization
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.organization}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            organization: e.target.value,
                                                        })
                                                    }
                                                    className="w-full px-4 py-3 border border-cyan-500/30 bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white"
                                                    placeholder="Your company"
                                                />
                                            </div>

                                            <button
                                                type="submit"
                                                disabled={isLoading}
                                                className="w-full bg-gradient-to-r flex justify-center items-center gap-2 from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-3 rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                {isLoading ? (
                                                    <>
                                                        <Loader2 className="w-5 h-5 animate-spin" />
                                                        Processing...
                                                    </>
                                                ) : (
                                                    "Register Now"
                                                )}
                                            </button>
                                        </form>

                                        <p className="text-xs text-slate-400 text-center mt-4">
                                            We respect your privacy. Your email won't be shared.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}

// Updated Popup Component with Close Button
// const WebinarPopup = ({ onClose }) => {
//     const [showConfetti, setShowConfetti] = useState(true);
//     const [dimensions, setDimensions] = useState({
//         width: window.innerWidth,
//         height: window.innerHeight,
//     });
//     const [confettiPieces, setConfettiPieces] = useState(200);

//     // Handle window resize
//     useEffect(() => {
//         const handleResize = () => {
//             setDimensions({
//                 width: window.innerWidth,
//                 height: window.innerHeight,
//             });
//         };

//         window.addEventListener('resize', handleResize);

//         // Gradually reduce confetti pieces for performance
//         const timer = setTimeout(() => {
//             setConfettiPieces(50);
//         }, 3000);

//         // Stop confetti after 5 seconds
//         const confettiTimer = setTimeout(() => {
//             setShowConfetti(false);
//         }, 5000);

//         return () => {
//             window.removeEventListener('resize', handleResize);
//             clearTimeout(timer);
//             clearTimeout(confettiTimer);
//         };
//     }, []);

//     return (
//         <div style={{ zIndex: "50" }} className="fixed inset-0 flex justify-center items-center bg-black/70 backdrop-blur-sm overflow-hidden">
//             {/* React Confetti */}
//             {showConfetti && (
//                 <Confetti
//                     width={dimensions.width}
//                     height={dimensions.height}
//                     numberOfPieces={confettiPieces}
//                     recycle={true}
//                     gravity={0.1}
//                     colors={['#06b6d4', '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444']}
//                     wind={0.01}
//                     tweenDuration={5000}
//                     style={{ position: 'fixed' }}
//                 />
//             )}

//             {/* Popup Box */}
//             <div className="relative bg-slate-900/90 backdrop-blur-sm border border-cyan-500/40 p-6 rounded-2xl shadow-2xl shadow-cyan-500/20 z-10 max-w-md mx-4 animate-in slide-in-from-bottom-8 duration-500">
//                 {/* Close Button */}
//                 <button
//                     onClick={onClose}
//                     className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg transition-colors z-20"
//                     aria-label="Close popup"
//                 >
//                     <X className="w-4 h-4" />
//                 </button>

//                 <div className="flex flex-col gap-4">
//                     {/* Animated Header */}
//                     <div className="flex items-center gap-3">
//                         <div className="text-3xl animate-bounce">🎉</div>
//                         <div>
//                             <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
//                                 You asked. We listened!
//                             </h1>
//                             <p className="text-sm text-slate-300 mt-1">Exclusive invitation</p>
//                         </div>
//                     </div>

//                     {/* Webinar Info */}
//                     <div className="space-y-4">
//                         <p className="text-lg text-white">
//                             Join our <span className="font-bold text-cyan-300 animate-pulse">FREE webinar</span> on the same topic
//                         </p>

//                         {/* Date and Time */}
//                         <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
//                             <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
//                                 <div className="flex items-center gap-2">
//                                     <span className="text-2xl">📅</span>
//                                     <div>
//                                         <div className="font-semibold text-white">21st January</div>
//                                         <div className="text-sm text-slate-300">2026</div>
//                                     </div>
//                                 </div>
//                                 <div className="h-8 w-px bg-slate-600 hidden sm:block"></div>
//                                 <div className="flex items-center gap-2">
//                                     <span className="text-2xl">⏰</span>
//                                     <div>
//                                         <div className="font-semibold text-white">5:30 PM IST</div>
//                                         <div className="text-sm text-slate-300">60 minutes</div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Call to Action */}
//                         <div className="mt-4">
//                             <p className="text-lg mb-4 flex items-center gap-2 text-white">
//                                 <span className="text-2xl animate-pulse">👉</span>
//                                 <span>Register now and get the access link directly to your email.</span>
//                             </p>

//                             {/* Register Button */}
//                             <button
//                                 onClick={() => {
//                                     setShowConfetti(true);
//                                     setConfettiPieces(200);
//                                     // You can add registration logic here
//                                     onClose(); // Close popup after clicking register
//                                 }}
//                                 className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/30 active:scale-95"
//                             >
//                                 🎯 Register Now - It's FREE!
//                             </button>

//                             {/* Optional: Close Button */}
//                             <button
//                                 onClick={onClose}
//                                 className="w-full mt-3 bg-slate-700 hover:bg-slate-600 text-white py-2 px-6 rounded-xl transition-colors duration-300"
//                             >
//                                 Maybe Later
//                             </button>

//                             {/* Countdown Timer */}
//                             <div className="mt-4 pt-4 border-t border-slate-700/50">
//                                 <p className="text-sm text-slate-400 text-center">
//                                     Limited seats available • Register before 20th January
//                                 </p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Background Particles Effect */}
//             <div className="absolute inset-0 overflow-hidden pointer-events-none">
//                 {[...Array(15)].map((_, i) => (
//                     <div
//                         key={i}
//                         className="absolute w-1 h-1 bg-cyan-500/30 rounded-full animate-pulse"
//                         style={{
//                             left: `${Math.random() * 100}%`,
//                             top: `${Math.random() * 100}%`,
//                             animationDelay: `${Math.random() * 2}s`,
//                             animationDuration: `${3 + Math.random() * 5}s`
//                         }}
//                     />
//                 ))}
//             </div>
//         </div>
//     );
// };


