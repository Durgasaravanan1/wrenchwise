import React from "react";
import WebinarsHero from "./ui/webHero";
import WebinarSidebar from "./ui/webSideBar";
import WebinarsUpcoming from "./ui/upcomingWeb";
import PartnerWithUs from "./ui/webPartner";
import FAQ from "./ui/FAQ";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import StayUpdatedCard from "./ui/WebUpdate";
// import WebinarCards from "./ui/webcard";
import WhyThisBootcamp from "./ui/WhyBootcamp";
import BootcampCards from "./ui/BootcampCards";
import BootcampFormat from "./ui/BootcampFormat";
import Agenda from "./ui/BootcampAgenda";
import Whatwill from "./ui/Whatwillable";
import WhoShouldJoin from "./ui/Whoshouldjoin";
import ToolsWeUse from "./ui/Tools";
import Trainer from "./ui/Trainer";
import Internship from "./ui/Internship";
import Pricing from "./ui/Pricingbootcamp";
import { FloatingCTA } from "./ui/Floatingcta";
import NewAttend from "./ui/AttendCards";
import Reviews from "./ui/Reviews";
export default function Webinar(){
    return(
       <>
         <ToastContainer position="top-center" />
         <WebinarsHero/>
         <WhyThisBootcamp/>
         <BootcampCards/>
         <BootcampFormat/>
         <WebinarsUpcoming/>
         {/* <Agenda/> */}

         {/* <WebinarCards/> */}
         <Whatwill/>
         <WebinarSidebar/>
         <ToolsWeUse/>
         <WhoShouldJoin/>
        {/* <Internship/> */}
         
         <NewAttend/>
         <Trainer/>
         <Pricing/>
         <Reviews/>
        
         {/* <StayUpdatedCard/> */}
          <FAQ/>
         {/* <PartnerWithUs/> */}
         <FloatingCTA/>
       </>
    )
}