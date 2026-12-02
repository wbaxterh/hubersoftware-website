import { SITE } from "@/lib/site";
import { HELIO, TRICKBOOK } from "@/lib/products";

// Entity and product facts share constants with the visible pages.
export const dynamic = "force-static";

export function GET() {
  const body = `# ${SITE.name}

> ${SITE.description}

Key facts:
- Legal name: ${SITE.legalName} (North Carolina, founded ${SITE.foundingDate})
- Team: Wes leads software and AI engineering, Kat handles brand and marketing, Tripp handles sales and partnerships
- White-label engineering: software delivery under an agency's brand, with communication and confidentiality agreed before work starts
- Contact: ${SITE.email}

## Services

- [Services overview](${SITE.url}/services): product engineering, white-label engineering, AI engineering, mobile apps, blockchain development, and brand and sales support
- [Contact](${SITE.url}/contact): tell Wes what you are building or what needs fixing

## Proof

- [Work](${SITE.url}/work): products and client platforms, with public product links and client reviews
- [Bluegrass Damage Appraisal](${SITE.url}/work/bluegrass-damage-appraisal): claims platform with three portals on AWS, delivered over six months
- [Helio](${SITE.url}/work/helio): ${HELIO.summary} Current offer: ${HELIO.trial}. Screenshots are product demos with illustrative data, not customer production data.
- [TrickBook](${SITE.url}/work/trick-book): ${TRICKBOOK.summary}
- [AI Support Platform](${SITE.url}/work/ai-support-platform): LangGraph-based voice and chat support, with retrieval, controlled account operations and evaluations
- [About](${SITE.url}/about): the three people you would work with

## Tools

- [Tools and products](${SITE.url}/tools): Backscroll, Helio, TrickBook, a free PDF merger and NDA signing with Huber Software
- [Backscroll](https://backscroll.hubersoftware.com/): local-first Discord chat exporter for Chrome; six file formats, a free 1,000-message cap, optional paid Pro and a separate local agent skill. Manual-install public beta with Discord account risk, not a Chrome Web Store listing.
- [Backscroll install guide](https://backscroll.hubersoftware.com/install.html): current client download, SHA-256 checksum and manual-install steps
- [GitHub](https://github.com/wbaxterh): public repositories

## Optional

- [Privacy](${SITE.url}/privacy)
- [Terms](${SITE.url}/terms)
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
