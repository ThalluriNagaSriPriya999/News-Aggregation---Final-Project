import React, { useEffect, useState, useCallback } from "react";
import {
  Typography,
  Box,
  Container,
  Button,
  Chip,
  IconButton,
  keyframes,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import RefreshIcon from "@mui/icons-material/Refresh";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import BusinessIcon from "@mui/icons-material/Business";
import SportsIcon from "@mui/icons-material/Sports";
import ComputerIcon from "@mui/icons-material/Computer";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import ScienceIcon from "@mui/icons-material/Science";
import TheaterComedyIcon from "@mui/icons-material/TheaterComedy";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { fetchNewsByCategory } from "../api/newsApi";
import ArticleCard from "../components/news/ArticleCard";
import LoadingSkeleton from "../components/news/LoadingSkeleton";
import AdBanner from "../components/common/AdBanner";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const CATEGORIES = [
  { key: "business", label: "Business", icon: <BusinessIcon />, color: "#4caf50" },
  { key: "sports", label: "Sports", icon: <SportsIcon />, color: "#ff9800" },
  { key: "technology", label: "Technology", icon: <ComputerIcon />, color: "#2196f3" },
  { key: "health", label: "Health", icon: <HealthAndSafetyIcon />, color: "#e91e63" },
  { key: "science", label: "Science", icon: <ScienceIcon />, color: "#9c27b0" },
  { key: "entertainment", label: "Entertainment", icon: <TheaterComedyIcon />, color: "#ff5722" },
];

function timeAgo(ts) {
  if (!ts) return "";
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function Home() {
  const [categoryData, setCategoryData] = useState({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(null);

  const loadAllCategories = useCallback(async (force = false) => {
    try {
      if (force) setRefreshing(true);
      else setLoading(true);

      const results = await Promise.allSettled(
        ["general", ...CATEGORIES.map((c) => c.key)].map((cat) =>
          fetchNewsByCategory(cat, force)
        )
      );

      const keys = ["general", ...CATEGORIES.map((c) => c.key)];
      const data = {};
      results.forEach((r, i) => {
        data[keys[i]] = r.status === "fulfilled" ? r.value : [];
      });

      setCategoryData(data);
      setLastRefresh(Date.now());
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadAllCategories();
  }, [loadAllCategories]);

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <LoadingSkeleton />
      </Container>
    );
  }

  const generalArticles = categoryData.general || [];
  const heroArticle = generalArticles[0];
  const subHeroes = generalArticles.slice(1, 4);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* ── Header with refresh ── */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 4,
          animation: `${fadeUp} 0.5s ease-out`,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>
            <TrendingUpIcon sx={{ mr: 1, verticalAlign: "middle", color: "#f48fb1" }} />
            Today&apos;s Headlines
          </Typography>
          {lastRefresh && (
            <Chip
              icon={<AccessTimeIcon />}
              label={`Updated ${timeAgo(lastRefresh)}`}
              size="small"
              variant="outlined"
              sx={{ mt: 1, borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.6)" }}
            />
          )}
        </Box>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={() => loadAllCategories(true)}
          disabled={refreshing}
          sx={{
            borderColor: "rgba(144,202,249,0.4)",
            color: "#90caf9",
            "&:hover": { borderColor: "#90caf9", backgroundColor: "rgba(144,202,249,0.08)" },
          }}
        >
          {refreshing ? "Refreshing…" : "Refresh All"}
        </Button>
      </Box>

      {/* ── Hero Section ── */}
      {heroArticle && (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
            gap: 3,
            mb: 6,
            animation: `${fadeUp} 0.6s ease-out`,
          }}
        >
          {/* Main hero */}
          <Box
            component={RouterLink}
            to="/article/0"
            sx={{
              position: "relative",
              borderRadius: 3,
              overflow: "hidden",
              height: { xs: 280, md: 400 },
              display: "block",
              "&:hover img": { transform: "scale(1.05)" },
            }}
          >
            <Box
              component="img"
              src={heroArticle.urlToImage || "https://via.placeholder.com/800x400?text=News"}
              alt={heroArticle.title}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.4s ease",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                p: 3,
                background: "linear-gradient(transparent, rgba(0,0,0,0.85))",
              }}
            >
              {heroArticle.source?.name && (
                <Chip
                  label={heroArticle.source.name}
                  size="small"
                  sx={{
                    mb: 1,
                    backgroundColor: "rgba(144,202,249,0.2)",
                    color: "#90caf9",
                    fontWeight: 600,
                    backdropFilter: "blur(4px)",
                  }}
                />
              )}
              <Typography variant="h5" sx={{ color: "#fff", fontWeight: 700, lineHeight: 1.3 }}>
                {heroArticle.title}
              </Typography>
            </Box>
          </Box>

          {/* Sub-heroes */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {subHeroes.map((article, i) => (
              <Box
                key={i}
                component={RouterLink}
                to={`/article/${i + 1}`}
                sx={{
                  display: "flex",
                  gap: 2,
                  p: 2,
                  borderRadius: 2,
                  backgroundColor: "rgba(19,47,76,0.6)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(144,202,249,0.08)",
                  transition: "all 0.3s ease",
                  textDecoration: "none",
                  "&:hover": {
                    backgroundColor: "rgba(19,47,76,0.9)",
                    transform: "translateX(4px)",
                  },
                }}
              >
                {article.urlToImage && (
                  <Box
                    component="img"
                    src={article.urlToImage}
                    alt=""
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: 1.5,
                      objectFit: "cover",
                      flexShrink: 0,
                    }}
                  />
                )}
                <Box>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 600,
                      color: "#fff",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {article.title}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)", mt: 0.5 }}>
                    {article.source?.name}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {/* ── Ad Banner after hero ── */}
      <AdBanner variant={0} format="banner" />
      {CATEGORIES.map((cat, catIndex) => {
        const catArticles = (categoryData[cat.key] || []).slice(0, 4);
        if (catArticles.length === 0) return null;

        return (
          <Box
            key={cat.key}
            sx={{
              mb: 5,
              animation: `${fadeUp} 0.5s ease-out ${0.1 * catIndex}s both`,
            }}
          >
            {/* Section header */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 2.5,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: `linear-gradient(135deg, ${cat.color}33, ${cat.color}11)`,
                    color: cat.color,
                  }}
                >
                  {cat.icon}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {cat.label}
                </Typography>
                <Chip
                  label={`${(categoryData[cat.key] || []).length} articles`}
                  size="small"
                  sx={{
                    backgroundColor: `${cat.color}22`,
                    color: cat.color,
                    fontWeight: 600,
                    fontSize: "0.7rem",
                  }}
                />
              </Box>
              <Button
                component={RouterLink}
                to={`/category/${cat.key}`}
                endIcon={<ArrowForwardIcon />}
                size="small"
                sx={{ color: cat.color, fontWeight: 600 }}
              >
                View All
              </Button>
            </Box>

            {/* Cards row */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(4, 1fr)",
                },
                gap: 2.5,
              }}
            >
              {catArticles.map((article, index) => (
                <ArticleCard key={index} article={article} index={index} category={cat.key} />
              ))}
            </Box>

            {/* Ad between every 2 categories */}
            {catIndex === 1 && <AdBanner variant={2} format="inline" />}
            {catIndex === 3 && <AdBanner variant={4} format="banner" />}
          </Box>
        );
      })}
    </Container>
  );
}