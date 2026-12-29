export type ProjectType = "Websites" | "Branding" | "Print";

export type Project = {
  slug: string;
  name: string;
  category: ProjectType;
  type: string;
  year: string;
  description: string;
  image: string;
  imageAlt: string;
  url: string;
  label: string;
};

export const projects: Project[] = [
  {
    slug: "afterglow-studio",
    name: "Afterglow Studio",
    category: "Websites",
    type: "Website design & development",
    year: "2025",
    description:
      "A warm, editorial digital home for a creative studio built to make every project feel like a first look.",
    image: "photo-1497366754035-f200968a6e72",
    imageAlt: "Light-filled creative studio interior",
    url: "https://example.com",
    label: "AS",
  },
  {
    slug: "kinetic-coffee",
    name: "Kinetic Coffee",
    category: "Websites",
    type: "E-commerce website",
    year: "2025",
    description:
      "A high-energy storefront serving bold coffee, with a fast product journey and a visual identity built for the scroll.",
    image: "photo-1445116572660-236099ec97a0",
    imageAlt: "Modern coffee shop counter",
    url: "https://example.com",
    label: "KC",
  },
  {
    slug: "forma-architecture",
    name: "Forma Architecture",
    category: "Websites",
    type: "Portfolio website",
    year: "2024",
    description:
      "A minimal portfolio that gives the architecture room to speak, pairing expressive imagery with a calm, considered layout.",
    image: "photo-1600607687939-ce8a6c25118c",
    imageAlt: "Contemporary architecture and interior",
    url: "https://example.com",
    label: "FA",
  },
  {
    slug: "northstar-outdoors",
    name: "Northstar Outdoors",
    category: "Branding",
    type: "Logo & brand identity",
    year: "2025",
    description:
      "A trail-ready identity system for a new generation of outdoor explorers. Made to be unmistakable on and off the map.",
    image: "photo-1464822759023-fed622ff2c3b",
    imageAlt: "Mountain range under a dramatic sky",
    url: "https://www.behance.net",
    label: "N°",
  },
  {
    slug: "goodfolk-market",
    name: "Goodfolk Market",
    category: "Branding",
    type: "Logo & brand identity",
    year: "2024",
    description:
      "A friendly, flexible visual identity for a neighborhood market with good things to eat and even better people to meet.",
    image: "photo-1542838132-92c53300491e",
    imageAlt: "Colorful fresh produce at a market",
    url: "https://www.behance.net",
    label: "GF",
  },
  {
    slug: "mono-records",
    name: "Mono Records",
    category: "Branding",
    type: "Logo & brand identity",
    year: "2024",
    description:
      "A sharp, sonic identity for an independent record label that lives between the crate dig and the dance floor.",
    image: "photo-1516280440614-37939bbacd81",
    imageAlt: "Musician performing on stage",
    url: "https://www.behance.net",
    label: "M.",
  },
  {
    slug: "electric-dreams",
    name: "Electric Dreams",
    category: "Print",
    type: "Poster & print design",
    year: "2025",
    description:
      "A punchy event poster series for a late-night celebration of electronic music and art.",
    image: "photo-1470225620780-dba8ba36b745",
    imageAlt: "Crowd at a colorful live music event",
    url: "https://www.behance.net",
    label: "ED",
  },
  {
    slug: "city-in-bloom",
    name: "City in Bloom",
    category: "Print",
    type: "Poster & print design",
    year: "2024",
    description:
      "A bright print campaign celebrating the small independent gardens putting a little wild back in the city.",
    image: "photo-1490750967868-88aa4486c946",
    imageAlt: "Fresh flowers in soft afternoon light",
    url: "https://www.behance.net",
    label: "CB",
  },
];
