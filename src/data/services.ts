export interface Service {
  name: string;
  description?: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  icon: string;
  tagline: string;
  description: string;
  services: Service[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "general",
    title: "General & Family",
    icon: "Heart",
    tagline: "Care for the whole family",
    description:
      "Comprehensive preventive and general dentistry to keep your entire family's smile healthy at every age. We make dental visits comfortable and stress-free.",
    services: [
      { name: "Professional Cleanings & Preventive Care" },
      { name: "Routine Oral Exams" },
      { name: "Soft Tissue Management" },
      { name: "Root Canals" },
      { name: "Fluoride Treatments" },
      { name: "Tooth Extractions" },
      { name: "Dental Emergency Services" },
      { name: "Children's Dentistry" },
      { name: "Custom Mouth Guards" },
    ],
  },
  {
    id: "restorative",
    title: "Restorative",
    icon: "Shield",
    tagline: "Rebuild your smile",
    description:
      "Advanced restorative treatments designed to repair damaged teeth and restore full function and aesthetics. From single teeth to complete smile rebuilds.",
    services: [
      { name: "Dental Bridges" },
      { name: "Sedation Dentistry" },
      { name: "Inlays & Onlays" },
      { name: "Full & Partial Dentures" },
      { name: "Full-Mouth Reconstruction" },
      { name: "Tooth-Colored Fillings" },
    ],
  },
  {
    id: "cosmetic",
    title: "Cosmetic",
    icon: "Sparkles",
    tagline: "Transform your smile",
    description:
      "From subtle enhancements to complete smile makeovers, our cosmetic dentistry services are artistically crafted to give you the radiant, confident smile you deserve.",
    services: [
      { name: "ZOOM!® Teeth Whitening" },
      { name: "Porcelain Veneers" },
      { name: "Dental Bonding" },
      { name: "Smile Makeovers" },
    ],
  },
  {
    id: "implants",
    title: "Implants",
    icon: "Star",
    tagline: "Permanent tooth replacement",
    description:
      "Dental implants are the gold standard for replacing missing or failing teeth — a permanent, natural-looking solution that preserves your jawbone and restores full function.",
    services: [
      {
        name: "Dental Implants",
        description:
          "A permanent solution to lost and decaying teeth that looks, feels, and functions just like your natural teeth.",
      },
    ],
  },
];
