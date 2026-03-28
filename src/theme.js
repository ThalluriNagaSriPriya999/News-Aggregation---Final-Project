import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "dark",
        primary: {
            main: "#90caf9",
        },
        secondary: {
            main: "#f48fb1",
        },
        background: {
            default: "#0a1929",
            paper: "#132f4c",
        },
        text: {
            primary: "#ffffff",
            secondary: "rgba(255, 255, 255, 0.7)",
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: { fontSize: "2.5rem", fontWeight: 800 },
        h2: { fontSize: "2rem", fontWeight: 700 },
        h3: { fontSize: "1.5rem", fontWeight: 700 },
        h4: { fontSize: "1.35rem", fontWeight: 700 },
        h5: { fontSize: "1.15rem", fontWeight: 600 },
        h6: { fontSize: "1rem", fontWeight: 600 },
        body1: { fontSize: "1rem", lineHeight: 1.6 },
        body2: { fontSize: "0.875rem", lineHeight: 1.5 },
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    scrollbarWidth: "thin",
                    scrollbarColor: "rgba(144,202,249,0.3) #0a1929",
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    backgroundImage: "none",
                    backgroundColor: "rgba(19, 47, 76, 0.6)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(144,202,249,0.08)",
                    transition:
                        "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1), border-color 0.3s ease",
                    "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow: "0 12px 40px rgba(0,0,0,0.4)",
                        borderColor: "rgba(144,202,249,0.2)",
                    },
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: "none",
                    borderRadius: 8,
                    fontWeight: 600,
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: "rgba(10, 25, 41, 0.85)",
                    backgroundImage: "none",
                    backdropFilter: "blur(12px)",
                    borderBottom: "1px solid rgba(144,202,249,0.08)",
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    fontWeight: 500,
                },
            },
        },
        MuiSkeleton: {
            styleOverrides: {
                root: {
                    backgroundColor: "rgba(144,202,249,0.08)",
                },
            },
        },
    },
});

export default theme;
