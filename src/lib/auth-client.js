"use client";

import { createAuthClient } from "better-auth/react";

export function getAuthApiBaseUrl() {
  return (
    process.env.NEXT_PUBLIC_API_URL || ""
  ).replace(/\/$/, "");
}

export const authClient = createAuthClient({
  // Auth requests stay same-origin; Next rewrites /api/auth/* to the API server.
  baseURL: "/",
});
