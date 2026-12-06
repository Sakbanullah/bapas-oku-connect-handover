import axios from "axios";

// Relative baseURL: vite.config.ts proxies /api and /uploads to the backend (port 5000).
// Outside the dev server, set VITE_API_URL (e.g. https://api.example.com) at build time.
const API_URL = import.meta.env.VITE_API_URL || "";

// Create Axios Instance
export const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Important for sending/receiving HttpOnly cookies (refresh token)
});

// Variable to store the temporary access token in memory
let accessToken = "";

export const setAccessToken = (token: string) => {
  accessToken = token;
};

// Interceptor to inject the access token on every request
apiClient.interceptors.request.use(
  (config) => {
    if (accessToken) {
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Interceptor to handle expired tokens globally
let isRefreshing = false;
type QueueEntry = { resolve: (token: string) => void; reject: (err: unknown) => void };
let failedQueue: QueueEntry[] = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      originalRequest.url !== "/api/auth/refresh" &&
      originalRequest.url !== "/api/auth/login"
    ) {
      if (isRefreshing) {
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers["Authorization"] = "Bearer " + token;
            return apiClient(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Bare axios (not apiClient) so this request skips both interceptors.
        const res = await axios.post(
          `${API_URL}/api/auth/refresh`,
          {},
          { withCredentials: true },
        );

        const newToken = res.data.accessToken;
        setAccessToken(newToken);
        processQueue(null, newToken);
        isRefreshing = false;

        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        return apiClient(originalRequest);
      } catch (err) {
        processQueue(err, null);
        isRefreshing = false;
        setAccessToken("");
        window.dispatchEvent(new Event("auth-expired"));
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  },
);
