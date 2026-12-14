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
  constructor() {
    super("The dashboard service is temporarily unavailable.");
    this.name = "DashboardApiError";
  }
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
