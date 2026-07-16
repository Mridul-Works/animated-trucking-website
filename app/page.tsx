import Hero from "./src/component/Hero";
import HeroContent from "./src/component/HeroContent";
import HeroSequence from "./src/component/HeroSequence";
import TrustedBrands from "./src/component/TrustedBrands";
import IntelligentYard from "./src/component/IntelligentYard";
import ExpandingGrid from "./src/component/ExpandingGrid";
import YardOperatingSystem from "./src/component/YardOperatingSystem";
import ContactSection from "./src/component/ContactSection";
import Navbar from "./src/component/Navbar";
import YardCTASection from "./src/component/Yardctasection";
import SiteFooter from "./src/component/SiteFooter";

export default function Home() {
  return (
   <div className="relative ">

    <Navbar />
   
    <div className="vidWrapper relative " >
        <HeroSequence />
    
    <HeroContent />
    </div>

     {/* <Hero /> */}
<div className="restbody">
     <TrustedBrands />
     <IntelligentYard />
     {/* <ExpandingGrid /> */}
     <YardOperatingSystem />
     <ContactSection />
     <YardCTASection />
     <SiteFooter />
</div>


   </div>
  );
}
