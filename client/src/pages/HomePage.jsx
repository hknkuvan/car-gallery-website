import { useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturedCars from '../components/home/FeaturedCars';
import WhyChooseUs from '../components/home/WhyChooseUs';
import StatsCounter from '../components/home/StatsCounter';
import CallToAction from '../components/home/CallToAction';

const HomePage = () => {
  useEffect(() => {
    document.title = 'Auto Gallery — Güvenilir Araç Alım & Satım';
  }, []);

  return (
    <main>
      <HeroSection />
      <FeaturedCars />
      <WhyChooseUs />
      <StatsCounter />
      <CallToAction />
    </main>
  );
};

export default HomePage;
