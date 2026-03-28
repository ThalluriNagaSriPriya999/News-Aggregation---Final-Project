import React, { useState, useCallback } from "react";
import { NewsContext } from "./NewsContext";

export function NewsProvider({ children }) {
    // Per-category cache: { [category]: { articles: [], timestamp: number } }
    const [categoryCache, setCategoryCache] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Search state
    const [searchResults, setSearchResults] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchLoading, setSearchLoading] = useState(false);

    // For backward compatibility — "articles" returns the general/current category
    const [currentCategory, setCurrentCategory] = useState("general");

    const setCategoryData = useCallback((category, articles) => {
        setCategoryCache((prev) => ({
            ...prev,
            [category]: { articles, timestamp: Date.now() },
        }));
    }, []);

    const getCategoryData = useCallback(
        (category) => {
            return categoryCache[category] || null;
        },
        [categoryCache]
    );

    const clearAllCache = useCallback(() => {
        setCategoryCache({});
    }, []);

    // Backward compat: expose articles from current category
    const articles =
        categoryCache[currentCategory]?.articles || [];

    return (
        <NewsContext.Provider
            value={{
                // Per-category
                categoryCache,
                setCategoryData,
                getCategoryData,
                clearAllCache,
                currentCategory,
                setCurrentCategory,

                // Backward compat
                articles,
                setArticles: (data) => setCategoryData(currentCategory, data),

                // Loading / Error
                loading,
                setLoading,
                error,
                setError,

                // Search
                searchResults,
                setSearchResults,
                searchQuery,
                setSearchQuery,
                searchLoading,
                setSearchLoading,
            }}
        >
            {children}
        </NewsContext.Provider>
    );
}

NewsProvider.displayName = "NewsProvider";
