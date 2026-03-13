// // // import { useState, useEffect } from "react";
// // // import { Link, useLocation } from "react-router-dom";
// // // import { Menu, X, ChevronDown } from "lucide-react";
// // // import logos from '../../assets/logos.png';
// // // import { FlashBanner } from "../ui/gift";
// // // import { FreebieModal } from "../Freebie/Freebie";

// // // export function Header() {
// // //   const [isMenuOpen, setIsMenuOpen] = useState(false);
// // //   const [isDomainsOpen, setIsDomainsOpen] = useState(false);
// // //   const [isInstitutionsOpen, setIsInstitutionsOpen] = useState(false);
// // //   const [isWiseSessionsOpen, setIsWiseSessionsOpen] = useState(false);
// // //   const [isFreebieModalOpen, setIsFreebieModalOpen] = useState(false);
// // //   const location = useLocation();
// // //   const currentPath = location.pathname;

// // //   const NavLinks = [
// // //     { name: "About Us", href: "/about" },
// // //     { name: "Books", href: "/books" },    
// // //     { name: "Contact Us", href: "/contact" },
// // //   ];

// // //   const wiseSessionsLinks = [
// // //     // { name: "Mechanical Engineering", href: "/mechanical/freewebinar" },
// // //     { name: "Computer Science & Engineering", href: "/cse/wise-session" },
// // //   ];

// // //   // Close mobile menu on route change
// // //   useEffect(() => {
// // //     setIsMenuOpen(false);
// // //     setIsDomainsOpen(false);
// // //     setIsInstitutionsOpen(false);
// // //     setIsWiseSessionsOpen(false);
// // //   }, [currentPath]);

// // //   const toggleMenu = () => setIsMenuOpen(prev => !prev);
// // //   const toggleDomains = () => setIsDomainsOpen(prev => !prev);
// // //   const toggleInstitutions = () => setIsInstitutionsOpen(prev => !prev);
// // //   const toggleWiseSessions = () => setIsWiseSessionsOpen(prev => !prev);
  
// // //   const closeMenu = () => {
// // //     setIsMenuOpen(false);
// // //     setIsDomainsOpen(false);
// // //     setIsInstitutionsOpen(false);
// // //     setIsWiseSessionsOpen(false);
// // //   };

// // //   return (
// // //     <>
// // //       <FlashBanner />
// // //       <header className="bg-white border-b border-gray-100 sticky top-0 z-50 py-5 pt-0">
// // //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
// // //           <div className="flex justify-between items-center h-20">

// // //             {/* logos */}
// // //             <div className="flex-shrink-0 logos-holder">
// // //               <Link to="/" className="flex items-center space-x-3">
// // //                 <img
// // //                   src={logos}
// // //                   alt="Wrench Wise"
// // //                   width={200}
// // //                   height={200}
// // //                   className="transform hover:scale-110 transition-transform duration-300"
// // //                 />
// // //               </Link>
// // //             </div>

// // //             {/* Desktop Navigation */}
// // //             <nav className="hidden lg:flex items-center gap-5 pt-5 flex-1 justify-center">

// // //               {/* Domains Dropdown */}
// // //               <div className="relative group">
// // //                 <button className="bg-gradient-to-r nav-btn from-emerald-600 to-cyan-600 flex px-3 py-1 rounded-full items-center text-white hover:from-emerald-700 hover:to-cyan-700 transition-all duration-300 font-medium group">
// // //                   Domains
// // //                   <ChevronDown className="ml-1 h-4 w-4 transform group-hover:rotate-180 transition-transform duration-200" />
// // //                 </button>

// // //                 <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-100 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
// // //                   <Link
// // //                     to="/domains/cse"
// // //                     className="block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors rounded-t-lg"
// // //                   >
// // //                     Computer Science & Engineering
// // //                   </Link>
// // //                   <button
// // //                     // to="/mechanicalmain"
// // //                     className="block px-4 cursor-not-allowed py-3 text-sm text-gray-400 rounded-t-lg"
// // //                   >
// // //                     Mechanical Engineering 
// // //                   </button>
// // //                 </div>
// // //               </div>

// // //               {/* Institution Dropdown */}
// // //               <div className="relative group">
// // //                 <button className="flex nav-btn px-3 py-1 rounded-full items-center transition-all duration-300 font-medium group">
// // //                   For All Institutions
// // //                   <ChevronDown className="ml-1 h-4 w-4 transform group-hover:rotate-180 transition-transform duration-200" />
// // //                 </button>

// // //                 <div className="absolute navbar top-full left-0 mt-2 w-64 py-3 bg-white border border-gray-100 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
// // //                   <Link
// // //                     to='/institute'
// // //                     className="block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 transition-colors rounded-t-lg rounded-b-lg"
// // //                   >
// // //                     For Institution
// // //                   </Link>
// // //                   {/* Commented out SIT link */}
// // //                   {/* <Link to='/institute/sit' className="px-4 py-3 text-sm text-gray-700 transition-colors rounded-b-lg">
// // //                      for SIT madurai
// // //                   </Link> */}
// // //                 </div>
// // //               </div>

// // //               {/* Wise Sessions Dropdown */}
// // //               <div className="relative group">
// // //                 <button className="flex nav-btn px-3 py-1 rounded-full items-center transition-all duration-300 font-medium group hover:text-emerald-600">
// // //                   Wise Sessions
// // //                   <ChevronDown className="ml-1 h-4 w-4 transform group-hover:rotate-180 transition-transform duration-200" />
// // //                 </button>

// // //                 <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-100 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
// // //                   {wiseSessionsLinks.map((link, index) => (
// // //                     <Link
// // //                       key={index}
// // //                       to={link.href}
// // //                       className={`block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors ${index === 0 ? 'rounded-t-lg' : index === wiseSessionsLinks.length - 1 ? 'rounded-b-lg' : ''
// // //                         }`}
// // //                     >
// // //                       {link.name}
// // //                     </Link>
// // //                   ))}
// // //                 </div>
// // //               </div>

// // //               {/* Navigation Links */}
// // //               {NavLinks.map((nav, index) => (
// // //                 <Link
// // //                   key={index}
// // //                   to={nav.href}
// // //                   className={`${currentPath === nav.href
// // //                     ? "g2 font-medium"
// // //                     : "text-gray-700 hover:text-emerald-600 transition-colors font-medium"
// // //                     }`}
// // //                 >
// // //                   {nav.name}
// // //                 </Link>
// // //               ))}

// // //               <button
// // //                 onClick={() => setIsFreebieModalOpen(true)}
// // //                 className="g2 border font-bold border-green-600 hover:bg-green-100 px-4 py-2 rounded-md"
// // //               >
// // //                 Wise Library
// // //               </button>
// // //             </nav>

// // //             {/* Mobile Menu Button */}
// // //             <div className="lg:hidden flex-shrink-0">
// // //               <button
// // //                 className="p-2 rounded-md hover:bg-gray-100 transition-colors"
// // //                 onClick={toggleMenu}
// // //               >
// // //                 {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
// // //               </button>
// // //             </div>
// // //           </div>

// // //           {/* Mobile Navigation */}
// // //           {isMenuOpen && (
// // //             <div className="lg:hidden border-t border-gray-100">
// // //               <div className="py-4 space-y-2">
// // //                 <Link
// // //                   to="/"
// // //                   className="block py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// // //                   onClick={closeMenu}
// // //                 >
// // //                   Home
// // //                 </Link>

// // //                 {/* Mobile Domains */}
// // //                 <div>
// // //                   <button
// // //                     onClick={toggleDomains}
// // //                     className="flex items-center justify-between w-full py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// // //                   >
// // //                     <span>Domains</span>
// // //                     <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isDomainsOpen ? "rotate-180" : ""}`} />
// // //                   </button>

// // //                   {isDomainsOpen && (
// // //                     <div className="ml-4 mt-1 space-y-1">
// // //                       <Link
// // //                         to="/domains/cse"
// // //                         className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
// // //                         onClick={closeMenu}
// // //                       >
// // //                         Computer Science & Engineering
// // //                       </Link>
// // //                        <button
// // //                     // to="/mechanicalmain"
// // //                     className="block px-4 cursor-not-allowed py-3 text-sm text-gray-400 rounded-t-lg"
// // //                   >
// // //                     Mechanical Engineering <span className="bg-green-400 text-white px-3 py-1 rounded-2xl text-sm">coming soon</span>
// // //                   </button>
// // //                     </div>
// // //                   )}
// // //                 </div>

// // //                 {/* Mobile Institutions */}
// // //                 <div>
// // //                   <button
// // //                     onClick={toggleInstitutions}
// // //                     className="flex items-center navbtn justify-between w-full py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// // //                   >
// // //                     <span>For All Institutions</span>
// // //                     <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isInstitutionsOpen ? "rotate-180" : ""}`} />
// // //                   </button>

// // //                   {isInstitutionsOpen && (
// // //                     <div className="ml-4 mt-1 navbar space-y-1">
// // //                       <Link
// // //                         to="/institute"
// // //                         className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
// // //                         onClick={closeMenu}
// // //                       >
// // //                         For Institution
// // //                       </Link>
// // //                       {/* SIT link removed from mobile view */}
// // //                     </div>
// // //                   )}
// // //                 </div>
                 
// // //                  {/* Mobile Wise Sessions */}
// // //                 <div>
// // //                   <button
// // //                     onClick={toggleWiseSessions}
// // //                     className="flex items-center justify-between w-full py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// // //                   >
// // //                     <span>Wise Sessions</span>
// // //                     <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isWiseSessionsOpen ? "rotate-180" : ""}`} />
// // //                   </button>

// // //                   {isWiseSessionsOpen && (
// // //                     <div className="ml-4 mt-1 space-y-1">
// // //                       {wiseSessionsLinks.map((link, index) => (
// // //                         <Link
// // //                           key={index}
// // //                           to={link.href}
// // //                           className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-colors"
// // //                           onClick={closeMenu}
// // //                         >
// // //                           {link.name}
// // //                         </Link>
// // //                       ))}
// // //                     </div>
// // //                   )}
// // //                 </div>

// // //                 {/* Mobile Nav Links */}
// // //                 {NavLinks.map((nav, index) => (
// // //                   <Link
// // //                     key={index}
// // //                     to={nav.href}
// // //                     className="block capitalize py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// // //                     onClick={closeMenu}
// // //                   >
// // //                     {nav.name}
// // //                   </Link>
// // //                 ))}

// // //                 <button
// // //                   onClick={() => {
// // //                     setIsFreebieModalOpen(true);
// // //                     closeMenu();
// // //                   }}
// // //                   className="g2 w-full font-bold border border-green-600 hover:bg-green-100 px-4 py-2 rounded-md"
// // //                 >
// // //                   Wise Library
// // //                 </button>
// // //               </div>
// // //             </div>
// // //           )}
// // //         </div>
// // //       </header>
// // //       <FreebieModal isOpen={isFreebieModalOpen} onClose={() => setIsFreebieModalOpen(false)} />
// // //     </>
// // //   );
// // // }


// // // import { useState, useEffect, useRef } from "react";
// // // import { Link, useLocation } from "react-router-dom";
// // // import { Menu, X, ChevronDown } from "lucide-react";
// // // import logos from "../../assets/logos.png";
// // // import { FlashBanner } from "../ui/gift";
// // // import { FreebieModal } from "../Freebie/Freebie";

// // // export function Header() {
// // //   const [isMenuOpen, setIsMenuOpen] = useState(false);

// // //   // ✅ Desktop dropdown states (click-based)
// // //   const [isDomainsOpen, setIsDomainsOpen] = useState(false);
// // //   const [isInstitutionsOpen, setIsInstitutionsOpen] = useState(false);
// // //   const [isWiseSessionsOpen, setIsWiseSessionsOpen] = useState(false);

// // //   // ✅ Mobile dropdown states (separate so they don't conflict)
// // //   const [isDomainsOpenMobile, setIsDomainsOpenMobile] = useState(false);
// // //   const [isInstitutionsOpenMobile, setIsInstitutionsOpenMobile] = useState(false);
// // //   const [isWiseSessionsOpenMobile, setIsWiseSessionsOpenMobile] = useState(false);

// // //   const [isFreebieModalOpen, setIsFreebieModalOpen] = useState(false);

// // //   const location = useLocation();
// // //   const currentPath = location.pathname;

// // //   const headerRef = useRef(null);

// // //   const NavLinks = [
// // //     { name: "About Us", href: "/about" },
// // //     { name: "Books", href: "/books" },
// // //     { name: "Contact Us", href: "/contact" },
// // //   ];

// // //   const wiseSessionsLinks = [
// // //     // { name: "Computer Science & Engineering", href: "/cse/wise-session" },
// // //     //  { name: "Mechanical Engineering", href: "/mech/comingbootcamp" },
// // //       { name: "Bootcamp-Mechanical", href: "/mech/bootcamp" },
// // //   ];

// // //   // ✅ Close menus on route change
// // //   useEffect(() => {
// // //     setIsMenuOpen(false);

// // //     setIsDomainsOpen(false);
// // //     setIsInstitutionsOpen(false);
// // //     setIsWiseSessionsOpen(false);

// // //     setIsDomainsOpenMobile(false);
// // //     setIsInstitutionsOpenMobile(false);
// // //     setIsWiseSessionsOpenMobile(false);
// // //   }, [currentPath]);

// // //   // ✅ Close desktop dropdowns when clicking outside
// // //   useEffect(() => {
// // //     const onDocClick = (e) => {
// // //       if (!headerRef.current) return;
// // //       if (!headerRef.current.contains(e.target)) {
// // //         setIsDomainsOpen(false);
// // //         setIsInstitutionsOpen(false);
// // //         setIsWiseSessionsOpen(false);
// // //       }
// // //     };

// // //     document.addEventListener("mousedown", onDocClick);
// // //     document.addEventListener("touchstart", onDocClick, { passive: true });

// // //     return () => {
// // //       document.removeEventListener("mousedown", onDocClick);
// // //       document.removeEventListener("touchstart", onDocClick);
// // //     };
// // //   }, []);

// // //   const closeAllDesktopDropdowns = () => {
// // //     setIsDomainsOpen(false);
// // //     setIsInstitutionsOpen(false);
// // //     setIsWiseSessionsOpen(false);
// // //   };

// // //   const toggleMenu = () => setIsMenuOpen((prev) => !prev);

// // //   // ✅ Desktop toggles (click)
// // //   const toggleDomains = () => {
// // //     setIsDomainsOpen((v) => !v);
// // //     setIsInstitutionsOpen(false);
// // //     setIsWiseSessionsOpen(false);
// // //   };
// // //   const toggleInstitutions = () => {
// // //     setIsInstitutionsOpen((v) => !v);
// // //     setIsDomainsOpen(false);
// // //     setIsWiseSessionsOpen(false);
// // //   };
// // //   const toggleWiseSessions = () => {
// // //     setIsWiseSessionsOpen((v) => !v);
// // //     setIsDomainsOpen(false);
// // //     setIsInstitutionsOpen(false);
// // //   };

// // //   const closeMenu = () => {
// // //     setIsMenuOpen(false);
// // //     setIsDomainsOpenMobile(false);
// // //     setIsInstitutionsOpenMobile(false);
// // //     setIsWiseSessionsOpenMobile(false);
// // //   };

// // //   return (
// // //     <>
// // //       <FlashBanner />

// // //       <header
// // //         ref={headerRef}
// // //         className="bg-white border-b border-gray-100 sticky top-0 z-50 py-5 pt-0"
// // //       >
// // //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
// // //           <div className="flex justify-between items-center h-20">
// // //             {/* logos */}
// // //             <div className="flex-shrink-0 logos-holder">
// // //               <Link to="/" className="flex items-center space-x-3">
// // //                 <img
// // //                   src={logos}
// // //                   alt="Wrench Wise"
// // //                   width={200}
// // //                   height={200}
// // //                   className="transform hover:scale-110 transition-transform duration-300"
// // //                 />
// // //               </Link>
// // //             </div>

// // //             {/* Desktop Navigation */}
// // //             <nav className="hidden lg:flex items-center gap-5 pt-5 flex-1 justify-center">
// // //               {/* Domains Dropdown (✅ click-based) */}
// // //               <div className="relative">
// // //                 <button
// // //                   type="button"
// // //                   onClick={toggleDomains}
// // //                   aria-expanded={isDomainsOpen}
// // //                   className="bg-gradient-to-r nav-btn from-emerald-600 to-cyan-600 flex px-3 py-1 rounded-full items-center text-white hover:from-emerald-700 hover:to-cyan-700 transition-all duration-300 font-medium"
// // //                 >
// // //                   Domains
// // //                   <ChevronDown
// // //                     className={`ml-1 h-4 w-4 transition-transform duration-200 ${
// // //                       isDomainsOpen ? "rotate-180" : ""
// // //                     }`}
// // //                   />
// // //                 </button>

// // //                 {isDomainsOpen && (
// // //                   <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-100 rounded-lg shadow-xl z-50">
// // //                     <Link
// // //                       to="/domains/cse"
// // //                       onClick={closeAllDesktopDropdowns}
// // //                       className="block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors rounded-t-lg"
// // //                     >
// // //                       Computer Science & Engineering
// // //                     </Link>
// // //                     <div className="block px-4 py-3 text-sm text-gray-400 cursor-not-allowed rounded-b-lg">
// // //                       Mechanical Engineering{" "}
// // //                       <span className="ml-2 bg-green-400 text-white px-2 py-0.5 rounded-full text-[11px]">
// // //                         coming soon
// // //                       </span>
// // //                     </div>
// // //                   </div>
// // //                 )}
// // //               </div>

// // //               {/* Institution Dropdown (✅ click-based) */}
// // //               <div className="relative">
// // //   <button
// // //     type="button"
// // //     onClick={toggleInstitutions}
// // //     aria-expanded={isInstitutionsOpen}
// // //     className="flex nav-btn px-3 py-1 rounded-full items-center transition-all duration-300 font-medium text-base sm:text-sm group"
// // //   >
// // //     For All Institutions
// // //     <ChevronDown
// // //       className={`ml-1 h-4 w-4 transition-transform duration-200 ${
// // //         isInstitutionsOpen ? "rotate-180" : ""
// // //       }`}
// // //     />
// // //   </button>

// // //   {isInstitutionsOpen && (
// // //     <div className="absolute navbar top-full left-0 mt-2 w-64 py-3 bg-white border border-gray-100 rounded-lg shadow-xl z-50">
// // //       <Link
// // //         to="/institute"
// // //         onClick={closeAllDesktopDropdowns}
// // //         className="block px-4 py-3 text-base sm:text-sm text-gray-700 hover:bg-emerald-50 transition-colors rounded-lg"
// // //       >
// // //         For Institution
// // //       </Link>
// // //     </div>
// // //   )}
// // // </div>


// // //               {/* Wise Sessions Dropdown (✅ click-based) */}
// // //               <div className="relative">
// // //                 <button
// // //                   type="button"
// // //                   onClick={toggleWiseSessions}
// // //                   aria-expanded={isWiseSessionsOpen}
// // //                   className="flex nav-btn px-3 py-1 rounded-full items-center transition-all duration-300 font-medium hover:text-emerald-600"
// // //                 >
// // //                   Wise Sessions
// // //                   <ChevronDown
// // //                     className={`ml-1 h-4 w-4 transition-transform duration-200 ${
// // //                       isWiseSessionsOpen ? "rotate-180" : ""
// // //                     }`}
// // //                   />
// // //                 </button>

// // //                 {isWiseSessionsOpen && (
// // //                   <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-100 rounded-lg shadow-xl z-50">
// // //                     {wiseSessionsLinks.map((link, index) => (
// // //                       <Link
// // //                         key={index}
// // //                         to={link.href}
// // //                         onClick={closeAllDesktopDropdowns}
// // //                         className={`block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors ${
// // //                           index === 0 ? "rounded-t-lg" : ""
// // //                         } ${
// // //                           index === wiseSessionsLinks.length - 1
// // //                             ? "rounded-b-lg"
// // //                             : ""
// // //                         }`}
// // //                       >
// // //                         {link.name}
// // //                       </Link>
// // //                     ))}
// // //                   </div>
// // //                 )}
// // //               </div>

// // //               {/* Navigation Links */}
// // //               {NavLinks.map((nav, index) => (
// // //                 <Link
// // //                   key={index}
// // //                   to={nav.href}
// // //                   className={`${
// // //                     currentPath === nav.href
// // //                       ? "g2 font-medium"
// // //                       : "text-gray-700 hover:text-emerald-600 transition-colors font-medium"
// // //                   }`}
// // //                 >
// // //                   {nav.name}
// // //                 </Link>
// // //               ))}

// // //               <button
// // //                 type="button"
// // //                 onClick={() => {
// // //                   closeAllDesktopDropdowns();
// // //                   setIsFreebieModalOpen(true);
// // //                 }}
// // //                 className="g2 border font-bold border-green-600 hover:bg-green-100 px-4 py-2 rounded-md"
// // //               >
// // //                 Wise Library
// // //               </button>
// // //             </nav>

// // //             {/* Mobile Menu Button */}
// // //             <div className="lg:hidden flex-shrink-0">
// // //               <button
// // //                 className="p-2 rounded-md hover:bg-gray-100 transition-colors"
// // //                 onClick={toggleMenu}
// // //                 type="button"
// // //               >
// // //                 {isMenuOpen ? (
// // //                   <X className="h-6 w-6" />
// // //                 ) : (
// // //                   <Menu className="h-6 w-6" />
// // //                 )}
// // //               </button>
// // //             </div>
// // //           </div>

// // //           {/* Mobile Navigation */}
// // //           {isMenuOpen && (
// // //             <div className="lg:hidden border-t border-gray-100">
// // //               <div className="py-4 space-y-2">
// // //                 <Link
// // //                   to="/"
// // //                   className="block py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// // //                   onClick={closeMenu}
// // //                 >
// // //                   Home
// // //                 </Link>

// // //                 {/* Mobile Domains */}
// // //                 <div>
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => setIsDomainsOpenMobile((v) => !v)}
// // //                     className="flex items-center justify-between w-full py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// // //                   >
// // //                     <span>Domains</span>
// // //                     <ChevronDown
// // //                       className={`h-4 w-4 transition-transform duration-200 ${
// // //                         isDomainsOpenMobile ? "rotate-180" : ""
// // //                       }`}
// // //                     />
// // //                   </button>

// // //                   {isDomainsOpenMobile && (
// // //                     <div className="ml-4 mt-1 space-y-1">
// // //                       <Link
// // //                         to="/domains/cse"
// // //                         className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
// // //                         onClick={closeMenu}
// // //                       >
// // //                         Computer Science & Engineering
// // //                       </Link>

// // //                       <div className="block py-2 px-4 text-sm text-gray-400 cursor-not-allowed">
// // //                         Mechanical Engineering{" "}
// // //                         <span className="ml-2 bg-green-400 text-white px-2 py-0.5 rounded-full text-[11px]">
// // //                           coming soon
// // //                         </span>
// // //                       </div>
// // //                     </div>
// // //                   )}
// // //                 </div>

// // //                 {/* Mobile Institutions */}
// // //                 <div>
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => setIsInstitutionsOpenMobile((v) => !v)}
// // //                     className="flex items-center navbtn justify-between w-full py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// // //                   >
// // //                     <span>For All Institutions</span>
// // //                     <ChevronDown
// // //                       className={`h-4 w-4 transition-transform duration-200 ${
// // //                         isInstitutionsOpenMobile ? "rotate-180" : ""
// // //                       }`}
// // //                     />
// // //                   </button>

// // //                   {isInstitutionsOpenMobile && (
// // //                     <div className="ml-4 mt-1 navbar space-y-1">
// // //                       <Link
// // //                         to="/institute"
// // //                         className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
// // //                         onClick={closeMenu}
// // //                       >
// // //                         For Institution
// // //                       </Link>
// // //                     </div>
// // //                   )}
// // //                 </div>

// // //                 {/* Mobile Wise Sessions */}
// // //                 <div>
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => setIsWiseSessionsOpenMobile((v) => !v)}
// // //                     className="flex items-center justify-between w-full py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// // //                   >
// // //                     <span>Wise Sessions</span>
// // //                     <ChevronDown
// // //                       className={`h-4 w-4 transition-transform duration-200 ${
// // //                         isWiseSessionsOpenMobile ? "rotate-180" : ""
// // //                       }`}
// // //                     />
// // //                   </button>

// // //                   {isWiseSessionsOpenMobile && (
// // //                     <div className="ml-4 mt-1 space-y-1">
// // //                       {wiseSessionsLinks.map((link, index) => (
// // //                         <Link
// // //                           key={index}
// // //                           to={link.href}
// // //                           className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-colors"
// // //                           onClick={closeMenu}
// // //                         >
// // //                           {link.name}
// // //                         </Link>
// // //                       ))}
// // //                     </div>
// // //                   )}
// // //                 </div>

// // //                 {/* Mobile Nav Links */}
// // //                 {NavLinks.map((nav, index) => (
// // //                   <Link
// // //                     key={index}
// // //                     to={nav.href}
// // //                     className="block capitalize py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// // //                     onClick={closeMenu}
// // //                   >
// // //                     {nav.name}
// // //                   </Link>
// // //                 ))}

// // //                 <button
// // //                   type="button"
// // //                   onClick={() => {
// // //                     setIsFreebieModalOpen(true);
// // //                     closeMenu();
// // //                   }}
// // //                   className="g2 w-full font-bold border border-green-600 hover:bg-green-100 px-4 py-2 rounded-md"
// // //                 >
// // //                   Wise Library
// // //                 </button>
// // //               </div>
// // //             </div>
// // //           )}
// // //         </div>
// // //       </header>

// // //       <FreebieModal
// // //         isOpen={isFreebieModalOpen}
// // //         onClose={() => setIsFreebieModalOpen(false)}
// // //       />
// // //     </>
// // //   );
// // // }
// // import { useState, useEffect, useRef } from "react";
// // import { Link, useLocation } from "react-router-dom";
// // import { Menu, X, ChevronDown, Clock } from "lucide-react";
// // import logos from "../../assets/logos.png";
// // import { FlashBanner } from "../ui/gift";
// // import { FreebieModal } from "../Freebie/Freebie";
// // import Timer from "../header/Timer"; // Import the Timer component

// // export function Header() {
// //   const [isMenuOpen, setIsMenuOpen] = useState(false);
// //   const [showTimer, setShowTimer] = useState(false); // State to control timer visibility

// //   // ✅ Desktop dropdown states (click-based)
// //   const [isDomainsOpen, setIsDomainsOpen] = useState(false);
// //   const [isInstitutionsOpen, setIsInstitutionsOpen] = useState(false);
// //   const [isWiseSessionsOpen, setIsWiseSessionsOpen] = useState(false);

// //   // ✅ Mobile dropdown states (separate so they don't conflict)
// //   const [isDomainsOpenMobile, setIsDomainsOpenMobile] = useState(false);
// //   const [isInstitutionsOpenMobile, setIsInstitutionsOpenMobile] = useState(false);
// //   const [isWiseSessionsOpenMobile, setIsWiseSessionsOpenMobile] = useState(false);

// //   const [isFreebieModalOpen, setIsFreebieModalOpen] = useState(false);

// //   const location = useLocation();
// //   const currentPath = location.pathname;

// //   const headerRef = useRef(null);

// //   const NavLinks = [
// //     { name: "About Us", href: "/about" },
// //     { name: "Books", href: "/books" },
// //     { name: "Contact Us", href: "/contact" },
// //   ];

// //   const wiseSessionsLinks = [
// //     { name: "Bootcamp-Mechanical", href: "/mech/bootcamp" },
// //   ];

// //   // ✅ Close menus on route change
// //   useEffect(() => {
// //     setIsMenuOpen(false);

// //     setIsDomainsOpen(false);
// //     setIsInstitutionsOpen(false);
// //     setIsWiseSessionsOpen(false);

// //     setIsDomainsOpenMobile(false);
// //     setIsInstitutionsOpenMobile(false);
// //     setIsWiseSessionsOpenMobile(false);
// //   }, [currentPath]);

// //   // ✅ Close desktop dropdowns when clicking outside
// //   useEffect(() => {
// //     const onDocClick = (e) => {
// //       if (!headerRef.current) return;
// //       if (!headerRef.current.contains(e.target)) {
// //         setIsDomainsOpen(false);
// //         setIsInstitutionsOpen(false);
// //         setIsWiseSessionsOpen(false);
// //       }
// //     };

// //     document.addEventListener("mousedown", onDocClick);
// //     document.addEventListener("touchstart", onDocClick, { passive: true });

// //     return () => {
// //       document.removeEventListener("mousedown", onDocClick);
// //       document.removeEventListener("touchstart", onDocClick);
// //     };
// //   }, []);

// //   const closeAllDesktopDropdowns = () => {
// //     setIsDomainsOpen(false);
// //     setIsInstitutionsOpen(false);
// //     setIsWiseSessionsOpen(false);
// //   };

// //   const toggleMenu = () => setIsMenuOpen((prev) => !prev);

// //   // ✅ Desktop toggles (click)
// //   const toggleDomains = () => {
// //     setIsDomainsOpen((v) => !v);
// //     setIsInstitutionsOpen(false);
// //     setIsWiseSessionsOpen(false);
// //   };
// //   const toggleInstitutions = () => {
// //     setIsInstitutionsOpen((v) => !v);
// //     setIsDomainsOpen(false);
// //     setIsWiseSessionsOpen(false);
// //   };
// //   const toggleWiseSessions = () => {
// //     setIsWiseSessionsOpen((v) => !v);
// //     setIsDomainsOpen(false);
// //     setIsInstitutionsOpen(false);
// //   };

// //   const closeMenu = () => {
// //     setIsMenuOpen(false);
// //     setIsDomainsOpenMobile(false);
// //     setIsInstitutionsOpenMobile(false);
// //     setIsWiseSessionsOpenMobile(false);
// //   };

// //   // Toggle timer visibility
// //   const toggleTimer = () => {
// //     setShowTimer(prev => !prev);
// //   };

// //   return (
// //     <>
// //       <FlashBanner />

// //       <header
// //         ref={headerRef}
// //         className="bg-white border-b border-gray-100 sticky top-0 z-50 py-5 pt-0"
// //       >
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
// //           <div className="flex justify-between items-center h-20">
// //             {/* logos */}
// //             <div className="flex-shrink-0 logos-holder">
// //               <Link to="/" className="flex items-center space-x-3">
// //                 <img
// //                   src={logos}
// //                   alt="Wrench Wise"
// //                   width={200}
// //                   height={200}
// //                   className="transform hover:scale-110 transition-transform duration-300"
// //                 />
// //               </Link>
// //             </div>

// //             {/* Desktop Navigation */}
// //             <nav className="hidden lg:flex items-center gap-5 pt-5 flex-1 justify-center">
// //               {/* Domains Dropdown (✅ click-based) */}
// //               <div className="relative">
// //                 <button
// //                   type="button"
// //                   onClick={toggleDomains}
// //                   aria-expanded={isDomainsOpen}
// //                   className="bg-gradient-to-r nav-btn from-emerald-600 to-cyan-600 flex px-3 py-1 rounded-full items-center text-white hover:from-emerald-700 hover:to-cyan-700 transition-all duration-300 font-medium"
// //                 >
// //                   Domains
// //                   <ChevronDown
// //                     className={`ml-1 h-4 w-4 transition-transform duration-200 ${
// //                       isDomainsOpen ? "rotate-180" : ""
// //                     }`}
// //                   />
// //                 </button>

// //                 {isDomainsOpen && (
// //                   <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-100 rounded-lg shadow-xl z-50">
// //                     <Link
// //                       to="/domains/cse"
// //                       onClick={closeAllDesktopDropdowns}
// //                       className="block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors rounded-t-lg"
// //                     >
// //                       Computer Science & Engineering
// //                     </Link>
// //                     <div className="block px-4 py-3 text-sm text-gray-400 cursor-not-allowed rounded-b-lg">
// //                       Mechanical Engineering{" "}
// //                       <span className="ml-2 bg-green-400 text-white px-2 py-0.5 rounded-full text-[11px]">
// //                         coming soon
// //                       </span>
// //                     </div>
// //                   </div>
// //                 )}
// //               </div>

// //               {/* Institution Dropdown (✅ click-based) */}
// //               <div className="relative">
// //                 <button
// //                   type="button"
// //                   onClick={toggleInstitutions}
// //                   aria-expanded={isInstitutionsOpen}
// //                   className="flex nav-btn px-3 py-1 rounded-full items-center transition-all duration-300 font-medium text-base sm:text-sm group"
// //                 >
// //                   For All Institutions
// //                   <ChevronDown
// //                     className={`ml-1 h-4 w-4 transition-transform duration-200 ${
// //                       isInstitutionsOpen ? "rotate-180" : ""
// //                     }`}
// //                   />
// //                 </button>

// //                 {isInstitutionsOpen && (
// //                   <div className="absolute navbar top-full left-0 mt-2 w-64 py-3 bg-white border border-gray-100 rounded-lg shadow-xl z-50">
// //                     <Link
// //                       to="/institute"
// //                       onClick={closeAllDesktopDropdowns}
// //                       className="block px-4 py-3 text-base sm:text-sm text-gray-700 hover:bg-emerald-50 transition-colors rounded-lg"
// //                     >
// //                       For Institution
// //                     </Link>
// //                   </div>
// //                 )}
// //               </div>

// //               {/* Wise Sessions Dropdown (✅ click-based) */}
// //               <div className="relative">
// //                 <button
// //                   type="button"
// //                   onClick={toggleWiseSessions}
// //                   aria-expanded={isWiseSessionsOpen}
// //                   className="flex nav-btn px-3 py-1 rounded-full items-center transition-all duration-300 font-medium hover:text-emerald-600"
// //                 >
// //                   Wise Sessions
// //                   <ChevronDown
// //                     className={`ml-1 h-4 w-4 transition-transform duration-200 ${
// //                       isWiseSessionsOpen ? "rotate-180" : ""
// //                     }`}
// //                   />
// //                 </button>

// //                 {isWiseSessionsOpen && (
// //                   <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-100 rounded-lg shadow-xl z-50">
// //                     {wiseSessionsLinks.map((link, index) => (
// //                       <Link
// //                         key={index}
// //                         to={link.href}
// //                         onClick={closeAllDesktopDropdowns}
// //                         className={`block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors ${
// //                           index === 0 ? "rounded-t-lg" : ""
// //                         } ${
// //                           index === wiseSessionsLinks.length - 1
// //                             ? "rounded-b-lg"
// //                             : ""
// //                         }`}
// //                       >
// //                         {link.name}
// //                       </Link>
// //                     ))}
// //                   </div>
// //                 )}
// //               </div>

// //               {/* Navigation Links */}
// //               {NavLinks.map((nav, index) => (
// //                 <Link
// //                   key={index}
// //                   to={nav.href}
// //                   className={`${
// //                     currentPath === nav.href
// //                       ? "g2 font-medium"
// //                       : "text-gray-700 hover:text-emerald-600 transition-colors font-medium"
// //                   }`}
// //                 >
// //                   {nav.name}
// //                 </Link>
// //               ))}

// //               <button
// //                 type="button"
// //                 onClick={() => {
// //                   closeAllDesktopDropdowns();
// //                   setIsFreebieModalOpen(true);
// //                 }}
// //                 className="g2 border font-bold border-green-600 hover:bg-green-100 px-4 py-2 rounded-md"
// //               >
// //                 Wise Library
// //               </button>

// //               {/* Timer Toggle Button */}
// //               <button
// //                 type="button"
// //                 onClick={toggleTimer}
// //                 className={`flex items-center gap-2 px-3 py-2 rounded-md transition-all duration-300 ${
// //                   showTimer 
// //                     ? 'bg-red-500 text-white hover:bg-red-600' 
// //                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
// //                 }`}
// //                 title={showTimer ? "Hide Timer" : "Show Timer"}
// //               >
// //                 <Clock className="h-4 w-4" />
// //                 <span className="text-sm font-medium">
// //                   {showTimer ? 'Hide Timer' : 'Show Timer'}
// //                 </span>
// //               </button>
// //             </nav>

// //             {/* Mobile Menu Button */}
// //             <div className="lg:hidden flex items-center gap-2">
// //               {/* Mobile Timer Toggle */}
// //               <button
// //                 type="button"
// //                 onClick={toggleTimer}
// //                 className={`p-2 rounded-md transition-colors ${
// //                   showTimer ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-700'
// //                 }`}
// //                 title={showTimer ? "Hide Timer" : "Show Timer"}
// //               >
// //                 <Clock className="h-5 w-5" />
// //               </button>
              
// //               <button
// //                 className="p-2 rounded-md hover:bg-gray-100 transition-colors"
// //                 onClick={toggleMenu}
// //                 type="button"
// //               >
// //                 {isMenuOpen ? (
// //                   <X className="h-6 w-6" />
// //                 ) : (
// //                   <Menu className="h-6 w-6" />
// //                 )}
// //               </button>
// //             </div>
// //           </div>

// //           {/* Timer Display Area */}
// //           {showTimer && (
// //             <div className="mt-4 mb-2">
// //               <Timer />
// //             </div>
// //           )}

// //           {/* Mobile Navigation */}
// //           {isMenuOpen && (
// //             <div className="lg:hidden border-t border-gray-100">
// //               <div className="py-4 space-y-2">
// //                 <Link
// //                   to="/"
// //                   className="block py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// //                   onClick={closeMenu}
// //                 >
// //                   Home
// //                 </Link>

// //                 {/* Mobile Domains */}
// //                 <div>
// //                   <button
// //                     type="button"
// //                     onClick={() => setIsDomainsOpenMobile((v) => !v)}
// //                     className="flex items-center justify-between w-full py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// //                   >
// //                     <span>Domains</span>
// //                     <ChevronDown
// //                       className={`h-4 w-4 transition-transform duration-200 ${
// //                         isDomainsOpenMobile ? "rotate-180" : ""
// //                       }`}
// //                     />
// //                   </button>

// //                   {isDomainsOpenMobile && (
// //                     <div className="ml-4 mt-1 space-y-1">
// //                       <Link
// //                         to="/domains/cse"
// //                         className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
// //                         onClick={closeMenu}
// //                       >
// //                         Computer Science & Engineering
// //                       </Link>

// //                       <div className="block py-2 px-4 text-sm text-gray-400 cursor-not-allowed">
// //                         Mechanical Engineering{" "}
// //                         <span className="ml-2 bg-green-400 text-white px-2 py-0.5 rounded-full text-[11px]">
// //                           coming soon
// //                         </span>
// //                       </div>
// //                     </div>
// //                   )}
// //                 </div>

// //                 {/* Mobile Institutions */}
// //                 <div>
// //                   <button
// //                     type="button"
// //                     onClick={() => setIsInstitutionsOpenMobile((v) => !v)}
// //                     className="flex items-center navbtn justify-between w-full py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// //                   >
// //                     <span>For All Institutions</span>
// //                     <ChevronDown
// //                       className={`h-4 w-4 transition-transform duration-200 ${
// //                         isInstitutionsOpenMobile ? "rotate-180" : ""
// //                       }`}
// //                     />
// //                   </button>

// //                   {isInstitutionsOpenMobile && (
// //                     <div className="ml-4 mt-1 navbar space-y-1">
// //                       <Link
// //                         to="/institute"
// //                         className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
// //                         onClick={closeMenu}
// //                       >
// //                         For Institution
// //                       </Link>
// //                     </div>
// //                   )}
// //                 </div>

// //                 {/* Mobile Wise Sessions */}
// //                 <div>
// //                   <button
// //                     type="button"
// //                     onClick={() => setIsWiseSessionsOpenMobile((v) => !v)}
// //                     className="flex items-center justify-between w-full py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// //                   >
// //                     <span>Wise Sessions</span>
// //                     <ChevronDown
// //                       className={`h-4 w-4 transition-transform duration-200 ${
// //                         isWiseSessionsOpenMobile ? "rotate-180" : ""
// //                       }`}
// //                     />
// //                   </button>

// //                   {isWiseSessionsOpenMobile && (
// //                     <div className="ml-4 mt-1 space-y-1">
// //                       {wiseSessionsLinks.map((link, index) => (
// //                         <Link
// //                           key={index}
// //                           to={link.href}
// //                           className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-colors"
// //                           onClick={closeMenu}
// //                         >
// //                           {link.name}
// //                         </Link>
// //                       ))}
// //                     </div>
// //                   )}
// //                 </div>

// //                 {/* Mobile Nav Links */}
// //                 {NavLinks.map((nav, index) => (
// //                   <Link
// //                     key={index}
// //                     to={nav.href}
// //                     className="block capitalize py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
// //                     onClick={closeMenu}
// //                   >
// //                     {nav.name}
// //                   </Link>
// //                 ))}

// //                 <button
// //                   type="button"
// //                   onClick={() => {
// //                     setIsFreebieModalOpen(true);
// //                     closeMenu();
// //                   }}
// //                   className="g2 w-full font-bold border border-green-600 hover:bg-green-100 px-4 py-2 rounded-md"
// //                 >
// //                   Wise Library
// //                 </button>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       </header>

// //       <FreebieModal
// //         isOpen={isFreebieModalOpen}
// //         onClose={() => setIsFreebieModalOpen(false)}
// //       />
// //     </>
// //   );
// // }


// import { useState, useEffect, useRef } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { Menu, X, ChevronDown } from "lucide-react";
// import logos from "../../assets/logos.png";
// import { FlashBanner } from "../ui/gift";
// import { FreebieModal } from "../Freebie/Freebie";
// import Timer from "../header/Timer"; // Import the hidden Timer component

// export function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   // ✅ Desktop dropdown states (click-based)
//   const [isDomainsOpen, setIsDomainsOpen] = useState(false);
//   const [isInstitutionsOpen, setIsInstitutionsOpen] = useState(false);
//   const [isWiseSessionsOpen, setIsWiseSessionsOpen] = useState(false);

//   // ✅ Mobile dropdown states (separate so they don't conflict)
//   const [isDomainsOpenMobile, setIsDomainsOpenMobile] = useState(false);
//   const [isInstitutionsOpenMobile, setIsInstitutionsOpenMobile] = useState(false);
//   const [isWiseSessionsOpenMobile, setIsWiseSessionsOpenMobile] = useState(false);

//   const [isFreebieModalOpen, setIsFreebieModalOpen] = useState(false);

//   const location = useLocation();
//   const currentPath = location.pathname;

//   const headerRef = useRef(null);

//   const NavLinks = [
//     { name: "About Us", href: "/about" },
//     { name: "Books", href: "/books" },
//     { name: "Contact Us", href: "/contact" },
//   ];

//   const wiseSessionsLinks = [
//     { name: "Bootcamp-Mechanical", href: "/mech/bootcamp" },
//          { name: "Mechanical Engineering", href: "/mech/comingbootcamp" },
  
//   ];

//   // ✅ Close menus on route change
//   useEffect(() => {
//     setIsMenuOpen(false);

//     setIsDomainsOpen(false);
//     setIsInstitutionsOpen(false);
//     setIsWiseSessionsOpen(false);

//     setIsDomainsOpenMobile(false);
//     setIsInstitutionsOpenMobile(false);
//     setIsWiseSessionsOpenMobile(false);
//   }, [currentPath]);

//   // ✅ Close desktop dropdowns when clicking outside
//   useEffect(() => {
//     const onDocClick = (e) => {
//       if (!headerRef.current) return;
//       if (!headerRef.current.contains(e.target)) {
//         setIsDomainsOpen(false);
//         setIsInstitutionsOpen(false);
//         setIsWiseSessionsOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", onDocClick);
//     document.addEventListener("touchstart", onDocClick, { passive: true });

//     return () => {
//       document.removeEventListener("mousedown", onDocClick);
//       document.removeEventListener("touchstart", onDocClick);
//     };
//   }, []);

//   const closeAllDesktopDropdowns = () => {
//     setIsDomainsOpen(false);
//     setIsInstitutionsOpen(false);
//     setIsWiseSessionsOpen(false);
//   };

//   const toggleMenu = () => setIsMenuOpen((prev) => !prev);

//   // ✅ Desktop toggles (click)
//   const toggleDomains = () => {
//     setIsDomainsOpen((v) => !v);
//     setIsInstitutionsOpen(false);
//     setIsWiseSessionsOpen(false);
//   };
//   const toggleInstitutions = () => {
//     setIsInstitutionsOpen((v) => !v);
//     setIsDomainsOpen(false);
//     setIsWiseSessionsOpen(false);
//   };
//   const toggleWiseSessions = () => {
//     setIsWiseSessionsOpen((v) => !v);
//     setIsDomainsOpen(false);
//     setIsInstitutionsOpen(false);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//     setIsDomainsOpenMobile(false);
//     setIsInstitutionsOpenMobile(false);
//     setIsWiseSessionsOpenMobile(false);
//   };

//   return (
//     <>
//       <FlashBanner />
      
//       {/* Hidden Timer Component - Automatically runs in background */}
//       <Timer />

//       <header
//         ref={headerRef}
//         className="bg-white border-b border-gray-100 sticky top-0 z-50 py-5 pt-0"
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
//           <div className="flex justify-between items-center h-20">
//             {/* logos */}
//             <div className="flex-shrink-0 logos-holder">
//               <Link to="/" className="flex items-center space-x-3">
//                 <img
//                   src={logos}
//                   alt="Wrench Wise"
//                   width={200}
//                   height={200}
//                   className="transform hover:scale-110 transition-transform duration-300"
//                 />
//               </Link>
//             </div>

//             {/* Desktop Navigation */}
//             <nav className="hidden lg:flex items-center gap-5 pt-5 flex-1 justify-center">
//               {/* Domains Dropdown */}
//               <div className="relative">
//                 <button
//                   type="button"
//                   onClick={toggleDomains}
//                   aria-expanded={isDomainsOpen}
//                   className="bg-gradient-to-r nav-btn from-emerald-600 to-cyan-600 flex px-3 py-1 rounded-full items-center text-white hover:from-emerald-700 hover:to-cyan-700 transition-all duration-300 font-medium"
//                 >
//                   Domains
//                   <ChevronDown
//                     className={`ml-1 h-4 w-4 transition-transform duration-200 ${
//                       isDomainsOpen ? "rotate-180" : ""
//                     }`}
//                   />
//                 </button>

//                 {isDomainsOpen && (
//                   <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-100 rounded-lg shadow-xl z-50">
//                     <Link
//                       to="/domains/cse"
//                       onClick={closeAllDesktopDropdowns}
//                       className="block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors rounded-t-lg"
//                     >
//                       Computer Science & Engineering
//                     </Link>
//                     <div className="block px-4 py-3 text-sm text-gray-400 cursor-not-allowed rounded-b-lg">
//                       Mechanical Engineering{" "}
//                       <span className="ml-2 bg-green-400 text-white px-2 py-0.5 rounded-full text-[11px]">
//                         coming soon
//                       </span>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Institution Dropdown */}
//               <div className="relative">
//                 <button
//                   type="button"
//                   onClick={toggleInstitutions}
//                   aria-expanded={isInstitutionsOpen}
//                   className="flex nav-btn px-3 py-1 rounded-full items-center transition-all duration-300 font-medium text-base sm:text-sm group"
//                 >
//                   For All Institutions
//                   <ChevronDown
//                     className={`ml-1 h-4 w-4 transition-transform duration-200 ${
//                       isInstitutionsOpen ? "rotate-180" : ""
//                     }`}
//                   />
//                 </button>

//                 {isInstitutionsOpen && (
//                   <div className="absolute navbar top-full left-0 mt-2 w-64 py-3 bg-white border border-gray-100 rounded-lg shadow-xl z-50">
//                     <Link
//                       to="/institute"
//                       onClick={closeAllDesktopDropdowns}
//                       className="block px-4 py-3 text-base sm:text-sm text-gray-700 hover:bg-emerald-50 transition-colors rounded-lg"
//                     >
//                       For Institution
//                     </Link>
//                   </div>
//                 )}
//               </div>

//               {/* Wise Sessions Dropdown */}
//               <div className="relative">
//                 <button
//                   type="button"
//                   onClick={toggleWiseSessions}
//                   aria-expanded={isWiseSessionsOpen}
//                   className="flex nav-btn px-3 py-1 rounded-full items-center transition-all duration-300 font-medium hover:text-emerald-600"
//                 >
//                   Wise Sessions
//                   <ChevronDown
//                     className={`ml-1 h-4 w-4 transition-transform duration-200 ${
//                       isWiseSessionsOpen ? "rotate-180" : ""
//                     }`}
//                   />
//                 </button>

//                 {isWiseSessionsOpen && (
//                   <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-100 rounded-lg shadow-xl z-50">
//                     {wiseSessionsLinks.map((link, index) => (
//                       <Link
//                         key={index}
//                         to={link.href}
//                         onClick={closeAllDesktopDropdowns}
//                         className={`block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors ${
//                           index === 0 ? "rounded-t-lg" : ""
//                         } ${
//                           index === wiseSessionsLinks.length - 1
//                             ? "rounded-b-lg"
//                             : ""
//                         }`}
//                       >
//                         {link.name}
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Navigation Links */}
//               {NavLinks.map((nav, index) => (
//                 <Link
//                   key={index}
//                   to={nav.href}
//                   className={`${
//                     currentPath === nav.href
//                       ? "g2 font-medium"
//                       : "text-gray-700 hover:text-emerald-600 transition-colors font-medium"
//                   }`}
//                 >
//                   {nav.name}
//                 </Link>
//               ))}

//               <button
//                 type="button"
//                 onClick={() => {
//                   closeAllDesktopDropdowns();
//                   setIsFreebieModalOpen(true);
//                 }}
//                 className="g2 border font-bold border-green-600 hover:bg-green-100 px-4 py-2 rounded-md"
//               >
//                 Wise Library
//               </button>
//             </nav>

//             {/* Mobile Menu Button */}
//             <div className="lg:hidden flex-shrink-0">
//               <button
//                 className="p-2 rounded-md hover:bg-gray-100 transition-colors"
//                 onClick={toggleMenu}
//                 type="button"
//               >
//                 {isMenuOpen ? (
//                   <X className="h-6 w-6" />
//                 ) : (
//                   <Menu className="h-6 w-6" />
//                 )}
//               </button>
//             </div>
//           </div>

//           {/* Mobile Navigation */}
//           {isMenuOpen && (
//             <div className="lg:hidden border-t border-gray-100">
//               <div className="py-4 space-y-2">
//                 <Link
//                   to="/"
//                   className="block py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
//                   onClick={closeMenu}
//                 >
//                   Home
//                 </Link>

//                 {/* Mobile Domains */}
//                 <div>
//                   <button
//                     type="button"
//                     onClick={() => setIsDomainsOpenMobile((v) => !v)}
//                     className="flex items-center justify-between w-full py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
//                   >
//                     <span>Domains</span>
//                     <ChevronDown
//                       className={`h-4 w-4 transition-transform duration-200 ${
//                         isDomainsOpenMobile ? "rotate-180" : ""
//                       }`}
//                     />
//                   </button>

//                   {isDomainsOpenMobile && (
//                     <div className="ml-4 mt-1 space-y-1">
//                       <Link
//                         to="/domains/cse"
//                         className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
//                         onClick={closeMenu}
//                       >
//                         Computer Science & Engineering
//                       </Link>

//                       <div className="block py-2 px-4 text-sm text-gray-400 cursor-not-allowed">
//                         Mechanical Engineering{" "}
//                         <span className="ml-2 bg-green-400 text-white px-2 py-0.5 rounded-full text-[11px]">
//                           coming soon
//                         </span>
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 {/* Mobile Institutions */}
//                 <div>
//                   <button
//                     type="button"
//                     onClick={() => setIsInstitutionsOpenMobile((v) => !v)}
//                     className="flex items-center navbtn justify-between w-full py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
//                   >
//                     <span>For All Institutions</span>
//                     <ChevronDown
//                       className={`h-4 w-4 transition-transform duration-200 ${
//                         isInstitutionsOpenMobile ? "rotate-180" : ""
//                       }`}
//                     />
//                   </button>

//                   {isInstitutionsOpenMobile && (
//                     <div className="ml-4 mt-1 navbar space-y-1">
//                       <Link
//                         to="/institute"
//                         className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
//                         onClick={closeMenu}
//                       >
//                         For Institution
//                       </Link>
//                     </div>
//                   )}
//                 </div>

//                 {/* Mobile Wise Sessions */}
//                 <div>
//                   <button
//                     type="button"
//                     onClick={() => setIsWiseSessionsOpenMobile((v) => !v)}
//                     className="flex items-center justify-between w-full py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
//                   >
//                     <span>Wise Sessions</span>
//                     <ChevronDown
//                       className={`h-4 w-4 transition-transform duration-200 ${
//                         isWiseSessionsOpenMobile ? "rotate-180" : ""
//                       }`}
//                     />
//                   </button>

//                   {isWiseSessionsOpenMobile && (
//                     <div className="ml-4 mt-1 space-y-1">
//                       {wiseSessionsLinks.map((link, index) => (
//                         <Link
//                           key={index}
//                           to={link.href}
//                           className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-colors"
//                           onClick={closeMenu}
//                         >
//                           {link.name}
//                         </Link>
//                       ))}
//                     </div>
//                   )}
//                 </div>

//                 {/* Mobile Nav Links */}
//                 {NavLinks.map((nav, index) => (
//                   <Link
//                     key={index}
//                     to={nav.href}
//                     className="block capitalize py-3 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
//                     onClick={closeMenu}
//                   >
//                     {nav.name}
//                   </Link>
//                 ))}

//                 <button
//                   type="button"
//                   onClick={() => {
//                     setIsFreebieModalOpen(true);
//                     closeMenu();
//                   }}
//                   className="g2 w-full font-bold border border-green-600 hover:bg-green-100 px-4 py-2 rounded-md"
//                 >
//                   Wise Library
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </header>

//       <FreebieModal
//         isOpen={isFreebieModalOpen}
//         onClose={() => setIsFreebieModalOpen(false)}
//       />
//     </>
//   );
// }




import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import logos from "../../assets/logos.png";
import { FlashBanner } from "../ui/gift";
import { FreebieModal } from "../Freebie/Freebie";
import Timer from "../header/Timer"; // Import the hidden Timer component

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ✅ Desktop dropdown states (click-based)
  const [isDomainsOpen, setIsDomainsOpen] = useState(false);
  const [isInstitutionsOpen, setIsInstitutionsOpen] = useState(false);
  const [isWiseSessionsOpen, setIsWiseSessionsOpen] = useState(false);

  // ✅ Mobile dropdown states (separate so they don't conflict)
  const [isDomainsOpenMobile, setIsDomainsOpenMobile] = useState(false);
  const [isInstitutionsOpenMobile, setIsInstitutionsOpenMobile] = useState(false);
  const [isWiseSessionsOpenMobile, setIsWiseSessionsOpenMobile] = useState(false);

  const [isFreebieModalOpen, setIsFreebieModalOpen] = useState(false);

  const location = useLocation();
  const currentPath = location.pathname;

  const headerRef = useRef(null);

  const NavLinks = [
    { name: "About Us", href: "/about" },
    { name: "Books", href: "/books" },
    { name: "Contact Us", href: "/contact" },
  ];

  const wiseSessionsLinks = [
    { name: "Bootcamp-Mechanical", href: "/mech/bootcamp" },
    { name: "Mechanical Engineering", href: "/mech/comingbootcamp" },
  ];

  // ✅ Close menus on route change
  useEffect(() => {
    setIsMenuOpen(false);

    setIsDomainsOpen(false);
    setIsInstitutionsOpen(false);
    setIsWiseSessionsOpen(false);

    setIsDomainsOpenMobile(false);
    setIsInstitutionsOpenMobile(false);
    setIsWiseSessionsOpenMobile(false);
  }, [currentPath]);

  // ✅ Close desktop dropdowns when clicking outside
  useEffect(() => {
    const onDocClick = (e) => {
      if (!headerRef.current) return;
      if (!headerRef.current.contains(e.target)) {
        setIsDomainsOpen(false);
        setIsInstitutionsOpen(false);
        setIsWiseSessionsOpen(false);
      }
    };

    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("touchstart", onDocClick, { passive: true });

    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("touchstart", onDocClick);
    };
  }, []);

  const closeAllDesktopDropdowns = () => {
    setIsDomainsOpen(false);
    setIsInstitutionsOpen(false);
    setIsWiseSessionsOpen(false);
  };

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  // ✅ Desktop toggles (click)
  const toggleDomains = () => {
    setIsDomainsOpen((v) => !v);
    setIsInstitutionsOpen(false);
    setIsWiseSessionsOpen(false);
  };
  const toggleInstitutions = () => {
    setIsInstitutionsOpen((v) => !v);
    setIsDomainsOpen(false);
    setIsWiseSessionsOpen(false);
  };
  const toggleWiseSessions = () => {
    setIsWiseSessionsOpen((v) => !v);
    setIsDomainsOpen(false);
    setIsInstitutionsOpen(false);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsDomainsOpenMobile(false);
    setIsInstitutionsOpenMobile(false);
    setIsWiseSessionsOpenMobile(false);
  };

  return (
    <>
      <FlashBanner />
      
      {/* Hidden Timer Component - Automatically runs in background */}
      <Timer />

      <header
        ref={headerRef}
        className="bg-white border-b border-gray-100 sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Reduced height from h-20 to h-16 and removed pt-0/py-5 */}
          <div className="flex justify-between items-center h-16">
            {/* Logo container with vertical centering */}
            <div className="flex-shrink-0 flex items-center h-full">
              <Link to="/" className="flex items-center">
                <img
                  src={logos}
                  alt="Wrench Wise"
                  width={200} /* Reduced from 250 to 200 */
                  height={160}
                  className="transform hover:scale-110 transition-transform duration-300"
                />
              </Link>
            </div>

            {/* Desktop Navigation - removed pt-5 */}
            <nav className="hidden lg:flex items-center gap-5 flex-1 justify-center">
              {/* Domains Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={toggleDomains}
                  aria-expanded={isDomainsOpen}
                  className="bg-gradient-to-r nav-btn from-emerald-600 to-cyan-600 flex px-3 py-1.5 rounded-full items-center text-white hover:from-emerald-700 hover:to-cyan-700 transition-all duration-300 font-medium text-sm"
                >
                  Domains
                  <ChevronDown
                    className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                      isDomainsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isDomainsOpen && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-100 rounded-lg shadow-xl z-50">
                    <Link
                      to="/domains/cse"
                      onClick={closeAllDesktopDropdowns}
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors rounded-t-lg"
                    >
                      Computer Science & Engineering
                    </Link>
                    <div className="block px-4 py-3 text-sm text-gray-400 cursor-not-allowed rounded-b-lg">
                      Mechanical Engineering{" "}
                      <span className="ml-2 bg-green-400 text-white px-2 py-0.5 rounded-full text-[11px]">
                        coming soon
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Institution Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={toggleInstitutions}
                  aria-expanded={isInstitutionsOpen}
                  className="flex nav-btn px-3 py-1.5 rounded-full items-center transition-all duration-300 font-medium text-sm group"
                >
                  For All Institutions
                  <ChevronDown
                    className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                      isInstitutionsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isInstitutionsOpen && (
                  <div className="absolute navbar top-full left-0 mt-2 w-64 py-3 bg-white border border-gray-100 rounded-lg shadow-xl z-50">
                    <Link
                      to="/institute"
                      onClick={closeAllDesktopDropdowns}
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 transition-colors rounded-lg"
                    >
                      For Institution
                    </Link>
                  </div>
                )}
              </div>

              {/* Wise Sessions Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={toggleWiseSessions}
                  aria-expanded={isWiseSessionsOpen}
                  className="flex nav-btn px-3 py-1.5 rounded-full items-center transition-all duration-300 font-medium text-sm hover:text-emerald-600"
                >
                  Wise Sessions
                  <ChevronDown
                    className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                      isWiseSessionsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isWiseSessionsOpen && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-100 rounded-lg shadow-xl z-50">
                    {wiseSessionsLinks.map((link, index) => (
                      <Link
                        key={index}
                        to={link.href}
                        onClick={closeAllDesktopDropdowns}
                        className={`block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors ${
                          index === 0 ? "rounded-t-lg" : ""
                        } ${
                          index === wiseSessionsLinks.length - 1
                            ? "rounded-b-lg"
                            : ""
                        }`}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Navigation Links */}
              {NavLinks.map((nav, index) => (
                <Link
                  key={index}
                  to={nav.href}
                  className={`text-sm ${
                    currentPath === nav.href
                      ? "g2 font-medium"
                      : "text-gray-700 hover:text-emerald-600 transition-colors font-medium"
                  }`}
                >
                  {nav.name}
                </Link>
              ))}

              <button
                type="button"
                onClick={() => {
                  closeAllDesktopDropdowns();
                  setIsFreebieModalOpen(true);
                }}
                className="g2 border font-bold border-green-600 hover:bg-green-100 px-4 py-1.5 rounded-md text-sm"
              >
                Wise Library
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex-shrink-0">
              <button
                className="p-2 rounded-md hover:bg-gray-100 transition-colors"
                onClick={toggleMenu}
                type="button"
              >
                {isMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden border-t border-gray-100">
              <div className="py-3 space-y-1">
                <Link
                  to="/"
                  className="block py-2.5 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors text-sm"
                  onClick={closeMenu}
                >
                  Home
                </Link>

                {/* Mobile Domains */}
                <div>
                  <button
                    type="button"
                    onClick={() => setIsDomainsOpenMobile((v) => !v)}
                    className="flex items-center justify-between w-full py-2.5 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors text-sm"
                  >
                    <span>Domains</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isDomainsOpenMobile ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isDomainsOpenMobile && (
                    <div className="ml-4 mt-1 space-y-1">
                      <Link
                        to="/domains/cse"
                        className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                        onClick={closeMenu}
                      >
                        Computer Science & Engineering
                      </Link>

                      <div className="block py-2 px-4 text-sm text-gray-400 cursor-not-allowed">
                        Mechanical Engineering{" "}
                        <span className="ml-2 bg-green-400 text-white px-2 py-0.5 rounded-full text-[11px]">
                          coming soon
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile Institutions */}
                <div>
                  <button
                    type="button"
                    onClick={() => setIsInstitutionsOpenMobile((v) => !v)}
                    className="flex items-center navbtn justify-between w-full py-2.5 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors text-sm"
                  >
                    <span>For All Institutions</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isInstitutionsOpenMobile ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isInstitutionsOpenMobile && (
                    <div className="ml-4 mt-1 navbar space-y-1">
                      <Link
                        to="/institute"
                        className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                        onClick={closeMenu}
                      >
                        For Institution
                      </Link>
                    </div>
                  )}
                </div>

                {/* Mobile Wise Sessions */}
                <div>
                  <button
                    type="button"
                    onClick={() => setIsWiseSessionsOpenMobile((v) => !v)}
                    className="flex items-center justify-between w-full py-2.5 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors text-sm"
                  >
                    <span>Wise Sessions</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isWiseSessionsOpenMobile ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isWiseSessionsOpenMobile && (
                    <div className="ml-4 mt-1 space-y-1">
                      {wiseSessionsLinks.map((link, index) => (
                        <Link
                          key={index}
                          to={link.href}
                          className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-colors"
                          onClick={closeMenu}
                        >
                          {link.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mobile Nav Links */}
                {NavLinks.map((nav, index) => (
                  <Link
                    key={index}
                    to={nav.href}
                    className="block capitalize py-2.5 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors text-sm"
                    onClick={closeMenu}
                  >
                    {nav.name}
                  </Link>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    setIsFreebieModalOpen(true);
                    closeMenu();
                  }}
                  className="g2 w-full text-left py-2.5 px-4 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors text-sm border-t border-gray-100 mt-2"
                >
                  Wise Library
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <FreebieModal
        isOpen={isFreebieModalOpen}
        onClose={() => setIsFreebieModalOpen(false)}
      />
    </>
  );
}