import React from 'react';

import { Link, NavLink } from 'react-router';
import { MapPin, Mail } from "lucide-react";

const exploreLinks = [
  { label: "Browse projects", href: "/projects" },
  { label: "Market Pulse (live)", href: "/market-pulse" },
  { label: "Blog", href: "/blog" },
  { label: "Videos & podcasts", href: "/media" },
  { label: "Citizenship by investment", href: "/citizenship-by-investment" },
  { label: "Our services", href: "/services" },
  { label: "About PQT", href: "/about" },
];

const clientLinks = [
  { label: "Client login", href: "/login" },
  { label: "Book a consultation", href: "/consultation" },
  { label: "FAQ", href: "/faq" },
];

const legalLinks = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms of use", href: "/terms-of-use" },
];

const navLinkClasses = ({ isActive }) =>
  `inline-block py-0.5 text-sm transition-colors hover:text-accent ${
    isActive ? "text-accent" : "text-white/70"
  }`;

function FooterLinkList({ title, links }) {
  return (
    <nav>
      <h3 className="font-serif text-sm font-bold tracking-wide text-white">
        {title}
      </h3>
      <ul className="mt-4 space-y-3 sm:mt-5">
        {links.map((link) => (
          <li key={link.label}>
            <NavLink to={link.href} className={navLinkClasses}>
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="bg-primary">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <NavLink to="/" className="font-serif text-xl font-bold text-white sm:text-2xl">
              Property<span className="text-secondary">Quest</span>Turkey
            </NavLink>
            <p className="mt-4 max-w-xs text-sm text-white/70">
              Your gateway to Turkish citizenship through property.
            </p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-center gap-2 text-sm text-white/70">
                <MapPin className="h-4 w-4 shrink-0 text-accent" />
                Levent, Istanbul, Türkiye
              </li>
              <li className="flex items-center gap-2 text-sm text-white/70">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href="mailto:info@propertyquestturkey.com"
                  className="break-all transition-colors hover:text-accent"
                >
                  info@propertyquestturkey.com
                </a>
              </li>
            </ul>
          </div>

          <FooterLinkList title="EXPLORE" links={exploreLinks} />
          <FooterLinkList title="CLIENTS" links={clientLinks} />
          <FooterLinkList title="LEGAL" links={legalLinks} />
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between lg:mt-14">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Property Quest Turkey. All rights reserved.
          </p>
          <p className="text-xs text-white/50">Mon–Sat, 09:00–19:00 (GMT+3)</p>
        </div>
      </div>
    </footer>
  );
}