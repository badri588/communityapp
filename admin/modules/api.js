import { API_BASE_URL } from "./config/api";

async function request(path, options) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const api = {
  getBusinessValue() {
    return request("/business-value");
  },
  createBusinessValue(payload) {
    return request("/business-value", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  updateBusinessValue(id, payload) {
    return request(`/business-value/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  deleteBusinessValue(id) {
    return request(`/business-value/${id}`, {
      method: "DELETE",
    });
  },
  getSettings() {
    return request("/settings");
  },
  updateSettings(payload) {
    return request("/settings", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
};
