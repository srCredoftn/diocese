import { HeroSection } from '../components/sections/HeroSection';
import { WelcomeSection } from '../components/WelcomeSection';
import { WelcomeBanner } from '../components/shared/WelcomeBanner';
import { ClosingParagraph } from '../components/shared/ClosingParagraph';
import { BishopsCarousel } from '../components/BishopsCarousel';
import { ServicesSection } from '../components/ServicesSection';
import { EventsCarousel } from '../components/EventsCarousel';
import { MeditationsSection } from '../components/MeditationsSection';
import { ArticlesSection } from '../components/ArticlesSection';
import { DailyWordSection } from '../components/DailyWordSection';
import { RadioMeditationsCarousel } from '../components/RadioMeditationsCarousel';
import { PrayersSection } from '../components/PrayersSection';
import { YouthCarousel } from '../components/YouthCarousel';
import { SaintsSection } from '../components/SaintsSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <WelcomeBanner />
      <WelcomeSection />
      <ClosingParagraph />
      <BishopsCarousel />
      <ServicesSection />
      <DailyWordSection />
      <RadioMeditationsCarousel />
      <EventsCarousel />
      <MeditationsSection />
      <ArticlesSection />
      <PrayersSection />
      <YouthCarousel />
      <SaintsSection />
    </>
  );
}
