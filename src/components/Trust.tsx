import { CheckCircle, Users, Shield } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const trustPoints = [
  {
    icon: CheckCircle,
    text: "Real-world Zoho One implementation",
  },
  {
    icon: Shield,
    text: "CRM, SalesIQ, Desk, Marketing Automation",
  },
  {
    icon: Users,
    text: "Integrated telephony and automation systems",
  },
];

export default function Trust() {
  return (
    <section className="py-20 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <div className="text-center">
            <p className="text-lg sm:text-xl font-semibold text-primary">
              Trusted by real operations with{" "}
              <span className="text-secondary">50+ active users</span>
            </p>
          </div>
        </AnimateOnScroll>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {trustPoints.map((point, i) => (
            <AnimateOnScroll key={i} delay={i * 150}>
              <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-border hover:border-secondary/30 hover:shadow-lg transition-all duration-300">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <point.icon size={20} className="text-accent" />
                </div>
                <p className="text-base font-medium text-primary leading-relaxed">
                  {point.text}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
