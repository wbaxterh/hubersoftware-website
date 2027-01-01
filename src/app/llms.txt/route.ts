import { SITE } from "@/lib/site";
import { HELIO, NAVI, SUDOKU, TRICKBOOK } from "@/lib/products";
import { FEATURED, HIGHLIGHTS, REPOS } from "@/lib/tools";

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
- [Sudoku](${SUDOKU.url}): ${SUDOKU.summary} ${SUDOKU.engineering} [MoonBit source](${SUDOKU.source}) · [Android beta](${SUDOKU.url}#android)
- [AI Support Platform](${SITE.url}/work/ai-support-platform): LangGraph-based voice and chat support, with retrieval, controlled account operations and evaluations
- [About](${SITE.url}/about): the three people you would work with

## Tools

- [Tools and products](${SITE.url}/tools): Backscroll, ClipTube, Navi Notetaker, Helio, TrickBook, Sudoku, a free PDF merger and NDA signing with Huber Software
${FEATURED.map((tool) => `- [${tool.title}](${tool.href}): ${tool.status}. ${tool.body} ${tool.pricing} ${tool.note}
${tool.actions.map(([label, path]) => `  - [${label}](${tool.href}${path})`).join("\n")}`).join("\n")}
- [Navi Notetaker](${SITE.url}${NAVI.path}): Open-source Windows preview. [Setup guide](${NAVI.setup})

## Open source

${[...HIGHLIGHTS, ...REPOS].map((repo) => `- [${repo.title}](${repo.href}) (${repo.license}): ${repo.body}`).join("\n")}
- [GitHub](https://github.com/wbaxterh): public repositories

## Optional

- [Privacy](${SITE.url}/privacy)
- [Terms](${SITE.url}/terms)
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
