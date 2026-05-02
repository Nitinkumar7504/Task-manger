import axios from "axios";

const API = axios.create({
    baseURL: "https://task-manger.onrender.com/api"
});

API.interceptors.request.use(
    (req) => {
        const token = localStorage.getItem("token");

        if (token) {
            req.headers.Authorization = `Bearer ${token}`;
        }

        return req;
    },
    (error) => Promise.reject(error)
);

API.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response) {
           
            if (err.response.status === 401) {
                console.log("Token expired / invalid");

                localStorage.clear();
                window.location.href = "/";
            }


            if (err.response.status === 500) {
                console.log("Server error");
                alert("Server error. Please try again later.");
            }
        } else {
            console.log("Network error");
            alert("Network error. Check your connection.");
        }

        return Promise.reject(err);
    }
);

export default API;