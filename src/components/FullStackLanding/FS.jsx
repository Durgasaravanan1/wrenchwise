import Card from "./Cards";
import Career from "./Career";
import Developer from "./Developer";
import Eligibility from "./Eligibility";
import FullstackHero from "./FullStackHero";
import Learnings from "./Learning";
import Outcomes from "./Outcomes";
import Projects from "./Projects";
import RealTimeSystems from "./RealTime";
import ReasonCards from "./ReasonFS";
import Review from "./Review";
import Hiring from "./scrollbars";
import TrainerCard from "./TrainerCard";
import FSwhy from "./WhyFs";

export default function FS(){
    return(
        <>
        <FullstackHero/>
        <FSwhy/>
        <Learnings/>
        <RealTimeSystems/>
        <Projects/>
        <ReasonCards/>
        <Outcomes/>
        <Eligibility/>
        <Career/>
        <TrainerCard/>
        <Developer/>
        <Review/>
        <Hiring/>
        <Card/>
        </>
    )
}