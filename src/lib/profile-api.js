import {
  DashboardApiError,
  DashboardAuthenticationError,
  DashboardRecordsError,
  getApiBaseUrl,
} from "@/lib/dashboard-api";

async function requestProfile(accessToken, path, options = {}) {
  let response;
  try {
    response = await fetch(`${getApiBaseUrl()}${path}`, {
      cache: "no-store",
      credentials: "include",
      ...options,
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${accessToken}`,
        ...(options.headers || {}),
      },
    });
  } catch {
    throw new DashboardApiError();
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new DashboardApiError();
  }

  if (response.status === 401) throw new DashboardAuthenticationError();
  if (!response.ok || !payload?.success) {
    throw new DashboardRecordsError(
      typeof payload?.message === "string"
        ? payload.message
        : "Your profile request could not be completed.",
    );
  }
  return payload;
}

export async function getCurrentProfile(accessToken) {
  const payload = await requestProfile(accessToken, "/api/users/me");
  if (!payload.user || typeof payload.user !== "object") {
    throw new DashboardApiError("The profile service returned an unexpected response.");
  }
  return payload.user;
}

export async function updateCurrentProfile(accessToken, changes) {
  const payload = await requestProfile(accessToken, "/api/users/me", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
  if (!payload.user || typeof payload.user !== "object") {
    throw new DashboardApiError("The profile service returned an unexpected response.");
  }
  return payload.user;
}

export async function uploadProfileImage(accessToken, file) {
  const formData = new FormData();
  formData.append("image", file);
  const payload = await requestProfile(accessToken, "/api/uploads/image", {
    method: "POST",
    body: formData,
  });
  if (typeof payload.url !== "string" || !payload.url) {
    throw new DashboardApiError("The image service returned an unexpected response.");
  }
  return payload.url;
}
