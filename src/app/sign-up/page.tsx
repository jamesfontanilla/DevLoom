import type { Metadata } from "next";
import { SignUpForm } from "@/components/sign-up-form";

export const metadata: Metadata = {
  title: "Create your DevLoom",
  description: "Set up your developer identity page in minutes.",
};

export default function SignUpPage() {
  return <SignUpForm />;
}
