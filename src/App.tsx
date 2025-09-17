import { Navbar } from "./common";
import { HeroSection, OurClients, Stories } from "./components";
import { ExploreCourses } from "./components/ExploreCourses";
import { FAQPage } from "./pages";
import { AboutUsPage } from "./pages/AboutusPage";
import { Career } from "./pages/CareerPage";

export const App = () => {
  return (
    <>
    <Navbar />
    {/* <FAQPage /> */}
    {/* <OurClients/> */}
    {/* <HeroSection/> */}
    {/* <Stories /> */}
   
    <br/>
    <Career />
    <br/>
     <ExploreCourses />
    {/* <AboutUsPage /> */}
    </>
    
  );
};
