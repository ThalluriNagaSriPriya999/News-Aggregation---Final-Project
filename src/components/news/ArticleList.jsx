import React from "react";
import { Grid, Typography } from "@mui/material";
import ArticleCard from "./ArticleCard";

export default function ArticleList({ articles, category }) {
  if (!articles || articles.length === 0) {
    return (
      <Typography variant="body1" sx={{ textAlign: "center", py: 4, color: "rgba(255,255,255,0.5)" }}>
        No articles available.
      </Typography>
    );
  }

  return (
    <Grid container spacing={3}>
      {articles.map((article, index) => (
        <Grid key={index} item xs={12} sm={6} md={4}>
          <ArticleCard article={article} index={index} category={category} />
        </Grid>
      ))}
    </Grid>
  );
}