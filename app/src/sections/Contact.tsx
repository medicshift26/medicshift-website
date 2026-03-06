import { useEffect, useRef } from 'react';
import { Mail } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const image = imageRef.current;

    if (!section || !text || !image) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        text,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        image,
        { x: '6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full py-20 lg:py-0 lg:h-screen bg-secondary-soft z-[100]"
    >
      <div className="lg:absolute lg:inset-0 flex flex-col lg:flex-row items-center">
        {/* Text Content */}
        <div
          ref={textRef}
          className="w-full lg:w-1/2 px-6 lg:px-[7vw] py-8 lg:py-0"
        >
          <span className="text-label text-sage block mb-4">
            FREE CONSULTATION
          </span>
          <h2
            className="font-heading font-bold text-forest leading-[1.0] tracking-[-0.01em] max-w-md"
            style={{ fontSize: 'clamp(32px, 3.6vw, 52px)' }}
          >
            Book a free 30-minute consultation to discuss your practice.
          </h2>
          <p className="mt-6 text-sage text-base lg:text-lg leading-relaxed max-w-md">
            We'll review your current setup, suggest quick wins, and map a calm
            path forward.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sage-light flex items-center justify-center">
              <Mail size={20} className="text-sage-dark" />
            </div>
            <a
              href="mailto:contact@medicshift.co.uk"
              className="text-forest font-medium hover:text-sage-dark transition-colors"
            >
              contact@medicshift.co.uk
            </a>
          </div>

          <a
            href="mailto:contact@medicshift.co.uk"
            className="inline-block mt-8 bg-sage text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-sage-dark transition-all hover:-translate-y-0.5 hover:shadow-card"
          >
            Book a call
          </a>
        </div>

        {/* Image */}
        <div
          ref={imageRef}
          className="w-full lg:w-1/2 px-6 lg:px-0 lg:pr-[6vw] mt-10 lg:mt-0"
        >
          <div className="lg:absolute lg:right-[6vw] lg:top-[14vh] w-full lg:w-[44vw] h-[50vh] lg:h-[72vh] rounded-[28px] overflow-hidden shadow-card">
            <img
              src="/images/contact-office.jpg"
              alt="Professional consultation"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
