import Link from "next/link";
import { Heart, Shield, Sparkles, Star, ArrowRight } from "lucide-react";
import { serviceCategories } from "@/data/services";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  Shield,
  Sparkles,
  Star,
};

export default function ServicesOverview() {
  return (
    <section className="py-20 bg-muted/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Our Services
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Complete Dental Care Under One Roof
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Whether you need a routine cleaning or a full smile transformation, Pearl Dental
            Center has the expertise and technology to deliver exceptional results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCategories.map((category) => {
            const Icon = iconMap[category.icon] || Heart;
            return (
              <Link
                key={category.id}
                href={`/services#${category.id}`}
                className="group bg-card rounded-2xl p-6 border border-border hover:border-accent/40 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/5 flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors">
                  <Icon className="h-5 w-5 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h3 className="text-base font-bold text-foreground mb-1">
                  {category.title} Dentistry
                </h3>
                <p className="text-xs text-accent font-medium mb-4">{category.tagline}</p>
                <ul className="space-y-1.5 mb-6">
                  {category.services.slice(0, 4).map((service) => (
                    <li
                      key={service.name}
                      className="text-muted-foreground text-xs flex items-start gap-2"
                    >
                      <div className="w-1 h-1 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                      {service.name}
                    </li>
                  ))}
                  {category.services.length > 4 && (
                    <li className="text-muted-foreground/60 text-xs pl-3">
                      +{category.services.length - 4} more
                    </li>
                  )}
                </ul>
                <div className="flex items-center gap-1 text-accent text-xs font-semibold group-hover:gap-2 transition-all">
                  Learn more <ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80 transition-colors"
          >
            View all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
