import React from 'react';
import Hero from '../components/home/Hero';
import StatsBar from '../components/home/StatsBar';
import UpcomingEvents from '../components/home/UpcomingEvents';
import ContactSection from '../components/home/ContactSection';
import SponsorsSection from '../components/home/SponsorsSection';

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <UpcomingEvents />
      <ContactSection />
      <SponsorsSection />
    </>
  );
}