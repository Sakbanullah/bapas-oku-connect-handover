import axios, { isAxiosError } from "axios";

// Create Axios Instance
export const apiClient = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true, // Important for sending/receiving HttpOnly cookies (refresh token)
});
(apiClient as any).isAxiosError = isAxiosError;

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
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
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
        const res = await axios.post(
          "http://localhost:5000/api/auth/refresh",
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

// Monkey-patch window.fetch to route through our apiClient automatically
// so components using fetch doesn't need to be rewritten while getting JWT protections.
const originalFetch = window.fetch;
window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const url =
    typeof input === "string"
      ? input
      : input instanceof URL
        ? input.toString()
        : input.url;

  // Only intercept API calls
  if (url.includes("/api") || url.includes("localhost:5000")) {
    try {
      let data = init?.body;

      // Axios handles FormData automatically, but for JSON strings we should parse them
      // so Axios can set the correct Content-Type if needed,
      // though Axios also handles JSON strings.
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch (e) {
          // Not JSON, keep as is
        }
      }

      const res = await apiClient({
        url,
        method: init?.method || "GET",
        data,
        headers: init?.headers as any,
      });

      return new Response(JSON.stringify(res.data), {
        status: res.status,
        statusText: res.statusText,
        headers: { "Content-Type": "application/json" },
      });
    } catch (error: any) {
      if (isAxiosError(error) && error.response) {
        return new Response(JSON.stringify(error.response.data), {
          status: error.response.status,
          statusText: error.response.statusText,
          headers: { "Content-Type": "application/json" },
        });
      }
      throw error;
    }
  }

  // Fallback to original fetch for non-API calls
  return originalFetch(input, init);
};
