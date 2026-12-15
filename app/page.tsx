import Banner from "@/components/banner";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Banner directly below the navbar */}
      <Banner />

      {/* Letter carousel
      <div className="mt-6 mb-10">
        <LetterCarousel />
      </div> */}

      {/* Rest of homepage */}
      <div className="bg-white relative z-20">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}