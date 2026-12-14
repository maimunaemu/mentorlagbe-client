function getApiBaseUrl() {
  return (
    process.env.MENTORLAGBE_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:5000"
  ).replace(/\/$/, "");
}

export async function getFeaturedTuitions() {
  try {
    const response = await fetch(
      `${getApiBaseUrl()}/api/tuitions?page=1&limit=6`,
      {
        cache: "no-store",
        headers: { Accept: "application/json" },
      },
    );

    if (!response.ok) {
      return { status: "error", tuitions: [] };
    }

    const payload = await response.json();
    if (!payload?.success || !Array.isArray(payload.data)) {
      return { status: "error", tuitions: [] };
    }

    return { status: "success", tuitions: payload.data.slice(0, 6) };
  } catch {
    return { status: "error", tuitions: [] };
  }
}

export async function getTuitions(filters = {}) {
  try {
    const page =
      Number.isSafeInteger(filters.page) && filters.page > 0
        ? filters.page
        : 1;
    const query = new URLSearchParams({ page: String(page), limit: "12" });
    for (const field of ["search", "subject", "classLevel", "mode"]) {
      const value = filters[field];
      if (typeof value === "string" && value.trim()) {
        query.set(field, value.trim());
      }
    }

    const response = await fetch(
      `${getApiBaseUrl()}/api/tuitions?${query.toString()}`,
      { cache: "no-store", headers: { Accept: "application/json" } },
    );
    if (!response.ok) return { status: "error", tuitions: [] };

    const payload = await response.json();
    if (!payload?.success || !Array.isArray(payload.data)) {
      return { status: "error", tuitions: [] };
    }

    const pagination = payload.pagination;
    return {
      status: "success",
      tuitions: payload.data,
      totalItems:
        Number.isSafeInteger(pagination?.totalItems) && pagination.totalItems >= 0
          ? pagination.totalItems
          : null,
      totalPages:
        Number.isSafeInteger(pagination?.totalPages) && pagination.totalPages >= 0
          ? pagination.totalPages
          : null,
    };
  } catch {
    return { status: "error", tuitions: [], totalItems: null, totalPages: null };
  }
}

export async function getTuition(id) {
  try {
    const response = await fetch(
      `${getApiBaseUrl()}/api/tuitions/${encodeURIComponent(id)}`,
      { cache: "no-store", headers: { Accept: "application/json" } },
    );
    if (!response.ok) return null;
    const payload = await response.json();
    return payload?.success ? payload.data : null;
  } catch {
    return null;
  }
}
