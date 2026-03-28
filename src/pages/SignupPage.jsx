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
import PersonIcon from "@mui/icons-material/Person";
import HowToRegIcon from "@mui/icons-material/HowToReg";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0%   { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

export default function SignupPage() {
    const { signup } = useContext(AuthContext);
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!name || !email || !password || !confirmPassword) {
            setError("Please fill in all fields");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            setLoading(true);
            await new Promise((r) => setTimeout(r, 600));
            signup(name, email, password);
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
                    "radial-gradient(ellipse at 80% 50%, #1a3a5c 0%, #0a1929 60%, #06101d 100%)",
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
                        Create your account to get started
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
                        id="signup-name"
                        label="Full Name"
                        type="text"
                        fullWidth
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        sx={{ mb: 2.5 }}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <PersonIcon sx={{ color: "rgba(255,255,255,0.4)" }} />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    <TextField
                        id="signup-email"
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
                        id="signup-password"
                        label="Password"
                        type={showPassword ? "text" : "password"}
                        fullWidth
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        sx={{ mb: 2.5 }}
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

                    <TextField
                        id="signup-confirm-password"
                        label="Confirm Password"
                        type={showPassword ? "text" : "password"}
                        fullWidth
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        sx={{ mb: 3 }}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <LockIcon sx={{ color: "rgba(255,255,255,0.4)" }} />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    <Button
                        id="signup-submit"
                        type="submit"
                        variant="contained"
                        fullWidth
                        size="large"
                        disabled={loading}
                        startIcon={<HowToRegIcon />}
                        sx={{
                            py: 1.5,
                            fontWeight: 700,
                            fontSize: "1rem",
                            borderRadius: 3,
                            background: "linear-gradient(135deg, #f48fb1, #e91e63)",
                            boxShadow: "0 4px 20px rgba(233,30,99,0.3)",
                            "&:hover": {
                                background: "linear-gradient(135deg, #e91e63, #c2185b)",
                                boxShadow: "0 6px 28px rgba(233,30,99,0.45)",
                            },
                        }}
                    >
                        {loading ? "Creating account…" : "Create Account"}
                    </Button>
                </Box>

                {/* ── Divider ── */}
                <Divider sx={{ my: 3, borderColor: "rgba(255,255,255,0.1)" }}>
                    <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.35)" }}>
                        OR
                    </Typography>
                </Divider>

                {/* ── Login link ── */}
                <Typography
                    variant="body2"
                    sx={{ textAlign: "center", color: "rgba(255,255,255,0.6)" }}
                >
                    Already have an account?{" "}
                    <Link
                        component={RouterLink}
                        to="/login"
                        sx={{
                            color: "#90caf9",
                            fontWeight: 600,
                            textDecoration: "none",
                            "&:hover": { textDecoration: "underline" },
                        }}
                    >
                        Sign In
                    </Link>
                </Typography>
            </Paper>
        </Box>
    );
}
