"use client";

import { createAuthClient } from "better-auth/react";

let memoryAuthToken = null;
const AUTH_TOKEN_KEY = "mentorlagbe:auth-token";

export function getStoredAuthToken() {
  if (memoryAuthToken) return memoryAuthToken;
  try {
    const token = window.sessionStorage.getItem(AUTH_TOKEN_KEY);
    memoryAuthToken = token || null;
  } catch {
    memoryAuthToken = null;
  }
  return memoryAuthToken;
}

export function storeAuthToken(token) {
  if (typeof token !== "string" || !token.trim()) return;
  memoryAuthToken = token.trim();
  try {
    window.sessionStorage.setItem(AUTH_TOKEN_KEY, memoryAuthToken);
  } catch {
    // Memory storage remains available when sessionStorage is blocked.
  }
}

export function clearStoredAuthToken() {
  memoryAuthToken = null;
  try {
    window.sessionStorage.removeItem(AUTH_TOKEN_KEY);
  } catch {
    // Nothing else is required when sessionStorage is unavailable.
  }
}

export function getAuthApiBaseUrl() {
  return (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
  ).replace(/\/$/, "");
}

export const authClient = createAuthClient({
  baseURL: getAuthApiBaseUrl(),
  fetchOptions: {
    credentials: "include",
    onResponse: ({ response }) => {
      const token = response.headers.get("set-auth-token");
      if (token) storeAuthToken(token);
    },
  },
});
