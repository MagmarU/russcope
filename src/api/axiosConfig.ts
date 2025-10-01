import axios from "axios";

const API_KEY = '4fba5ae8b0d549ea9ae144db19c221e8';

export const newsApi = axios.create({
    baseURL: "https://newsapi.org/v2",
    params: {
        apiKey: API_KEY,
    },
});