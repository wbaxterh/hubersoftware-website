import { Mail } from "lucide-react";
import { SITE } from "@/lib/site";

export function MissingInvite({ title }: { title: string }) {
  return (
    <div className="mx-auto w-full max-w-lg px-5 py-14 md:py-24">
      <div className="space-y-5 border border-divider bg-white p-7 md:p-10">
        <Mail aria-hidden className="text-steel-700" size={32} />
        <h1 className="font-heading text-4xl font-semibold">{title}</h1>
        <p className="leading-relaxed">This link is incomplete. Open the full link in your original invitation to review the agreement.</p>
        <p className="leading-relaxed text-neutral-700">Can’t find it? Reply to the sender for a new link or contact us for help.</p>
        <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(title + " invitation help")}`}
          className="inline-block font-medium text-steel-700 underline underline-offset-4">{SITE.email}</a>
      </div>
    </div>
  );
}
