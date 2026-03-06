import { Mail } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-forest text-white/80 py-12 lg:py-16 z-[110]">
      <div className="px-6 lg:px-[7vw]">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
          {/* Logo & Tagline */}
          <div>
            <a
              href="#"
              className="font-heading font-bold text-2xl text-white tracking-tight"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Medicshift
            </a>
            <p className="mt-3 text-white/60 text-sm max-w-xs">
              Healthcare digital services for private practices. Calm, compliant,
              and built to grow with you.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap gap-10 lg:gap-16">
            <div>
              <h4 className="font-heading font-semibold text-white text-sm mb-4">
                Services
              </h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => scrollToSection('services')}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    Practice Websites
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('services')}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    Booking Management
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('services')}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    Patient Acquisition
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold text-white text-sm mb-4">
                Company
              </h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => scrollToSection('pricing')}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    Pricing
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold text-white text-sm mb-4">
                Contact
              </h4>
              <a
                href="mailto:contact@medicshift.co.uk"
                className="flex items-center gap-2 text-white/60 text-sm hover:text-white transition-colors"
              >
                <Mail size={16} />
                contact@medicshift.co.uk
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Medicshift. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-white/40 text-xs">
              100% GDPR Compliant
            </span>
            <span className="text-white/40 text-xs">
              Built for UK Healthcare
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
