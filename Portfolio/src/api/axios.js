import axios from "axios";

const api = axios.create({
  baseURL:       import.meta.env.VITE_API_URL || "http://localhost:5000",
  withCredentials: true,
});

// Refresh once on 401 "Access token expired", then retry original request.
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;

    const isExpired =
      error.response?.status === 401 &&
      error.response?.data?.message === "Access token expired";

    if (isExpired && !original._isRetry) {
      original._isRetry = true;
      try {
        await api.post("/api/v1/auth/refresh");
        return api(original);
      } catch {
        window.location.href = "/admin/login";
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
