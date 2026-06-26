import React from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

const CitizenshipTopBanner = () => {
    return (
        <section className="relative overflow-hidden bg-primary py-16 sm:py-20 lg:py-24">
          {/* Glow orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-accent blur-3xl opacity-5"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-secondary blur-3xl opacity-5"
          />
    
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              {/* Section Label */}
              <div className="inline-block">
                <span className="text-xs font-bold tracking-[0.2em] text-accent">
                  CITIZENSHIP BY INVESTMENT
                </span>
                <div className="mt-2 h-0.5 w-12 bg-accent mx-auto" />
              </div>
    
              {/* Heading */}
              <h2 className="mt-6 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                Turkish citizenship <br className="hidden sm:block" />
                <span className="text-accent">through property</span>
              </h2>
    
              {/* Description */}
              <p className="mt-4 max-w-2xl mx-auto text-base text-white sm:text-lg">
                Invest from $400,000 in eligible real estate and obtain citizenship for your whole family — typically within 3 to 6 months.
              </p>
    
              {/* CTA Button */}
              <div className="mt-8">
                <Link
                  to="/media"
                  className="group inline-flex items-center gap-2 rounded-md bg-accent px-8 py-3.5 text-sm font-bold text-primary transition-all hover:bg-accent"
                >
                  Learn about citizenship
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      );
};

export default CitizenshipTopBanner;