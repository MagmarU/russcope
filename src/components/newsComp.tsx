"use client";

import { Article } from "@/types/news";

export default function NewsCard({ article }: { article: Article }) {
    return (
        <div className="border p-2 rounded mb-2">
            <a href={article.url} target="_blank" rel="noopener noreferrer">
                <h3>{article.title}</h3>
            </a>
            <p>{article.description}</p>
            <small>Источник: {article.source.name}</small>
        </div>
    );
}