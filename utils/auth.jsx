// src/utils/auth.jsx
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

const AuthContext = createContext(null);

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, ""); // e.g. http://localhost:5000/api
const API_ROOT = API_BASE.replace(/\/api$/, "") || window.location.origin;

export function AuthProvider({ children }) {
  const auth = useProvideAuth();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

function _normalizeUserObject(data) {
  // Backend might return { id: '...', ... } or { _id: '...' }
  if (!data) return data;
  const normalized = { ...data };
  if (!normalized._id && normalized.id) normalized._id = normalized.id;
  return normalized;
}

function useProvideAuth() {
  const [user, setUser] = useState(null); // full profile object from backend
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Save tokens + user info in localStorage
  const saveAuthTokens = ({ accessToken, refreshToken, user: userObj }, expiresIn = 3600) => {
    try {
      const expiryTime = Date.now() + expiresIn * 1000;
      if (accessToken) localStorage.setItem("authToken", accessToken);
      if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
      if (userObj) {
        const normalized = _normalizeUserObject(userObj);
        if (normalized._id) localStorage.setItem("userId", normalized._id);
        if (normalized.username) localStorage.setItem("username", normalized.username);
        if (normalized.email) localStorage.setItem("userEmail", normalized.email);
      }
      localStorage.setItem("tokenExpiry", expiryTime.toString());
      console.log("Saved auth tokens, expiry:", new Date(expiryTime).toISOString());
    } catch (err) {
      console.error("saveAuthTokens error:", err);
    }
  };

  const getAuthToken = () => {
    const token = localStorage.getItem("authToken");
    const expiry = localStorage.getItem("tokenExpiry");
    if (!token || !expiry) {
      // no token or no expiry
      return null;
    }
    if (Date.now() > parseInt(expiry, 10)) {
      // expired
      console.log("Auth token expired — clearing tokens");
      clearAuthTokens();
      return null;
    }
    return token;
  };

  const clearAuthTokens = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("tokenExpiry");
    setUser(null);
    setError(null);
    console.log("Cleared auth tokens from localStorage");
  };

  // Fetch profile from backend -> use /auth/profile (this returns full profile in your backend)
  const fetchUser = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = getAuthToken();
      if (!token) {
        console.log("No valid auth token present; skipping profile fetch");
        setUser(null);
        return null;
      }

      const url = `${API_BASE}/auth/profile`;
      console.log("Fetching profile from:", url);
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      console.log("/auth/profile status:", response.status);

      if (!response.ok) {
        if (response.status === 401) {
          clearAuthTokens();
          throw new Error("Unauthorized: token invalid or expired");
        }
        // try to parse error body if present
        const text = await response.text();
        throw new Error(text || "Failed to fetch profile");
      }

      const profile = await response.json();
      const normalized = _normalizeUserObject(profile);

      // Persist basic user identifiers
      if (normalized._id) localStorage.setItem("userId", normalized._id);
      if (normalized.username) localStorage.setItem("username", normalized.username);
      if (normalized.email) localStorage.setItem("userEmail", normalized.email);

      setUser(normalized);
      console.log("Profile fetched and saved to state:", normalized);
      return normalized;
    } catch (err) {
      console.error("fetchUser error:", err);
      setError(err.message || "Failed to fetch user");
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // login: attempt auth and persist tokens/user
  const login = async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const url = `${API_BASE}/auth/login`;
      console.log("Logging in to:", url);
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      console.log("/auth/login status:", res.status);
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.message || "Login failed");
      }

      const data = await res.json();

      // Support both shapes:
      // 1) { accessToken, refreshToken, user: { _id, username, ... }, expiresIn }
      // or 2) { _id, username, email, accessToken, refreshToken, expiresIn }
      let accessToken = data.accessToken || data.token || data.access_token;
      let refreshToken = data.refreshToken || data.refresh_token;
      let expiresIn = data.expiresIn || data.expires_in || 3600;
      let userObj = data.user || null;

      if (!userObj && data._id) {
        // shape #2
        userObj = {
          _id: data._id,
          username: data.username,
          email: data.email,
          isVerified: data.isVerified,
        };
      }

      // save tokens & user info
      saveAuthTokens({ accessToken, refreshToken, user: userObj }, expiresIn);

      // fetch the full profile after login (so we have bio/profileImage etc.)
      await fetchUser();

      return true;
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message || "Login error");
      setUser(null);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const url = `${API_BASE}/auth/register`;
      console.log("Signing up to:", url);
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      console.log("/auth/register status:", res.status);
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.message || "Signup failed");
      }

      const data = await res.json();

      // same flexible shape handling as login
      let accessToken = data.accessToken || data.token || data.access_token;
      let refreshToken = data.refreshToken || data.refresh_token;
      let expiresIn = data.expiresIn || data.expires_in || 3600;
      let userObj = data.user || null;

      if (!userObj && data._id) {
        userObj = {
          _id: data._id,
          username: data.username,
          email: data.email,
          isVerified: data.isVerified,
        };
      }

      saveAuthTokens({ accessToken, refreshToken, user: userObj }, expiresIn);

      // fetch full profile
      await fetchUser();
      return true;
    } catch (err) {
      console.error("Signup error:", err);
      setError(err.message || "Signup error");
      setUser(null);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    clearAuthTokens();
    setUser(null);
    setError(null);
    setLoading(false);
  };

  // refreshUser exposed for other components to call after profile updates
  const refreshUser = async () => {
    return fetchUser();
  };

  // On mount, if token exists and not expired, fetch profile
  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const token = getAuthToken();
        if (!token) {
          setUser(null);
          setLoading(false);
          return;
        }
        await fetchUser();
      } catch (err) {
        console.error("initializeAuth error:", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    })();
    // we intentionally do not add fetchUser to deps to run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    user,
    loading,
    error,
    login,
    signup,
    logout,
    refreshUser,
    getAuthToken, // exported for debugging if helpful
  };
}






