import Image from "next/image";
import { Blueprint, Kicker } from "@/components/brand/datum";
import { SUDOKU } from "@/lib/products";

export function SudokuFeature() {
  return (
    <Blueprint id="sudoku" className="grid scroll-mt-24 items-center bg-[#f9f3e5] text-[#143548] md:grid-cols-2 lg:grid-cols-[3fr_2fr]">
      <a href={SUDOKU.url} className="block">
        <Image src={SUDOKU.preview} alt={SUDOKU.previewAlt} width={1536} height={1024}
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 644px" quality={92} className="h-auto w-full" />
      </a>
      <div className="flex flex-col gap-4 p-5 lg:p-8">
        <div className="flex items-center gap-3">
          <Image src={SUDOKU.logo} width={48} height={48} alt="" />
          <div>
            <Kicker className="text-[#96311e]">Tide / MoonBit</Kicker>
            <h3 className="font-heading text-4xl font-semibold">{SUDOKU.name}</h3>
          </div>
        </div>
        <p className="leading-relaxed">{SUDOKU.summary}</p>
        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
          <a href={`${SUDOKU.url}#play`} className="button-motion bg-[#a3341f] px-5 py-3 text-white hover:bg-[#842a19]">Play Sudoku ↗</a>
          <a href={`${SUDOKU.url}#android`} className="underline underline-offset-4">Android beta ↗</a>
        </div>
        <div className="space-y-2 border-t border-[#143548]/20 pt-4 text-sm leading-relaxed">
          <p>{SUDOKU.engineering}</p>
          <a href={SUDOKU.source} className="inline-block font-medium underline underline-offset-4">View the MoonBit source ↗</a>
        </div>
      </div>
    </Blueprint>
  );
}
