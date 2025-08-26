// src/app/page.tsx or src/pages/index.tsx
"use client";

import './globals.css';
import Hero from '@/components/home/Hero';
import Services from '@/components/home/services';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import SolarTypes from '@/components/home/SolarTypes';
import WhySolar from '@/components/home/WhySolar';
import WhatWeDo from '@/components/home/WhatWeDo';
import CTASection from '@/components/home/CTASection';
export default function Home() {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <Hero />
      <WhySolar/>
      {/* Services Section */}
      <Services />
      {/* Solar types Section  */}
      <SolarTypes/>
      {/*Why Choose Us Section */}
      <WhyChooseUs/>
      <WhatWeDo/>
      <CTASection/>
    </main>
  );
}
