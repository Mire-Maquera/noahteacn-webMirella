import Navbar from "./components/Navbar";
import HeroSection from "./sections/HeroSection";
import TechSlider from "./sections/TechSlider";
import ProblemSection from "./sections/ProblemSection";
import ServicesSection from "./sections/ServicesSection";
import PortfolioSection from "./sections/PortfolioSection";
import BenefitsSection from "./sections/BenefitsSection";
import ReviewsSection from "./sections/ReviewsSection";
import ContactSection from "./sections/ContactSection";

function App() {

  return (

    <div>

      <Navbar />

      <main className="layout">

        <HeroSection />

      </main>

      <TechSlider />

      <main className="layout">

        <ProblemSection />

        <ServicesSection />

        <BenefitsSection />

        <PortfolioSection />

        <ReviewsSection />

         <ContactSection />

        

      </main>

    </div>

  );
}

export default App;