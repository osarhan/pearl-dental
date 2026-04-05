"use client";

import { useEffect, useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/data/team";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(next, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused, current]);

  return (
    <section className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Patient Stories
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            What Our Patients Say
          </h2>
          <div className="flex items-center justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-accent text-accent" />
            ))}
            <span className="text-white/60 text-sm ml-2">5.0 · 76+ reviews</span>
          </div>
        </div>

        {/* Testimonial carousel */}
        <div
          className="max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-8 sm:p-10 border border-white/10 min-h-[220px] flex flex-col justify-between">
            {/* Quote */}
            <div>
              <div className="text-accent text-4xl font-serif leading-none mb-4">&ldquo;</div>
              <p className="text-white/85 text-lg leading-relaxed mb-6">
                {testimonials[current].text}
              </p>
            </div>

            {/* Attribution */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                <span className="text-accent font-bold text-sm">
                  {testimonials[current].name.charAt(0)}
                </span>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{testimonials[current].name}</p>
                <div className="flex gap-0.5 mt-0.5">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-accent text-accent" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <Button
              variant="ghost"
              size="icon"
              onClick={prev}
              className="text-white/60 hover:text-white hover:bg-white/10 rounded-full"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={cn(
                    "rounded-full transition-all duration-300",
                    i === current
                      ? "w-6 h-2 bg-accent"
                      : "w-2 h-2 bg-white/30 hover:bg-white/50"
                  )}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={next}
              className="text-white/60 hover:text-white hover:bg-white/10 rounded-full"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
