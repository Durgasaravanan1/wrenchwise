import axios from "axios";
import React, { useState } from "react";
import { FiDownload, FiCheck, FiAlertCircle } from "react-icons/fi";

export default function CSERegisterview() {
    const [isDownloading, setIsDownloading] = useState(false);
    const [downloadStatus, setDownloadStatus] = useState(null); // 'success', 'error', null
    // const api = "https://wrenchwisefinal.onrender.com//api/brevo/webinars/export/csv";
    const api = "https://wrenchwisefinal.onrender.com//api/aiwebinar/export/aiwebinars"
    // const api = "https://wrenchwisefinal.onrender.com//api/aiwebinar/export/aiwebinars"
    // const api = ""
    const downloadCSV = async () => {
        setIsDownloading(true);
        setDownloadStatus(null);
        
        try {
            const response = await axios.get(api, {
                responseType: "blob",
            });

            const blob = new Blob([response.data], { type: "text/csv" });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "webinars.csv";
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
            
            setDownloadStatus('success');
            
            // Reset success message after 3 seconds
            setTimeout(() => {
                setDownloadStatus(null);
            }, 3000);
            
        } catch (err) {
            console.error("CSV download failed", err);
            setDownloadStatus('error');
            
            // Reset error message after 5 seconds
            setTimeout(() => {
                setDownloadStatus(null);
            }, 5000);
        } finally {
            setIsDownloading(false);
        }
    };

    return (
        <>
            <section className=" bg-gradient-to-br from-gray-50 to-blue-green-100 py-10 px-4 flex justify-center items-center">
                <div className="max-w-4xl w-full">
                    {/* Header Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                           CSE Webinar Data Export
                        </h1>
                    </div>

                    {/* Main Card */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 mb-8">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                            {/* Left side - Info */}
                            <div className="flex-1">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="p-3 bg-blue-100 rounded-xl">
                                        <FiDownload className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-800">
                                            Export Webinar Data
                                        </h2>
                                        <p className="text-gray-600 mt-1">
                                            Download complete webinar information
                                        </p>
                                    </div>
                                </div>
                                
                                <ul className="space-y-3 text-gray-600">
                                    <li className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                        <span>Includes all CSE Webinar registered user details</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                        <span>Contains participant information</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Right side - Download Button */}
                            <div className="flex flex-col items-center">
                                <button
                                    onClick={downloadCSV}
                                    disabled={isDownloading}
                                    className={`
                                        relative flex items-center justify-center gap-3 
                                        px-8 py-4 rounded-xl font-semibold text-lg
                                        transition-all duration-300 transform hover:scale-105 
                                        active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed
                                        ${isDownloading 
                                            ? 'bg-blue-400 text-white' 
                                            : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg hover:shadow-xl'
                                        }
                                    `}
                                >
                                    {isDownloading ? (
                                        <>
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                            <span>Processing...</span>
                                        </>
                                    ) : (
                                        <>
                                            <FiDownload className="w-6 h-6" />
                                            <span>Export Webinars (CSV)</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Status Messages */}
                    {downloadStatus && (
                        <div className={`
                            flex items-center justify-center gap-3 p-4 rounded-xl
                            animate-fadeIn transition-all duration-300
                            ${downloadStatus === 'success' 
                                ? 'bg-green-50 text-green-800 border border-green-200' 
                                : 'bg-red-50 text-red-800 border border-red-200'
                            }
                        `}>
                            {downloadStatus === 'success' ? (
                                <>
                                    <FiCheck className="w-5 h-5" />
                                    <span className="font-medium">Download successful! Check your downloads folder.</span>
                                </>
                            ) : (
                                <>
                                    <FiAlertCircle className="w-5 h-5" />
                                    <span className="font-medium">Download failed. Please try again or contact support.</span>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </section>
            
            {/* Add custom animation */}
            <style >{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out;
                }
            `}</style>
        </>
    );
}