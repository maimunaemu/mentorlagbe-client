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

export async function getTuitions(search = "") {
  try {
    const query = new URLSearchParams({ page: "1", limit: "100" });
    if (search) query.set("subject", search);

    const response = await fetch(
      `${getApiBaseUrl()}/api/tuitions?${query.toString()}`,
      { cache: "no-store", headers: { Accept: "application/json" } },
    );
    if (!response.ok) return { status: "error", tuitions: [] };

    const payload = await response.json();
    if (!payload?.success || !Array.isArray(payload.data)) {
      return { status: "error", tuitions: [] };
    }
    return { status: "success", tuitions: payload.data };
  } catch {
    return { status: "error", tuitions: [] };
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
