import type { Metadata } from "next";
import Link from "next/link";
import { Heart, Shield, Sparkles, Star, Phone, CheckCircle } from "lucide-react";
import { buttonVariants } from "@/lib/button-variants";
import { serviceCategories } from "@/data/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dental Services",
  description:
    "Explore Pearl Dental Center's full range of services — general & family, restorative, cosmetic dentistry, and dental implants in Bothell, WA.",
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  Shield,
  Sparkles,
  Star,
};

export default function ServicesPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-primary pt-32 pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Our Services
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Complete Dental Care
            <br />
            <span className="text-accent">Under One Roof</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            From routine cleanings to full smile transformations — our team delivers expert care
            across all aspects of dentistry in a warm, spa-like environment.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {serviceCategories.map((category, index) => {
              const Icon = iconMap[category.icon] || Heart;
              const isEven = index % 2 === 0;
              return (
                <div
                  key={category.id}
                  id={category.id}
                  className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
                >
                  {/* Content — alternate sides */}
                  <div className={isEven ? "order-1" : "order-1 lg:order-2"}>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-xs text-accent font-semibold tracking-[0.15em] uppercase">
                          {category.tagline}
                        </p>
                        <h2 className="text-2xl font-bold text-foreground">
                          {category.title} Dentistry
                        </h2>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-8">
                      {category.description}
                    </p>
                    <Link
                      href="/contact"
                      className={cn(
                        buttonVariants({ variant: "default" }),
                        "bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                      )}
                    >
                      Book a Consultation
                    </Link>
                  </div>

                  {/* Services list */}
                  <div className={isEven ? "order-2" : "order-2 lg:order-1"}>
                    <div className="bg-muted/40 rounded-2xl p-6 border border-border">
                      <h3 className="text-sm font-semibold text-foreground mb-4 tracking-wide uppercase">
                        What&apos;s Included
                      </h3>
                      <ul className="space-y-3">
                        {category.services.map((service) => (
                          <li key={service.name} className="flex items-start gap-3 text-sm">
                            <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                            <div>
                              <span className="font-medium text-foreground">{service.name}</span>
                              {service.description && (
                                <p className="text-muted-foreground text-xs mt-0.5">
                                  {service.description}
                                </p>
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/30 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Not sure what you need?
          </h2>
          <p className="text-muted-foreground mb-8">
            Call us or book a consultation — we&apos;ll help you find the right treatment plan
            for your smile goals and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "default" }),
                "bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8"
              )}
            >
              Book an Appointment
            </Link>
            <a
              href="tel:4254852978"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "flex items-center gap-2"
              )}
            >
              <Phone className="h-4 w-4" />
              425-485-2978
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
