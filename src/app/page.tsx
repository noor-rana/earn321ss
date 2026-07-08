import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/landing/HeroSection';
import StatsSection from '@/components/landing/StatsSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import PlansSection from '@/components/landing/PlansSection';
import HowItWorks from '@/components/landing/HowItWorks';
import LiveEarnings from '@/components/landing/LiveEarnings';
import Testimonials from '@/components/landing/Testimonials';
import FAQSection from '@/components/landing/FAQSection';

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <PlansSection />
      <HowItWorks />
      <LiveEarnings />
      <Testimonials />
      <FAQSection />
      <Footer />
    </>
  );
}
