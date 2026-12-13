// Central place for links and copy the client may need to update.

export const links = {
  donate: "https://paypal.com/us/fundraiser/charity/2832904",
  waysToGive: "https://www.collaborising.com/ways-to-give",
  volunteer: "https://www.collaborising.com/ways-to-help",
  applySupportProgram:
    "https://docs.google.com/forms/d/1BjPX10sumAS9lEoRrvZDByZ3D8olpvZtBHSQH3diygQ/viewform",
  facebook: "https://www.facebook.com/Collaborising/",
  instagram: "https://www.instagram.com/collaborising/",
  email: "collaborising@gmail.com",
  phone: "(954) 736-8343",
  phoneHref: "tel:+19547368343",
};

export const nav = [
  { label: "Programs", href: "/programs" },
  { label: "About", href: "/about" },
  { label: "Leadership", href: "/leadership" },
  { label: "Get Involved", href: "/#help" },
  { label: "Contact", href: "#contact" },
];

export const programs = [
  {
    id: "financial",
    pillar: "Financial Education",
    title: "Financial Freedom",
    brand: "Points Are Power",
    description:
      "Learn credit and points-and-miles strategy that opens doors to travel and opportunity, built for people who have been left out of it.",
    image: "financial",
    href: "https://pointsarepower.com/",
    cta: "See how it works",
  },
  {
    id: "spiritual",
    pillar: "Spiritual Alignment",
    title: "Aligned Heart & Soul",
    brand: "Spirit-led coaching",
    description:
      "Spirit-led coaching and inner-healing practices to break old cycles and reconnect with who you were created to be.",
    image: "spiritual",
    href: "https://alignedheartsoul.com/",
    cta: "Discover the program",
  },
  {
    id: "renewal",
    pillar: "Restorative Renewal",
    title: "Restorative Spaces",
    brand: "A week of rest in Mazatlán",
    description:
      "A one-week restorative stay in Mazatlán, Mexico, for social justice workers of color and others carrying heavy loads. Sliding-scale, subsidized lodging.",
    image: "renewal",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSeIXFDt807V9osaFg4bHfyP6FITuUPRU99AD9fJf6OKzOEf3A/viewform?usp=dialog",
    cta: "Apply for support",
  },
] as const;

// TODO(client): replace with real impact numbers, e.g.
// { value: "10+", label: "Years advocating for the unhoused" },
// { value: "500+", label: "People helped build lasting stability" }.
// Only verified facts are shown until then.
export const proof = [
  { value: "501(c)(3)", label: "Registered U.S. nonprofit" },
  { value: "2", label: "Communities served: Richmond, CA & Mazatlán, MX" },
  { value: "3", label: "Holistic programs for lasting change" },
];
