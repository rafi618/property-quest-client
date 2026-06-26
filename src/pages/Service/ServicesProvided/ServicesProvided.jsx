// components/ServicesProvided.jsx
import React from 'react';
import { 
  Home, 
  Shield, 
  FileText, 
  Sofa, 
  Building2, 
  TrendingUp,
  CheckCircle
} from 'lucide-react';

const ServicesProvided = () => {
  const services = [
    {
      icon: Home,
      title: "Property sourcing",
      description: "Curated, citizenship-eligible projects matched to your budget, goals and timeline.",
      bgColor: "bg-primary",
      textColor: "text-white",
      iconColor: "text-accent"
    },
    {
      icon: Shield,
      title: "Legal & due diligence",
      description: "Independent legal review, contract negotiation, and secure title-deed transfer.",
      bgColor: "bg-secondary",
      textColor: "text-white",
      iconColor: "text-accent"
      
    },
    {
      icon: FileText,
      title: "Citizenship processing",
      description: "End-to-end management of residency and citizenship applications for your family.",
      bgColor: "bg-primary",
      textColor: "text-white",
      iconColor: "text-accent"
    },
    {
      icon: Sofa,
      title: "Handover & furnishing",
      description: "Snagging, key handover, and optional interior design and furnishing packages.",
      bgColor: "bg-primary",
      textColor: "text-white",
      iconColor: "text-accent"
    },
    {
      icon: Building2,
      title: "Property management",
      description: "Tenant placement, rent collection, maintenance and inspections — all managed for you.",
      bgColor: "bg-accent",
      textColor: "text-primary",
      iconColor: "text-primary"
    },
    {
      icon: TrendingUp,
      title: "Rental & resale",
      description: "Maximise yield with managed rentals, or exit smoothly with our resale support.",
      bgColor: "bg-primary",
      textColor: "text-white",
      iconColor: "text-accent"
    }
  ];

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
              OUR SERVICES
            </span>
            <div className="mx-auto mt-2 h-0.5 w-12 bg-secondary" />
          </div>
          
          <h2 className="mt-6 font-serif text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            What we <span className="text-accent">provide</span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group rounded-2xl ${service.bgColor} p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}
            >
              <div className="text-center">
                {/* Icon */}
                <div className="flex justify-center">
                  <service.icon className={`h-10 w-10 ${service.iconColor}`} strokeWidth={1.75} />
                </div>
                
                {/* Title */}
                <h3 className={`mt-3 font-serif text-lg font-bold ${service.textColor}`}>
                  {service.title}
                </h3>
                
                {/* Divider */}
                <div className={`mx-auto mt-2 h-0.5 w-8 ${service.iconColor}`} />
                
                {/* Description */}
                <p className={`mt-3 text-sm leading-relaxed ${service.textColor}`}>
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesProvided;