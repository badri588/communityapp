import { API_BASE_URL } from "../config/api";

export async function getAuditLogs() {
  const response = await fetch(`${API_BASE_URL}/audit-logs`);
  if (!response.ok) {
    throw new Error("Failed to fetch audit logs");
  }
  return response.json();
}

export async function getAuditDashboard() {
  const response = await fetch(`${API_BASE_URL}/audit-logs/dashboard`);
  if (!response.ok) {
    throw new Error("Failed to fetch audit dashboard");
  }
  return response.json();
}
