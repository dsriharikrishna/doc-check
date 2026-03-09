'use client';

import React, { useEffect } from 'react';
import { Hero } from '@/components/sections/Hero';
import { Brands } from '@/components/sections/Brands';
import { About } from '@/components/sections/About';
import { PlatformOverview } from '@/components/sections/PlatformOverview';
import { Modules } from '@/components/sections/Modules';
import { PatientPortal } from '@/components/sections/PatientPortal';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Benefits } from '@/components/sections/Benefits';
import { CTA } from '@/components/sections/CTA';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  useEffect(() => {
    const handleScroll = () => {
      const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / scrollTotal) * 100;
      const progressBar = document.getElementById('scroll-progress');
      if (progressBar) progressBar.style.width = `${progress}%`;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col">
      <Hero />
      <Brands />
      <PlatformOverview />
      <Modules />
      <About />
      <PatientPortal />
      <WhyChooseUs />
      <Benefits />
      <CTA />
      <Contact />
    </div>
  );
}
