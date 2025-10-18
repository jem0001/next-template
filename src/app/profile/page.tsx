import { redirect } from "next/navigation";
import ProfileCard from "./_components/ProfileCard";
import { getProfile } from "./actions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profile - Next.js Auth",
  description: "View your profile information",
};

export default async function ProfilePage() {
  const result = await getProfile();
  console.log(result.user);
  if (!result.success || !result.user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back!</h1>
          <p className="mt-2 text-sm text-gray-600">
            View and manage your profile information
          </p>
        </div>

        <ProfileCard user={result.user} />
      </div>
    </div>
  );
}
