"use client";

import { createAuthClient } from "better-auth/react";

export function getAuthApiBaseUrl() {
  return (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
  ).replace(/\/$/, "");
}

export const authClient = createAuthClient({
  baseURL: getAuthApiBaseUrl(),
});
