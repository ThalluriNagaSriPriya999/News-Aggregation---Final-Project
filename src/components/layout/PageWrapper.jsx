import React from "react";
import { Typography, Box, Container } from "@mui/material";

export default function PageWrapper({ title, children }) {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {title && (
        <Typography variant="h2" gutterBottom sx={{ mb: 4, fontWeight: 700 }}>
          {title}
        </Typography>
      )}

      <Box component="section">
        {children}
      </Box>
    </Container>
  );
}