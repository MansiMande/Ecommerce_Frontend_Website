import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:8084/api",
});

// Attach JWT automatically
API.interceptors.request.use(
  (config) => {
    const jwt = localStorage.getItem("jwt");

    if (jwt) {
      config.headers.Authorization = `Bearer ${jwt}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Auto logout on token expiry
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("jwt");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);
export default API;