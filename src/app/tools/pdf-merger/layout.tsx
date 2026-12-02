import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "PDF Merger | Combine PDFs and Images",
  description: "Combine PDFs and images into one PDF. Choose the file order, upload to the merge service and download the result. No account required.",
  alternates: { canonical: "/tools/pdf-merger" },
};

export default function PdfMergerLayout({ children }: { children: ReactNode }) {
  return children;
}
