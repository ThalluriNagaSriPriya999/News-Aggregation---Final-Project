import React from "react";
import { Skeleton, Box, Grid } from "@mui/material";

const LoadingSkeleton = () => (
  <Box sx={{ flexGrow: 1, p: 3 }}>
    <Grid container spacing={3}>
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <Grid item xs={12} sm={6} md={4} key={item}>
          <Box sx={{ mb: 2 }}>
            <Skeleton variant="rectangular" height={180} sx={{ borderRadius: 2 }} />
            <Box sx={{ pt: 1 }}>
              <Skeleton width="80%" height={30} />
              <Skeleton width="60%" />
            </Box>
          </Box>
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default LoadingSkeleton;
