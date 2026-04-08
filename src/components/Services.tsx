import {
  Database,
  Cog,
  MessageSquare,
  Plug,
  Phone,
} from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const services = [
  {
    icon: Database,
    title: "Zoho CRM Implementation",
    description:
      "Full CRM setup and customization tailored to your sales process. Pipeline management, lead scoring, and automated follow-ups.",
  },
  {
    icon: Cog,
    title: "Business Process Automation",
    description:
      "Eliminate manual tasks with intelligent workflows, approval processes, and automated data routing across your organization.",
  },
  {
    icon: MessageSquare,
    title: "Zoho SalesIQ & Customer Engagement",
    description:
      "Real-time visitor tracking, live chat, and AI-powered chatbots to convert website visitors into qualified leads.",
  },
  {
    icon: Plug,
    title: "Custom Integrations",
    description:
      "Seamless connections between Zoho and third-party tools using APIs, n8n, Supabase, and custom middleware solutions.",
  },
  {
    icon: Phone,
    title: "Omnichannel Communication",
    description:
      "Unified SMS, WhatsApp, and Voice communication channels integrated directly into your CRM and support workflows.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold text-secondary uppercase tracking-wider">
              Our Expertise
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary">
              Comprehensive Zoho Solutions
            </h2>
            <p className="mt-4 text-muted text-lg">
              End-to-end implementation and automation services to transform your
              business operations.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <AnimateOnScroll key={i} delay={i * 100}>
              <div className="group h-full p-8 bg-surface rounded-2xl border border-border hover:border-secondary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 group-hover:bg-secondary/20 flex items-center justify-center transition-colors duration-300">
                  <service.icon
                    size={24}
                    className="text-secondary"
                  />
                </div>
                <h3 className="mt-6 text-xl font-bold text-primary">
                  {service.title}
                </h3>
                <p className="mt-3 text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
