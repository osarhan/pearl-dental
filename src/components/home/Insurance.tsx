import { CreditCard, CheckCircle } from "lucide-react";

const insuranceFacts = [
  "We welcome most major dental insurance plans",
  "Direct billing to your insurance provider",
  "Coverage estimates provided before treatment",
  "FSA and HSA payments accepted",
];

const financingFacts = [
  "CareCredit financing available",
  "Flexible payment plans to fit your budget",
  "Apply online in minutes",
  "Low-interest and interest-free options",
];

export default function Insurance() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Insurance & Financing
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Exceptional Care Made Accessible
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We believe everyone deserves a beautiful, healthy smile. We work with most
            insurance plans and offer flexible financing options.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Insurance */}
          <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
              <CheckCircle className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">We Accept Insurance</h3>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Pearl Dental Center is proud to work with most major dental insurance providers.
              Our team handles the paperwork so you can focus on your care.
            </p>
            <ul className="space-y-3">
              {insuranceFacts.map((fact) => (
                <li key={fact} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                  {fact}
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground/60 mt-6">
              Please contact us to verify your specific plan coverage.
            </p>
          </div>

          {/* Financing */}
          <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
              <CreditCard className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">Flexible Financing</h3>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Don&apos;t let cost stand between you and the smile you deserve. We offer financing
              through CareCredit to make your treatment affordable and stress-free.
            </p>
            <ul className="space-y-3">
              {financingFacts.map((fact) => (
                <li key={fact} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                  {fact}
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground/60 mt-6">
              Ask our front desk about CareCredit at your next visit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
