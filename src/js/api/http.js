import axios from "axios";

// Use the local json-server during development and a public HTTPS API in production.
// Set VITE_API_URL in .env.production before building for Netlify.
const configuredUrl = import.meta.env.VITE_API_URL?.trim();
const baseURL = configuredUrl || (
  import.meta.env.DEV ? "http://localhost:5174" : "/api-not-configured"
);

if (import.meta.env.PROD && !configuredUrl) {
  console.warn("VITE_API_URL is missing. Configure the public API before publishing.");
}

export const api = axios.create({
  baseURL: baseURL.replace(/\/+$/, ""),
  // A free hosting instance may need extra time to wake up after inactivity.
  timeout: 90000
});
