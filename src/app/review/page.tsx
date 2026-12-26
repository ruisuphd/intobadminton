import type { Metadata } from "next";
import { pageAlternates } from "@/lib/metadata";
import { ReviewsIndex } from "@/components/ReviewsIndex";
import { defaultOgImages } from "@/lib/og";

const PATH = "/review/";

export const metadata: Metadata = {
  title: "Badminton reviews and rules explainers",
  description:
    "Original badminton equipment reviews from club play, plus sourced explainers on BWF rules and the 3×15 scoring change from 4 January 2027.",
  alternates: pageAlternates(PATH),
  openGraph: {
    title: "Badminton reviews and rules explainers — IntoBadminton",
    description:
      "Original equipment reviews from club play, plus sourced explainers on BWF rules and 3×15 scoring.",
    url: PATH,
    type: "website",
    siteName: "IntoBadminton",
    images: [...defaultOgImages],
  },
  twitter: {
    card: "summary_large_image",
    title: "Badminton reviews and rules explainers — IntoBadminton",
    description:
      "Club-play equipment reviews and sourced BWF rules explainers, including 3×15 scoring.",
  },
};

export default function ReviewIndexPage() {
  return <ReviewsIndex locale="en" />;
}
