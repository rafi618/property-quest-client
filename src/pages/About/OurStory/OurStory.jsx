// components/OurStory.jsx
import React from 'react';

const OurStory = () => {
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

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
        {/* Our Story Header */}
        <div className="text-center">
          <div className="inline-block">
            
            <div className="mx-auto mt-2 h-0.5 w-12 bg-secondary" />
          </div>
          
          <h2 className="mt-6 font-serif text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            OUR STORY
          </h2>
        </div>

        {/* Story Content */}
        <div className="mt-10 space-y-6 text-base text-neutral-700 leading-relaxed sm:text-lg">
          <p className="first-letter:text-4xl first-letter:font-serif first-letter:text-accent first-letter:mr-1">
            Property Quest Turkey was founded to solve a simple problem: international investors wanted to buy property in Istanbul and obtain citizenship, but faced a maze of agents, lawyers, developers and government offices — each with their own incentives.
          </p>
          
          <p className="border-l-4 border-accent pl-6 italic text-primary">
            We built a single, accountable partner for the whole journey.
          </p>
          
          <p>
            From the first viewing to the title deed, the citizenship application, and years of after-sales property management, one team owns your experience — and you can see everything in one private portal.
          </p>
        </div>

        {/* What We Stand For */}
        <div className="mt-16 text-center">
          <div className="inline-block">
            <span className="text-xs font-bold tracking-[0.2em] text-secondary">
              OUR VALUES
            </span>
            <div className="mx-auto mt-2 h-0.5 w-12 bg-secondary" />
          </div>
          
          <h3 className="mt-4 font-serif text-2xl font-bold text-primary sm:text-3xl">
            What we stand for
          </h3>
        </div>
      </div>
    
    <section className="relative overflow-hidden bg-base-100 py-16 sm:py-20 lg:py-24">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          
          {/* Card 1 - Gold Background */}
          <div className="rounded-2xl bg-accent p-8 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="text-center">
              <h3 className="font-serif text-2xl font-bold text-primary">
                Transparency
              </h3>
              <div className="mx-auto mt-3 h-0.5 w-12 bg-primary" />
              <p className="mt-4 text-sm text-primary leading-relaxed">
                You see the same trusted details our internal team sees — no hidden surprises.
              </p>
            </div>
          </div>

          {/* Card 2 - Navy Background */}
          <div className="rounded-2xl bg-primary p-8 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="text-center">
              <h3 className="font-serif text-2xl font-bold text-white">
                Accountability
              </h3>
              <div className="mx-auto mt-3 h-0.5 w-12 bg-accent" />
              <p className="mt-4 text-sm text-white leading-relaxed">
                One partner owns the outcome, from purchase to passport and beyond.
              </p>
            </div>
          </div>

          {/* Card 3 - Gold Background */}
          <div className="rounded-2xl bg-accent p-8 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="text-center">
              <h3 className="font-serif text-2xl font-bold text-primary">
                Longevity
              </h3>
              <div className="mx-auto mt-3 h-0.5 w-12 bg-primary" />
              <p className="mt-4 text-sm text-primary leading-relaxed">
                We manage your property and renewals for years, not just the sale.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
    </section>
  );
};

export default OurStory;