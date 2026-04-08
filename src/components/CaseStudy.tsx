import { TrendingUp, Users, Layers, ArrowUpRight } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const stats = [
  { icon: Users, value: "50+", label: "Active Users" },
  { icon: TrendingUp, value: "100+", label: "Scaling To" },
  { icon: Layers, value: "6+", label: "Zoho Products" },
];

export default function CaseStudy() {
  return (
    <section id="case-study" className="py-24 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimateOnScroll>
            <div>
              <span className="text-sm font-semibold text-secondary uppercase tracking-wider">
                Case Study
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary">
                Real-World Implementation
              </h2>
              <p className="mt-6 text-lg text-muted leading-relaxed">
                We currently operate a full business using Zoho One, supporting
                over 50 active users and scaling to 100+, including CRM,
                SalesIQ, Desk, Marketing Automation, and Analytics.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Full Zoho One ecosystem deployment",
                  "CRM with custom modules and workflows",
                  "SalesIQ for real-time visitor engagement",
                  "Desk for multi-channel customer support",
                  "Marketing Automation with lead nurturing",
                  "Analytics dashboards for executive reporting",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <ArrowUpRight
                      size={16}
                      className="text-accent flex-shrink-0"
                    />
                    <span className="text-primary font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={200}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="text-center p-8 bg-white rounded-2xl border border-border shadow-sm hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="w-12 h-12 mx-auto rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                    <stat.icon size={24} className="text-secondary" />
                  </div>
                  <div className="text-3xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
