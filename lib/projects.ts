export type ProjectType = "Websites" | "Branding" | "Print";

export type Project = {
  slug: string;
  name: string;
  category: ProjectType;
  type: string;
  year: string;
  description: string;
  image: string;
  detailImage: string;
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
    image: "/images/website-1-grid.png",
    detailImage: "/images/website-1-detail.webp",
    imageAlt: "Casa de Luca website design preview",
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
    image: "/images/website-2-grid.png",
    detailImage: "/images/website-2-detail.webp",
    imageAlt: "Website design preview",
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
    image: "/images/website-3-grid.png",
    detailImage: "/images/website-3-detail.webp",
    imageAlt: "Website design preview",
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
    image: "/images/logo-1-grid.png",
    detailImage: "/images/logo-1-detail.png",
    imageAlt: "Logo and branding project preview",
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
    image: "/images/logo-2-grid.png",
    detailImage: "/images/logo-2-detail.png",
    imageAlt: "Logo and branding project preview",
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
    image: "/images/logo-3-grid.png",
    detailImage: "/images/logo-3-detail.png",
    imageAlt: "Logo and branding project preview",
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
    image: "/images/poster-1.png",
    detailImage: "/images/poster-1.png",
    imageAlt: "Poster design project preview",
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
    image: "/images/poster-2.png",
    detailImage: "/images/poster-2.png",
    imageAlt: "Poster design project preview",
    url: "https://www.behance.net",
    label: "CB",
  },
];
