"use client";

import { useState, FormEvent } from "react";
import { Send, Mail, Building } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.open("https://calendly.com/sajuniors/30min?month=2026-04", "_blank");
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <AnimateOnScroll>
            <div>
              <span className="text-sm font-semibold text-secondary uppercase tracking-wider">
                Get In Touch
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary">
                Let&apos;s Start Your Project
              </h2>
              <p className="mt-4 text-muted text-lg leading-relaxed">
                Whether you&apos;re starting fresh or optimizing an existing Zoho
                setup, we&apos;re here to help. Reach out and let&apos;s discuss your
                needs.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <Mail size={20} className="text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted">Email</p>
                    <a
                      href="mailto:contact@msmconsultoria.com"
                      className="text-primary font-semibold hover:text-secondary transition-colors"
                    >
                      contact@msmconsultoria.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <Building size={20} className="text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted">Company</p>
                    <p className="text-primary font-semibold">
                      MSM Consulting LLC
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={200}>
            {submitted ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center p-12 bg-white rounded-2xl border border-border shadow-sm">
                  <div className="w-16 h-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center mb-4">
                    <Send size={28} className="text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-primary">
                    Message Sent!
                  </h3>
                  <p className="mt-2 text-muted">
                    We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 sm:p-10 bg-white rounded-2xl border border-border shadow-sm"
              >
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-primary mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-primary placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary transition-all"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-primary mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-primary placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary transition-all"
                      placeholder="you@company.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-semibold text-primary mb-2"
                    >
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-primary placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary transition-all"
                      placeholder="Your company name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-primary mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-primary placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary transition-all resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary/90 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-secondary/25"
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
