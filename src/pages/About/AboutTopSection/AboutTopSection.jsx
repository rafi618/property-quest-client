// components/AboutTopSection.jsx
import React from 'react';

const AboutTopSection = () => {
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
              ABOUT US
            </span>
            <div className="mt-2 h-0.5 w-12 bg-accent mx-auto" />
          </div>

          {/* Heading */}
          <h2 className="mt-6 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Trusted by <span className="text-accent">international</span> investors
          </h2>

          {/* Description */}
          <p className="mt-4 max-w-2xl mx-auto text-base text-white sm:text-lg">
            Property Quest Turkey is an Istanbul-based consultancy guiding families through property investment and Turkish citizenship — with transparency at every step.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutTopSection;