import { API_BASE_URL } from "../config/api";

export async function getStaff(search = "") {
  const url = search?.trim()
    ? `${API_BASE_URL}/staff?search=${encodeURIComponent(search)}`
    : `${API_BASE_URL}/staff`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch staff");
  }
  return response.json();
}

export async function createStaff(payload) {
  const response = await fetch(`${API_BASE_URL}/staff`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Failed to create staff");
  }

  return response.json();
}

export async function updateStaff(id, payload) {
  const response = await fetch(`${API_BASE_URL}/staff/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Failed to update staff");
  }

  return response.json();
}

export async function updateStaffStatus(id, status) {
  const response = await fetch(`${API_BASE_URL}/staff/${id}/status`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Failed to update staff status");
  }

  return response.json();
}

export async function deleteStaff(id) {
  const response = await fetch(`${API_BASE_URL}/staff/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Failed to delete staff");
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
