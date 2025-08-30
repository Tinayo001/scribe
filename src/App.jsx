import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import CTA from './components/CTA';
import Footer from './components/Footer';
import AuthPage from './components/AuthPage';
import Dashboard from './components/Dashboard/Dashboard';
import SinglePost from './components/Dashboard/SinglePost'; // Import SinglePost

export default function App() {
  // Track if user is logged in (replace with real authentication in production)
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // Track which auth mode to show (signin/signup)
  const [authMode, setAuthMode] = useState('signin');

  // Called when user signs in or registers successfully
  const handleAuthSuccess = () => setIsAuthenticated(true);

  // For Get Started and Sign In buttons, route to /auth with correct mode
  const handleGetStarted = (navigate) => {
    setAuthMode('signup');
    navigate('/auth');
  };

  const handleSignIn = (navigate) => {
    setAuthMode('signin');
    navigate('/auth');
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page */}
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
        {/* Auth page (login/signup) */}
        <Route
          path="/auth"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <AuthPage
                initialMode={authMode}
                onAuthSuccess={handleAuthSuccess}
              />
            )
          }
        />
        {/* Dashboard, only if authenticated */}
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <Dashboard />
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
        {/* Single Post, only if authenticated */}
        <Route
          path="/posts/:postId"
          element={
            isAuthenticated ? (
              <SinglePost />
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
        {/* Redirect unknown routes to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

// LandingPage component to inject navigation for the buttons
function LandingPage({ onGetStarted, onSignIn }) {
  const navigate = useNavigate();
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









