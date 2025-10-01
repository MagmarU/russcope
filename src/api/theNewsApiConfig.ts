import axios from "axios";

const API_KEY = '0ZYspDFV1cOkmwXnse9T0vVOg8SYrYEQbVwToWkT';

export const theNewsApi = axios.create({
    baseURL: "https://api.thenewsapi.com/v1/news",
    params: {
        api_token: API_KEY,
        language: 'ru',
    },
});
