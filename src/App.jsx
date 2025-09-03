import React from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Features from "./components/Features.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";
import AuthPage from "./components/AuthPage.jsx";
import Dashboard from "./components/Dashboard/Dashboard.jsx";
import SinglePost from "./components/Dashboard/SinglePost.jsx";
import UserProfile from "./components/Dashboard/UserProfile.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { AuthProvider, useAuth } from "@utils/auth.jsx";

function AppContent() {
  const auth = useAuth();
  const user = auth?.user || null;
  const isAuthenticated = !!user;
  const navigate = useNavigate();

  console.log('AppContent: auth=', auth, 'user=', user, 'isAuthenticated=', isAuthenticated);

  if (!auth) {
    console.error('Authentication context not available');
    return <div>Error: Authentication context not available</div>;
  }

  if (auth.loading) {
    console.log('AppContent: Loading authentication...');
    return <div>Loading...</div>;
  }

  const handleGetStarted = () => {
    console.log('Navigating to signup');
    navigate("/auth?mode=signup");
  };

  const handleSignIn = () => {
    console.log('Navigating to signin');
    navigate("/auth?mode=signin");
  };

  const handleAuthSuccess = () => {
    console.log('Auth success, navigating to dashboard');
    navigate("/dashboard");
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <LandingPage
              onGetStarted={handleGetStarted}
              onSignIn={handleSignIn}
            />
          )
        }
      />
      <Route
        path="/auth"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <AuthPage onAuthSuccess={handleAuthSuccess} />
          )
        }
      />
      <Route
        path="/dashboard"
        element={
          isAuthenticated ? <Dashboard /> : <Navigate to="/auth" replace />
        }
      />
      <Route
        path="/profile"
        element={
          isAuthenticated ? <UserProfile /> : <Navigate to="/auth" replace />
        }
      />
      <Route
        path="/posts/:postId"
        element={
          isAuthenticated ? <SinglePost /> : <Navigate to="/auth" replace />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function LandingPage({ onGetStarted, onSignIn }) {
  const navigate = useNavigate();
  console.log('Rendering LandingPage');
  return (
    <>
      <Header
        onGetStarted={() => onGetStarted(navigate)}
        onSignIn={() => onSignIn(navigate)}
      />
      <main>
        <Hero />
        <Features />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ErrorBoundary>
          <AppContent />
        </ErrorBoundary>
      </AuthProvider>
    </BrowserRouter>
  );
}








