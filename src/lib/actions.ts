"use server";

import { removeAuthCookie } from "./auth";
import { redirect } from "next/navigation";

export const logoutAction = async () => {
  await removeAuthCookie();
  redirect("/login");
};
