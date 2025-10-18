"use client";

import { User } from "@/src/types/user";
import { useAuth } from "@/src/store";

interface ProfileCardProps {
  user: User;
}

export default function ProfileCard({ user }: ProfileCardProps) {
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.currentTarget.click();
    }
  };

  return (
    <div className="w-full max-w-2xl space-y-6">
      <div className="rounded-lg bg-white p-8 shadow-md">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Profile Information
          </h2>
          <button
            onClick={handleLogout}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            aria-label="Logout from your account"
            className="rounded-md bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Logout
          </button>
        </div>

        <div className="space-y-4">
          <div className="border-b border-gray-200 pb-4">
            <label className="block text-sm font-medium text-gray-500">
              User ID
            </label>
            <p className="mt-1 text-lg text-gray-900">{user.id}</p>
          </div>

          <div className="border-b border-gray-200 pb-4">
            <label className="block text-sm font-medium text-gray-500">
              Name
            </label>
            <p className="mt-1 text-lg text-gray-900">{user.name}</p>
          </div>

          <div className="border-b border-gray-200 pb-4">
            <label className="block text-sm font-medium text-gray-500">
              Email
            </label>
            <p className="mt-1 text-lg text-gray-900">{user.email}</p>
          </div>

          {user.createdAt && (
            <div className="pb-4">
              <label className="block text-sm font-medium text-gray-500">
                Member Since
              </label>
              <p className="mt-1 text-lg text-gray-900">
                {new Date(user.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
