// components/PqtIntelligence.jsx
import React from 'react';
import { Link } from 'react-router';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  MapPin, 
  Compass, 
  Activity,
  Globe,
  Layers,
  ArrowRight
} from 'lucide-react';

const PqtIntelligence = () => {
  const modules = [
    {
      icon: BarChart3,
      name: "Portfolio Explorer",
      description: "Discover and compare citizenship-eligible properties with detailed analytics"
    },
    {
      icon: Activity,
      name: "Market Pulse",
      description: "Real-time market trends and investment sentiment across Istanbul"
    },
    {
      icon: DollarSign,
      name: "Price Intelligence",
      description: "Advanced pricing models and fair value assessments for every district"
    },
    {
      icon: MapPin,
      name: "Area Intelligence",
      description: "Neighborhood-level insights on growth potential and infrastructure"
    },
    {
      icon: Compass,
      name: "Investment Advisor",
      description: "AI-powered recommendations based on your investment criteria"
    },
    {
      icon: TrendingUp,
      name: "Currency Monitor",
      description: "Live exchange rate tracking and currency risk analysis"
    },
    {
      icon: Globe,
      name: "Global Comparatives",
      description: "Benchmark Turkish CBI against other citizenship programs worldwide"
    },
    {
      icon: Layers,
      name: "Legal Navigator",
      description: "Step-by-step guidance through citizenship application requirements"
    }
  ];

  return (
    <section className="relative overflow-hidden bg-primary py-24 sm:py-28 lg:py-32">
      {/* Ambient glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 h-[400px] w-[400px] rounded-full bg-accent/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-secondary/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-accent">
            PQT INTELLIGENCE
          </p>
          <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            The first analytical platform built <br className="hidden sm:block" />
            <span className="text-accent">for Turkish CBI investors.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/70 sm:text-lg">
            Eight integrated modules that turn raw market data into sovereign-grade investment clarity.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {modules.map((module) => (
            <div
              key={module.name}
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-accent/50 hover:bg-white/10 hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                <module.icon className="h-6 w-6" strokeWidth={1.75} />
              </div>

              {/* Content */}
              <h3 className="font-serif text-base font-bold text-white group-hover:text-accent transition-colors">
                {module.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                {module.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-12 text-center sm:mt-16">
          <Link
            to="/pqt-intelligence"
            className="group inline-flex items-center justify-center gap-2 rounded-md bg-accent px-8 py-3.5 text-sm font-bold text-primary transition-all hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Explore PQT Intelligence
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Trust indicator */}
        <div className="mx-auto mt-12 max-w-2xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-6 py-2 backdrop-blur-sm">
            <span className="flex h-2 w-2">
              <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
            </span>
            <span className="text-xs font-medium text-white/70">
              Powered by real-time data • Updated daily
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PqtIntelligence;