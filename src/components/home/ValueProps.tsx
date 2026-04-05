import { Users, Zap, Heart } from "lucide-react";

const values = [
  {
    icon: Users,
    title: "Family & Cosmetic Care",
    description:
      "From your child's first cleaning to a complete smile makeover — we offer comprehensive care for every member of your family at every stage of life.",
  },
  {
    icon: Zap,
    title: "Advanced Technology",
    description:
      "CAESY patient education, intraoral cameras, digital X-rays, and ZOOM!® whitening. We invest in technology so your care is faster, more precise, and more comfortable.",
  },
  {
    icon: Heart,
    title: "Spa-Like Comfort",
    description:
      "Massage chairs, cozy blankets, music headsets, conscious sedation, and aromatherapy. We've reimagined the dental visit as a moment of self-care.",
  },
];

export default function ValueProps() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Why Choose Pearl Dental
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Dentistry Done Differently
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{value.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
