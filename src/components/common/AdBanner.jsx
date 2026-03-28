import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Typography, Button, Chip, keyframes } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import BoltIcon from "@mui/icons-material/Bolt";

const fadeIn = keyframes`
  from { opacity: 0; transform: scale(0.98); }
  to   { opacity: 1; transform: scale(1); }
`;

/* ── Ad content pool ── */
const adVariants = [
    {
        type: "premium-cta",
        label: "SPONSORED",
        title: "Tired of interruptions?",
        subtitle: "Upgrade to NewsHub Pro for an ad-free, premium reading experience.",
        cta: "Try Pro Free for 7 Days",
        gradient: "linear-gradient(135deg, #1565c0 0%, #42a5f5 50%, #1e88e5 100%)",
        icon: <BoltIcon sx={{ fontSize: 20 }} />,
    },
    {
        type: "premium-cta",
        label: "AD",
        title: "Unlock unlimited news with Premium",
        subtitle: "Get AI summaries, offline reading, and exclusive sources from Reuters & AP.",
        cta: "Go Premium — $0 Today",
        gradient: "linear-gradient(135deg, #e65100 0%, #ff9800 50%, #ffc107 100%)",
        icon: <WorkspacePremiumIcon sx={{ fontSize: 20 }} />,
    },
    {
        type: "brand",
        label: "AD",
        title: "📱 TechVault Pro — The #1 Password Manager",
        subtitle: "Protect all your accounts with military-grade encryption. 50M+ users trust TechVault.",
        cta: "Get 60% Off",
        gradient: "linear-gradient(135deg, #4a148c 0%, #7c43bd 50%, #9c27b0 100%)",
        icon: null,
    },
    {
        type: "brand",
        label: "SPONSORED",
        title: "🎓 MasterClass — Learn from the World's Best",
        subtitle: "Unlimited access to 200+ classes taught by leaders in business, arts, and science.",
        cta: "Start Free Trial",
        gradient: "linear-gradient(135deg, #1b5e20 0%, #43a047 50%, #66bb6a 100%)",
        icon: null,
    },
    {
        type: "premium-cta",
        label: "AD",
        title: "📰 Remove all ads for just $9.99/mo",
        subtitle: "Plus get breaking news alerts, bookmarks, and a personalized feed curated just for you.",
        cta: "Upgrade Now",
        gradient: "linear-gradient(135deg, #0d47a1 0%, #1976d2 50%, #42a5f5 100%)",
        icon: <BoltIcon sx={{ fontSize: 20 }} />,
    },
    {
        type: "brand",
        label: "SPONSORED",
        title: "☁️ CloudSync — Seamless File Storage",
        subtitle: "Store, share, and collaborate on files from anywhere. 15GB free storage.",
        cta: "Sign Up Free",
        gradient: "linear-gradient(135deg, #004d40 0%, #00897b 50%, #26a69a 100%)",
        icon: null,
    },
];

/**
 * AdBanner component — shows a simulated ad banner.
 * @param {number} variant - Index to pick a specific ad (0-5), or random if omitted
 * @param {"inline"|"banner"|"sidebar"} format - Display format
 */
export default function AdBanner({ variant, format = "inline" }) {
    const ad = adVariants[variant != null ? variant % adVariants.length : Math.floor(Math.random() * adVariants.length)];
    const isPremiumAd = ad.type === "premium-cta";

    if (format === "banner") {
        // Full-width banner style
        return (
            <Box
                sx={{
                    my: 3,
                    p: 2,
                    borderRadius: 2,
                    background: ad.gradient,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 2,
                    animation: `${fadeIn} 0.4s ease-out`,
                    position: "relative",
                    overflow: "hidden",
                    "&::before": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background:
                            "radial-gradient(circle at 80% 50%, rgba(255,255,255,0.15) 0%, transparent 60%)",
                        pointerEvents: "none",
                    },
                }}
            >
                <Chip
                    label={ad.label}
                    size="small"
                    sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        backgroundColor: "rgba(0,0,0,0.25)",
                        color: "#fff",
                        fontSize: "0.6rem",
                        fontWeight: 700,
                        height: 20,
                        letterSpacing: 0.5,
                    }}
                />
                <Box sx={{ flex: 1, minWidth: 200 }}>
                    <Typography
                        variant="body1"
                        sx={{ fontWeight: 700, color: "#fff", lineHeight: 1.3 }}
                    >
                        {ad.title}
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ color: "rgba(255,255,255,0.85)", mt: 0.5 }}
                    >
                        {ad.subtitle}
                    </Typography>
                </Box>
                <Button
                    component={isPremiumAd ? RouterLink : "a"}
                    to={isPremiumAd ? "/pricing" : undefined}
                    href={isPremiumAd ? undefined : "#"}
                    variant="contained"
                    size="small"
                    startIcon={ad.icon}
                    sx={{
                        backgroundColor: "rgba(255,255,255,0.95)",
                        color: "#0a1929",
                        fontWeight: 700,
                        textTransform: "none",
                        borderRadius: 2,
                        px: 2.5,
                        "&:hover": {
                            backgroundColor: "#fff",
                            transform: "scale(1.05)",
                        },
                        transition: "all 0.2s ease",
                    }}
                >
                    {ad.cta}
                </Button>
            </Box>
        );
    }

    // Inline card style (default)
    return (
        <Box
            sx={{
                my: 4,
                p: 3,
                borderRadius: 3,
                background: ad.gradient,
                textAlign: "center",
                animation: `${fadeIn} 0.4s ease-out`,
                position: "relative",
                overflow: "hidden",
                "&::before": {
                    content: '""',
                    position: "absolute",
                    top: "-50%",
                    left: "-50%",
                    width: "200%",
                    height: "200%",
                    background:
                        "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1) 0%, transparent 50%)",
                    pointerEvents: "none",
                },
            }}
        >
            <Chip
                label={ad.label}
                size="small"
                sx={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    backgroundColor: "rgba(0,0,0,0.25)",
                    color: "#fff",
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    height: 20,
                    letterSpacing: 0.5,
                }}
            />
            <Typography
                variant="h6"
                sx={{ fontWeight: 800, color: "#fff", mb: 1, lineHeight: 1.3 }}
            >
                {ad.title}
            </Typography>
            <Typography
                variant="body2"
                sx={{ color: "rgba(255,255,255,0.9)", mb: 2.5, maxWidth: 500, mx: "auto" }}
            >
                {ad.subtitle}
            </Typography>
            <Button
                component={isPremiumAd ? RouterLink : "a"}
                to={isPremiumAd ? "/pricing" : undefined}
                href={isPremiumAd ? undefined : "#"}
                variant="contained"
                startIcon={ad.icon}
                sx={{
                    backgroundColor: "rgba(255,255,255,0.95)",
                    color: "#0a1929",
                    fontWeight: 700,
                    textTransform: "none",
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                    "&:hover": {
                        backgroundColor: "#fff",
                        transform: "scale(1.05)",
                    },
                    transition: "all 0.2s ease",
                }}
            >
                {ad.cta}
            </Button>
        </Box>
    );
}
