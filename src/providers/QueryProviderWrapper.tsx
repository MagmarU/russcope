"use client";
import QueryProvider from "./QueryProvider";

export default function QueryProviderWrapper({ children }: { children: React.ReactNode }) {
    return <QueryProvider>{children}</QueryProvider>;
}