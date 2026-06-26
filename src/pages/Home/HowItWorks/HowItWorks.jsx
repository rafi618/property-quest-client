// components/HowItWorks.jsx
import React from 'react';
import { Link } from 'react-router';
import { 
  Phone, 
  Building2, 
  FileCheck, 
  FileText,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: Phone,
      title: "Consult",
      description: "Free strategy call to understand your goals, budget, and timeline.",
    },
    {
      number: "02",
      icon: Building2,
      title: "Select",
      description: "We shortlist citizenship-eligible properties matched to your brief.",
    },
    {
      number: "03",
      icon: FileCheck,
      title: "Acquire",
      description: "Reserve, sign, and complete with full legal and tapu support.",
    },
    {
      number: "04",
      icon: FileText,
      title: "Citizenship",
      description: "We file and track your application through to passports.",
    }
  ];

  return (
    <section className="relative overflow-hidden bg-base-100 py-24 sm:py-28 lg:py-32">
      {/* Background pattern */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A24D' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />

      {/* Glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-secondary/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-block">
            <span className="text-xs font-bold tracking-[0.2em] text-secondary">
              HOW IT WORKS
            </span>
            <div className="mx-auto mt-2 h-0.5 w-12 bg-secondary" />
          </div>
          
          <h2 className="mt-6 font-serif text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            Your path to citizenship <br className="hidden sm:block" />
            <span className="text-accent">in four steps</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative mx-auto mt-16 max-w-5xl sm:mt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {/* Connector lines between steps */}
                {index < steps.length - 1 && (
                  <>
                    {/* Desktop connector (4 columns) */}
                    <div className="absolute -right-6 top-20 hidden h-0.5 w-12 bg-gradient-to-r from-accent/50 to-accent/20 lg:block" />
                    
                    {/* Tablet connector (2 columns) - horizontal between columns */}
                    <div className="absolute -right-6 top-20 hidden h-0.5 w-12 bg-gradient-to-r from-accent/50 to-accent/20 sm:block lg:hidden" />
                    
                    {/* Mobile connector - vertical */}
                    <div className="absolute left-7 top-14 h-12 w-0.5 bg-gradient-to-b from-accent/50 to-accent/20 sm:hidden" />
                  </>
                )}

                <div className="group relative">
                  <div className="relative flex items-start gap-5 sm:block">
                    {/* Number circle */}
                    <div className="relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border-2 border-accent bg-base-100 font-serif text-xl font-bold text-accent transition-all duration-300 group-hover:scale-110 group-hover:border-secondary group-hover:text-secondary sm:mx-auto">
                      {step.number}
                    </div>

                    {/* Content */}
                    <div className="flex-1 sm:mt-4 sm:text-center">
                      {/* Icon - Desktop */}
                      <div className="mb-3 hidden justify-center sm:flex">
                        <div className="rounded-full bg-accent/10 p-3 text-accent transition-all duration-300 group-hover:bg-secondary/10 group-hover:text-secondary">
                          <step.icon className="h-6 w-6" strokeWidth={1.75} />
                        </div>
                      </div>

                      {/* Icon + Title - Mobile */}
                      <div className="flex items-center gap-3 sm:hidden">
                        <div className="rounded-full bg-accent/10 p-2 text-accent transition-all duration-300 group-hover:bg-secondary/10 group-hover:text-secondary">
                          <step.icon className="h-4 w-4" strokeWidth={1.75} />
                        </div>
                        <h3 className="font-serif text-lg font-bold text-primary group-hover:text-secondary transition-colors duration-300">
                          {step.title}
                        </h3>
                      </div>

                      {/* Title - Desktop */}
                      <h3 className="hidden font-serif text-lg font-bold text-primary group-hover:text-secondary transition-colors duration-300 sm:block">
                        {step.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-center">
                        {step.description}
                      </p>

                      {/* Decorative bottom line on hover */}
                      <div className="mx-auto mt-3 hidden h-0.5 w-8 rounded-full bg-accent/30 transition-all duration-300 group-hover:w-12 group-hover:bg-secondary sm:block" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mx-auto mt-16 max-w-3xl text-center sm:mt-20">
          <div className="inline-flex items-center gap-4 rounded-full border border-base-200 bg-base-100 px-6 py-3 shadow-sm">
            <CheckCircle className="h-5 w-5 text-accent" />
            <span className="text-sm text-primary">
              Start your journey today —{' '}
              <Link to="/consultation" className="font-bold text-accent hover:underline">
                book a free consultation
              </Link>
            </span>
            <ArrowRight className="h-4 w-4 text-accent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;