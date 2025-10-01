import { Article } from "@/types/news";
import { theNewsApi } from "./theNewsApiConfig";
import { newsApi } from "./axiosConfig";
import { newsDataIO } from "./newsDataIoConfig";

export const getNews_via_theNewsApi = async () => {
    const { data } = await theNewsApi.get('/all', {
        params: {

        },
    });
    console.log(data);
    return data.articles as Article[];
}


export const getNews_via_newsAPI = async (query: string, from: string = "2025-07-17") => {
    const { data } = await newsApi.get("/top-headlines", {
        params: {
            // language: 'ru',
            // q: query,
            sources: 'tass,ria',
            // from,
            // sortBy: "popularity",
        },
    });

    console.log(data);
    return data.articles as Article[];
}

export const getNews_via_NewsDataIO = async () => {
    const { data } = await newsDataIO.get('/latest', {
        params: {

        },
    });

    console.log(data);
    return data;
}