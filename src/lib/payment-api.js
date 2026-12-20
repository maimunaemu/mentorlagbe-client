import {
  DashboardApiError,
  DashboardAuthenticationError,
  DashboardRecordsError,
  getApiBaseUrl,
} from "@/lib/dashboard-api";

async function requestPayment(accessToken, path, options = {}) {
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
    throw new DashboardApiError("Payment service is temporarily unavailable.");
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new DashboardApiError("Payment service is temporarily unavailable.");
  }

  if (response.status === 401) throw new DashboardAuthenticationError();
  if (!response.ok || !payload?.success) {
    throw new DashboardRecordsError(
      typeof payload?.message === "string"
        ? payload.message
        : "Payment request could not be completed.",
    );
  }
  return payload;
}

export async function createProCheckoutSession(accessToken) {
  const payload = await requestPayment(accessToken, "/api/payments/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });
  if (typeof payload.url !== "string" || !payload.url) {
    throw new DashboardApiError("Checkout service returned an unexpected response.");
  }
  return payload;
}

export async function verifyProPayment(accessToken, sessionId) {
  const payload = await requestPayment(
    accessToken,
    `/api/payments/verify?session_id=${encodeURIComponent(sessionId)}`,
  );
  return payload;
}
