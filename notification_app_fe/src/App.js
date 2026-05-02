import React from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box, Container, createTheme, ThemeProvider, CssBaseline } from "@mui/material";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { NotificationProvider } from "./context/NotificationContext";
import AllNotifications from "./pages/AllNotifications";
import PriorityInbox from "./pages/PriorityInbox";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#6C63FF" },
    secondary: { main: "#FF6584" },
    background: { default: "#0F0F1A", paper: "#1A1A2E" },
    success: { main: "#00E5A0" },
    warning: { main: "#FFB703" },
  },
  typography: {
    fontFamily: "'DM Sans', sans-serif",
    h4: { fontWeight: 800, letterSpacing: "-0.5px" },
    h6: { fontWeight: 700 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          "&:hover": { transform: "translateY(-2px)", boxShadow: "0 8px 30px rgba(108,99,255,0.2)" },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 12, textTransform: "none", fontWeight: 600 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, borderRadius: 8 },
      },
    },
  },
});

function NavBar() {
  const location = useLocation();
  return (
    <AppBar position="sticky" elevation={0} sx={{ background: "rgba(15,15,26,0.85)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(108,99,255,0.15)" }}>
      <Toolbar sx={{ gap: 1 }}>
        <NotificationsActiveIcon sx={{ color: "#6C63FF", mr: 1 }} />
        <Typography variant="h6" sx={{ flexGrow: 1, background: "linear-gradient(90deg, #6C63FF, #FF6584)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          NotifyApp
        </Typography>
        <Button component={Link} to="/" startIcon={<NotificationsActiveIcon />}
          variant={location.pathname === "/" ? "contained" : "text"}
          sx={{ color: location.pathname === "/" ? "#fff" : "#aaa" }}>
          All
        </Button>
        <Button component={Link} to="/priority" startIcon={<StarRoundedIcon />}
          variant={location.pathname === "/priority" ? "contained" : "text"}
          sx={{ color: location.pathname === "/priority" ? "#fff" : "#aaa" }}>
          Priority
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      <NotificationProvider>
        <BrowserRouter>
          <NavBar />
          <Box sx={{ minHeight: "100vh", background: "radial-gradient(ellipse at top, #1a1a3e 0%, #0F0F1A 60%)" }}>
            <Container maxWidth="md" sx={{ py: 4 }}>
              <Routes>
                <Route path="/" element={<AllNotifications />} />
                <Route path="/priority" element={<PriorityInbox />} />
              </Routes>
            </Container>
          </Box>
        </BrowserRouter>
      </NotificationProvider>
    </ThemeProvider>
  );
}