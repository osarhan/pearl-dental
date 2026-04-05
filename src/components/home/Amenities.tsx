import { Armchair, Leaf, Music, Moon, BookOpen, Smile } from "lucide-react";

const amenities = [
  {
    icon: Armchair,
    title: "Massage Chairs",
    description: "Sink into comfort while we take care of your smile.",
  },
  {
    icon: Moon,
    title: "Conscious Sedation",
    description: "Relax completely — sedation options available for anxious patients.",
  },
  {
    icon: Music,
    title: "Music Headsets",
    description: "Tune out the world and enjoy your favorite music during treatment.",
  },
  {
    icon: Leaf,
    title: "Aromatherapy",
    description: "Calming scents to ease your mind and set a peaceful tone.",
  },
  {
    icon: Smile,
    title: "Blankets & Pillows",
    description: "Stay cozy and comfortable from start to finish.",
  },
  {
    icon: BookOpen,
    title: "CAESY® Education",
    description: "Interactive patient education so you're always informed and empowered.",
  },
];

export default function Amenities() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            The Pearl Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            We&apos;ve Reimagined the Dental Visit
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Going to the dentist should feel like a treat, not a chore. Our spa-inspired
            amenities are designed to make every visit a genuinely pleasant experience.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {amenities.map((amenity) => {
            const Icon = amenity.icon;
            return (
              <div
                key={amenity.title}
                className="bg-card rounded-2xl p-5 border border-border text-center hover:border-accent/30 hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-2">{amenity.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed hidden lg:block">
                  {amenity.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Mobile: show descriptions in a list */}
        <div className="mt-8 lg:hidden">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {amenities.map((amenity) => (
              <li
                key={amenity.title}
                className="flex items-start gap-3 bg-card rounded-xl px-4 py-3 border border-border text-sm text-muted-foreground"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                <span>
                  <strong className="text-foreground">{amenity.title}:</strong>{" "}
                  {amenity.description}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
