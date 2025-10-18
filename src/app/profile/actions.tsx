"use server";

import { apiClient } from "@/src/lib/api";
import { getAuthToken } from "@/src/lib/auth";
import { User } from "@/src/types/user";

export const getProfile = async () => {
  try {
    const token = await getAuthToken();

    if (!token) {
      return { success: false, error: "No authentication token found" };
    }

    const response = await apiClient.get<User>("/auth/profile", token);

    return { success: true, user: response };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch profile";
    return { success: false, error: message };
  }
};
