// Phoenix Gym: a website concept by VAGO WEB, shown with the gym's permission.
//
// This file is the single source for every business detail the demo shows.
// Replace a value ONLY with information Phoenix Gym has confirmed in writing,
// and record who confirmed it and when in a comment beside it.
// Until then, values stay null (or isSample: true) and the site shows clearly
// marked sample content instead of presenting it as the gym's real details.

export const concept = {
  label:
    "A website concept by VAGO WEB for Phoenix Gym, Rohini, shown with the gym\u2019s permission. This is not the gym\u2019s official website.",
  shortLabel: "VAGO WEB concept \u00b7 Not the gym\u2019s official site",
  exitUrl: "https://vagoweb.com/#templates",
  requestUrl: "https://vagoweb.com/template-request?template=phoenix-gym",
  demoNotice:
    "This is a website concept, so your message was not sent. To reach Phoenix Gym, please contact the gym directly.",
};

// Confirmed business details. null = not confirmed yet.
export const gymDetails = {
  address: null, // e.g. "Street, Area, Rohini, Delhi" (confirmed by ..., on ...)
  phone: null, // display form, e.g. "+91 ....." (only if the gym agrees to receive calls from the demo)
  instagramHandle: null, // e.g. "@handle" (only if confirmed as the gym's official account)
  instagramUrl: null,
  mapsUrl: null, // official Google Maps listing URL
  hours: null, // e.g. { days: "Monday \u2013 Sunday", time: "6:00 AM \u2013 10:30 PM" }
  stats: null, // e.g. [{ value: "1,000+", label: "Members" }] (confirmed figures only)
};

// Shown in place of unconfirmed details, always with a "Sample" tag.
export const placeholders = {
  address: "Address shown here",
  phone: "+91 00000 00000",
  instagram: "@yourgym",
  hoursDays: "Hours shown here",
  hoursTime: "",
};

// Sample coaches. Replace with real coaches only with each coach's consent.
export const coaches = [
  {
    isSample: true,
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=85",
    role: "Strength Coach",
    name: "Coach Name",
    description:
      "Focused on strength development, technique, and progressive training.",
  },
  {
    isSample: true,
    image:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=85",
    role: "Personal Trainer",
    name: "Coach Name",
    description:
      "Helping members build consistency, confidence, and better training habits.",
  },
  {
    isSample: true,
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=85",
    role: "Fitness Coach",
    name: "Coach Name",
    description:
      "Focused on functional training, conditioning, and overall fitness.",
  },
];

// Sample membership plans. Real prices only when the gym confirms them (with the date).
export const plans = [
  {
    isSample: true,
    duration: "3 Months",
    price: "\u20b9X,XXX",
    monthlyPrice: null,
    features: [
      "Full gym access",
      "Cardio equipment",
      "Strength equipment",
      "Locker access",
    ],
  },
  {
    isSample: true,
    duration: "6 Months",
    price: "\u20b9X,XXX",
    monthlyPrice: null,
    popular: true, // highlighted card design
    badge: null, // e.g. "Most Popular", only if the gym confirms it
    features: [
      "Everything in 3 Months",
      "Fitness assessment",
      "Trainer guidance",
      "Group training sessions",
    ],
  },
  {
    isSample: true,
    duration: "1 Year",
    price: "\u20b9X,XXX",
    monthlyPrice: null,
    features: [
      "Everything in 6 Months",
      "Personal training guidance",
      "Personalized workout plan",
      "Progress tracking",
    ],
  },
];

// Gallery photos are stock sample imagery until the gym supplies or approves real photos.
export const photosAreReal = false;
