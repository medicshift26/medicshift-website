import { useEffect, useRef } from 'react';
import { ShieldCheck } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function GDPRBadge() {
  const sectionRef = useRef<HTMLElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const circle = circleRef.current;
    const icon = iconRef.current;
    const headline = headlineRef.current;
    const subline = sublineRef.current;

    if (!section || !circle || !icon || !headline || !subline) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.5,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl
        .fromTo(
          circle,
          { scale: 0.25, opacity: 0 },
          { scale: 1, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          icon,
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, ease: 'none' },
          0.05
        )
        .fromTo(
          headline,
          { y: '6vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        )
        .fromTo(
          subline,
          { y: '6vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.15
        );

      // SETTLE (30-70%): Hold positions

      // EXIT (70-100%)
      scrollTl
        .fromTo(
          circle,
          { scale: 1, opacity: 1 },
          { scale: 0.85, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          icon,
          { y: 0, opacity: 1 },
          { y: '-6vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          headline,
          { y: 0, opacity: 1 },
          { y: '6vh', opacity: 0, ease: 'power2.in' },
          0.72
        )
        .fromTo(
          subline,
          { y: 0, opacity: 1 },
          { y: '6vh', opacity: 0, ease: 'power2.in' },
          0.74
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden z-20 bg-primary-soft"
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* Green Circle Badge */}
        <div
          ref={circleRef}
          className="relative flex items-center justify-center"
          style={{
            width: 'min(36vw, 420px)',
            height: 'min(36vw, 420px)',
            borderRadius: '50%',
            backgroundColor: 'rgba(61, 107, 86, 0.1)',
            border: '1px solid rgba(61, 107, 86, 0.22)',
          }}
        >
          {/* Shield Icon */}
          <div ref={iconRef}>
            <ShieldCheck
              size={88}
              strokeWidth={1.5}
              className="text-sage-dark"
            />
          </div>
        </div>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="mt-10 lg:mt-14 font-heading font-bold text-forest text-3xl lg:text-5xl tracking-[-0.01em]"
        >
          100% GDPR Compliant
        </h2>

        {/* Subline */}
        <p
          ref={sublineRef}
          className="mt-4 text-sage text-base lg:text-lg"
        >
          Secure by design. Built for UK healthcare.
        </p>
      </div>
    </section>
  );
}
