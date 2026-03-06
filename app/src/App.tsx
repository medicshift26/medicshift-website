import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import GDPRBadge from './sections/GDPRBadge';
import WhatWeDo from './sections/WhatWeDo';
import FeatureSection from './sections/FeatureSection';
import Pricing from './sections/Pricing';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

import './App.css';

gsap.registerPlugin(ScrollTrigger);

const featureSections = [
  {
    label: 'PRACTICE WEBSITES',
    headline: 'Beautiful, professional websites that build trust before patients walk through your door.',
    body: 'Mobile-first, accessible, fast. Designed to feel calm, clear, and credible—just like your practice.',
    cta: 'See website examples',
    image: '/images/websites-laptop.jpg',
    imageAlt: 'Laptop showing healthcare website',
    layout: 'left' as const,
    zIndex: 40,
  },
  {
    label: 'BOOKING MANAGEMENT',
    headline: 'Seamless appointment scheduling that saves time and reduces no-shows.',
    body: 'Online booking, reminders, and calendar sync—so your front desk can breathe.',
    cta: 'Explore booking features',
    image: '/images/booking-reception.jpg',
    imageAlt: 'Clinic reception area',
    layout: 'right' as const,
    zIndex: 50,
  },
  {
    label: 'PATIENT ACQUISITION',
    headline: 'Strategic digital marketing that brings new patients to your practice.',
    body: 'Local SEO, content, and paid campaigns—built for healthcare compliance and long-term trust.',
    cta: 'See acquisition playbooks',
    image: '/images/acquisition-team.jpg',
    imageAlt: 'Team meeting',
    layout: 'left' as const,
    zIndex: 60,
  },
  {
    label: 'GROWTH STRATEGY',
    headline: 'Data-driven insights to help your practice thrive in the private sector.',
    body: 'Monthly reports, patient journey mapping, and practical recommendations—without the jargon.',
    cta: 'Read how we measure growth',
    image: '/images/growth-analytics.jpg',
    imageAlt: 'Analytics dashboard on tablet',
    layout: 'right' as const,
    zIndex: 70,
  },
  {
    label: 'COMPLIANCE & SECURITY',
    headline: 'GDPR-compliant systems and secure patient data handling.',
    body: 'Encryption, access controls, audit logs, and clear policies—so you stay protected and professional.',
    cta: 'Request a security checklist',
    image: '/images/compliance-security.jpg',
    imageAlt: 'Secure data center',
    layout: 'left' as const,
    zIndex: 80,
  },
];

function App() {
  useEffect(() => {
    // Wait for all ScrollTriggers to be created
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter((st) => st.vars.pin)
        .sort((a, b) => a.start - b.start);

      const maxScroll = ScrollTrigger.maxScroll(window);

      if (!maxScroll || pinned.length === 0) return;

      // Build pinned ranges and snap targets
      const pinnedRanges = pinned.map((st) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      // Global snap configuration
      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            // Check if within any pinned range (with small buffer)
            const inPinned = pinnedRanges.some(
              (r) => value >= r.start - 0.02 && value <= r.end + 0.02
            );

            if (!inPinned) return value; // Flowing section: free scroll

            // Find nearest pinned center
            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );

            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="relative">
      {/* Noise Overlay */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative">
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: GDPR Badge */}
        <GDPRBadge />

        {/* Section 3: What We Do */}
        <WhatWeDo />

        {/* Sections 4-8: Feature Sections */}
        {featureSections.map((section) => (
          <FeatureSection key={section.label} {...section} />
        ))}

        {/* Section 9: Pricing (Flowing) */}
        <Pricing />

        {/* Section 10: Contact (Flowing) */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
