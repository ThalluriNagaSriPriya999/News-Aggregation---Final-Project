import React, { useContext, useMemo } from "react";
import {
  useParams,
  useSearchParams,
  Link as RouterLink,
} from "react-router-dom";
import { NewsContext } from "../../context/NewsContext";
import {
  Typography,
  Box,
  Paper,
  Button,
  Divider,
  Breadcrumbs,
  Link,
  Chip,
  Avatar,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActionArea,
  keyframes,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PersonIcon from "@mui/icons-material/Person";

/* ── Animations ── */
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

/* ── Time-ago helper ── */
function getTimeAgo(dateString) {
  if (!dateString) return "";
  const diff = Date.now() - new Date(dateString).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/* ── Format date for display ── */
function formatDate(dateString) {
  if (!dateString) return "Unknown date";
  return new Date(dateString).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/* ── Category metadata ── */
const categoryMeta = {
  general: { label: "Current Affairs", color: "#90caf9" },
  business: { label: "Business", color: "#ffb74d" },
  technology: { label: "Technology", color: "#4fc3f7" },
  sports: { label: "Sports", color: "#81c784" },
  health: { label: "Health", color: "#ef5350" },
  science: { label: "Science", color: "#ba68c8" },
  entertainment: { label: "Entertainment", color: "#f06292" },
};

export default function ArticleReader() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const category = searchParams.get("cat") || "general";
  const { categoryCache } = useContext(NewsContext);

  // Get articles from category cache
  const categoryArticles = useMemo(() => {
    return categoryCache?.[category]?.articles || [];
  }, [categoryCache, category]);

  const article = categoryArticles[parseInt(id)];
  const meta = categoryMeta[category] || categoryMeta.general;

  // Get related articles (same category, excluding current)
  const relatedArticles = useMemo(() => {
    return categoryArticles
      .filter((_, i) => i !== parseInt(id))
      .slice(0, 3);
  }, [categoryArticles, id]);

  if (!article) {
    return (
      <Box
        sx={{
          textAlign: "center",
          mt: 8,
          animation: `${fadeIn} 0.5s ease-out`,
        }}
      >
        <Typography variant="h5" sx={{ mb: 2 }}>
          Article not found
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          This article may have been removed or the link is invalid.
        </Typography>
        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          startIcon={<ArrowBackIcon />}
        >
          Back to Home
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: 900,
        mx: "auto",
        pb: 8,
        animation: `${fadeIn} 0.5s ease-out`,
      }}
    >
      {/* ── Breadcrumbs ── */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link
          component={RouterLink}
          to="/"
          color="inherit"
          underline="hover"
        >
          Home
        </Link>
        <Link
          component={RouterLink}
          to={`/category/${category}`}
          color="inherit"
          underline="hover"
        >
          {meta.label}
        </Link>
        <Typography color="text.primary" noWrap sx={{ maxWidth: 300 }}>
          {article.title}
        </Typography>
      </Breadcrumbs>

      {/* ── Back Button ── */}
      <Button
        component={RouterLink}
        to={`/category/${category}`}
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 4 }}
      >
        Back to {meta.label}
      </Button>

      {/* ── Main Article ── */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, md: 5 },
          borderRadius: 3,
          backgroundColor: "rgba(19, 47, 76, 0.5)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(144,202,249,0.08)",
        }}
      >
        {/* Category Badge */}
        <Chip
          label={meta.label}
          size="small"
          sx={{
            mb: 2,
            backgroundColor: meta.color,
            color: "#0a1929",
            fontWeight: 700,
            fontSize: "0.75rem",
          }}
        />

        {/* Title */}
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 800,
            lineHeight: 1.2,
            fontSize: { xs: "1.8rem", md: "2.5rem" },
          }}
        >
          {article.title}
        </Typography>

        {/* Description / Subtitle */}
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{
            mb: 3,
            fontWeight: 400,
            lineHeight: 1.5,
            fontSize: { xs: "1rem", md: "1.15rem" },
          }}
        >
          {article.description}
        </Typography>

        {/* Author & Date Row */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 2,
            mb: 3,
          }}
        >
          {/* Author */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar
              sx={{
                width: 36,
                height: 36,
                bgcolor: meta.color,
                color: "#0a1929",
                fontSize: "0.875rem",
                fontWeight: 700,
              }}
            >
              {(article.author || "N")[0].toUpperCase()}
            </Avatar>
            <Box>
              <Typography
                variant="body2"
                sx={{ fontWeight: 600, lineHeight: 1.2 }}
              >
                {article.author || "NewsHub Staff"}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ lineHeight: 1 }}
              >
                {article.source?.name || "NewsHub"}
              </Typography>
            </Box>
          </Box>

          {/* Date */}
          <Chip
            icon={<AccessTimeIcon sx={{ fontSize: 16 }} />}
            label={formatDate(article.publishedAt)}
            variant="outlined"
            size="small"
            sx={{ borderColor: "rgba(144,202,249,0.2)" }}
          />

          {/* Time Ago */}
          <Chip
            label={getTimeAgo(article.publishedAt)}
            size="small"
            sx={{
              backgroundColor: "rgba(144,202,249,0.1)",
              color: "#90caf9",
              fontWeight: 500,
            }}
          />
        </Box>

        <Divider sx={{ my: 3, borderColor: "rgba(144,202,249,0.1)" }} />

        {/* ── Hero Image ── */}
        {article.urlToImage && (
          <Box
            sx={{
              position: "relative",
              borderRadius: 2,
              overflow: "hidden",
              mb: 4,
            }}
          >
            <Box
              component="img"
              src={article.urlToImage}
              alt={article.title}
              sx={{
                width: "100%",
                height: { xs: 220, md: 420 },
                objectFit: "cover",
                display: "block",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "30%",
                background:
                  "linear-gradient(to top, rgba(10,25,41,0.8), transparent)",
              }}
            />
            {article.source?.name && (
              <Chip
                label={`📷 ${article.source.name}`}
                size="small"
                sx={{
                  position: "absolute",
                  bottom: 12,
                  right: 12,
                  backgroundColor: "rgba(0,0,0,0.6)",
                  backdropFilter: "blur(8px)",
                  color: "#fff",
                  fontSize: "0.7rem",
                }}
              />
            )}
          </Box>
        )}

        {/* ── Full Article Content ── */}
        <Box sx={{ mb: 4 }}>
          {/* Lead paragraph (description as bold intro) */}
          <Typography
            variant="body1"
            paragraph
            sx={{
              fontSize: "1.15rem",
              lineHeight: 1.8,
              fontWeight: 500,
              color: "rgba(255,255,255,0.95)",
              mb: 3,
            }}
          >
            {article.description}
          </Typography>

          {/* Main content */}
          <Typography
            variant="body1"
            paragraph
            sx={{
              fontSize: "1.1rem",
              lineHeight: 1.9,
              color: "rgba(255,255,255,0.85)",
              mb: 3,
            }}
          >
            {article.content}
          </Typography>

          {/* Extended analysis section */}
          <Box
            sx={{
              my: 4,
              p: 3,
              borderRadius: 2,
              backgroundColor: "rgba(144,202,249,0.05)",
              borderLeft: `4px solid ${meta.color}`,
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, mb: 1, fontSize: "1rem" }}
            >
              Key Takeaways
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ lineHeight: 1.7, fontSize: "0.95rem" }}
            >
              {article.description} For ongoing coverage and expert analysis,
              follow NewsHub's {meta.label} section for the latest updates on this
              and related stories.
            </Typography>
          </Box>
        </Box>

        {/* ── Source & Tags ── */}
        <Divider sx={{ my: 3, borderColor: "rgba(144,202,249,0.1)" }} />

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            <Chip
              label={article.source?.name || "NewsHub"}
              size="small"
              variant="outlined"
              sx={{ borderColor: meta.color, color: meta.color }}
            />
            <Chip
              label={meta.label}
              size="small"
              sx={{
                backgroundColor: `${meta.color}22`,
                color: meta.color,
              }}
            />
            <Chip
              label={`By ${article.author || "Staff Reporter"}`}
              size="small"
              icon={<PersonIcon sx={{ fontSize: 14 }} />}
              variant="outlined"
              sx={{ borderColor: "rgba(144,202,249,0.2)" }}
            />
          </Box>

          {/* Read Original Source */}
          <Button
            variant="contained"
            href={article.url !== "#" ? article.url : undefined}
            target="_blank"
            endIcon={<OpenInNewIcon />}
            size="medium"
            sx={{
              background: `linear-gradient(135deg, ${meta.color}, ${meta.color}88)`,
              color: "#0a1929",
              fontWeight: 700,
              "&:hover": {
                background: meta.color,
              },
            }}
          >
            Read Original Source
          </Button>
        </Box>
      </Paper>

      {/* ── Related Articles ── */}
      {relatedArticles.length > 0 && (
        <Box sx={{ mt: 6 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, mb: 3 }}
          >
            More in {meta.label}
          </Typography>
          <Grid container spacing={3}>
            {relatedArticles.map((related, i) => {
              const relatedIndex = categoryArticles.findIndex(
                (a) => a.title === related.title
              );
              return (
                <Grid key={i} item xs={12} sm={4}>
                  <Card
                    elevation={0}
                    sx={{
                      borderRadius: 2,
                      backgroundColor: "rgba(19,47,76,0.5)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid rgba(144,202,249,0.08)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
                        borderColor: `${meta.color}44`,
                      },
                    }}
                  >
                    <CardActionArea
                      component={RouterLink}
                      to={`/article/${relatedIndex}?cat=${category}`}
                    >
                      {related.urlToImage && (
                        <CardMedia
                          component="img"
                          height="120"
                          image={related.urlToImage}
                          alt={related.title}
                          sx={{ objectFit: "cover" }}
                        />
                      )}
                      <CardContent sx={{ p: 2 }}>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 600,
                            lineHeight: 1.3,
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            mb: 1,
                          }}
                        >
                          {related.title}
                        </Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          {related.source?.name} • {getTimeAgo(related.publishedAt)}
                        </Typography>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      )}
    </Box>
  );
}