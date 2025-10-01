"use client";
import { useQuery } from "@tanstack/react-query";
import { Article } from "@/types/news";

export function useNews(query: string) {
    return useQuery<Article[], Error>({
        queryKey: ["news", query],
        queryFn: async () => {
            console.log("Запрос отправляется...")
            return fetchNews(query)
        },
        enabled: !!query,
    });
}
