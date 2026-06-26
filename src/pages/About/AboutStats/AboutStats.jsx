// components/AboutStats.jsx
import React from 'react';
import { Users, DollarSign, Clock, Globe } from 'lucide-react';

const AboutStats = () => {
  return (
    <section className="relative overflow-hidden bg-base-100 py-16 sm:py-20 lg:py-24">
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
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-block">
            <span className="text-xs font-bold tracking-[0.2em] text-secondary">
              BY THE NUMBERS
            </span>
            <div className="mx-auto mt-2 h-0.5 w-12 bg-secondary" />
          </div>
          
          <h2 className="mt-6 font-serif text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            A track record <span className="text-accent">you can trust</span>
          </h2>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {/* Stat 1 - Families */}
          <div className="rounded-2xl border border-base-200 bg-base-100 p-6 text-center shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <div className="flex justify-center">
              <div className="rounded-full bg-secondary/10 p-3 text-secondary">
                <Users className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-3 font-serif text-3xl font-bold text-secondary sm:text-4xl">
              500+
            </div>
            <div className="mt-1 text-sm font-medium text-primary">
              Families relocated
            </div>
          </div>

          {/* Stat 2 - Property Value */}
          <div className="rounded-2xl border border-base-200 bg-base-100 p-6 text-center shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <div className="flex justify-center">
              <div className="rounded-full bg-accent/10 p-3 text-accent">
                <DollarSign className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-3 font-serif text-3xl font-bold text-secondary sm:text-4xl">
              $250M+
            </div>
            <div className="mt-1 text-sm font-medium text-primary">
              Property transacted
            </div>
          </div>

          {/* Stat 3 - Years */}
          <div className="rounded-2xl border border-base-200 bg-base-100 p-6 text-center shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <div className="flex justify-center">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <Clock className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-3 font-serif text-3xl font-bold text-secondary sm:text-4xl">
              12+
            </div>
            <div className="mt-1 text-sm font-medium text-primary">
              Years in Istanbul
            </div>
          </div>

          {/* Stat 4 - Nationalities */}
          <div className="rounded-2xl border border-base-200 bg-base-100 p-6 text-center shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <div className="flex justify-center">
              <div className="rounded-full bg-secondary/10 p-3 text-secondary">
                <Globe className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-3 font-serif text-3xl font-bold text-secondary sm:text-4xl">
              40+
            </div>
            <div className="mt-1 text-sm font-medium text-primary">
              Nationalities served
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutStats;