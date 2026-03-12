import { Testimonials } from "./testimonials/testimonials";
import CTA1 from "./UpdateHomeMarketing/CTA1";
import CTA2 from "./UpdateHomeMarketing/CTA2";
import CTA3 from "./UpdateHomeMarketing/CTA3";
import Experts from "./UpdateHomeMarketing/Expert";
import ExploreOurPrograms from "./UpdateHomeMarketing/ExploreOurPrograms";
import HeroSection from "./UpdateHomeMarketing/Hero";
import HowWrenchwise from "./UpdateHomeMarketing/HowWrenchWise";
import WhyWrenchWise from "./UpdateHomeMarketing/WhyWrenchWise";

export default function UpdatedHome(){
    return(
        <>
        <HeroSection/>
        <ExploreOurPrograms/>
        <CTA1/>
        <HowWrenchwise/>
        <WhyWrenchWise/>
        <CTA2/>
        <Experts/>
        <Testimonials/>
        <CTA3/>
        </>
    )
}