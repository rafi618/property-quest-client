// components/PqtAdvantage.jsx
import React from 'react';
import { 
  Shield, 
  BarChart3, 
  Globe, 
  Users,
} from 'lucide-react';

const PqtAdvantage = () => {
  return (
    <section className="relative overflow-hidden bg-base-200 py-24 sm:py-28 lg:py-32">
      {/* Background pattern */}
      <div 
        className="absolute inset-0 opacity-50"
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
        className="pointer-events-none absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="relative inline-block">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-px w-full bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
            </div>
            <span className="relative bg-base-200 px-6 text-xs font-bold tracking-[0.2em] text-accent">
              THE PQT ADVANTAGE
            </span>
          </div>
          
          <h2 className="mt-6 font-serif text-4xl font-bold text-primary sm:text-5xl lg:text-6xl">
            Built <span className="text-accent">Different.</span> Built <span className="text-accent">Better.</span>
          </h2>
          
          <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-600 sm:text-lg">
            One accountable partner for the entire journey — from regulatory due-diligence to 
            data-driven decisions and lifetime aftersales.
          </p>
        </div>

        {/* Card Grid */}
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 sm:mt-20 lg:grid-cols-2 lg:gap-8">
          {/* Card 1 - Regulatory-Backed */}
          <div className="group relative rounded-2xl border-2 border-secondary bg-accent/5 p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-secondary/20 hover:-translate-y-2 lg:p-10">
            <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-secondary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            
            <div className="relative">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <Shield className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-300">
                      Regulatory-Backed
                    </h3>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-serif text-3xl font-bold text-secondary">500+</div>
                  <div className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">Properties cleared</div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 lg:text-base">
                Every property is pre-cleared with the Land Registry and reviewed by independent counsel before it reaches you.
              </p>
              <div className="mt-4 h-0.5 w-12 rounded-full bg-secondary/30 transition-all duration-500 group-hover:w-20" />
            </div>
          </div>

          {/* Card 2 - Data-Driven */}
          <div className="group relative rounded-2xl border-2 border-secondary bg-accent/5 p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-secondary/20 hover:-translate-y-2 lg:p-10">
            <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-secondary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            
            <div className="relative">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <BarChart3 className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-300">
                      Data-Driven
                    </h3>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-serif text-3xl font-bold text-secondary">8</div>
                  <div className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">Live modules</div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 lg:text-base">
                The PQT Intelligence platform brings eight live analytical modules to every investment decision.
              </p>
              <div className="mt-4 h-0.5 w-12 rounded-full bg-secondary/30 transition-all duration-500 group-hover:w-20" />
            </div>
          </div>

          {/* Card 3 - Cross-Border by Design */}
          <div className="group relative rounded-2xl border-2 border-secondary bg-accent/5 p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-secondary/20 hover:-translate-y-2 lg:p-10">
            <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-secondary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            
            <div className="relative">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <Globe className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-300">
                      Cross-Border by Design
                    </h3>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-serif text-3xl font-bold text-secondary">5</div>
                  <div className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">Global offices</div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 lg:text-base">
                Offices in Istanbul, Dubai, London, Kuala Lumpur and Dhaka – your file moves with you.
              </p>
              <div className="mt-4 h-0.5 w-12 rounded-full bg-secondary/30 transition-all duration-500 group-hover:w-20" />
            </div>
          </div>

          {/* Card 4 - Lifetime Aftersales */}
          <div className="group relative rounded-2xl border-2 border-secondary bg-accent/5 p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-secondary/20 hover:-translate-y-2 lg:p-10">
            <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-secondary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            
            <div className="relative">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <Users className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-300">
                      Lifetime Aftersales
                    </h3>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-serif text-3xl font-bold text-secondary">500+</div>
                  <div className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">Families supported</div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 lg:text-base">
                Property management, rentals, residency renewals, and lifetime support – all in one place.
              </p>
              <div className="mt-4 h-0.5 w-12 rounded-full bg-secondary/30 transition-all duration-500 group-hover:w-20" />
            </div>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="mx-auto mt-16 max-w-5xl sm:mt-20">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="group relative overflow-hidden rounded-2xl bg-base-100 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-secondary/10">
              <div className="relative">
                <Shield className="mx-auto h-5 w-5 text-neutral-400 transition-colors duration-300 group-hover:text-secondary" />
                <div className="mt-3 font-serif text-2xl font-bold text-primary transition-colors duration-300 group-hover:text-secondary">500+</div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-neutral-400">Properties Pre-cleared</div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-base-100 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-secondary/10">
              <div className="relative">
                <BarChart3 className="mx-auto h-5 w-5 text-neutral-400 transition-colors duration-300 group-hover:text-secondary" />
                <div className="mt-3 font-serif text-2xl font-bold text-primary transition-colors duration-300 group-hover:text-secondary">8</div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-neutral-400">Analytical Modules</div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-base-100 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-secondary/10">
              <div className="relative">
                <Globe className="mx-auto h-5 w-5 text-neutral-400 transition-colors duration-300 group-hover:text-secondary" />
                <div className="mt-3 font-serif text-2xl font-bold text-primary transition-colors duration-300 group-hover:text-secondary">5</div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-neutral-400">Global Offices</div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-base-100 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-secondary/10">
              <div className="relative">
                <Users className="mx-auto h-5 w-5 text-neutral-400 transition-colors duration-300 group-hover:text-secondary" />
                <div className="mt-3 font-serif text-2xl font-bold text-primary transition-colors duration-300 group-hover:text-secondary">500+</div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-neutral-400">Families Supported</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PqtAdvantage;