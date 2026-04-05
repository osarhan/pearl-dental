import { MapPin, Phone, Clock } from "lucide-react";

const hours = [
  { day: "Monday", time: "9:00 AM – 5:00 PM" },
  { day: "Tuesday", time: "9:00 AM – 5:00 PM" },
  { day: "Wednesday", time: "9:00 AM – 5:00 PM" },
  { day: "Thursday", time: "9:00 AM – 5:00 PM" },
  { day: "Friday", time: "9:00 AM – 5:00 PM" },
  { day: "Saturday", time: "By Appointment" },
  { day: "Sunday", time: "Closed" },
];

export default function ContactSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Find Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Visit Pearl Dental Center
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Conveniently located in Bothell, WA — easily accessible from Kirkland and Woodinville.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden border border-border shadow-sm min-h-[300px]">
            <iframe
              title="Pearl Dental Center location map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d96308.34893388124!2d-122.27203478789666!3d47.77293591980111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54900e812f094fbd%3A0x788b56c63dd187f1!2sPearl%20Dental%20Center!5e0!3m2!1sen!2sus!4v1775355339248!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "300px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Contact info */}
          <div className="flex flex-col gap-6">
            {/* Address */}
            <div className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">Address</h3>
                  <address className="text-muted-foreground text-sm not-italic leading-relaxed">
                    12900 NE 180th St #210
                    <br />
                    Bothell, WA 98011
                  </address>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=12900+NE+180th+St+%23210+Bothell+WA+98011"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-accent hover:text-accent/80 font-medium transition-colors"
              >
                Get directions →
              </a>
            </div>

            {/* Phone */}
            <div className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">Phone</h3>
                  <a
                    href="tel:4254852978"
                    className="text-muted-foreground text-sm hover:text-accent transition-colors font-medium"
                  >
                    425-485-2978
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-card rounded-2xl p-6 border border-border flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-4 w-4 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground text-sm">Office Hours</h3>
              </div>
              <table className="w-full text-xs">
                <tbody className="divide-y divide-border">
                  {hours.map((h) => (
                    <tr key={h.day}>
                      <td className="py-1.5 text-foreground font-medium">{h.day}</td>
                      <td className="py-1.5 text-muted-foreground text-right">{h.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
