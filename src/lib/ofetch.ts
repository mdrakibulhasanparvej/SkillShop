import { ofetch } from "ofetch";

// Always same-origin: `/api/*` is rewritten by next.config.ts to the Express
// server (`/api/v1/*`), so the httpOnly session cookie is sent with every call.
const apiClient = ofetch.create({
  baseURL: "/api",
  credentials: "include",
});

export default apiClient;
