import { API_BASE_URL } from "./config/api";

async function request(path, options) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

export const api = {
  getBusinessValue() {
    return request("/business-value");
  },
  getSettings() {
    return request("/settings");
  },
};
