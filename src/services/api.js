import axios from "axios";

const API = axios.create({
  baseURL: "https://ecommercebackend1-production.up.railway.app/api"
});

export default API;
