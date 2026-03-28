import React, { useState, useCallback } from "react";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("newsHub_user");
        return saved ? JSON.parse(saved) : null;
    });

    const login = useCallback((email, password) => {
        // Check against stored users in localStorage
        const users = JSON.parse(localStorage.getItem("newsHub_users") || "[]");
        const found = users.find(
            (u) => u.email === email && u.password === password
        );
        if (!found) {
            throw new Error("Invalid email or password");
        }
        const userData = { name: found.name, email: found.email };
        setUser(userData);
        localStorage.setItem("newsHub_user", JSON.stringify(userData));
        return userData;
    }, []);

    const signup = useCallback((name, email, password) => {
        const users = JSON.parse(localStorage.getItem("newsHub_users") || "[]");
        if (users.find((u) => u.email === email)) {
            throw new Error("An account with this email already exists");
        }
        users.push({ name, email, password });
        localStorage.setItem("newsHub_users", JSON.stringify(users));
        const userData = { name, email };
        setUser(userData);
        localStorage.setItem("newsHub_user", JSON.stringify(userData));
        return userData;
    }, []);

    const logout = useCallback(() => {
        setUser(null);
        localStorage.removeItem("newsHub_user");
    }, []);

    return (
        <AuthContext.Provider value={{ user, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

AuthProvider.displayName = "AuthProvider";
