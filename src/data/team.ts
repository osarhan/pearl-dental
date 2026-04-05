export interface TeamMember {
  id: string;
  name: string;
  title: string;
  initials: string;
  shortBio: string;
  fullBio: string;
  credentials: string[];
  specialties: string[];
}

export const teamMembers: TeamMember[] = [
  {
    id: "jazaeri",
    name: "Dr. Hassan Jazaeri",
    title: "Founder & Lead Dentist",
    initials: "HJ",
    shortBio:
      "Founder of Pearl Dental Center and one of the most highly regarded cosmetic dentists in the Bothell and Kirkland area.",
    fullBio:
      "Dr. Hassan Jazaeri founded Pearl Dental Center with a singular vision: to combine exceptional cosmetic artistry with comprehensive family care in an environment where every patient feels valued and at ease. A graduate of Case Western Reserve University, Dr. Jazaeri was honored as \"Resident of the Year\" by the CWRU faculty and was selected among the top 14% of his graduating class. He completed an Advanced Education in General Dentistry (AEGD) program, adding 13 months of specialized training in complex dental treatment and hospital-based procedures. His dedication to continuous learning and patient-centered care has made him a trusted name in the greater Bothell community.",
    credentials: [
      "Doctor of Dental Surgery, Case Western Reserve University",
      "\"Resident of the Year\" — CWRU Faculty Recognition",
      "Advanced Education in General Dentistry (AEGD)",
      "Top 14% of Graduating Class",
      "13 Months Specialized Hospital & Complex Dental Training",
    ],
    specialties: ["Cosmetic Dentistry", "Smile Makeovers", "Complex Restorations"],
  },
  {
    id: "niazi",
    name: "Dr. Arash Niazi",
    title: "Associate Dentist",
    initials: "AN",
    shortBio:
      "A highly credentialed cosmetic and family dentist with membership in the American Academy of Cosmetic Dentistry.",
    fullBio:
      "Dr. Arash Niazi brings a wealth of expertise in general, restorative, cosmetic, and implant dentistry to the Pearl Dental team. A graduate of Case Western Reserve University, Dr. Niazi is a proud member of the Seattle-King County Dental Society, the American Academy of Cosmetic Dentistry (AACD), and Phi Beta Kappa honor society — a testament to his academic excellence and professional commitment. With a private practice in Gig Harbor and his role at Pearl Dental Center, Dr. Niazi is widely recognized as one of the top cosmetic dentists in the Bothell and Kirkland community.",
    credentials: [
      "Doctor of Dental Surgery, Case Western Reserve University",
      "Member, American Academy of Cosmetic Dentistry (AACD)",
      "Member, Seattle-King County Dental Society",
      "Member, Phi Beta Kappa Honor Society",
    ],
    specialties: ["Cosmetic Dentistry", "Implant Dentistry", "Restorative Dentistry"],
  },
];

export const staffMembers = [
  {
    id: "mel",
    name: "Mel",
    title: "Office Manager",
    initials: "M",
    bio: "Mel is the heart of Pearl Dental Center's daily operations. Known for her warmth, flexibility, and genuine care for every patient, Mel works tirelessly to ensure your scheduling needs are met — no matter how busy life gets. Patients frequently call her out by name in their reviews, and it's easy to see why.",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Alan Alaa Yassin",
    rating: 5,
    text: "So professional and accommodating. Dr. Jazaeri and staff make you feel welcomed and put you in ease!",
  },
  {
    id: 2,
    name: "Osama Khalaf",
    rating: 5,
    text: "This office is staffed with people who truly care about you as a patient...We drive from an hour away because Dr. Jazaeri takes such great care of us, and Mel (office manager) is always helping us find an appointment that fits our tough schedule. The office is immaculate...I actually enjoy going to the dentist :)",
  },
  {
    id: 3,
    name: "Verified Patient",
    rating: 5,
    text: "Absolutely love this dental office. The team is incredibly knowledgeable, gentle, and thorough. I've been coming here for years and would not go anywhere else. Highly recommend to anyone looking for a top-notch dental experience.",
  },
];
