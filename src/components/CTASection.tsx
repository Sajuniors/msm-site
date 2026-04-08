import { ArrowRight, Calendar } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

export default function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-br from-secondary via-blue-600 to-secondary relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimateOnScroll>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Ready to optimize your business with Zoho?
          </h2>
          <p className="mt-6 text-lg text-white/70 max-w-2xl mx-auto">
            Let&apos;s discuss how we can streamline your operations and drive
            measurable results with the Zoho ecosystem.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/sajuniors/30min?month=2026-04"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-secondary font-semibold px-8 py-4 rounded-lg hover:bg-white/90 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
            >
              <Calendar size={18} />
              Book a Call
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-lg border border-white/20 transition-all duration-200 hover:-translate-y-0.5"
            >
              Contact Us
              <ArrowRight size={18} />
            </a>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
