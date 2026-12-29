// Single source of truth for entity facts. Values from the NC Articles of
// Organization (SOSID 3098557, filed 2025-08-04) and the brand guidelines.
const TAGLINE_LINES = ["Smart software", "for the age of", "intelligence"] as const;
const TAGLINE = TAGLINE_LINES.join(" ");

export const SITE = {
  name: "Huber Software",
  legalName: "Huber Software LLC",
  domain: "hubersoftware.com",
  url: "https://hubersoftware.com",
  foundingDate: "2025-08-04",
  tagline: TAGLINE,
  taglineLines: TAGLINE_LINES,
  socialImage: "/og.png?v=20261229-3",
  description:
    `${TAGLINE}. Product engineering, AI systems and white-label development by Huber Software, a three-person team in Long Beach.`,
  email: "wes@hubersoftware.com",
  partnershipsEmail: "tripp@hubersoftware.com",
  address: {
    street: "1516 East 2nd Street, #2",
    city: "Long Beach",
    region: "CA",
    postalCode: "90802",
    country: "US",
  },
  locationLine: "Long Beach, California",
  sameAs: [
    "https://github.com/wbaxterh",
    "https://www.upwork.com/freelancers/~01387050d017e0878f",
    "https://www.linkedin.com/company/huber-software",
  ],
  // Optional integrations, wired via env so no code change is needed later.
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  // Lambda (hubersoftware-contact-form) behind the shared HTTP API; sends
  // via SES from noreply@hubersoftware.com. Source: infra/contact-form/.
  formEndpoint:
    process.env.NEXT_PUBLIC_FORM_ENDPOINT ??
    "https://api.hubersoftware.com/contact/submit",
} as const;
