// components/ContactForm.jsx
import React from 'react';
import { 
  MapPin, 
  Mail, 
  Clock, 
  Send,
  Phone
} from 'lucide-react';

const ContactForm = () => {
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
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          
          {/* Left Column - Contact Form */}
          <div>
            <div className="inline-block">
              <span className="text-xs font-bold tracking-[0.2em] text-secondary">
                CONTACT US
              </span>
              <div className="mt-2 h-0.5 w-12 bg-secondary" />
            </div>
            
            <h2 className="mt-6 font-serif text-3xl font-bold text-primary sm:text-4xl">
              Send us a message
            </h2>

            <form className="mt-8 space-y-5">
              {/* Full Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-primary">
                  Full name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-lg border border-base-300 bg-base-100 px-4 py-3 text-sm text-primary placeholder-neutral-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-primary">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="you@email.com"
                  className="mt-1.5 w-full rounded-lg border border-base-300 bg-base-100 px-4 py-3 text-sm text-primary placeholder-neutral-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-primary">
                  Phone / WhatsApp (optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="+90 ..."
                  className="mt-1.5 w-full rounded-lg border border-base-300 bg-base-100 px-4 py-3 text-sm text-primary placeholder-neutral-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>

              {/* Budget */}
              <div>
                <label htmlFor="budget" className="block text-sm font-medium text-primary">
                  Budget (optional)
                </label>
                <select
                  id="budget"
                  className="mt-1.5 w-full rounded-lg border border-base-300 bg-base-100 px-4 py-3 text-sm text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                >
                  <option value="">Select a range</option>
                  <option value="200k-400k">$200,000 - $400,000</option>
                  <option value="400k-600k">$400,000 - $600,000</option>
                  <option value="600k-1m">$600,000 - $1,000,000</option>
                  <option value="1m+">$1,000,000+</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-primary">
                  How can we help? (optional)
                </label>
                <textarea
                  id="message"
                  rows="4"
                  placeholder="Tell us about your goals – citizenship, investment, timeline..."
                  className="mt-1.5 w-full rounded-lg border border-base-300 bg-base-100 px-4 py-3 text-sm text-primary placeholder-neutral-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-8 py-3.5 text-sm font-bold text-primary transition-all hover:bg-accent/90"
              >
                Send message
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <p className="text-center text-xs text-neutral-400">
                By submitting, you agree to be contacted by PQT. We never share your data.
              </p>
            </form>
          </div>

          {/* Right Column - Contact Details */}
          <div className="space-y-8">
            {/* Contact Details Card */}
            <div className="rounded-2xl border border-base-200 bg-base-100 p-8 shadow-sm">
              <h3 className="font-serif text-2xl font-bold text-primary">
                Contact details
              </h3>
              
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-primary font-medium">Address</p>
                    <p className="text-sm text-neutral-600">Levent, Istanbul, Türkiye</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-primary font-medium">Email</p>
                    <a href="mailto:info@propertyquestturkey.com" className="text-sm text-neutral-600 hover:text-accent transition-colors">
                      info@propertyquestturkey.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-primary font-medium">Working Hours</p>
                    <p className="text-sm text-neutral-600">Mon–Sat, 09:00–19:00 (GMT+3)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="rounded-2xl border border-base-200 bg-base-100 p-8 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-primary">
                    Prefer email?
                  </h4>
                  <p className="mt-1 text-sm text-neutral-600">
                    Write to us directly – we reply within one business day.
                  </p>
                  <a 
                    href="mailto:info@propertyquestturkey.com" 
                    className="mt-3 inline-block text-sm font-bold text-accent hover:text-secondary transition-colors"
                  >
                    info@propertyquestturkey.com
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;