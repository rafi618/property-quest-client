// components/PassportBenefits.jsx
import React from 'react';
import { 
  Globe, 
  Users, 
  Clock, 
  Shield
} from 'lucide-react';

const PassportBenefits = () => {
  const benefits = [
    {
      id: 1,
      icon: Globe,
      stat: "110+",
      label: "countries",
      description: "Visa-free or visa-on-arrival travel, including Japan, Singapore and Hong Kong.",
      bgColor: "bg-primary",
      textColor: "text-white",
      statColor: "text-accent",
      iconColor: "text-accent"
    },
    {
      id: 2,
      icon: Users,
      stat: "Whole",
      label: "family",
      description: "Spouse and children under 18 are included in a single application.",
      bgColor: "bg-accent",
      textColor: "text-primary",
      statColor: "text-primary",
      iconColor: "text-primary"
    },
    {
      id: 3,
      icon: Clock,
      stat: "3–6",
      label: "months",
      description: "One of the fastest citizenship-by-investment routes in the world.",
      bgColor: "bg-primary",
      textColor: "text-white",
      statColor: "text-accent",
      iconColor: "text-accent"
    },
    {
      id: 4,
      icon: Shield,
      stat: "Dual",
      label: "citizenship",
      description: "Keep your current nationality. No residency or language test required.",
      bgColor: "bg-secondary",
      textColor: "text-white",
      statColor: "text-accent",
      iconColor: "text-accent"
    }
  ];

  return (
    <section className="relative overflow-hidden bg-base-100 py-24 sm:py-28 lg:py-32">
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
              THE BENEFITS
            </span>
            <div className="mx-auto mt-2 h-0.5 w-12 bg-secondary" />
          </div>
          
          <h2 className="mt-6 font-serif text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            Why a Turkish passport
          </h2>
        </div>

        {/* 3D Cards Grid */}
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.id}
              className="hover-3d group"
            >
              {/* Card Content */}
              <figure className={`w-full rounded-2xl ${benefit.bgColor} p-6 shadow-lg transition-all duration-300`}>
                <div className="text-center">
                  {/* Icon */}
                  <div className="flex justify-center mb-3">
                    <benefit.icon className={`h-10 w-10 ${benefit.iconColor}`} strokeWidth={1.75} />
                  </div>
                  
                  {/* Stat */}
                  <div className={`font-serif text-4xl font-bold ${benefit.statColor} sm:text-5xl`}>
                    {benefit.stat}
                  </div>
                  
                  {/* Label */}
                  <div className={`text-sm font-medium uppercase tracking-wider ${benefit.textColor}`}>
                    {benefit.label}
                  </div>
                  
                  {/* Divider */}
                  <div className={`mx-auto my-3 h-0.5 w-12 ${benefit.statColor}`} />
                  
                  {/* Description */}
                  <p className={`text-sm leading-relaxed ${benefit.textColor}`}>
                    {benefit.description}
                  </p>
                </div>
              </figure>

              {/* 8 empty divs for the 3D effect */}
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PassportBenefits;