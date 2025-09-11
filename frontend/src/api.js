import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://sol9.onrender.com/api",
});

// attach token automatically
API.interceptors.request.use((config) => {
  const raw = localStorage.getItem("auth");
  if (raw) {
    try {
      const auth = JSON.parse(raw);
      if (auth?.token) config.headers.Authorization = `Bearer ${auth.token}`;
    } catch {}
  }
  return config;
});

export default API;
