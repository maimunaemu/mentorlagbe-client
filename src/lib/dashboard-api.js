import { authClient } from "@/lib/auth-client";

const roles = new Set(["student", "tutor", "admin"]);

function getApiBaseUrl() {
  return (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
  ).replace(/\/$/, "");
}

export class DashboardAuthenticationError extends Error {
  constructor() {
    super("A valid MentorLagbe session is required.");
    this.name = "DashboardAuthenticationError";
  }
}

export class DashboardApiError extends Error {
  constructor(message = "The dashboard service is temporarily unavailable.") {
    super(message);
    this.name = "DashboardApiError";
  }
}

export class TuitionApplicationError extends Error {
  constructor(message) {
    super(message);
    this.name = "TuitionApplicationError";
  }
}

export class DashboardRecordsError extends Error {
  constructor(message) {
    super(message);
    this.name = "DashboardRecordsError";
  }
}

export class AdminModerationError extends Error {
  constructor(message) {
    super(message);
    this.name = "AdminModerationError";
  }
}

async function requestAdminTuitions(path, accessToken, method = "GET") {
  let response;
  try {
    response = await fetch(`${getApiBaseUrl()}${path}`, {
      method,
      cache: "no-store",
      credentials: "include",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${accessToken}`,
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
  if (response.status === 403) {
    throw new AdminModerationError(
      "Your account is not authorized to manage tuition posts.",
    );
  }
  if (!response.ok || !payload?.success) {
    throw new AdminModerationError(
      typeof payload?.message === "string"
        ? payload.message
        : "The tuition request could not be completed.",
    );
  }

  return payload.data;
}

export async function getAdminTuitions(accessToken) {
  const tuitions = await requestAdminTuitions(
    "/api/tuitions/admin/all",
    accessToken,
  );
  if (!Array.isArray(tuitions)) throw new DashboardApiError();
  return tuitions;
}

export async function moderateAdminTuition(accessToken, id, decision) {
  if (
    typeof id !== "string" ||
    !id ||
    !["approve", "reject"].includes(decision)
  ) {
    throw new DashboardApiError();
  }
  const tuition = await requestAdminTuitions(
    `/api/tuitions/admin/${encodeURIComponent(id)}/${decision}`,
    accessToken,
    "PATCH",
  );
  if (!tuition || typeof tuition !== "object") throw new DashboardApiError();
  return tuition;
}

export async function submitTuitionApplication(
  accessToken,
  tuitionId,
  message,
) {
  let response;
  try {
    response = await fetch(`${getApiBaseUrl()}/api/applications`, {
      method: "POST",
      cache: "no-store",
      credentials: "include",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ tuitionId, message }),
    });
  } catch {
    throw new DashboardApiError();
  }

  if (response.status === 401) throw new DashboardAuthenticationError();
  if (response.status === 403) {
    throw new TuitionApplicationError(
      "Only student accounts can apply for a tuition.",
    );
  }
  if (response.status === 404) {
    throw new TuitionApplicationError(
      "Tuition applications are not available right now.",
    );
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new DashboardApiError();
  }

  if (!response.ok || !payload?.success) {
    throw new TuitionApplicationError(
      typeof payload?.message === "string"
        ? payload.message
        : "Your application could not be submitted. Please try again.",
    );
  }

  return payload.data;
}

async function getAccessToken() {
  const response = await fetch(`${getApiBaseUrl()}/api/auth/token`, {
    method: "GET",
    cache: "no-store",
    credentials: "include",
    headers: { Accept: "application/json" },
  });

  if (response.status === 401) throw new DashboardAuthenticationError();
  if (!response.ok) throw new DashboardApiError();

  const payload = await response.json();
  if (typeof payload?.token !== "string" || !payload.token) {
    throw new DashboardApiError();
  }

  return payload.token;
}

async function fetchUserProfile(accessToken) {
  const response = await fetch(`${getApiBaseUrl()}/api/users/me`, {
    cache: "no-store",
    credentials: "include",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (response.status === 401) throw new DashboardAuthenticationError();
  if (!response.ok) throw new DashboardApiError();

  const payload = await response.json();
  const user = payload?.user;
  if (
    !payload?.success ||
    !user ||
    typeof user.email !== "string" ||
    typeof user.role !== "string" ||
    !roles.has(user.role)
  ) {
    throw new DashboardAuthenticationError();
  }

  return user;
}

export async function getVerifiedDashboardSession() {
  const sessionResult = await authClient.getSession();
  if (sessionResult.error) throw new DashboardApiError();
  if (!sessionResult.data?.user) throw new DashboardAuthenticationError();

  const accessToken = await getAccessToken();
  const user = await fetchUserProfile(accessToken);
  return { accessToken, user };
}

export async function getDashboardStatistics(role, accessToken) {
  if (!roles.has(role)) throw new DashboardApiError();

  const response = await fetch(
    `${getApiBaseUrl()}/api/dashboard/${role}/stats`,
    {
      cache: "no-store",
      credentials: "include",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

  if (response.status === 401) throw new DashboardAuthenticationError();
  if (!response.ok) throw new DashboardApiError();

  const payload = await response.json();
  if (!payload?.success || !payload.data || typeof payload.data !== "object") {
    throw new DashboardApiError();
  }

  return payload.data;
}

export async function getDashboardRecords(accessToken, path, collectionKey) {
  let response;
  try {
    response = await fetch(`${getApiBaseUrl()}${path}`, {
      cache: "no-store",
      credentials: "include",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });
  } catch {
    throw new DashboardApiError();
  }

  if (response.status === 401) throw new DashboardAuthenticationError();
  if (response.status === 403) {
    throw new DashboardRecordsError(
      "Your account is not authorized to view this information.",
    );
  }
  if (response.status === 404) {
    throw new DashboardRecordsError(
      "This dashboard section is not available from the service yet.",
    );
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new DashboardApiError();
  }

  if (!response.ok || !payload?.success) {
    throw new DashboardRecordsError(
      typeof payload?.message === "string"
        ? payload.message
        : "Dashboard information could not be loaded.",
    );
  }

  const records = Array.isArray(payload.data)
    ? payload.data
    : Array.isArray(payload.data?.[collectionKey])
      ? payload.data[collectionKey]
      : Array.isArray(payload.data?.items)
        ? payload.data.items
        : null;
  if (!records) {
    throw new DashboardApiError(
      "The dashboard service returned an unexpected response.",
    );
  }

  return records;
}
