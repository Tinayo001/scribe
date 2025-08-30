// utils/auth.js

// Save tokens with expiry time
export function saveAuthTokens({ accessToken, refreshToken, user }, expiresIn = 3600) {
  const expiryTime = Date.now() + expiresIn * 1000; // expiresIn is seconds
  localStorage.setItem("authToken", accessToken);
  if (refreshToken) localStorage.setItem("refreshToken", refreshToken);

  if (user) {
    localStorage.setItem("userId", user._id);
    localStorage.setItem("username", user.username);
    localStorage.setItem("userEmail", user.email);
  }

  localStorage.setItem("tokenExpiry", expiryTime.toString());
}

// Get stored token (check if still valid)
export function getAuthToken() {
  const token = localStorage.getItem("authToken");
  const expiry = localStorage.getItem("tokenExpiry");

  if (!token || !expiry) return null;

  if (Date.now() > parseInt(expiry, 10)) {
    clearAuthTokens();
    return null;
  }
  return token;
}

// Clear all auth tokens
export function clearAuthTokens() {
  localStorage.removeItem("authToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("userId");
  localStorage.removeItem("username");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("tokenExpiry");
}

// Check if user is authenticated
export function isAuthenticated() {
  return !!getAuthToken();
}

