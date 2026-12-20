import {
  DashboardApiError,
  DashboardAuthenticationError,
  DashboardRecordsError,
  getApiBaseUrl,
} from "@/lib/dashboard-api";

export class TutorTuitionError extends Error {
  constructor(message, status, code) {
    super(message);
    this.name = "TutorTuitionError";
    this.status = status;
    this.code = code ?? null;
  }
}

async function requestTutorTuitions(accessToken, path, options = {}) {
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
    const message =
      typeof payload?.message === "string"
        ? payload.message
        : "Your tuition request could not be completed.";
    if (response.status === 403 || response.status === 409) {
      throw new TutorTuitionError(message, response.status, payload?.code);
    }
    throw new DashboardRecordsError(message);
  }
  return payload;
}

function requireTuition(payload) {
  if (!payload.data || typeof payload.data !== "object") {
    throw new DashboardApiError("The tuition service returned an unexpected response.");
  }
  return payload.data;
}

export async function getMyTuitions(
  accessToken,
  { search, approvalStatus, isActive, page = 1, limit = 10 } = {},
) {
  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });
  if (typeof search === "string" && search.trim()) query.set("search", search.trim());
  if (approvalStatus && approvalStatus !== "all") query.set("approvalStatus", approvalStatus);
  if (isActive === true || isActive === false) query.set("isActive", String(isActive));

  const payload = await requestTutorTuitions(
    accessToken,
    `/api/tuitions/my?${query.toString()}`,
  );
  if (!Array.isArray(payload.data) || !payload.pagination) {
    throw new DashboardApiError("The tuition service returned an unexpected response.");
  }
  return payload;
}

export async function createTutorTuition(accessToken, tuition) {
  const payload = await requestTutorTuitions(accessToken, "/api/tuitions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tuition),
  });
  return requireTuition(payload);
}

export async function updateTutorTuition(accessToken, tuitionId, changes) {
  const payload = await requestTutorTuitions(
    accessToken,
    `/api/tuitions/${encodeURIComponent(tuitionId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(changes),
    },
  );
  return requireTuition(payload);
}

export async function toggleTutorTuitionStatus(accessToken, tuitionId, isActive) {
  const payload = await requestTutorTuitions(
    accessToken,
    `/api/tuitions/${encodeURIComponent(tuitionId)}/status`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive }),
    },
  );
  return requireTuition(payload);
}

export async function deleteTutorTuition(accessToken, tuitionId) {
  return requestTutorTuitions(
    accessToken,
    `/api/tuitions/${encodeURIComponent(tuitionId)}`,
    { method: "DELETE" },
  );
}
