import React from "react";
import { useParams } from "react-router-dom";
import { Typography, Box, Container, Chip, Button, keyframes } from "@mui/material";
import useNews from "../hooks/useNews";
import ArticleList from "../components/news/ArticleList";
import LoadingSkeleton from "../components/news/LoadingSkeleton";
import AdBanner from "../components/common/AdBanner";
import RefreshIcon from "@mui/icons-material/Refresh";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import BusinessIcon from "@mui/icons-material/Business";
import SportsIcon from "@mui/icons-material/Sports";
import ComputerIcon from "@mui/icons-material/Computer";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import ScienceIcon from "@mui/icons-material/Science";
import TheaterComedyIcon from "@mui/icons-material/TheaterComedy";
import PublicIcon from "@mui/icons-material/Public";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const CATEGORY_META = {
  business: { icon: <BusinessIcon />, color: "#4caf50", desc: "Markets, finance & economy" },
  sports: { icon: <SportsIcon />, color: "#ff9800", desc: "Scores, highlights & athletics" },
  technology: { icon: <ComputerIcon />, color: "#2196f3", desc: "Tech, gadgets & innovation" },
  health: { icon: <HealthAndSafetyIcon />, color: "#e91e63", desc: "Wellness, medical & fitness" },
  science: { icon: <ScienceIcon />, color: "#9c27b0", desc: "Discoveries & research" },
  entertainment: { icon: <TheaterComedyIcon />, color: "#ff5722", desc: "Movies, music & culture" },
  general: { icon: <PublicIcon />, color: "#90caf9", desc: "Top stories from around the world" },
};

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

export default function CategoryPage() {
  const { category } = useParams();
  const { articles, loading, error, lastUpdated, refresh } = useNews(category);

  const meta = CATEGORY_META[category] || CATEGORY_META.general;
  const displayTitle = category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* ── Category Header ── */}
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          mb: 4,
          animation: `${fadeUp} 0.5s ease-out`,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: `linear-gradient(135deg, ${meta.color}44, ${meta.color}11)`,
              color: meta.color,
              fontSize: 28,
            }}
          >
            {meta.icon}
          </Box>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              {displayTitle}
            </Typography>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.5)", mt: 0.3 }}>
              {meta.desc}
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 0.5 }}>
              {articles.length > 0 && (
                <Chip
                  label={`${articles.length} articles`}
                  size="small"
                  sx={{
                    backgroundColor: `${meta.color}22`,
                    color: meta.color,
                    fontWeight: 600,
                    fontSize: "0.7rem",
                  }}
                />
              )}
              {lastUpdated && (
                <Chip
                  icon={<AccessTimeIcon />}
                  label={`Updated ${timeAgo(lastUpdated)}`}
                  size="small"
                  variant="outlined"
                  sx={{
                    borderColor: "rgba(255,255,255,0.15)",
                    color: "rgba(255,255,255,0.5)",
                    fontSize: "0.7rem",
                  }}
                />
              )}
            </Box>
          </Box>
        </Box>

        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={refresh}
          disabled={loading}
          sx={{
            borderColor: `${meta.color}66`,
            color: meta.color,
            "&:hover": {
              borderColor: meta.color,
              backgroundColor: `${meta.color}11`,
            },
          }}
        >
          {loading ? "Refreshing…" : "Refresh"}
        </Button>
      </Box>

      {/* ── Content ── */}
      {loading ? (
        <LoadingSkeleton />
      ) : error ? (
        <Box sx={{ textAlign: "center", py: 4 }}>
          <Typography variant="h6" color="error">
            {error}
          </Typography>
        </Box>
      ) : (
        <Box sx={{ animation: `${fadeUp} 0.5s ease-out 0.15s both` }}>
          <AdBanner variant={1} format="banner" />
          <ArticleList articles={articles} category={category} />
          <AdBanner variant={3} format="inline" />
        </Box>
      )}
    </Container>
  );
}