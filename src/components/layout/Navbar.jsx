import React, { useState, useContext } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  useMediaQuery,
  useTheme,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  InputBase,
  alpha,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import NewspaperIcon from "@mui/icons-material/Newspaper";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import SearchIcon from "@mui/icons-material/Search";
import BusinessIcon from "@mui/icons-material/Business";
import SportsIcon from "@mui/icons-material/Sports";
import ComputerIcon from "@mui/icons-material/Computer";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import ScienceIcon from "@mui/icons-material/Science";
import TheaterComedyIcon from "@mui/icons-material/TheaterComedy";
import HomeIcon from "@mui/icons-material/Home";
import PublicIcon from "@mui/icons-material/Public";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";

const categories = [
  { key: "general", label: "Current Affairs", icon: <PublicIcon fontSize="small" /> },
  { key: "business", label: "Business", icon: <BusinessIcon fontSize="small" /> },
  { key: "technology", label: "Technology", icon: <ComputerIcon fontSize="small" /> },
  { key: "sports", label: "Sports", icon: <SportsIcon fontSize="small" /> },
  { key: "health", label: "Health", icon: <HealthAndSafetyIcon fontSize="small" /> },
  { key: "science", label: "Science", icon: <ScienceIcon fontSize="small" /> },
  { key: "entertainment", label: "Entertainment", icon: <TheaterComedyIcon fontSize="small" /> },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleLogout = () => {
    handleMenuClose();
    logout();
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/category/general?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center", py: 2 }}>
      <Typography
        variant="h6"
        sx={{
          my: 2,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
          background: "linear-gradient(90deg, #90caf9, #f48fb1)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        <NewspaperIcon sx={{ color: "#90caf9" }} /> NewsHub
      </Typography>
      <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 1 }} />
      <List>
        <ListItem disablePadding>
          <ListItemButton component={RouterLink} to="/" sx={{ textAlign: "center" }}>
            <ListItemIcon sx={{ minWidth: 36, color: "#90caf9" }}>
              <HomeIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Home" />
          </ListItemButton>
        </ListItem>
        {categories.map((cat) => (
          <ListItem key={cat.key} disablePadding>
            <ListItemButton
              component={RouterLink}
              to={`/category/${cat.key}`}
              sx={{ textAlign: "center" }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: "rgba(255,255,255,0.5)" }}>
                {cat.icon}
              </ListItemIcon>
              <ListItemText primary={cat.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backdropFilter: "blur(12px)",
          backgroundColor: "rgba(10, 25, 41, 0.85)",
          borderBottom: "1px solid rgba(144,202,249,0.08)",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between", gap: 1 }}>
          {/* Left: logo + menu */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {isMobile && (
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
              >
                <MenuIcon />
              </IconButton>
            )}
            <Typography
              variant="h6"
              component={RouterLink}
              to="/"
              sx={{
                textDecoration: "none",
                color: "inherit",
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                background: "linear-gradient(90deg, #90caf9, #f48fb1)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              <NewspaperIcon sx={{ color: "#90caf9" }} />
              NewsHub
            </Typography>
          </Box>

          {/* Center: category nav (desktop) */}
          {!isMobile && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Button component={RouterLink} to="/" color="inherit" size="small" sx={{ fontWeight: 600 }}>
                Home
              </Button>
              {categories.map((cat) => (
                <Button
                  key={cat.key}
                  component={RouterLink}
                  to={`/category/${cat.key}`}
                  color="inherit"
                  size="small"
                  startIcon={cat.icon}
                  sx={{ fontWeight: 500, fontSize: "0.8rem" }}
                >
                  {cat.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Right: premium + search + auth */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {/* Premium button */}
            <Button
              component={RouterLink}
              to="/pricing"
              size="small"
              startIcon={<WorkspacePremiumIcon sx={{ fontSize: 16 }} />}
              sx={{
                display: { xs: "none", md: "flex" },
                background: "linear-gradient(135deg, #ffd54f, #ffb300)",
                color: "#0a1929",
                fontWeight: 700,
                fontSize: "0.75rem",
                borderRadius: 2,
                px: 1.5,
                py: 0.5,
                textTransform: "none",
                "&:hover": {
                  background: "linear-gradient(135deg, #ffe082, #ffc107)",
                  transform: "scale(1.05)",
                },
                transition: "all 0.3s ease",
              }}
            >
              Premium
            </Button>
            {/* Search bar */}
            <Box
              component="form"
              onSubmit={handleSearch}
              sx={{
                display: "flex",
                alignItems: "center",
                backgroundColor: alpha("#fff", 0.06),
                borderRadius: 2,
                px: 1.5,
                py: 0.3,
                border: "1px solid rgba(144,202,249,0.1)",
                transition: "all 0.3s",
                "&:focus-within": {
                  borderColor: "rgba(144,202,249,0.3)",
                  backgroundColor: alpha("#fff", 0.1),
                },
                width: { xs: 140, sm: 200 },
              }}
            >
              <SearchIcon sx={{ color: "rgba(255,255,255,0.4)", mr: 0.5, fontSize: 18 }} />
              <InputBase
                placeholder="Search news…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{
                  color: "#fff",
                  fontSize: "0.85rem",
                  flex: 1,
                  "& ::placeholder": { color: "rgba(255,255,255,0.4)" },
                }}
              />
            </Box>

            {/* Auth section */}
            {user ? (
              <>
                <IconButton onClick={handleMenuOpen} sx={{ ml: 0.5 }}>
                  <Avatar
                    sx={{
                      width: 34,
                      height: 34,
                      bgcolor: "#f48fb1",
                      fontSize: 16,
                      fontWeight: 700,
                    }}
                  >
                    {user.name?.charAt(0).toUpperCase()}
                  </Avatar>
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  transformOrigin={{ horizontal: "right", vertical: "top" }}
                  anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                  slotProps={{
                    paper: {
                      sx: {
                        mt: 1,
                        minWidth: 180,
                        borderRadius: 2,
                        backgroundColor: "#132f4c",
                        border: "1px solid rgba(144,202,249,0.12)",
                        backdropFilter: "blur(12px)",
                      },
                    },
                  }}
                >
                  <Box sx={{ px: 2, py: 1.5 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      {user.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)" }}>
                      {user.email}
                    </Typography>
                  </Box>
                  <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />
                  <MenuItem onClick={handleLogout} sx={{ gap: 1, mt: 0.5 }}>
                    <LogoutIcon fontSize="small" /> Logout
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Box sx={{ display: "flex", gap: 0.5 }}>
                <Button
                  component={RouterLink}
                  to="/login"
                  color="inherit"
                  startIcon={<LoginIcon />}
                  size="small"
                  sx={{ fontWeight: 600, fontSize: "0.8rem" }}
                >
                  Login
                </Button>
                <Button
                  component={RouterLink}
                  to="/signup"
                  variant="contained"
                  size="small"
                  sx={{
                    borderRadius: 2,
                    background: "linear-gradient(135deg, #90caf9, #42a5f5)",
                    fontWeight: 600,
                    fontSize: "0.8rem",
                    "&:hover": {
                      background: "linear-gradient(135deg, #42a5f5, #1e88e5)",
                    },
                  }}
                >
                  Sign Up
                </Button>
              </Box>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: 260,
            backgroundColor: "#0a1929",
            borderRight: "1px solid rgba(144,202,249,0.08)",
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
