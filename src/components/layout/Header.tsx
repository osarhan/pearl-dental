"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { buttonVariants } from "@/lib/button-variants";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span
              className={cn(
                "text-xl font-bold tracking-wide transition-colors",
                scrolled ? "text-foreground" : "text-white"
              )}
            >
              <span className="text-accent">Pearl</span> Dental Center
            </span>
            <span
              className={cn(
                "text-[10px] tracking-[0.2em] uppercase font-medium transition-colors",
                scrolled ? "text-muted-foreground" : "text-white/70"
              )}
            >
              Beauty · Health · Confidence
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-accent",
                  pathname === link.href
                    ? "text-accent"
                    : scrolled
                    ? "text-foreground"
                    : "text-white/90"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:4254852978"
              className={cn(
                "flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-accent",
                scrolled ? "text-foreground" : "text-white/90"
              )}
            >
              <Phone className="h-3.5 w-3.5" />
              425-485-2978
            </a>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "default" }),
                "bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-5"
              )}
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(true)}
            className={cn(
              "md:hidden inline-flex items-center justify-center rounded-lg p-2 transition-colors",
              scrolled
                ? "text-foreground hover:bg-muted"
                : "text-white hover:bg-white/10"
            )}
            aria-label="Open navigation menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Sheet */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-80 bg-background">
          <SheetHeader className="text-left pb-6 border-b border-border flex-row items-center justify-between">
            <div>
              <SheetTitle className="text-lg font-bold">
                <span className="text-accent">Pearl</span> Dental Center
              </SheetTitle>
              <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mt-0.5">
                Beauty · Health · Confidence
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors p-1"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </SheetHeader>
          <nav className="flex flex-col gap-1 pt-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "px-3 py-3 rounded-lg text-base font-medium transition-colors hover:bg-muted",
                  pathname === link.href ? "text-accent bg-muted" : "text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="absolute bottom-8 left-6 right-6 flex flex-col gap-3">
            <a
              href="tel:4254852978"
              className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors"
            >
              <Phone className="h-4 w-4 text-accent" />
              425-485-2978
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className={cn(
                buttonVariants({ variant: "default" }),
                "w-full justify-center bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              )}
            >
              Book Appointment
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
