import {
  DashboardApiError,
  DashboardAuthenticationError,
  getApiBaseUrl,
} from "@/lib/dashboard-api";

export class BookmarkError extends Error {
  constructor(message, status, code) {
    super(message);
    this.name = "BookmarkError";
    this.status = status;
    this.code = code ?? null;
  }
}

async function requestBookmarks(accessToken, path, options = {}) {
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
    throw new BookmarkError(
      "Only student accounts can manage bookmarked tuitions.",
      response.status,
    );
  }
  if (!response.ok || !payload?.success) {
    throw new BookmarkError(
      typeof payload?.message === "string"
        ? payload.message
        : "Your bookmark request could not be completed.",
      response.status,
      payload?.code,
    );
  }
  return payload;
}

function normalizeSummary(payload) {
  return {
    bookmarks: Array.isArray(payload.bookmarks) ? payload.bookmarks : [],
    total: Number.isSafeInteger(payload.total) ? payload.total : 0,
    used: Number.isSafeInteger(payload.used) ? payload.used : 0,
    limit: payload.limit === null ? null : Number.isSafeInteger(payload.limit) ? payload.limit : 5,
    plan: payload.plan === "pro" ? "pro" : "free",
  };
}

export async function getBookmarks(accessToken) {
  const payload = await requestBookmarks(accessToken, "/api/bookmarks");
  if (!Array.isArray(payload.bookmarks)) {
    throw new DashboardApiError("The bookmark service returned an unexpected response.");
  }
  const summary = normalizeSummary(payload);
  return {
    ...summary,
    bookmarkIds: Array.isArray(payload.bookmarkIds)
      ? payload.bookmarkIds.map(String)
      : summary.bookmarks.map((tuition) => String(tuition.id ?? tuition._id)),
  };
}

export async function addBookmark(accessToken, tuitionId) {
  if (typeof tuitionId !== "string" || !tuitionId) throw new DashboardApiError();
  const payload = await requestBookmarks(
    accessToken,
    `/api/bookmarks/${encodeURIComponent(tuitionId)}`,
    { method: "POST" },
  );
  return { ...normalizeSummary(payload), bookmarked: payload.bookmarked !== false, tuitionId };
}

export async function removeBookmark(accessToken, tuitionId) {
  if (typeof tuitionId !== "string" || !tuitionId) throw new DashboardApiError();
  const payload = await requestBookmarks(
    accessToken,
    `/api/bookmarks/${encodeURIComponent(tuitionId)}`,
    { method: "DELETE" },
  );
  return { ...normalizeSummary(payload), bookmarked: false, tuitionId };
}
