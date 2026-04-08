import { Mail } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#differential" },
  { label: "Case Study", href: "#case-study" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-sky-200 text-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="mb-4">
              <Image
                src="/logo-transparent.png"
                alt="MSM Consulting LLC"
                width={240}
                height={107}
                className="h-14 w-auto"
              />
            </div>
            <p className="text-muted text-sm leading-relaxed">
              Zoho implementation and business automation experts. Helping
              companies streamline operations and scale with confidence.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-primary/50 mb-4">
              Quick Links
            </h4>
            <nav className="space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-muted hover:text-secondary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-primary/50 mb-4">
              Contact
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:contact@msmconsultoria.com"
                className="flex items-center gap-2 text-sm text-muted hover:text-secondary transition-colors"
              >
                <Mail size={16} />
                contact@msmconsultoria.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted">
              &copy; {new Date().getFullYear()} MSM Consulting LLC. All rights
              reserved.
            </p>
            <p className="text-sm text-muted">
              msmconsultoria.com
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
