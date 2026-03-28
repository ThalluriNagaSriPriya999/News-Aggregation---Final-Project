import React from "react";
import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";
import Navbar from "./Navbar";
import ErrorBoundary from "../common/ErrorBoundary";

export default function MainLayout() {
    return (
        <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <Navbar />
            <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                <ErrorBoundary>
                    <Outlet />
                </ErrorBoundary>
            </Box>
        </Box>
    );
}
