import axios from "axios";

const API = axios.create({
  baseURL: "https://internal-announcement-management-system.onrender.com/api",
});

export default API;