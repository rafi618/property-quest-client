// components/HowPqtHelps.jsx
import React from 'react';
import { Link } from 'react-router';
import { 
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const HowPqtHelps = () => {
  const leftItems = [
    "Citizenship-eligibility check on every property",
    "Official valuation coordination",
    "Residency permit applications",
    "Document translation & notarisation"
  ];

  const rightItems = [
    "Independent legal due diligence",
    "Tapu (title deed) transfer handling",
    "Citizenship filing & government liaison",
    "Progress tracking in your client portal"
  ];

  return (
    <section className="relative overflow-hidden bg-base-100 py-24 sm:py-28 lg:py-32">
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
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-block">
            <span className="text-xs font-bold tracking-[0.2em] text-secondary">
              HOW PQT HELPS
            </span>
            <div className="mx-auto mt-2 h-0.5 w-12 bg-secondary" />
          </div>
          
          <h2 className="mt-6 font-serif text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            We manage the entire application
          </h2>
          
          <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-600">
            You make one investment decision. We handle valuations, legal due diligence, tapu transfer, and the full citizenship filing — then track it to passports.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="mx-auto mt-16 max-w-5xl sm:mt-20">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-4">
            
            {/* Left Column */}
            <div className="space-y-4">
              {leftItems.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-accent">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 rounded-lg border border-base-200 bg-base-100 p-3 shadow-sm transition-all duration-300 hover:shadow-md">
                    <span className="text-sm text-primary">{item}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              {rightItems.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-1 rounded-lg border border-base-200 bg-base-100 p-3 shadow-sm transition-all duration-300 hover:shadow-md">
                    <span className="text-sm text-primary">{item}</span>
                  </div>
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-accent">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* CTA Button */}
        <div className="mx-auto mt-16 max-w-3xl text-center sm:mt-20">
          <Link
            to="/eligibility"
            className="group inline-flex items-center gap-2 rounded-md bg-accent px-8 py-3.5 text-sm font-bold text-primary transition-all hover:bg-accent"
          >
            Check my eligibility
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HowPqtHelps;