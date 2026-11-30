import React, { useState } from 'react';
import { ArrowRight, Check, Mail } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <section className="py-20 bg-stone-900 text-[#faf8f5] relative overflow-hidden">
      {/* Decorative blurred backdrop glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#c8553d]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c8553d] mb-3 inline-block">
          The Atelier Gazette
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight mb-4 text-white">
          Receive Private Invitations &amp; Seasonal Drops
        </h2>
        <p className="font-sans text-sm sm:text-base text-stone-400 font-light max-w-xl mx-auto mb-8">
          Join our global salon. Subscribers receive early access to limited edition capsule drops, lookbooks, and private editorial sales.
        </p>

        {subscribed ? (
          <div className="inline-flex items-center space-x-2 bg-stone-800 border border-emerald-500/40 text-emerald-400 px-6 py-3.5 rounded-full text-sm">
            <Check size={18} />
            <span>Thank you for joining. Welcome to AURA Atelier.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <div className="relative w-full">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-stone-800/80 border border-stone-700 rounded-full pl-11 pr-4 py-3.5 text-sm text-white placeholder:text-stone-500 outline-none focus:border-[#c8553d] transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#c8553d] hover:bg-[#b04832] text-white text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shadow-lg"
            >
              <span>Subscribe</span>
              <ArrowRight size={15} />
            </button>
          </form>
        )}

        <p className="text-[11px] text-stone-500 mt-4 font-light">
          We respect your privacy. Unsubscribe at any moment with a single click.
        </p>
      </div>
    </section>
  );
};
