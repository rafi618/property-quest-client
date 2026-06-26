// components/TurkishCitizenship.jsx
import React from 'react';
import { Link } from 'react-router';
import { 
  Users, 
  Globe, 
  Clock, 
  Shield,
  ArrowRight,
  Send
} from 'lucide-react';

const TurkishCitizenship = () => {
  const benefits = [
    {
      icon: Users,
      text: "Citizenship for you, your spouse, and children under 18"
    },
    {
      icon: Globe,
      text: "Visa-free or visa-on-arrival access to 110+ countries"
    },
    {
      icon: Clock,
      text: "No residency or language requirement"
    },
    {
      icon: Shield,
      text: "Retain your existing nationality (dual citizenship allowed)"
    }
  ];

  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 overflow-hidden shadow-2xl shadow-primary lg:grid-cols-2">
          
          {/* Left Column - Dark Section (Navy) */}
          <div className="bg-primary p-8 sm:p-10 lg:p-12">
            {/* Glow orbs */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 -right-32 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl"
              />
              
              <div className="relative">
                {/* Section Label */}
                <div className="inline-block">
                  <span className="text-xs font-bold tracking-[0.2em] text-accent">
                    TURKISH CITIZENSHIP BY INVESTMENT
                  </span>
                  <div className="mt-2 h-0.5 w-12 bg-accent" />
                </div>

                {/* Heading */}
                <h2 className="mt-6 font-serif text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                  A passport for the whole family
                </h2>
                <p className="mt-2 font-serif text-2xl font-bold text-accent sm:text-3xl lg:text-4xl">
                  from $400,000
                </p>

                {/* Benefits List */}
                <ul className="mt-6 space-y-3">
                  {benefits.map((benefit) => (
                    <li key={benefit.text} className="flex items-start gap-3">
                      <div className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">
                        <benefit.icon className="h-3.5 w-3.5" strokeWidth={2} />
                      </div>
                      <span className="text-sm text-white/80">{benefit.text}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <div className="mt-8">
                  <Link
                    to="/citizenship"
                    className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-bold text-primary transition-all hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20"
                  >
                    Learn about citizenship
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Light Section (Base-200) */}
          <div className="bg-base-200 p-8 sm:p-10 lg:p-12">
            <div className="flex h-full flex-col justify-center">
              {/* Header with Icon */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Send className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-primary sm:text-2xl">
                    Free eligibility check
                  </h3>
                  <p className="mt-1 text-sm text-neutral-600">
                    Tell us your budget and goals. We'll send a tailored shortlist and a clear citizenship timeline — no obligation.
                  </p>
                </div>
              </div>

              {/* Form */}
              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="budget" className="block text-xs font-medium uppercase tracking-wider text-primary/60">
                    Your budget range
                  </label>
                  <select
                    id="budget"
                    className="mt-1.5 w-full rounded-lg border border-base-300 bg-base-100 px-4 py-3 text-sm text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  >
                    <option value="">Select budget range</option>
                    <option value="400k-600k">$400,000 - $600,000</option>
                    <option value="600k-1m">$600,000 - $1,000,000</option>
                    <option value="1m+">$1,000,000+</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="goals" className="block text-xs font-medium uppercase tracking-wider text-primary/60">
                    Your investment goals
                  </label>
                  <textarea
                    id="goals"
                    rows="3"
                    className="mt-1.5 w-full rounded-lg border border-base-300 bg-base-100 px-4 py-3 text-sm text-primary placeholder-neutral-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    placeholder="Tell us about your goals..."
                  />
                </div>

                <button
                  type="button"
                  className="w-full rounded-lg bg-accent px-6 py-3.5 text-sm font-bold text-primary transition-all hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20"
                >
                  Start my eligibility check
                </button>

                <p className="text-center text-xs text-neutral-400">
                  No obligation. Your information is secure.
                </p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default TurkishCitizenship;