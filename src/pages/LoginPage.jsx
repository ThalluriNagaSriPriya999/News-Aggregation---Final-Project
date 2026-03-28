import React, { useState, useContext } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Link,
    InputAdornment,
    IconButton,
    Alert,
    Divider,
    keyframes,
} from "@mui/material";
import NewspaperIcon from "@mui/icons-material/Newspaper";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import LoginIcon from "@mui/icons-material/Login";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0%   { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

export default function LoginPage() {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!email || !password) {
            setError("Please fill in all fields");
            return;
        }

        try {
            setLoading(true);
            // Simulate a small network delay
            await new Promise((r) => setTimeout(r, 600));
            login(email, password);
            navigate("/");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background:
                    "radial-gradient(ellipse at 20% 50%, #1a3a5c 0%, #0a1929 60%, #06101d 100%)",
                p: 2,
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    width: "100%",
                    maxWidth: 440,
                    p: { xs: 3, sm: 5 },
                    borderRadius: 4,
                    backgroundColor: "rgba(19, 47, 76, 0.7)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(144,202,249,0.12)",
                    animation: `${fadeIn} 0.6s ease-out`,
                }}
            >
                {/* ── Brand ── */}
                <Box sx={{ textAlign: "center", mb: 4 }}>
                    <NewspaperIcon
                        sx={{
                            fontSize: 48,
                            color: "#90caf9",
                            mb: 1,
                            filter: "drop-shadow(0 0 12px rgba(144,202,249,0.4))",
                        }}
                    />
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 800,
                            background:
                                "linear-gradient(90deg, #90caf9, #f48fb1, #90caf9)",
                            backgroundSize: "200% auto",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            animation: `${shimmer} 3s linear infinite`,
                        }}
                    >
                        NewsHub
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ color: "rgba(255,255,255,0.5)", mt: 0.5 }}
                    >
                        Welcome back! Sign in to continue
                    </Typography>
                </Box>

                {/* ── Error Alert ── */}
                {error && (
                    <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                        {error}
                    </Alert>
                )}

                {/* ── Form ── */}
                <Box component="form" onSubmit={handleSubmit} noValidate>
                    <TextField
                        id="login-email"
                        label="Email Address"
                        type="email"
                        fullWidth
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        sx={{ mb: 2.5 }}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <EmailIcon sx={{ color: "rgba(255,255,255,0.4)" }} />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    <TextField
                        id="login-password"
                        label="Password"
                        type={showPassword ? "text" : "password"}
                        fullWidth
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        sx={{ mb: 3 }}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <LockIcon sx={{ color: "rgba(255,255,255,0.4)" }} />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() => setShowPassword((p) => !p)}
                                            edge="end"
                                            size="small"
                                            sx={{ color: "rgba(255,255,255,0.4)" }}
                                        >
                                            {showPassword ? (
                                                <VisibilityOffIcon />
                                            ) : (
                                                <VisibilityIcon />
                                            )}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    <Button
                        id="login-submit"
                        type="submit"
                        variant="contained"
                        fullWidth
                        size="large"
                        disabled={loading}
                        startIcon={<LoginIcon />}
                        sx={{
                            py: 1.5,
                            fontWeight: 700,
                            fontSize: "1rem",
                            borderRadius: 3,
                            background: "linear-gradient(135deg, #90caf9, #42a5f5)",
                            boxShadow: "0 4px 20px rgba(66,165,245,0.3)",
                            "&:hover": {
                                background: "linear-gradient(135deg, #42a5f5, #1e88e5)",
                                boxShadow: "0 6px 28px rgba(66,165,245,0.45)",
                            },
                        }}
                    >
                        {loading ? "Signing in…" : "Sign In"}
                    </Button>
                </Box>

                {/* ── Divider ── */}
                <Divider sx={{ my: 3, borderColor: "rgba(255,255,255,0.1)" }}>
                    <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.35)" }}>
                        OR
                    </Typography>
                </Divider>

                {/* ── Sign up link ── */}
                <Typography
                    variant="body2"
                    sx={{ textAlign: "center", color: "rgba(255,255,255,0.6)" }}
                >
                    Don&apos;t have an account?{" "}
                    <Link
                        component={RouterLink}
                        to="/signup"
                        sx={{
                            color: "#90caf9",
                            fontWeight: 600,
                            textDecoration: "none",
                            "&:hover": { textDecoration: "underline" },
                        }}
                    >
                        Sign Up
                    </Link>
                </Typography>
            </Paper>
        </Box>
    );
}
