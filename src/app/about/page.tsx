import type { Metadata } from "next";
import Link from "next/link";
import { Award, Phone } from "lucide-react";
import { buttonVariants } from "@/lib/button-variants";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { teamMembers, staffMembers } from "@/data/team";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Dr. Hassan Jazaeri, Dr. Arash Niazi, and the Pearl Dental Center team — dedicated to delivering exceptional cosmetic and family dentistry in Bothell, WA.",
};

const values = [
  {
    title: "Patient-Centered",
    description:
      "Every decision we make starts with one question: what's best for our patient? Your comfort, preferences, and goals guide every treatment plan.",
  },
  {
    title: "Artistry & Precision",
    description:
      "We believe great dentistry is part science, part art. We bring both to every procedure, from a simple filling to a full smile makeover.",
  },
  {
    title: "Transparent & Educational",
    description:
      "We take time to explain your diagnosis, your options, and what to expect — so you always feel informed and empowered, never pressured.",
  },
  {
    title: "Continuous Learning",
    description:
      "Our doctors actively pursue advanced education and training to bring the latest techniques and technologies to our patients.",
  },
];

export default function AboutPage() {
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
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            About Us
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            A Practice Built on
            <br />
            <span className="text-accent">Passion & Precision</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Pearl Dental Center was founded with a clear vision: to deliver world-class dental
            care in an environment where patients feel genuinely cared for — every single time.
          </p>
        </div>
      </section>

      {/* Practice story */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Story visual */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 flex items-center justify-center border border-border">
                <div className="text-center">
                  <p className="text-6xl font-bold text-primary/20 mb-2">15+</p>
                  <p className="text-sm text-muted-foreground">Years of Excellence</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-accent rounded-2xl p-4 shadow-lg">
                <p className="text-accent-foreground font-bold text-2xl">5.0</p>
                <p className="text-accent-foreground/70 text-xs">Star Rating</p>
              </div>
            </div>

            {/* Story text */}
            <div>
              <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-3">
                Our Story
              </p>
              <h2 className="text-3xl font-bold text-foreground mb-5">
                Where Excellence Meets Compassion
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Pearl Dental Center was founded by Dr. Hassan Jazaeri with a singular purpose:
                  to create a dental practice unlike any other in the Bothell area — one that
                  combines the precision of advanced cosmetic dentistry with the warmth of a
                  neighborhood family practice.
                </p>
                <p>
                  From day one, Dr. Jazaeri envisioned a place where patients don&apos;t just
                  tolerate dental visits — they actually look forward to them. That vision is
                  reflected in everything from our spa-like amenities to the genuine relationships
                  we build with every patient and family.
                </p>
                <p>
                  Today, Pearl Dental Center proudly serves Bothell, Kirkland, and Woodinville,
                  earning a perfect 5.0-star rating and the loyalty of patients who drive an hour
                  or more to see our team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Our Values
            </p>
            <h2 className="text-3xl font-bold text-foreground">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-card rounded-2xl p-6 border border-border hover:border-accent/30 transition-colors"
              >
                <h3 className="font-bold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor bios */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Our Doctors
            </p>
            <h2 className="text-3xl font-bold text-foreground">
              Meet the Experts Behind Your Smile
            </h2>
          </div>

          <div className="space-y-16">
            {teamMembers.map((member, index) => (
              <div key={member.id}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
                  {/* Photo placeholder */}
                  <div className={index % 2 !== 0 ? "lg:order-2" : "lg:order-1"}>
                    <div className="aspect-[3/4] max-w-xs mx-auto lg:mx-0 rounded-2xl bg-gradient-to-br from-primary/8 to-accent/8 border border-border flex items-center justify-center relative">
                      <div className="w-28 h-28 rounded-full bg-primary/15 border-4 border-white shadow-lg flex items-center justify-center">
                        <span className="text-4xl font-bold text-primary/50">{member.initials}</span>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex flex-wrap gap-1.5 justify-center">
                          {member.specialties.map((s) => (
                            <Badge
                              key={s}
                              variant="secondary"
                              className="text-[10px] bg-white/80 text-foreground border-0"
                            >
                              {s}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  <div className={cn("lg:col-span-2", index % 2 !== 0 ? "lg:order-1" : "lg:order-2")}>
                    <h3 className="text-2xl font-bold text-foreground mb-1">{member.name}</h3>
                    <p className="text-accent font-semibold text-sm mb-5">{member.title}</p>
                    <p className="text-muted-foreground leading-relaxed mb-8">{member.fullBio}</p>

                    <div>
                      <h4 className="text-xs font-semibold text-foreground tracking-[0.15em] uppercase mb-4">
                        Education & Credentials
                      </h4>
                      <ul className="space-y-2.5">
                        {member.credentials.map((cred) => (
                          <li key={cred} className="flex items-start gap-3 text-sm text-muted-foreground">
                            <Award className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                            {cred}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                {index < teamMembers.length - 1 && (
                  <Separator className="mt-16" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Staff spotlight */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Our Team
            </p>
            <h2 className="text-2xl font-bold text-foreground">The Faces You&apos;ll Love</h2>
          </div>
          {staffMembers.map((staff) => (
            <div
              key={staff.id}
              className="bg-card rounded-2xl p-8 border border-border flex flex-col sm:flex-row gap-6 items-start"
            >
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xl font-bold text-accent">{staff.initials}</span>
              </div>
              <div>
                <h3 className="font-bold text-foreground text-lg">{staff.name}</h3>
                <p className="text-accent text-sm font-medium mb-3">{staff.title}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{staff.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Ready to experience the Pearl difference?
          </h2>
          <p className="text-white/70 mb-8">
            We&apos;d love to welcome you to our family. Book an appointment or give us a call.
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
                "border-white/30 text-white hover:bg-white/10 bg-transparent flex items-center gap-2"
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
