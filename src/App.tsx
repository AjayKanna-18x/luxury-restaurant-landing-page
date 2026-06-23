import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import StorySection from './components/StorySection';
import ChefSection from './components/ChefSection';
import MenuSection from './components/MenuSection';
import DiningJourney from './components/DiningJourney';
import WhyGuestsReturn from './components/WhyGuestsReturn';
import TestimonialsSection from './components/TestimonialsSection';
import GallerySection from './components/GallerySection';
import AmbientQuote from './components/AmbientQuote';
import PrivateEvents from './components/PrivateEvents';
import ReservationSection from './components/ReservationSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    // Restore scroll
    document.body.style.overflow = '';
  };

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    }
  }, [isLoading]);

  return (
    <>
      {/* Custom cursor — desktop only */}
      {!isMobile && <CustomCursor />}

      {/* Loading screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen
            isLoading={isLoading}
            onComplete={handleLoadingComplete}
          />
        )}
      </AnimatePresence>

      {/* Main content */}
      <div
        className="relative"
        style={{
          opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.5s ease',
        }}
      >
        <Navbar />

        <main>
          <HeroSection />
          <StatsSection />
          <StorySection />
          <ChefSection />
          <MenuSection />
          <DiningJourney />
          <WhyGuestsReturn />
          <TestimonialsSection />
          <AmbientQuote />
          <GallerySection />
          <PrivateEvents />
          <ReservationSection />
          <LocationSection />
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </>
  );
};

export default App;
