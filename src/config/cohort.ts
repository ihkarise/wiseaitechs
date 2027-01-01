/**
 * Cohort 1 — the only place cohort copy and the WhatsApp link live.
 * Set enabled to false to hide the banner, nav item and work-with-us card.
 * /cohort then shows closedMessage.
 */
export const cohort = {
  enabled: true,
  title: "Cohort 1 · W1-26/27 — AI Exclusive Classes",
  brandLine: "Wise AI Techs — For All Medicos",
  fee: "₹6,000",
  benefit: "₹2,500 back to buy your own AI tool",
  startDate: "Starting soon",
  whatsappGroupUrl: "https://chat.whatsapp.com/LKsfFjg2Ax0BXyYo84Umv6",
  posterSrc: "/images/cohort-1-poster.webp",
  posterAlt: "Wise AI Techs Cohort 1 W1-26/27 — AI Exclusive Classes for medicos",
  priceAmount: 6000,
  priceCurrency: "INR",
  seoTitle: "Cohort 1 — AI Exclusive Classes for Medicos | Wise AI Techs",
  seoDescription:
    "6 live classes for medicos, with a morning batch and a night batch. Fee ₹6,000.",
  href: "/cohort/",
  navLabel: "Cohort 1",
  navBadge: "New",
  bannerText: "Cohort 1 is open · AI Exclusive Classes · ₹6,000 → View details",
  joinLabel: "Join on WhatsApp",
  joinPendingLabel: "Link coming soon",
  joinNote: "Fee and enrolment are handled personally on WhatsApp.",
  closedMessage: "Enrolment closed",
  facultyHeading: "Faculty",
  faculty: [
    {
      name: "Mr. Joyal Vincent",
      role: "Personal branding & SEO",
      bio: "Personal branding and SEO strategist based in Kerala.",
      href: "https://www.joyalvincent.com/",
      linkLabel: "joyalvincent.com",
      profilePath: "/faculty/joyal-vincent/",
      photoSrc: "/images/faculty-joyal-vincent.webp",
      photoAlt: "Portrait of Mr. Joyal Vincent",
      initials: "JV",
    },
    {
      name: "Dr. Libin Job",
      role: "MD(HOM) Medicine",
      bio: "Founder of Wise AI Techs and Chief Medical Officer at Wise Homeopathy, Kottayam.",
      href: "https://www.wisehomeopathy.com/",
      linkLabel: "wisehomeopathy.com",
      profilePath: "",
      photoSrc: "/images/faculty-libin-job.webp",
      photoAlt: "Portrait of Dr. Libin Job",
      initials: "LJ",
    },
    {
      name: "Dr. Prasanth Gosh K",
      role: "Homeopathy doctor & cinematographer",
      bio: "Filmmaker and homeopathy doctor. Founder of PGK Productions, Calicut.",
      href: "https://www.instagram.com/pgk_productions_calicut/",
      linkLabel: "PGK on Instagram",
      profilePath: "",
      photoSrc: "/images/faculty-prasanth-gosh.webp",
      photoAlt: "Portrait of Dr. Prasanth Gosh K",
      initials: "PG",
    },
  ],
  learnHeading: "What you'll learn",
  learnIntro: "6 live classes",
  classes: [
    "AI video generation: create videos using AI (Class 1)",
    "Your own AI video editor: edit videos with AI",
    "Your own Photoshop expert using AI",
    "Detailed PPTs with AI",
    "Build a small AI tool for your own purpose (an intro to SaaS, not too deep)",
    "Free Pro version included",
  ],
  facultyTopicsIntro: "You also learn from our faculty",
  facultyTopics: [
    "Shoot it: clinic videos on your own phone, with the right light, angle and background (Dr. Prasanth Gosh K)",
    "Get found: personal branding and SEO, so people can find what you make (Mr. Joyal Vincent)",
  ],
  useFor: "Use it for: lectures, seminars and your personal use cases.",
  formatHeading: "Format & batches",
  format: [
    "6 live classes",
    "2 sessions a week",
    "Morning batch AND night batch: if you miss the morning session, join the night one",
  ],
  feeHeading: "Fee & benefit",
  joinHeading: "How to join",
  steps: [
    'Tap "Join on WhatsApp"',
    "We'll message you personally with the details",
    "Confirm your seat with us on WhatsApp",
  ],
  workCardTitle: "Cohort 1 — AI Exclusive Classes",
  providerName: "Wise AI Techs",
} as const;

export function cohortLinkReady(url: string): boolean {
  return url.startsWith("https://") && !url.includes("REPLACE_WITH_LINK");
}
