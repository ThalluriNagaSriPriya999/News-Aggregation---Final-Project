import React, { useState, useEffect } from "react";
import { Box, Typography, keyframes } from "@mui/material";
import NewspaperIcon from "@mui/icons-material/Newspaper";

/* ── keyframe animations ── */
const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50%      { transform: scale(1.15); opacity: 0.85; }
`;

const shimmer = keyframes`
  0%   { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const dotBounce = keyframes`
  0%, 80%, 100% { transform: scale(0); }
  40%           { transform: scale(1); }
`;

const fadeOut = keyframes`
  from { opacity: 1; }
  to   { opacity: 0; visibility: hidden; }
`;

export default function LoadingPage({ onFinished }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setExiting(true), 2400);
    const done = setTimeout(() => onFinished?.(), 3000);
    return () => { clearTimeout(timer); clearTimeout(done); };
  }, [onFinished]);

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        /* rich dark gradient background */
        background:
          "radial-gradient(circle at 30% 20%, #1a3a5c 0%, #0a1929 50%, #06101d 100%)",
        animation: exiting ? `${fadeOut} 600ms ease-in-out forwards` : "none",
      }}
    >
      {/* ── Glowing ring behind icon ── */}
      <Box
        sx={{
          position: "absolute",
          width: 160,
          height: 160,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(144,202,249,0.18) 0%, transparent 70%)",
          filter: "blur(20px)",
          animation: `${pulse} 2s ease-in-out infinite`,
        }}
      />

      {/* ── Icon ── */}
      <Box
        sx={{
          animation: `${pulse} 2s ease-in-out infinite, ${fadeUp} 0.6s ease-out`,
          mb: 3,
        }}
      >
        <NewspaperIcon
          sx={{
            fontSize: 72,
            color: "#90caf9",
            filter: "drop-shadow(0 0 18px rgba(144,202,249,0.5))",
          }}
        />
      </Box>

      {/* ── Brand name with shimmer ── */}
      <Typography
        variant="h3"
        sx={{
          fontWeight: 800,
          letterSpacing: 2,
          background:
            "linear-gradient(90deg, #90caf9 0%, #f48fb1 30%, #90caf9 60%)",
          backgroundSize: "200% auto",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          animation: `${shimmer} 2.5s linear infinite, ${fadeUp} 0.6s ease-out 0.15s both`,
        }}
      >
        NewsHub
      </Typography>

      {/* ── Tag line ── */}
      <Typography
        variant="body1"
        sx={{
          mt: 1,
          color: "rgba(255,255,255,0.55)",
          fontWeight: 400,
          letterSpacing: 1,
          animation: `${fadeUp} 0.6s ease-out 0.35s both`,
        }}
      >
        Your daily news, one click away
      </Typography>

      {/* ── Animated dots loader ── */}
      <Box
        sx={{
          display: "flex",
          gap: 1,
          mt: 5,
          animation: `${fadeUp} 0.6s ease-out 0.5s both`,
        }}
      >
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: "#90caf9",
              animation: `${dotBounce} 1.4s ease-in-out ${i * 0.16}s infinite`,
              boxShadow: "0 0 8px rgba(144,202,249,0.6)",
            }}
          />
        ))}
      </Box>

      {/* ── Progress bar ── */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: 3,
          background: "rgba(255,255,255,0.06)",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            height: "100%",
            background:
              "linear-gradient(90deg, #90caf9, #f48fb1)",
            animation: "progressFill 2.4s ease-in-out forwards",
            "@keyframes progressFill": {
              "0%": { width: "0%" },
              "100%": { width: "100%" },
            },
          }}
        />
      </Box>
    </Box>
  );
}
