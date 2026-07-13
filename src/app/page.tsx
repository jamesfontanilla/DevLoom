import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";

export const metadata: Metadata = {
  title: "DevLoom",
  description: "Your developer identity, in one link.",
};

export default function HomePage() {
  return <LandingPage />;
}
