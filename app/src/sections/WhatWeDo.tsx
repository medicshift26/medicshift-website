import { useEffect, useRef } from 'react';
import { Globe, Calendar, Users, TrendingUp, Lock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Globe,
    title: 'Practice Websites',
    description: 'Clean, credible, fast.',
  },
  {
    icon: Calendar,
    title: 'Booking Management',
    description: 'Fewer no-shows, calmer days.',
  },
  {
    icon: Users,
    title: 'Patient Acquisition',
    description: 'Ethical marketing that fills your diary.',
  },
  {
    icon: TrendingUp,
    title: 'Growth Strategy',
    description: 'Data-led decisions, human pacing.',
  },
  {
    icon: Lock,
    title: 'Compliance & Security',
    description: 'GDPR, encryption, peace of mind.',
  },
];

export default function WhatWeDo() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const label = labelRef.current;
    const headline = headlineRef.current;
    const body = bodyRef.current;
    const cardsContainer = cardsContainerRef.current;

    if (!section || !label || !headline || !body || !cardsContainer) return;

    const cards = cardsContainer.querySelectorAll('.service-card');

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.5,
        },
      });

      // ENTRANCE (0-30%): Left text from left, cards from right
      scrollTl
        .fromTo(
          [label, headline, body],
          { x: '-40vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0
        )
        .fromTo(
          cards,
          { x: '60vw', y: '10vh', rotation: 6, opacity: 0 },
          {
            x: 0,
            y: (i) => i * 10,
            rotation: 0,
            opacity: 1,
            stagger: 0.04,
            ease: 'none',
          },
          0
        );

      // SETTLE (30-70%): Hold positions

      // EXIT (70-100%)
      scrollTl
        .fromTo(
          [label, headline, body],
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          cards,
          { x: 0, opacity: 1 },
          { x: '18vw', opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full h-screen overflow-hidden z-30 bg-primary-soft"
    >
      <div className="absolute inset-0 flex items-center">
        {/* Left Content */}
        <div className="w-full lg:w-[45%] px-6 lg:px-[7vw] lg:pr-0">
          <span
            ref={labelRef}
            className="text-label text-sage block mb-4"
          >
            WHAT WE DO
          </span>
          <h2
            ref={headlineRef}
            className="font-heading font-bold text-forest leading-[1.0] tracking-[-0.01em]"
            style={{ fontSize: 'clamp(32px, 3.6vw, 52px)' }}
          >
            We handle the digital. You focus on the care.
          </h2>
          <p
            ref={bodyRef}
            className="mt-6 lg:mt-8 text-sage text-base lg:text-lg leading-relaxed max-w-md"
          >
            A calm, end-to-end system for private practice: brand, website,
            bookings, marketing, and compliance—managed in one place.
          </p>
        </div>

        {/* Right Cards */}
        <div
          ref={cardsContainerRef}
          className="hidden lg:block absolute right-[7vw] top-[14vh] w-[42vw] h-[72vh]"
        >
          {services.map((service, index) => (
            <div
              key={service.title}
              className="service-card absolute card-glass rounded-3xl p-6 flex items-center gap-5 shadow-card hover:-translate-y-1 transition-transform cursor-pointer"
              style={{
                width: '38vw',
                height: '14vh',
                top: `${index * 11}vh`,
                left: `${index * 1.2}vw`,
                zIndex: services.length - index,
              }}
            >
              <div className="w-12 h-12 rounded-2xl bg-sage-light flex items-center justify-center flex-shrink-0">
                <service.icon size={24} className="text-sage-dark" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-forest text-lg">
                  {service.title}
                </h3>
                <p className="text-sage text-sm mt-0.5">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden absolute bottom-8 left-6 right-6">
          <div className="flex gap-3 overflow-x-auto pb-2 snap-x">
            {services.map((service) => (
              <div
                key={service.title}
                className="service-card flex-shrink-0 card-glass rounded-2xl p-4 flex items-center gap-3 shadow-card snap-start"
                style={{ width: '280px' }}
              >
                <div className="w-10 h-10 rounded-xl bg-sage-light flex items-center justify-center flex-shrink-0">
                  <service.icon size={20} className="text-sage-dark" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-forest text-sm">
                    {service.title}
                  </h3>
                  <p className="text-sage text-xs mt-0.5">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
