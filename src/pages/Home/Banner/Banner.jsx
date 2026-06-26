import React from 'react';
import { Link, NavLink } from 'react-router';
import { ArrowRight } from "lucide-react";
 
const stats = [
  {
    value: "$400K",
    label: "Min. investment for citizenship",
  },
  {
    value: "3–6 mo",
    label: "Typical citizenship timeline",
  },
  {
    value: "500+",
    label: "Families relocated",
  },
  {
    value: "100%",
    label: "End-to-end legal support",
  },
];

const Banner = () => {
   return (
    <section className="relative overflow-hidden bg-primary">
    {/* Ambient glow orbs */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full bg-base-100/5 blur-3xl"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-40 -left-24 h-[360px] w-[360px] rounded-full bg-secondary/10 blur-3xl"
    />

    <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-28 lg:px-8 lg:py-32">
      <div className="max-w-3xl">
        <p className="text-xs font-bold tracking-[0.2em] text-accent">
          ISTANBUL CITIZENSHIP BY INVESTMENT
        </p>

        <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          Own property in Istanbul.{" "}
          <span className="text-accent">Secure Turkish citizenship.</span>
        </h1>

        <p className="mt-6 max-w-xl text-base text-white/70 sm:text-lg">
          Property Quest Turkey guides international investors through every
          step — from first viewing to title deed, residency, and a passport
          for the whole family.
        </p>

        <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
          <NavLink
            to="/projects"
            className="group inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-bold text-primary transition-colors hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Browse projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </NavLink>

          <NavLink
            to="/consultation"
            className="inline-flex items-center justify-center rounded-md border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Book a free consultation
          </NavLink>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-8 sm:mt-20 sm:grid-cols-4 sm:gap-x-10">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-serif text-2xl font-bold text-accent sm:text-3xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm text-white/60">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);
};

export default Banner;