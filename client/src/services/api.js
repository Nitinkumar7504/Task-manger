import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

// ✅ Attach token in every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

// ✅ Handle expired token automatically
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      console.log("Token expired / invalid");

      // clear storage
      localStorage.clear();

      // redirect to login
      window.location.href = "/";
    }

    return Promise.reject(err);
  }
);

export default API;