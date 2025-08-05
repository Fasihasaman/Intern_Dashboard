import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
});

export const signup = (data) => API.post("/signup", data);
export const login = (data) => API.post("/login", data);
export const getDashboard = (token) => API.get("/dashboard", { headers: { Authorization: token } });
export const getLeaderboard = () => API.get("/leaderboard");
