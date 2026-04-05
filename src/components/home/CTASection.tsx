import Link from "next/link";
import { Phone } from "lucide-react";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";

export default function CTASection() {
  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Decorative accent elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/4" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-4">
          Begin Your Journey
        </p>
        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6 leading-tight">
          Ready to Transform
          <br />
          <span className="text-accent">Your Smile?</span>
        </h2>
        <p className="text-white/70 text-lg max-w-xl mx-auto mb-10">
          Book your appointment today and experience the Pearl Dental difference — where
          every visit is as comfortable as it is transformative.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base px-10 py-6 h-auto shadow-lg shadow-accent/20"
            )}
          >
            Book Your Appointment
          </Link>
          <a
            href="tel:4254852978"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "border-white/30 text-white hover:bg-white/10 hover:border-white/50 font-semibold text-base px-10 py-6 h-auto bg-transparent flex items-center gap-2"
            )}
          >
            <Phone className="h-4 w-4" />
            425-485-2978
          </a>
        </div>
        <p className="text-white/40 text-xs mt-8">
          Serving Bothell · Kirkland · Woodinville, Washington
        </p>
      </div>
    </section>
  );
}
