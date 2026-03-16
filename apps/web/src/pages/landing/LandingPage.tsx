import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { DashboardPreviewSection } from './components/DashboardPreviewSection';
import { BotPreviewSection } from './components/BotPreviewSection';
import { PricingSection } from './components/PricingSection';
import { Footer } from './components/Footer';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <DashboardPreviewSection />
      <BotPreviewSection />
      <PricingSection />
      <Footer />
    </div>
  );
}
