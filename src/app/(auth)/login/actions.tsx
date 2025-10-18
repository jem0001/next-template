"use server";

import { apiClient } from "@/src/lib/api";
import { setAuthCookie } from "@/src/lib/auth";

import { LoginResponse } from "@/src/types/auth";
import { LoginData } from "@/src/types/user";

export const loginAction = async (data: LoginData) => {
  try {
    const response = await apiClient.post<LoginResponse>("/auth/login", data);
    await setAuthCookie(response.access_token);

    return { success: true, user: response.user };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed";
    return { success: false, error: message };
  }
};
