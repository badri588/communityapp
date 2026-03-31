import { API_BASE_URL } from "../config/api";

export async function getSystemHealthDashboard() {
  const response = await fetch(`${API_BASE_URL}/system-health/dashboard`);
  if (!response.ok) {
    throw new Error("Failed to fetch system health");
  }
  return response.json();
}
