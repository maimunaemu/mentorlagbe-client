import {
  DashboardApiError,
  DashboardAuthenticationError,
  DashboardRecordsError,
  TuitionApplicationError,
  getApiBaseUrl,
  getDashboardRecords,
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
    const isTutorRequest =
      path.startsWith("/api/applications/tutor") || path.includes("/status");
    throw new TuitionApplicationError(
      isTutorRequest
        ? "Only tutor accounts can manage applicants for their tuition posts."
        : "Only student accounts can manage tuition applications.",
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

const applicationStatuses = new Set(["all", "pending", "accepted", "rejected"]);

function normalizeCounts(counts) {
  if (!counts || typeof counts !== "object") return null;
  const normalized = {};
  for (const key of ["all", "pending", "accepted", "rejected"]) {
    if (!Number.isSafeInteger(counts[key]) || counts[key] < 0) return null;
    normalized[key] = counts[key];
  }
  return normalized;
}

export async function getTutorApplications(
  accessToken,
  { status = "all", tuitionId, search, page = 1, limit = 10 } = {},
) {
  if (!applicationStatuses.has(status)) throw new DashboardApiError();
  const safePage =
    Number.isSafeInteger(page) && page > 0 ? page : 1;
  const safeLimit = Math.min(
    100,
    Math.max(1, Number.isSafeInteger(limit) && limit > 0 ? limit : 10),
  );
  const query = new URLSearchParams({
    status,
    page: String(safePage),
    limit: String(safeLimit),
  });
  if (typeof tuitionId === "string" && tuitionId.trim()) {
    query.set("tuitionId", tuitionId.trim());
  }
  if (typeof search === "string" && search.trim()) {
    query.set("search", search.trim());
  }

  const payload = await requestApplications(
    accessToken,
    `/api/applications/tutor?${query.toString()}`,
  );
  const counts = normalizeCounts(payload.counts);
  if (
    !Array.isArray(payload.applications) ||
    !counts ||
    !Number.isSafeInteger(payload.total) ||
    payload.total < 0 ||
    !Number.isSafeInteger(payload.totalPages) ||
    payload.totalPages < 0 ||
    !Number.isSafeInteger(payload.page) ||
    payload.page < 1
  ) {
    throw new DashboardApiError(
      "The applicant service returned an unexpected response.",
    );
  }
  return { ...payload, counts };
}

export async function updateTutorApplicationStatus(
  accessToken,
  applicationId,
  { status, expectedStatus } = {},
) {
  if (
    typeof applicationId !== "string" ||
    !applicationId ||
    !["accepted", "rejected"].includes(status) ||
    (expectedStatus !== undefined &&
      !["pending", "accepted", "rejected"].includes(expectedStatus))
  ) {
    throw new DashboardApiError();
  }
  const payload = await requestApplications(
    accessToken,
    `/api/applications/${encodeURIComponent(applicationId)}/status`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        expectedStatus ? { status, expectedStatus } : { status },
      ),
    },
  );
  if (!payload.application || typeof payload.application !== "object") {
    throw new DashboardApiError(
      "The applicant service returned an unexpected response.",
    );
  }
  return payload.application;
}

export async function getTutorTuitionOptions(accessToken) {
  const tuitions = await getDashboardRecords(
    accessToken,
    "/api/tuitions/my",
    "tuitions",
  );
  return tuitions
    .filter(
      (tuition) =>
        tuition &&
        typeof tuition === "object" &&
        (typeof tuition._id === "string" || typeof tuition._id === "number") &&
        typeof tuition.title === "string" &&
        tuition.title.trim(),
    )
    .map((tuition) => ({
      id: String(tuition._id),
      title: tuition.title,
    }));
}

export async function cancelStudentApplication(accessToken, applicationId) {
  return requestApplications(
    accessToken,
    `/api/applications/${encodeURIComponent(applicationId)}`,
    { method: "DELETE" },
  );
}
