import Link from "next/link";
import { Award, ArrowRight } from "lucide-react";
import { teamMembers } from "@/data/team";
import { Badge } from "@/components/ui/badge";

export default function Team() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Meet the Team
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Expert Dentists, Genuine Care
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Both Dr. Jazaeri and Dr. Niazi are Case Western Reserve University graduates
            with extensive training in cosmetic and family dentistry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-card rounded-2xl border border-border overflow-hidden hover:border-accent/30 hover:shadow-lg transition-all duration-300 group"
            >
              {/* Photo placeholder */}
              <div className="relative h-56 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-primary/15 border-4 border-white shadow-lg flex items-center justify-center">
                  <span className="text-3xl font-bold text-primary/60">{member.initials}</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex flex-wrap gap-1.5">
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

              {/* Info */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground">{member.name}</h3>
                <p className="text-accent text-sm font-medium mb-3">{member.title}</p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {member.shortBio}
                </p>

                {/* Top credentials */}
                <ul className="space-y-1.5">
                  {member.credentials.slice(0, 2).map((cred) => (
                    <li key={cred} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <Award className="h-3.5 w-3.5 text-accent flex-shrink-0 mt-0.5" />
                      {cred}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80 transition-colors"
          >
            Learn more about our team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
