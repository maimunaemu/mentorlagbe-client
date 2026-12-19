import {
  DashboardApiError,
  DashboardAuthenticationError,
  DashboardRecordsError,
  TuitionApplicationError,
  getApiBaseUrl,
} from "@/lib/dashboard-api";

async function requestApplications(accessToken, path, options = {}) {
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
  if (response.status === 403) {
    throw new TuitionApplicationError(
      "Only student accounts can manage tuition applications.",
      response.status,
    );
  }
  if (!response.ok || !payload?.success) {
    const message =
      typeof payload?.message === "string"
        ? payload.message
        : "Your application request could not be completed.";
    if (response.status === 409 || path === "/api/applications") {
      throw new TuitionApplicationError(message, response.status);
    }
    throw new DashboardRecordsError(message);
  }

  return payload;
}

export async function getStudentApplications(
  accessToken,
  { status, page = 1, limit = 10 } = {},
) {
  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });
  if (status && status !== "all") query.set("status", status);

  const payload = await requestApplications(
    accessToken,
    `/api/applications/my?${query.toString()}`,
  );
  if (
    !Array.isArray(payload.applications) ||
    !payload.counts ||
    !Number.isSafeInteger(payload.total)
  ) {
    throw new DashboardApiError(
      "The application service returned an unexpected response.",
    );
  }
  return payload;
}

export async function submitStudentApplication(accessToken, application) {
  const payload = await requestApplications(accessToken, "/api/applications", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(application),
  });
  if (!payload.application || typeof payload.application !== "object") {
    throw new DashboardApiError(
      "The application service returned an unexpected response.",
    );
  }
  return payload.application;
}

export async function checkStudentApplication(accessToken, tuitionId) {
  const payload = await requestApplications(
    accessToken,
    `/api/applications/check/${encodeURIComponent(tuitionId)}`,
  );
  if (typeof payload.applied !== "boolean") {
    throw new DashboardApiError(
      "The application service returned an unexpected response.",
    );
  }
  return { applied: payload.applied, status: payload.status ?? null };
}

export async function cancelStudentApplication(accessToken, applicationId) {
  return requestApplications(
    accessToken,
    `/api/applications/${encodeURIComponent(applicationId)}`,
    { method: "DELETE" },
  );
}
