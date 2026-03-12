import AboutHero from "./aboutHero";
import AboutSection from "./aboutsection";
import AboutVersion from "./aboutversion";
import AboutCards from "./aboutcard";
import { SEO } from "../../components/SEO/SEO";

export default function AboutPage(){
    return(
        <>
        <SEO 
            title="About Us - Wrench Wise | Engineering Education Platform"
            description="Learn about Wrench Wise - Built by Engineers for Engineers. Empowering the next generation with industry-relevant skills, hands-on projects, and expert mentorship."
            url="https://wrench-wise.com/about"
            keywords="about wrench wise, engineering education, EdTech platform, career training, industry mentorship"
        />
        <AboutHero/>
        <AboutSection/>
        <AboutVersion/>
        <AboutCards/>
        </>
    )
}