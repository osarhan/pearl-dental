import type { Metadata } from "next";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact & Book Appointment",
  description:
    "Book an appointment at Pearl Dental Center in Bothell, WA. Call 425-485-2978 or use our contact form. Serving Bothell, Kirkland & Woodinville.",
};

const hours = [
  { day: "Monday", time: "9:00 AM – 5:00 PM", open: true },
  { day: "Tuesday", time: "9:00 AM – 5:00 PM", open: true },
  { day: "Wednesday", time: "9:00 AM – 5:00 PM", open: true },
  { day: "Thursday", time: "9:00 AM – 5:00 PM", open: true },
  { day: "Friday", time: "9:00 AM – 5:00 PM", open: true },
  { day: "Saturday", time: "By Appointment", open: true },
  { day: "Sunday", time: "Closed", open: false },
];

export default function ContactPage() {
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
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Get in Touch
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            We&apos;d Love to
            <br />
            <span className="text-accent">Hear From You</span>
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Book your appointment, ask us a question, or just say hello.
            Our team is ready to help.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Contact form */}
            <div className="lg:col-span-3">
              <div className="bg-card rounded-2xl p-8 border border-border shadow-sm">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  Request an Appointment
                </h2>
                <p className="text-muted-foreground text-sm mb-8">
                  Fill out the form below and we&apos;ll get back to you within one business day
                  to confirm your appointment.
                </p>

                <form
                  action="mailto:info@pearldentalcenter.com"
                  method="POST"
                  encType="text/plain"
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        First Name <span className="text-accent">*</span>
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        required
                        placeholder="Jane"
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm transition-shadow"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lastName"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Last Name <span className="text-accent">*</span>
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        required
                        placeholder="Smith"
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm transition-shadow"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm transition-shadow"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="(425) 555-0100"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm transition-shadow"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Service of Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm transition-shadow"
                    >
                      <option value="">Select a service...</option>
                      <option>General / Preventive Care</option>
                      <option>Teeth Whitening (ZOOM!)</option>
                      <option>Porcelain Veneers</option>
                      <option>Dental Implants</option>
                      <option>Cosmetic Dentistry</option>
                      <option>Restorative Dentistry</option>
                      <option>Emergency Dental Care</option>
                      <option>Other / Not Sure</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Message / Questions
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Tell us a bit about what you're looking for or any questions you have..."
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm transition-shadow resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-6 h-auto text-base"
                  >
                    Send Message
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Prefer to call? Reach us at{" "}
                    <a href="tel:4254852978" className="text-accent hover:text-accent/80 font-medium">
                      425-485-2978
                    </a>
                  </p>
                </form>
              </div>
            </div>

            {/* Contact info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Address */}
              <div className="bg-card rounded-2xl p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground">Our Location</h3>
                </div>
                <address className="text-muted-foreground text-sm not-italic leading-relaxed mb-3">
                  12900 NE 180th St #210
                  <br />
                  Bothell, WA 98011
                </address>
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
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground">Phone</h3>
                </div>
                <a
                  href="tel:4254852978"
                  className="text-xl font-bold text-foreground hover:text-accent transition-colors"
                >
                  425-485-2978
                </a>
                <p className="text-muted-foreground text-xs mt-1">
                  Click to call on mobile
                </p>
              </div>

              {/* Hours */}
              <div className="bg-card rounded-2xl p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground">Office Hours</h3>
                </div>
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-border">
                    {hours.map((h) => (
                      <tr key={h.day}>
                        <td className={`py-2 font-medium ${h.open ? "text-foreground" : "text-muted-foreground"}`}>
                          {h.day}
                        </td>
                        <td className={`py-2 text-right ${h.open ? "text-muted-foreground" : "text-muted-foreground/50"}`}>
                          {h.time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Social */}
              <div className="bg-card rounded-2xl p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <ExternalLink className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground">Follow Us</h3>
                </div>
                <a
                  href="https://www.facebook.com/PearlDentalCtr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  @PearlDentalCtr on Facebook →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden border border-border shadow-sm h-80">
            <iframe
              title="Pearl Dental Center location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d96308.34893388124!2d-122.27203478789666!3d47.77293591980111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54900e812f094fbd%3A0x788b56c63dd187f1!2sPearl%20Dental%20Center!5e0!3m2!1sen!2sus!4v1775355339248!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
