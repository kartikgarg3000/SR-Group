'use client';

import { useRef } from 'react';
import { useScroll, useTransform } from 'framer-motion';
import BusinessCarousel from '@/components/BusinessCarousel';
import AboutSection from '@/components/AboutSection';
import FounderSection from '@/components/FounderSection';
import JourneyTimeline from '@/components/JourneyTimeline';
import PhilosophySection from '@/components/PhilosophySection';
import VerticalsSection from '@/components/VerticalsSection';
import StatsSection from '@/components/StatsSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  const statsRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: statsRef,
    offset: ['start end', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <div className="min-h-screen overflow-x-hidden bg-paper text-ink">
      <BusinessCarousel />

      <div className="relative z-10">
        <AboutSection />

        <div className="container-site">
          <FounderSection />
          <JourneyTimeline />
          <PhilosophySection />
          <VerticalsSection />
        </div>

        <StatsSection statsRef={statsRef} backgroundY={backgroundY} />
        <ContactSection />
      </div>
    </div>
  );
}
