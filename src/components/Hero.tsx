import { ArrowRight, Calendar } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary via-primary-light to-primary overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.15),transparent_50%)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="max-w-3xl">
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium px-4 py-2 rounded-full border border-white/10 mb-8">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              Zoho Ecosystem Specialists
            </span>
          </div>

          <h1 className="animate-fade-in-up-delay-1 text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
            Zoho Implementation &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-accent">
              Business Automation
            </span>{" "}
            Experts
          </h1>

          <p className="animate-fade-in-up-delay-2 mt-6 text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl">
            We help companies streamline operations, automate workflows, and
            scale using the Zoho ecosystem.
          </p>

          <div className="animate-fade-in-up-delay-3 mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="https://calendly.com/sajuniors/30min?month=2026-04"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary/90 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:shadow-xl hover:shadow-secondary/25 hover:-translate-y-0.5"
            >
              <Calendar size={18} />
              Schedule a Consultation
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-lg border border-white/20 transition-all duration-200 hover:-translate-y-0.5"
            >
              Contact Us
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="animate-fade-in-up-delay-3 mt-16 flex items-center gap-8 text-white/50 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-white">50+</span>
              <span>Active Users</span>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-white">6+</span>
              <span>Zoho Products</span>
            </div>
            <div className="w-px h-8 bg-white/20 hidden sm:block" />
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-2xl font-bold text-white">100%</span>
              <span>Real Production</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
