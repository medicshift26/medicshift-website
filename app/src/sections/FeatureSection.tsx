import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FeatureSectionProps {
  label: string;
  headline: string;
  body: string;
  cta: string;
  image: string;
  imageAlt: string;
  layout: 'left' | 'right';
  zIndex: number;
  id?: string;
}

export default function FeatureSection({
  label,
  headline,
  body,
  cta,
  image,
  imageAlt,
  layout,
  zIndex,
  id,
}: FeatureSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const textPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const imageCard = imageCardRef.current;
    const textPanel = textPanelRef.current;

    if (!section || !imageCard || !textPanel) return;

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

      const imageFromX = layout === 'left' ? '-60vw' : '60vw';
      const textFromX = layout === 'left' ? '40vw' : '-40vw';
      const imageExitX = layout === 'left' ? '-18vw' : '14vw';
      const textExitX = layout === 'left' ? '10vw' : '-12vw';

      // ENTRANCE (0-30%)
      scrollTl
        .fromTo(
          imageCard,
          { x: imageFromX, opacity: 0, scale: 0.96 },
          { x: 0, opacity: 1, scale: 1, ease: 'none' },
          0
        )
        .fromTo(
          textPanel,
          { x: textFromX, opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.05
        );

      // SETTLE (30-70%): Hold positions

      // EXIT (70-100%)
      scrollTl
        .fromTo(
          imageCard,
          { x: 0, opacity: 1 },
          { x: imageExitX, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          textPanel,
          { x: 0, opacity: 1 },
          { x: textExitX, opacity: 0, ease: 'power2.in' },
          0.72
        );
    }, section);

    return () => ctx.revert();
  }, [layout]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative w-full h-screen overflow-hidden ${
        layout === 'left' ? 'bg-secondary-soft' : 'bg-primary-soft'
      }`}
      style={{ zIndex }}
    >
      <div className="absolute inset-0 flex items-center">
        {/* Image Card */}
        <div
          ref={imageCardRef}
          className={`absolute ${
            layout === 'left'
              ? 'left-[6vw] top-[16vh]'
              : 'right-[6vw] top-[16vh]'
          } w-[54vw] lg:w-[48vw] h-[68vh] rounded-[28px] overflow-hidden shadow-card`}
        >
          <img
            src={image}
            alt={imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text Panel */}
        <div
          ref={textPanelRef}
          className={`absolute ${
            layout === 'left'
              ? 'left-[64vw] top-[22vh]'
              : 'left-[7vw] top-[22vh]'
          } max-w-[30vw] lg:max-w-[34vw]`}
        >
          <span className="text-label text-sage block mb-4">{label}</span>
          <h2
            className="font-heading font-bold text-forest leading-[1.0] tracking-[-0.01em]"
            style={{ fontSize: 'clamp(28px, 3vw, 44px)' }}
          >
            {headline}
          </h2>
          <p className="mt-6 text-sage text-base lg:text-lg leading-relaxed">
            {body}
          </p>
          <button className="mt-8 flex items-center gap-2 text-sage-dark font-medium text-sm hover:text-forest transition-colors group">
            {cta}
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
