import axios from "axios";

const baseURL = `${import.meta.env.VITE_SERVER_URL}/api/v1`;

export const instance = axios.create({ baseURL });

export default instance;
