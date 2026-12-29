import Image from "next/image";
import { BLUEGRASS } from "@/lib/products";
import { UPWORK_PROFILE_URL } from "@/lib/stats";

export function ClaimsPreview() {
  return (
    <div className="image-frame aspect-[4/3] w-full bg-steel-900 px-[7%] pt-[8%]">
      <Image
        src={BLUEGRASS.card}
        alt={BLUEGRASS.previewAlt}
        width={1200}
        height={853}
        priority
        sizes="(min-width: 768px) 460px, 90vw"
        className="w-full shadow-xl"
      />
    </div>
  );
}

export function ClientQuote({ review }: { review: { quote: string; name: string; org: string } }) {
  return (
    <figure className="border-l-2 border-steel pl-5 md:pl-7">
      <blockquote className="text-pretty font-heading text-2xl font-medium leading-snug md:text-[27px]">
        &ldquo;{review.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-sm">
        <span><strong>{review.name}</strong>, {review.org}</span>
        <a href={UPWORK_PROFILE_URL} target="_blank" rel="noopener noreferrer"
          className="text-steel-700 underline underline-offset-4 hover:text-steel-900">
          Read the review on Upwork
        </a>
      </figcaption>
    </figure>
  );
}
