import Link from "next/link";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  { href: "/services#general", label: "General & Family" },
  { href: "/services#restorative", label: "Restorative" },
  { href: "/services#cosmetic", label: "Cosmetic" },
  { href: "/services#implants", label: "Implants" },
];

const hours = [
  { day: "Monday – Friday", time: "9:00 AM – 5:00 PM" },
  { day: "Saturday", time: "By Appointment" },
  { day: "Sunday", time: "Closed" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <p className="text-xl font-bold tracking-wide">
                <span className="text-accent">Pearl</span> Dental Center
              </p>
              <p className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60 mt-1">
                Beauty · Health · Confidence
              </p>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              Exceptional cosmetic and family dentistry in a spa-like setting.
              Proudly serving Bothell, Kirkland, and Woodinville, WA.
            </p>
            <a
              href="https://www.facebook.com/PearlDentalCtr/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-accent transition-colors text-sm"
            >
              <ExternalLink className="h-4 w-4" />
              Follow us on Facebook
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase text-accent mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase text-accent mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase text-accent mb-5">
              Visit Us
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                <address className="text-primary-foreground/70 text-sm not-italic leading-relaxed">
                  12900 NE 180th St #210
                  <br />
                  Bothell, WA 98011
                </address>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                <a
                  href="tel:4254852978"
                  className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
                >
                  425-485-2978
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                <ul className="text-primary-foreground/70 text-sm space-y-1">
                  {hours.map((h) => (
                    <li key={h.day}>
                      <span className="text-primary-foreground/90">{h.day}:</span>{" "}
                      {h.time}
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-primary-foreground/10" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-primary-foreground/50 text-xs">
          <p>© {new Date().getFullYear()} Pearl Dental Center. All rights reserved.</p>
          <p>12900 NE 180th St #210, Bothell, WA 98011 · 425-485-2978</p>
        </div>
      </div>
    </footer>
  );
}
