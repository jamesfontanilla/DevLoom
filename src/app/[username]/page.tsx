import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicProfile } from "@/components/public-profile";
import { getProfileByUsername, demoProfile } from "@/lib/data";

interface ProfilePageProps {
  params: Promise<{
    username: string;
  }>;
}

export async function generateMetadata({ params }: ProfilePageProps): Promise<Metadata> {
  const { username } = await params;
  const profile = getProfileByUsername(username) ?? demoProfile;

  return {
    title: `${profile.name} on DevLoom`,
    description: profile.headline,
  };
}

export function generateStaticParams() {
  return [demoProfile.username].map((username) => ({ username }));
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { username } = await params;
  const profile = getProfileByUsername(username);

  if (!profile) {
    notFound();
  }

  return <PublicProfile profile={profile} />;
}
