import { useState, useEffect } from 'react';
import ParticleBackground from '@/components/ParticleBackground';
import SplashScreen from '@/components/SplashScreen';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import StatsSection from '@/components/StatsSection';
import FeaturesSection from '@/components/FeaturesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import TrustedBySection from '@/components/TrustedBySection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [contentReady, setContentReady] = useState(false);

  useEffect(() => {
    // Check if splash was already shown in this session
    const splashShown = sessionStorage.getItem('splashShown');
    if (splashShown) {
      setShowSplash(false);
      setContentReady(true);
    }
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    setContentReady(true);
    sessionStorage.setItem('splashShown', 'true');
  };

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Splash screen */}
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      {/* Background particles */}
      <ParticleBackground />

      {/* Main content */}
      {contentReady && (
        <>
          <Navbar />
          <main>
            <HeroSection />
            <StatsSection />
            <FeaturesSection />
            <TestimonialsSection />
            <TrustedBySection />
            <CTASection />
          </main>
          <Footer />
          <ChatWidget />
        </>
      )}
    </div>
  );
};

export default Index;
