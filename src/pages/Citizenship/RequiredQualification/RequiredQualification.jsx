// components/RequiredQualification.jsx
import React from 'react';
import { 
  Home, 
  Clock, 
  FileCheck, 
  FileText
} from 'lucide-react';

const RequiredQualification = () => {
  const requirements = [
    {
      id: 1,
      icon: Home,
      title: "Purchase property",
      description: "Purchase property worth at least USD 400,000 (one unit or several combined).",
      position: "start"
    },
    {
      id: 2,
      icon: Clock,
      title: "Hold property",
      description: "Commit to holding the property for a minimum of three years.",
      position: "end"
    },
    {
      id: 3,
      icon: FileCheck,
      title: "Valuation & title-deed",
      description: "Obtain an official valuation report and complete the title-deed (tapu) transfer.",
      position: "start"
    },
    {
      id: 4,
      icon: FileText,
      title: "Submit applications",
      description: "Submit residency and citizenship applications with supporting documents.",
      position: "end"
    }
  ];

  return (
    <section className="relative overflow-hidden bg-base-200 py-24 sm:py-28 lg:py-32">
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
          <div className="inline-block">
            <span className="text-xs font-bold tracking-[0.2em] text-secondary">
              REQUIREMENTS
            </span>
            <div className="mx-auto mt-2 h-0.5 w-12 bg-secondary" />
          </div>
          
          <h2 className="mt-6 font-serif text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            What you need to qualify
          </h2>
        </div>

        {/* Timeline */}
        <div className="mx-auto mt-16 max-w-4xl sm:mt-20">
          <ul className="timeline timeline-vertical">
            {requirements.map((req, index) => (
              <li key={req.id}>
                {index > 0 && <hr className="bg-accent/30" />}
                
                <div className={`timeline-${req.position} timeline-box border-0 bg-transparent shadow-none p-0`}>
                  <div className="rounded-2xl border border-base-200 bg-base-100 p-6 shadow-md transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-1 hover:border-accent/30">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                        <req.icon className="h-6 w-6" strokeWidth={1.75} />
                      </div>
                      
                      <div>
                        <h3 className="font-serif text-lg font-bold text-primary">
                          {req.id}. {req.title}
                        </h3>
                        <p className="mt-1 text-sm text-neutral-600">
                          {req.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="timeline-middle">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-serif text-lg font-bold text-primary shadow-lg shadow-accent/20">
                    {req.id}
                  </div>
                </div>

                {index < requirements.length - 1 && <hr className="bg-accent/30" />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default RequiredQualification;

