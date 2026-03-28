import React from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  CardActionArea,
  Box,
  Chip,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

function getTimeAgo(dateString) {
  if (!dateString) return "";
  const diff = Date.now() - new Date(dateString).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function ArticleCard({ article, index, category }) {
  const linkTo = category
    ? `/article/${index}?cat=${category}`
    : `/article/${index}`;

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        overflow: "hidden",
        backgroundColor: "rgba(19, 47, 76, 0.6)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(144,202,249,0.08)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 12px 40px rgba(0,0,0,0.4)",
          borderColor: "rgba(144,202,249,0.2)",
        },
      }}
    >
      <CardActionArea component={RouterLink} to={linkTo}>
        <Box sx={{ position: "relative" }}>
          {article.urlToImage && (
            <CardMedia
              component="img"
              height="180"
              image={article.urlToImage}
              alt={article.title}
              sx={{
                transition: "transform 0.4s ease",
                "&:hover": { transform: "scale(1.05)" },
              }}
            />
          )}
          {/* Gradient overlay */}
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "50%",
              background: "linear-gradient(transparent, rgba(0,0,0,0.6))",
              pointerEvents: "none",
            }}
          />
          {/* Source badge */}
          {article.source?.name && (
            <Chip
              label={article.source.name}
              size="small"
              sx={{
                position: "absolute",
                top: 10,
                left: 10,
                backgroundColor: "rgba(10, 25, 41, 0.75)",
                backdropFilter: "blur(8px)",
                color: "#90caf9",
                fontWeight: 600,
                fontSize: "0.65rem",
                height: 24,
                border: "1px solid rgba(144,202,249,0.15)",
              }}
            />
          )}
        </Box>
        <CardContent sx={{ p: 2 }}>
          <Typography
            gutterBottom
            variant="subtitle1"
            component="div"
            sx={{
              fontWeight: 700,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              lineHeight: 1.4,
              mb: 1,
            }}
          >
            {article.title}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              mb: 1.5,
              fontSize: "0.82rem",
            }}
          >
            {article.description}
          </Typography>
          {/* Time ago */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <AccessTimeIcon sx={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }} />
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)" }}>
              {getTimeAgo(article.publishedAt)}
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}