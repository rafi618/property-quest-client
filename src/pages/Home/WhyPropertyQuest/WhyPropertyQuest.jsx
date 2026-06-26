// components/WhyPropertyQuest.jsx
import React from 'react';
import { Building2, Scale, FileCheck, Headphones } from 'lucide-react';

const WhyPropertyQuest = () => {
  const features = [
    {
      icon: Building2,
      title: "Curated projects",
      description: "Hand-picked, citizenship-eligible developments from vetted Istanbul developers."
    },
    {
      icon: Scale,
      title: "Citizenship expertise",
      description: "We handle the legal pathway end-to-end so your application is right the first time."
    },
    {
      icon: FileCheck,
      title: "Title-deed secure",
      description: "Independent due diligence and tapu transfer with full transparency at every stage."
    },
    {
      icon: Headphones,
      title: "Lifetime after-sales",
      description: "Property management, rentals, residency renewals, and support – all in one portal."
    }
  ];

  return (
    <section className="relative overflow-hidden bg-base-100 py-24 sm:py-28 lg:py-32">
      {/* Ambient glow orbs matching Banner style */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-primary/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-24 h-[360px] w-[360px] rounded-full bg-accent/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-accent">
            WHY PROPERTY QUEST TURKEY
          </p>
          <h2 className="mt-4 font-serif text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            One partner, from first viewing to passport
          </h2>
          <p className="mt-4 text-base text-neutral/70 sm:text-lg">
            We are not just brokers. PQT manages the entire investment journey and everything that comes after.
          </p>
        </div>

        {/* Features Grid */}
        <dl className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-8 sm:mt-20 sm:grid-cols-2 lg:gap-12">
          {features.map((feature) => (
            <div 
              key={feature.title}
              className="group relative rounded-2xl border border-base-200 bg-base-100 p-8 transition-all duration-300 hover:border-accent/30 hover:shadow-xl hover:shadow-primary/5"
            >
              {/* Subtle hover overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/0 to-accent/0 transition-all duration-300 group-hover:from-accent/[0.03] group-hover:to-primary/[0.03]" />
              
              <div className="relative">
                {/* Icon */}
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/5 text-accent transition-colors group-hover:bg-primary/10">
                  <feature.icon className="h-7 w-7" strokeWidth={1.75} />
                </div>

                {/* Content */}
                <dt className="font-serif text-xl font-bold text-primary group-hover:text-accent transition-colors">
                  {feature.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-neutral/70">
                  {feature.description}
                </dd>
              </div>
            </div>
          ))}
        </dl>

        {/* Trust indicator */}
        <div className="mx-auto mt-16 max-w-2xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full bg-primary/5 px-6 py-2">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-8 w-8 rounded-full border-2 border-base-100 bg-gradient-to-br from-primary/20 to-accent/20"
                />
              ))}
            </div>
            <span className="text-sm font-medium text-primary">
              Trusted by 500+ families worldwide
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyPropertyQuest;