import type { Metadata } from "next";
import { DashboardStudio } from "@/components/dashboard-studio";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Edit your DevLoom profile, links, projects, and analytics.",
};

export default function DashboardPage() {
  return <DashboardStudio />;
}
