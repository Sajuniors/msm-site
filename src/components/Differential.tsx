import { Building2, BarChart3, Zap, Target } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const differentials = [
  {
    icon: Building2,
    title: "We Run Our Own Business on Zoho",
    description:
      "We don't just recommend Zoho — we operate our own company on it daily. Every workflow we build is battle-tested.",
  },
  {
    icon: BarChart3,
    title: "Proven with Real Users",
    description:
      "Over 50 active users in production, not theoretical demos. Real people, real processes, real results.",
  },
  {
    icon: Zap,
    title: "Deep Telephony & Automation",
    description:
      "Advanced integration with telephony systems, automated routing, and intelligent workflow triggers.",
  },
  {
    icon: Target,
    title: "Measurable Business Outcomes",
    description:
      "Every implementation is driven by KPIs and business goals, not just technical checkboxes.",
  },
];

export default function Differential() {
  return (
    <section
      id="differential"
      className="py-24 lg:py-32 bg-primary relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">
              Our Advantage
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
              What Makes Us Different
            </h2>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {differentials.map((item, i) => (
            <AnimateOnScroll key={i} delay={i * 120}>
              <div className="group flex items-start gap-5 p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center group-hover:bg-accent/25 transition-colors">
                  <item.icon size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-white/60 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
