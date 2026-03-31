import { API_BASE_URL } from "../config/api";

export async function getSocietyConfig() {
  const response = await fetch(`${API_BASE_URL}/society-config`);
  if (!response.ok) {
    throw new Error("Failed to fetch society configuration");
  }
  return response.json();
}

export async function saveSocietyConfig(payload) {
  const response = await fetch(`${API_BASE_URL}/society-config`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Failed to save society configuration");
  }

  return response.json();
}

export async function getAdminRequests() {
  const response = await fetch(`${API_BASE_URL}/requests`);
  if (!response.ok) {
    throw new Error("Failed to fetch admin requests");
  }
  return response.json();
}

export async function updateRequestStatus(id, payload) {
  const response = await fetch(`${API_BASE_URL}/admin/requests/${id}/action`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Failed to update request status");
  }

  return response.json();
}

export async function getAdminNotifications() {
  const response = await fetch(`${API_BASE_URL}/admin/notifications`);
  if (!response.ok) {
    throw new Error("Failed to fetch notifications");
  }
  return response.json();
}
