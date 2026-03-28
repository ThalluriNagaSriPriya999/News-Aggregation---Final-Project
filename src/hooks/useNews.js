import { useContext, useEffect, useCallback, useState } from "react";
import { NewsContext } from "../context/NewsContext";
import { fetchNewsByCategory, getCacheTimestamp } from "../api/newsApi";

const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

export default function useNews(category) {
  const {
    setCategoryData,
    getCategoryData,
    loading,
    setLoading,
    error,
    setError,
    setCurrentCategory,
  } = useContext(NewsContext);

  const [localLoading, setLocalLoading] = useState(false);
  const [localError, setLocalError] = useState(null);

  const categoryData = getCategoryData(category);
  const articles = categoryData?.articles || [];
  const lastUpdated = categoryData?.timestamp || null;

  const loadNews = useCallback(
    async (forceRefresh = false) => {
      // Skip if data is fresh (unless forced)
      if (!forceRefresh && categoryData) {
        const age = Date.now() - categoryData.timestamp;
        if (age < CACHE_TTL) return;
      }

      try {
        setLocalLoading(true);
        setLocalError(null);
        setLoading(true);
        setCurrentCategory(category);

        const data = await fetchNewsByCategory(category, forceRefresh);
        setCategoryData(category, data);
      } catch (err) {
        setLocalError(err.message);
        setError(err.message);
      } finally {
        setLocalLoading(false);
        setLoading(false);
      }
    },
    [category, categoryData, setCategoryData, setLoading, setError, setCurrentCategory]
  );

  // Auto-load on mount / category change
  useEffect(() => {
    loadNews();
  }, [category]); // eslint-disable-line react-hooks/exhaustive-deps

  const refresh = useCallback(() => loadNews(true), [loadNews]);

  return {
    articles,
    loading: localLoading,
    error: localError,
    lastUpdated,
    refresh,
  };
}