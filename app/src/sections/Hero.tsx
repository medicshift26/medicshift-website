import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLParagraphElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const headline = headlineRef.current;
    const subline = sublineRef.current;
    const cta = ctaRef.current;
    const trust = trustRef.current;
    const bg = bgRef.current;

    if (!section || !content || !headline || !subline || !cta || !trust || !bg) return;

    const ctx = gsap.context(() => {
      // Initial load animation
      const loadTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      loadTl
        .fromTo(bg, { opacity: 0 }, { opacity: 1, duration: 0.8 })
        .fromTo(
          headline.querySelectorAll('.line'),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.08 },
          '-=0.4'
        )
        .fromTo(subline, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4')
        .fromTo(cta, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.3')
        .fromTo(trust, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.2');

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.5,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([headline.querySelectorAll('.line'), subline, cta, trust], {
              x: 0,
              opacity: 1,
            });
            gsap.set(bg, { scale: 1, opacity: 1 });
          },
        },
      });

      // ENTRANCE (0-30%): Hold position (already visible from load animation)
      // SETTLE (30-70%): Hold position
      // EXIT (70-100%): Elements exit
      scrollTl
        .fromTo(
          headline.querySelectorAll('.line'),
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          subline,
          { x: 0, opacity: 1 },
          { x: '-10vw', opacity: 0, ease: 'power2.in' },
          0.72
        )
        .fromTo(
          cta,
          { x: 0, opacity: 1 },
          { x: '-10vw', opacity: 0, ease: 'power2.in' },
          0.74
        )
        .fromTo(
          trust,
          { x: 0, opacity: 1 },
          { x: '-10vw', opacity: 0, ease: 'power2.in' },
          0.76
        )
        .fromTo(
          bg,
          { scale: 1, opacity: 1 },
          { scale: 1.06, opacity: 0.5, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden z-10"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0 }}
      >
        <img
          src="/images/hero-consultation.jpg"
          alt="Modern consultation room"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(246,248,250,0.35) 0%, rgba(246,248,250,0.75) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 w-full h-full flex flex-col justify-center px-6 lg:px-[7vw]"
      >
        <h1
          ref={headlineRef}
          className="font-heading font-bold text-forest leading-[0.95] tracking-[-0.02em] max-w-[62vw]"
          style={{ fontSize: 'clamp(40px, 5vw, 72px)', marginTop: '-5vh' }}
        >
          <span className="line block">Healthcare</span>
          <span className="line block">Digital Services</span>
        </h1>

        <p
          ref={sublineRef}
          className="mt-8 lg:mt-10 text-forest/80 max-w-[40vw] text-base lg:text-lg leading-relaxed"
          style={{ opacity: 0 }}
        >
          Websites, bookings, patient acquisition—built for clinicians who want a
          practice that runs calmer.
        </p>

        <div
          ref={ctaRef}
          className="mt-8 lg:mt-10 flex flex-wrap items-center gap-4 lg:gap-6"
          style={{ opacity: 0 }}
        >
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-sage text-white px-6 lg:px-8 py-3.5 rounded-full text-sm font-medium hover:bg-sage-dark transition-all hover:-translate-y-0.5 hover:shadow-card"
          >
            Book a free consultation
          </button>
          <button
            onClick={() => scrollToSection('services')}
            className="flex items-center gap-2 text-forest font-medium text-sm hover:text-sage-dark transition-colors group"
          >
            View services
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>

        <p
          ref={trustRef}
          className="mt-10 lg:mt-14 text-label text-sage"
          style={{ opacity: 0 }}
        >
          Private practice specialists • GDPR-ready
        </p>
      </div>
    </section>
  );
}
