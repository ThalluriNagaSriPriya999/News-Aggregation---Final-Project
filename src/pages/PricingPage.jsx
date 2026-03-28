import React, { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
    Box,
    Typography,
    Button,
    Card,
    CardContent,
    Chip,
    Divider,
    Switch,
    FormControlLabel,
    Paper,
    Avatar,
    Grid,
    TextField,
    InputAdornment,
    keyframes,
    Container,
    IconButton,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import StarIcon from "@mui/icons-material/Star";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import LockIcon from "@mui/icons-material/Lock";
import BoltIcon from "@mui/icons-material/Bolt";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import DiamondIcon from "@mui/icons-material/Diamond";
import NewspaperIcon from "@mui/icons-material/Newspaper";

/* ── Animations ── */
const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0%   { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.05); }
`;

/* ── Plan data ── */
const plans = [
    {
        id: "free",
        name: "Free",
        icon: <NewspaperIcon sx={{ fontSize: 32 }} />,
        monthlyPrice: 0,
        yearlyPrice: 0,
        color: "#78909c",
        gradient: "linear-gradient(135deg, #546e7a, #78909c)",
        features: [
            "Browse 7 news categories",
            "6 articles per category",
            "Basic article reader",
            "24-hour cached updates",
            "Standard loading speed",
        ],
        disabledFeatures: [
            "No ad-free experience",
            "No personalized feed",
            "No breaking news alerts",
            "No offline reading",
            "No premium sources",
        ],
        cta: "Current Plan",
        popular: false,
    },
    {
        id: "pro",
        name: "Pro",
        icon: <BoltIcon sx={{ fontSize: 32 }} />,
        monthlyPrice: 9.99,
        yearlyPrice: 99.99,
        color: "#42a5f5",
        gradient: "linear-gradient(135deg, #1565c0, #42a5f5)",
        features: [
            "Unlimited articles per category",
            "Ad-free reading experience",
            "Personalized news feed",
            "Breaking news push alerts",
            "Bookmark & save articles",
            "Dark & light theme toggle",
            "Priority loading speed",
            "Email daily digest",
        ],
        disabledFeatures: [
            "No offline reading",
            "No premium sources",
        ],
        cta: "Get Pro",
        popular: true,
    },
    {
        id: "premium",
        name: "Premium",
        icon: <DiamondIcon sx={{ fontSize: 32 }} />,
        monthlyPrice: 19.99,
        yearlyPrice: 199.99,
        color: "#ffd54f",
        gradient: "linear-gradient(135deg, #f9a825, #ffd54f)",
        features: [
            "Everything in Pro",
            "Exclusive premium sources (Reuters, AP)",
            "Offline reading & sync",
            "AI-powered article summaries",
            "Custom news alerts by keyword",
            "Multi-device sync",
            "Early access to new features",
            "Export articles as PDF",
            "Priority customer support",
            "No ads anywhere, ever",
        ],
        disabledFeatures: [],
        cta: "Go Premium",
        popular: false,
    },
];

export default function PricingPage() {
    const [annual, setAnnual] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [showPayment, setShowPayment] = useState(false);

    const handleSelectPlan = (plan) => {
        if (plan.id === "free") return;
        setSelectedPlan(plan);
        setShowPayment(true);
    };

    const handleBack = () => {
        setShowPayment(false);
        setSelectedPlan(null);
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                background: "linear-gradient(180deg, #0a1929 0%, #0d2137 50%, #0a1929 100%)",
                pb: 10,
            }}
        >
            <Container maxWidth="lg">
                {/* ── Header ── */}
                <Box
                    sx={{
                        pt: 4,
                        pb: 2,
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                    }}
                >
                    <Button
                        component={RouterLink}
                        to="/"
                        startIcon={<ArrowBackIcon />}
                        sx={{ color: "#90caf9" }}
                    >
                        Back to News
                    </Button>
                </Box>

                {!showPayment ? (
                    /* ── PRICING SECTION ── */
                    <Box sx={{ animation: `${fadeInUp} 0.6s ease-out` }}>
                        {/* Hero */}
                        <Box sx={{ textAlign: "center", mb: 6, mt: 2 }}>
                            <Chip
                                icon={<WorkspacePremiumIcon />}
                                label="NEWSHUB PREMIUM"
                                sx={{
                                    mb: 2,
                                    background: "linear-gradient(135deg, #ffd54f, #ffb300)",
                                    color: "#0a1929",
                                    fontWeight: 800,
                                    fontSize: "0.8rem",
                                    letterSpacing: 1.5,
                                    px: 2,
                                    py: 2.5,
                                }}
                            />
                            <Typography
                                variant="h2"
                                sx={{
                                    fontWeight: 900,
                                    fontSize: { xs: "2rem", md: "3rem" },
                                    background: "linear-gradient(135deg, #fff 0%, #90caf9 50%, #ffd54f 100%)",
                                    backgroundSize: "200% auto",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    animation: `${shimmer} 4s linear infinite`,
                                    mb: 2,
                                }}
                            >
                                Unlock the Full News Experience
                            </Typography>
                            <Typography
                                variant="h6"
                                color="text.secondary"
                                sx={{ maxWidth: 600, mx: "auto", fontWeight: 400 }}
                            >
                                Get unlimited articles, personalized feeds, breaking alerts,
                                and ad-free reading with NewsHub Premium.
                            </Typography>

                            {/* Annual toggle */}
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    mt: 4,
                                    gap: 1,
                                }}
                            >
                                <Typography
                                    variant="body1"
                                    sx={{
                                        fontWeight: annual ? 400 : 700,
                                        color: annual ? "text.secondary" : "#fff",
                                    }}
                                >
                                    Monthly
                                </Typography>
                                <Switch
                                    checked={annual}
                                    onChange={(e) => setAnnual(e.target.checked)}
                                    sx={{
                                        "& .MuiSwitch-switchBase.Mui-checked": {
                                            color: "#ffd54f",
                                        },
                                        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                                            backgroundColor: "#ffd54f",
                                        },
                                    }}
                                />
                                <Typography
                                    variant="body1"
                                    sx={{
                                        fontWeight: annual ? 700 : 400,
                                        color: annual ? "#fff" : "text.secondary",
                                    }}
                                >
                                    Annual
                                </Typography>
                                {annual && (
                                    <Chip
                                        label="Save 17%"
                                        size="small"
                                        sx={{
                                            ml: 1,
                                            backgroundColor: "rgba(76,175,80,0.15)",
                                            color: "#66bb6a",
                                            fontWeight: 700,
                                            fontSize: "0.75rem",
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>

                        {/* Plans Grid */}
                        <Grid container spacing={3} justifyContent="center" alignItems="stretch">
                            {plans.map((plan, idx) => (
                                <Grid key={plan.id} item xs={12} md={4}>
                                    <Card
                                        elevation={0}
                                        sx={{
                                            height: "100%",
                                            display: "flex",
                                            flexDirection: "column",
                                            borderRadius: 4,
                                            position: "relative",
                                            overflow: "visible",
                                            backgroundColor: "rgba(19, 47, 76, 0.5)",
                                            backdropFilter: "blur(16px)",
                                            border: plan.popular
                                                ? "2px solid #42a5f5"
                                                : "1px solid rgba(144,202,249,0.1)",
                                            transition: "all 0.3s ease",
                                            animation: `${fadeInUp} ${0.4 + idx * 0.15}s ease-out`,
                                            transform: plan.popular ? "scale(1.03)" : "none",
                                            "&:hover": {
                                                transform: plan.popular
                                                    ? "scale(1.05)"
                                                    : "translateY(-8px)",
                                                boxShadow: plan.popular
                                                    ? "0 20px 60px rgba(66,165,245,0.25)"
                                                    : "0 12px 40px rgba(0,0,0,0.3)",
                                                borderColor: `${plan.color}66`,
                                            },
                                        }}
                                    >
                                        {/* Popular badge */}
                                        {plan.popular && (
                                            <Chip
                                                icon={<StarIcon sx={{ color: "#0a1929 !important" }} />}
                                                label="MOST POPULAR"
                                                sx={{
                                                    position: "absolute",
                                                    top: -16,
                                                    left: "50%",
                                                    transform: "translateX(-50%)",
                                                    background: plan.gradient,
                                                    color: "#0a1929",
                                                    fontWeight: 800,
                                                    fontSize: "0.7rem",
                                                    letterSpacing: 1,
                                                    px: 1,
                                                    zIndex: 2,
                                                }}
                                            />
                                        )}

                                        <CardContent
                                            sx={{
                                                p: 4,
                                                display: "flex",
                                                flexDirection: "column",
                                                flexGrow: 1,
                                            }}
                                        >
                                            {/* Plan header */}
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 1.5,
                                                    mb: 2,
                                                }}
                                            >
                                                <Avatar
                                                    sx={{
                                                        background: plan.gradient,
                                                        color: "#0a1929",
                                                        width: 48,
                                                        height: 48,
                                                    }}
                                                >
                                                    {plan.icon}
                                                </Avatar>
                                                <Typography
                                                    variant="h5"
                                                    sx={{ fontWeight: 800 }}
                                                >
                                                    {plan.name}
                                                </Typography>
                                            </Box>

                                            {/* Price */}
                                            <Box sx={{ mb: 3 }}>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "baseline",
                                                        gap: 0.5,
                                                    }}
                                                >
                                                    <Typography
                                                        variant="h3"
                                                        sx={{
                                                            fontWeight: 900,
                                                            color: plan.color,
                                                            fontSize: "2.5rem",
                                                        }}
                                                    >
                                                        $
                                                        {annual
                                                            ? (plan.yearlyPrice / 12).toFixed(2)
                                                            : plan.monthlyPrice.toFixed(2)}
                                                    </Typography>
                                                    <Typography
                                                        variant="body2"
                                                        color="text.secondary"
                                                    >
                                                        /month
                                                    </Typography>
                                                </Box>
                                                {annual && plan.yearlyPrice > 0 && (
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        ${plan.yearlyPrice.toFixed(2)} billed annually
                                                    </Typography>
                                                )}
                                                {plan.monthlyPrice === 0 && (
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        Free forever
                                                    </Typography>
                                                )}
                                            </Box>

                                            <Divider
                                                sx={{
                                                    mb: 3,
                                                    borderColor: "rgba(144,202,249,0.1)",
                                                }}
                                            />

                                            {/* Features */}
                                            <Box sx={{ flexGrow: 1, mb: 3 }}>
                                                {plan.features.map((feature, i) => (
                                                    <Box
                                                        key={i}
                                                        sx={{
                                                            display: "flex",
                                                            alignItems: "flex-start",
                                                            gap: 1,
                                                            mb: 1.5,
                                                        }}
                                                    >
                                                        <CheckCircleIcon
                                                            sx={{
                                                                fontSize: 18,
                                                                color: plan.color,
                                                                mt: 0.3,
                                                                flexShrink: 0,
                                                            }}
                                                        />
                                                        <Typography
                                                            variant="body2"
                                                            sx={{ lineHeight: 1.4 }}
                                                        >
                                                            {feature}
                                                        </Typography>
                                                    </Box>
                                                ))}
                                                {plan.disabledFeatures.map((feature, i) => (
                                                    <Box
                                                        key={`d-${i}`}
                                                        sx={{
                                                            display: "flex",
                                                            alignItems: "flex-start",
                                                            gap: 1,
                                                            mb: 1.5,
                                                            opacity: 0.4,
                                                        }}
                                                    >
                                                        <Box
                                                            sx={{
                                                                width: 18,
                                                                height: 18,
                                                                borderRadius: "50%",
                                                                border: "2px solid rgba(144,202,249,0.3)",
                                                                mt: 0.3,
                                                                flexShrink: 0,
                                                            }}
                                                        />
                                                        <Typography
                                                            variant="body2"
                                                            sx={{
                                                                lineHeight: 1.4,
                                                                textDecoration: "line-through",
                                                            }}
                                                        >
                                                            {feature}
                                                        </Typography>
                                                    </Box>
                                                ))}
                                            </Box>

                                            {/* CTA Button */}
                                            <Button
                                                variant={plan.id === "free" ? "outlined" : "contained"}
                                                fullWidth
                                                size="large"
                                                disabled={plan.id === "free"}
                                                onClick={() => handleSelectPlan(plan)}
                                                sx={{
                                                    py: 1.5,
                                                    borderRadius: 2,
                                                    fontWeight: 700,
                                                    fontSize: "1rem",
                                                    textTransform: "none",
                                                    ...(plan.id !== "free" && {
                                                        background: plan.gradient,
                                                        color: "#0a1929",
                                                        "&:hover": {
                                                            background: plan.gradient,
                                                            filter: "brightness(1.1)",
                                                            transform: "scale(1.02)",
                                                        },
                                                    }),
                                                    ...(plan.id === "free" && {
                                                        borderColor: "rgba(144,202,249,0.3)",
                                                        color: "text.secondary",
                                                    }),
                                                }}
                                            >
                                                {plan.cta}
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>

                        {/* Trust badges */}
                        <Box
                            sx={{
                                textAlign: "center",
                                mt: 8,
                                animation: `${fadeInUp} 1s ease-out`,
                            }}
                        >
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    gap: 4,
                                    flexWrap: "wrap",
                                    mb: 3,
                                }}
                            >
                                {[
                                    { icon: <LockIcon />, label: "SSL Encrypted" },
                                    { icon: <CreditCardIcon />, label: "Secure Payments" },
                                    { label: "Cancel Anytime" },
                                    { label: "30-Day Money Back" },
                                ].map((badge, i) => (
                                    <Box
                                        key={i}
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 0.5,
                                            color: "text.secondary",
                                        }}
                                    >
                                        {badge.icon && (
                                            <Box sx={{ color: "#66bb6a", display: "flex" }}>
                                                {badge.icon}
                                            </Box>
                                        )}
                                        <Typography variant="body2">{badge.label}</Typography>
                                    </Box>
                                ))}
                            </Box>
                            <Typography variant="caption" color="text.secondary">
                                Trusted by 2M+ readers worldwide • All plans include a 7-day free trial
                            </Typography>
                        </Box>
                    </Box>
                ) : (
                    /* ── PAYMENT FORM ── */
                    <Box
                        sx={{
                            maxWidth: 550,
                            mx: "auto",
                            mt: 2,
                            animation: `${fadeInUp} 0.5s ease-out`,
                        }}
                    >
                        <Button
                            onClick={handleBack}
                            startIcon={<ArrowBackIcon />}
                            sx={{ mb: 3, color: "#90caf9" }}
                        >
                            Back to Plans
                        </Button>

                        <Paper
                            elevation={0}
                            sx={{
                                p: { xs: 3, md: 5 },
                                borderRadius: 4,
                                backgroundColor: "rgba(19, 47, 76, 0.6)",
                                backdropFilter: "blur(16px)",
                                border: `2px solid ${selectedPlan.color}33`,
                            }}
                        >
                            {/* Plan summary */}
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 2,
                                    mb: 3,
                                }}
                            >
                                <Avatar
                                    sx={{
                                        background: selectedPlan.gradient,
                                        color: "#0a1929",
                                        width: 56,
                                        height: 56,
                                    }}
                                >
                                    {selectedPlan.icon}
                                </Avatar>
                                <Box>
                                    <Typography variant="h5" sx={{ fontWeight: 800 }}>
                                        NewsHub {selectedPlan.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {annual ? "Annual" : "Monthly"} subscription • $
                                        {annual
                                            ? selectedPlan.yearlyPrice.toFixed(2) + "/year"
                                            : selectedPlan.monthlyPrice.toFixed(2) + "/month"}
                                    </Typography>
                                </Box>
                            </Box>

                            <Divider sx={{ mb: 4, borderColor: "rgba(144,202,249,0.1)" }} />

                            {/* Payment form */}
                            <Typography
                                variant="h6"
                                sx={{ fontWeight: 700, mb: 3, display: "flex", alignItems: "center", gap: 1 }}
                            >
                                <CreditCardIcon sx={{ color: selectedPlan.color }} />
                                Payment Details
                            </Typography>

                            <Box
                                component="form"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    alert(
                                        `🎉 Welcome to NewsHub ${selectedPlan.name}! Your ${annual ? "annual" : "monthly"
                                        } subscription is now active. Enjoy unlimited premium features!`
                                    );
                                }}
                                sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
                            >
                                <TextField
                                    label="Cardholder Name"
                                    placeholder="John Doe"
                                    fullWidth
                                    required
                                    variant="outlined"
                                    InputProps={{
                                        sx: {
                                            borderRadius: 2,
                                            backgroundColor: "rgba(255,255,255,0.03)",
                                        },
                                    }}
                                />

                                <TextField
                                    label="Card Number"
                                    placeholder="4242 4242 4242 4242"
                                    fullWidth
                                    required
                                    variant="outlined"
                                    inputProps={{ maxLength: 19 }}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <CreditCardIcon
                                                    sx={{ color: "text.secondary", fontSize: 20 }}
                                                />
                                            </InputAdornment>
                                        ),
                                        sx: {
                                            borderRadius: 2,
                                            backgroundColor: "rgba(255,255,255,0.03)",
                                        },
                                    }}
                                />

                                <Grid container spacing={2}>
                                    <Grid item xs={6}>
                                        <TextField
                                            label="Expiry Date"
                                            placeholder="MM/YY"
                                            fullWidth
                                            required
                                            variant="outlined"
                                            inputProps={{ maxLength: 5 }}
                                            InputProps={{
                                                sx: {
                                                    borderRadius: 2,
                                                    backgroundColor: "rgba(255,255,255,0.03)",
                                                },
                                            }}
                                        />
                                    </Grid>
                                    <Grid item xs={6}>
                                        <TextField
                                            label="CVV"
                                            placeholder="123"
                                            fullWidth
                                            required
                                            variant="outlined"
                                            inputProps={{ maxLength: 4 }}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <LockIcon
                                                            sx={{ color: "text.secondary", fontSize: 18 }}
                                                        />
                                                    </InputAdornment>
                                                ),
                                                sx: {
                                                    borderRadius: 2,
                                                    backgroundColor: "rgba(255,255,255,0.03)",
                                                },
                                            }}
                                        />
                                    </Grid>
                                </Grid>

                                <TextField
                                    label="Email Address"
                                    placeholder="you@example.com"
                                    type="email"
                                    fullWidth
                                    required
                                    variant="outlined"
                                    InputProps={{
                                        sx: {
                                            borderRadius: 2,
                                            backgroundColor: "rgba(255,255,255,0.03)",
                                        },
                                    }}
                                />

                                {/* Order summary */}
                                <Paper
                                    sx={{
                                        p: 2.5,
                                        borderRadius: 2,
                                        backgroundColor: "rgba(144,202,249,0.05)",
                                        border: "1px solid rgba(144,202,249,0.1)",
                                    }}
                                >
                                    <Typography
                                        variant="subtitle2"
                                        sx={{ fontWeight: 700, mb: 1.5 }}
                                    >
                                        Order Summary
                                    </Typography>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            mb: 0.5,
                                        }}
                                    >
                                        <Typography variant="body2" color="text.secondary">
                                            NewsHub {selectedPlan.name} ({annual ? "Annual" : "Monthly"})
                                        </Typography>
                                        <Typography variant="body2">
                                            $
                                            {annual
                                                ? selectedPlan.yearlyPrice.toFixed(2)
                                                : selectedPlan.monthlyPrice.toFixed(2)}
                                        </Typography>
                                    </Box>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            mb: 0.5,
                                        }}
                                    >
                                        <Typography variant="body2" color="text.secondary">
                                            7-day free trial
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: "#66bb6a" }}>
                                            -$
                                            {annual
                                                ? selectedPlan.yearlyPrice.toFixed(2)
                                                : selectedPlan.monthlyPrice.toFixed(2)}
                                        </Typography>
                                    </Box>
                                    <Divider sx={{ my: 1.5, borderColor: "rgba(144,202,249,0.1)" }} />
                                    <Box
                                        sx={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                        }}
                                    >
                                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                                            Due today
                                        </Typography>
                                        <Typography
                                            variant="subtitle2"
                                            sx={{
                                                fontWeight: 800,
                                                color: "#66bb6a",
                                                fontSize: "1.1rem",
                                            }}
                                        >
                                            $0.00
                                        </Typography>
                                    </Box>
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                        sx={{ mt: 1, display: "block" }}
                                    >
                                        You won't be charged until your free trial ends.
                                    </Typography>
                                </Paper>

                                <Button
                                    type="submit"
                                    variant="contained"
                                    fullWidth
                                    size="large"
                                    sx={{
                                        py: 1.8,
                                        borderRadius: 2,
                                        fontWeight: 800,
                                        fontSize: "1.05rem",
                                        textTransform: "none",
                                        background: selectedPlan.gradient,
                                        color: "#0a1929",
                                        animation: `${pulse} 2s ease-in-out infinite`,
                                        "&:hover": {
                                            background: selectedPlan.gradient,
                                            filter: "brightness(1.1)",
                                        },
                                    }}
                                >
                                    Start Free Trial — NewsHub {selectedPlan.name}
                                </Button>

                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "center",
                                        gap: 3,
                                        mt: 1,
                                    }}
                                >
                                    {[
                                        { icon: <LockIcon sx={{ fontSize: 16 }} />, text: "Secure" },
                                        { icon: <CreditCardIcon sx={{ fontSize: 16 }} />, text: "Encrypted" },
                                    ].map((b, i) => (
                                        <Box
                                            key={i}
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 0.5,
                                                color: "text.secondary",
                                            }}
                                        >
                                            {b.icon}
                                            <Typography variant="caption">{b.text}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            </Box>
                        </Paper>
                    </Box>
                )}
            </Container>
        </Box>
    );
}
