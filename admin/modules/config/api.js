import { Platform } from "react-native";

const LOCAL_IP = "192.168.1.10"; // replace with your laptop IPv4
const WEB_HOST =
  typeof window !== "undefined" && window.location?.hostname
    ? window.location.hostname
    : "localhost";

export const API_BASE_URL =
  Platform.OS === "web"
    ? `http://${WEB_HOST}:8080/api`
    : `http://${LOCAL_IP}:8080/api`;
