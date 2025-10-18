"use server";

import { apiClient } from "@/src/lib/api";
import { RegisterData } from "@/src/types/user";
import { RegisterResponse } from "@/src/types/auth";

export const registerAction = async (data: RegisterData) => {
  try {
    const response = await apiClient.post<RegisterResponse>(
      "/auth/register",
      data
    );

    return { success: true, message: response.message };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Registration failed";
    return { success: false, error: message };
  }
};
