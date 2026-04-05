import Link from "next/link";
import { Phone, Star, ChevronDown } from "lucide-react";
import { buttonVariants } from "@/lib/button-variants";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-[#0f1e30]" />

      {/* Decorative dot grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Warm accent glows */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-2xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Social proof badge */}
          <div className="flex items-center gap-2 mb-8">
            <Badge className="bg-accent/20 text-accent border-accent/30 hover:bg-accent/20 px-4 py-1.5 text-sm">
              <Star className="h-3.5 w-3.5 mr-1.5 fill-accent text-accent" />
              5.0 Stars · 76+ Verified Reviews
            </Badge>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6">
            Your Smile.
            <br />
            <span className="text-accent">Your Confidence.</span>
            <br />
            Our Craft.
          </h1>

          <p className="text-xl text-white/75 leading-relaxed mb-4 max-w-2xl">
            Premium cosmetic and family dentistry in Bothell, WA — where advanced technique
            meets spa-like comfort. Serving Bothell, Kirkland, and Woodinville.
          </p>

          <p className="text-sm tracking-[0.25em] uppercase text-accent/80 font-medium mb-10">
            Beauty · Health · Confidence
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base px-8 py-6 h-auto shadow-lg shadow-accent/20"
              )}
            >
              Book an Appointment
            </Link>
            <a
              href="tel:4254852978"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/30 text-white hover:bg-white/10 hover:border-white/50 font-semibold text-base px-8 py-6 h-auto bg-transparent flex items-center gap-2"
              )}
            >
              <Phone className="h-4 w-4" />
              Call 425-485-2978
            </a>
          </div>

          {/* Trust markers */}
          <div className="flex flex-wrap gap-6 mt-12 pt-10 border-t border-white/10">
            {[
              "Cosmetic & Family Dentistry",
              "Conscious Sedation Available",
              "Same-Day Emergency Care",
              "CareCredit Financing",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-white/60 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 animate-bounce">
        <ChevronDown className="h-6 w-6" />
      </div>
    </section>
  );
}
