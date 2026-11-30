import React from 'react';
import { ArrowUp, Globe, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-400 font-light border-t border-stone-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-stone-850">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <span className="font-serif text-3xl font-normal tracking-widest text-[#faf8f5] uppercase block mb-3">
              AURA ATELIER
            </span>
            <p className="text-sm leading-relaxed text-stone-400 max-w-sm mb-6">
              A contemporary fashion atelier creating timeless silhouettes, fluid drapes, and artisanal textures designed for modern expressions of elegance.
            </p>
            <div className="flex items-center space-x-3 text-stone-400">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-stone-900 hover:bg-[#c8553d] hover:text-white flex items-center justify-center transition-colors"
                aria-label="Atelier Worldwide"
              >
                <Globe size={17} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-stone-900 hover:bg-[#c8553d] hover:text-white flex items-center justify-center transition-colors"
                aria-label="VIP Salon"
              >
                <Sparkles size={17} />
              </a>
            </div>
          </div>

          {/* Column 1: Collections */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-stone-200 font-semibold mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#new-arrivals" className="hover:text-white transition-colors">Women's Silhouette</a></li>
              <li><a href="#new-arrivals" className="hover:text-white transition-colors">Menswear Capsule</a></li>
              <li><a href="#new-arrivals" className="hover:text-white transition-colors">Contemporary Streetwear</a></li>
              <li><a href="#new-arrivals" className="hover:text-white transition-colors">Artisanal Heritage Silk</a></li>
              <li><a href="#new-arrivals" className="hover:text-white transition-colors">Winter Cashmere & Down</a></li>
            </ul>
          </div>

          {/* Column 2: Client Care */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-stone-200 font-semibold mb-4">
              Client Care
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Complimentary Shipping</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns &amp; Exchanges</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Atelier Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Care &amp; Restoration</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Concierge</a></li>
            </ul>
          </div>

          {/* Column 3: The Atelier */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-stone-200 font-semibold mb-4">
              The Atelier
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Our Philosophy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Responsible Sourcing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Artisan Collaborations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press &amp; Editorials</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Salons &amp; Showrooms</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar & Mandatory Attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2026 AURA ATELIER. Portfolio &amp; Demo Fashion Storefront.</p>

          <div className="flex flex-wrap items-center gap-3">
            <span>
              Photos provided by{' '}
              <a
                href="https://unsplash.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white text-stone-400"
              >
                Unsplash
              </a>{' '}
              &amp;{' '}
              <a
                href="https://www.pexels.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white text-stone-400"
              >
                Pexels
              </a>
            </span>
            <span className="hidden sm:inline">•</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-stone-400 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
