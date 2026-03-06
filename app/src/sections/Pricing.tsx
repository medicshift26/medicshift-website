import { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: 'Essential',
    price: '£500',
    monthly: '£75/mo',
    description: 'Perfect for solo practitioners starting their private journey.',
    features: [
      'Professional 5-page website',
      'Mobile-responsive design',
      'Basic SEO setup',
      'Contact form & enquiry handling',
      'Google Business Profile setup',
      'Monthly performance report',
      'Email support',
    ],
    popular: false,
  },
  {
    name: 'Growth',
    price: '£750',
    monthly: '£150/mo',
    description: 'For established practices ready to scale their patient base.',
    features: [
      'Everything in Essential, plus:',
      'Online booking system',
      'Patient reminder automation',
      'Blog & content marketing',
      'Social media management',
      'Local SEO optimization',
      'Monthly strategy call',
      'Priority support',
    ],
    popular: true,
  },
  {
    name: 'Premier',
    price: '£1,500',
    monthly: '£300/mo',
    description: 'Complete digital partnership for multi-clinician practices.',
    features: [
      'Everything in Growth, plus:',
      'Custom website features',
      'Patient portal & accounts',
      'Advanced analytics dashboard',
      'Reputation management',
      'Referral program setup',
      'Dedicated account manager',
      'Quarterly business reviews',
    ],
    popular: false,
  },
];

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current;

    if (!section || !header || !cards) return;

    const cardElements = cards.querySelectorAll('.pricing-card');

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        header,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      gsap.fromTo(
        cardElements,
        { y: 50, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cards,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative w-full py-20 lg:py-28 bg-primary-soft z-[90]"
    >
      <div className="px-6 lg:px-[7vw]">
        {/* Header */}
        <div ref={headerRef} className="mb-12 lg:mb-16">
          <span className="text-label text-sage block mb-4">
            PARTNERSHIP PACKAGE
          </span>
          <h2
            className="font-heading font-bold text-forest leading-[1.0] tracking-[-0.01em] max-w-lg"
            style={{ fontSize: 'clamp(32px, 3.6vw, 52px)' }}
          >
            Choose your level of support
          </h2>
          <p className="mt-4 text-sage text-base lg:text-lg max-w-md">
            No hidden fees. Cancel anytime. All plans include GDPR-ready
            infrastructure.
          </p>
        </div>

        {/* Pricing Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card card-glass rounded-[26px] p-6 lg:p-8 flex flex-col hover:-translate-y-1.5 transition-transform ${
                plan.popular ? 'ring-2 ring-sage-dark' : ''
              }`}
            >
              {plan.popular && (
                <span className="inline-block self-start bg-sage text-white text-xs font-medium px-3 py-1 rounded-full mb-4">
                  Most Popular
                </span>
              )}

              <h3 className="font-heading font-bold text-forest text-xl">
                {plan.name}
              </h3>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-heading font-bold text-forest text-3xl lg:text-4xl">
                  {plan.price}
                </span>
                <span className="text-sage text-sm">then {plan.monthly}</span>
              </div>

              <p className="mt-3 text-sage text-sm leading-relaxed">
                {plan.description}
              </p>

              <ul className="mt-6 space-y-3 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-sage-light flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} className="text-sage-dark" />
                    </div>
                    <span className="text-forest text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className={`mt-8 w-full py-3.5 rounded-full text-sm font-medium transition-all hover:-translate-y-0.5 ${
                  plan.popular
                    ? 'bg-sage text-white hover:bg-sage-dark hover:shadow-card'
                    : 'bg-forest/5 text-forest hover:bg-forest/10'
                }`}
              >
                Get started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
