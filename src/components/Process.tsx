import {
  Search,
  PenTool,
  Rocket,
  Zap,
  HeadphonesIcon,
} from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discovery & Analysis",
    description:
      "We assess your current systems, workflows, and goals to build a comprehensive implementation roadmap.",
  },
  {
    icon: PenTool,
    number: "02",
    title: "System Design",
    description:
      "Custom architecture design tailored to your team size, processes, and growth trajectory.",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Implementation",
    description:
      "Full deployment of Zoho products with data migration, custom modules, and team onboarding.",
  },
  {
    icon: Zap,
    number: "04",
    title: "Automation & Integration",
    description:
      "Workflow automation, third-party integrations, and custom API connections to maximize efficiency.",
  },
  {
    icon: HeadphonesIcon,
    number: "05",
    title: "Optimization & Support",
    description:
      "Ongoing monitoring, optimization, and dedicated support to ensure continued success.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold text-secondary uppercase tracking-wider">
              How We Work
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary">
              Our Proven Process
            </h2>
            <p className="mt-4 text-muted text-lg">
              A structured approach that delivers results at every stage.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="relative">
          <div className="hidden lg:block absolute top-24 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-secondary/20 via-secondary/40 to-secondary/20" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <AnimateOnScroll key={i} delay={i * 100}>
                <div className="relative text-center group">
                  <div className="relative z-10 w-16 h-16 mx-auto rounded-2xl bg-secondary/10 group-hover:bg-secondary group-hover:shadow-lg group-hover:shadow-secondary/25 flex items-center justify-center transition-all duration-300">
                    <step.icon
                      size={28}
                      className="text-secondary group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <span className="inline-block mt-4 text-xs font-bold text-secondary/60 tracking-widest">
                    STEP {step.number}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
