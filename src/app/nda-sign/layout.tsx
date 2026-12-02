import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Mutual NDA | Review and Sign",
  description: "Review the mutual non-disclosure agreement with Huber Software, sign electronically and download a signed PDF for your records.",
  alternates: { canonical: "/nda-sign" },
};

export default function NdaLayout({ children }: { children: ReactNode }) {
  return children;
}
