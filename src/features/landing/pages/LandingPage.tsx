import { Link } from "react-router-dom";
import hero1 from "@/assets/hero1.jpg";
import FeaturesSection from "../components/FeaturesSection";
import BenefitsSection from "../components/BenefitsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import { featuresData, benefitsData, testimonialsData } from "../data";
import "@/shared/styles/landing.css";
import { useRef } from "react";


const LandingPage = ({ theme }: { theme: string }) => {

    const featuresRef = useRef<HTMLDivElement | null>(null);

    const scrollToFeatures = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        featuresRef.current?.scrollIntoView({ behavior: "smooth" });
    };

  return (
    <div className={`lp-container ${theme}`}>
      <section className="lp-hero">
        <div className="lp-hero-content">
          <h1>Your Ultimate Task Manager</h1>
          <p>Boost your productivity and stay organized with our intuitive task management tools.</p>

          <div className="lp-cta-buttons">
            <Link to="/register" className="lp-btn lp-btn-primary">
              Get Started
            </Link>
<a
  href="#features"
  className="lp-btn lp-btn-secondary"
  onClick={scrollToFeatures}
>
  Learn More
</a>

          </div>
        </div>

        <div className="lp-hero-image">
          <img
            src={hero1}
            alt="Task Manager"
            style={{ filter: theme === "dark" ? "invert(1) grayscale(100%)" : "none" }}
          />
        </div>
      </section>

      <FeaturesSection
  features={featuresData}
  theme={theme}
  featuresRef={featuresRef}
/>
      <BenefitsSection benefits={benefitsData} />
      <TestimonialsSection testimonials={testimonialsData} />

      <section className="lp-cta">
        <h2>Ready to boost your productivity?</h2>
        <Link to="/register" className="lp-btn-secondary lp-btn">
          Sign Up Now
        </Link>
      </section>
    </div>
  );
};

export default LandingPage;
