import axios from "axios";

const API_KEY = 'pub_a06659ea08eb454899d2a95875a641e4';

export const newsDataIO = axios.create({
    baseURL: "https://newsdata.io/api/1",
    params: {
        apikey: API_KEY,
        // language: 'ru',
    },
});
