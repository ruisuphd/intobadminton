import type { Metadata } from "next";
import { pageAlternates } from "@/lib/metadata";
import { AboutPage } from "@/components/AboutPage";
import { defaultOgImages } from "@/lib/og";

export const metadata: Metadata = {
  title: "About the founder",
  description:
    "Who runs IntoBadminton, how the gear recommendations work, where the data comes from. Built by a Division 4 Ireland player with Malaysia and China coaching.",
  alternates: pageAlternates("/about/"),
  openGraph: {
    title: "About the founder",
    description:
      "Founded by Rui Su (Division 4 Ireland) — trained under former Malaysian national-team and Chinese provincial-team coaches. Editorial independence and source policy.",
    url: "/about/",
    type: "profile",
    siteName: "IntoBadminton",
    images: [...defaultOgImages],
  },
  twitter: {
    card: "summary_large_image",
    title: "About the founder",
    description:
      "Founded by Rui Su (Division 4 Ireland) — trained under former Malaysian national-team and Chinese provincial-team coaches.",
  },
};

export default function AboutRoute() {
  return <AboutPage locale="en" />;
}
