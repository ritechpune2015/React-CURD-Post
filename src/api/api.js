import axios from "axios";
const api = axios.create({
  baseURL: "https://demoapi.ritechpune.com/api/",
  headers: {
    "Content-Type": "application/json",
  },
});
export default api;
