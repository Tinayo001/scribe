import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PenTool, Search, Menu, X, ArrowLeft, Eye, EyeOff, Mail, User, Lock, ArrowRight, Loader2 } from 'lucide-react';

const API_AUTH_URL = import.meta.env.VITE_REACT_APP_API_URL || "http://localhost:5000/api/auth";

// UI Components
function Button({ type = 'button', variant = 'default', disabled = false, onClick, className = '', children, ...props }) {
  const baseClasses = 'inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  const variants = {
    default: 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500',
    ghost: 'bg-transparent hover:bg-gray-100 text-gray-900 focus:ring-gray-500'
  };
  return (
    <button
      type={type}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}

function Input({ id, type = 'text', placeholder, value, onChange, className = '', required = false, ...props }) {
  return (
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors ${className}`}
      {...props}
    />
  );
}

function Label({ htmlFor, children, className = '' }) {
  return (
    <label htmlFor={htmlFor} className={`block text-sm font-medium ${className}`}>
      {children}
    </label>
  );
}

function Card({ children, className = '' }) {
  return (
    <div className={`rounded-lg shadow-sm ${className}`}>
      {children}
    </div>
  );
}

// AuthForm Component
function AuthForm({ mode = 'signin', onModeChange, onAuthSuccess }) {
  const [formMode, setFormMode] = useState(mode);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  useEffect(() => {
    setFormMode(mode);
    setError('');
    setFormData({
      username: '',
      email: '',
      password: ''
    });
  }, [mode]);

  const handleModeToggle = (newMode) => {
    setFormMode(newMode);
    setError('');
    setFormData({
      username: '',
      email: '',
      password: ''
    });
    onModeChange?.(newMode);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const endpoint =
        formMode === "signup"
          ? `${API_AUTH_URL}/register`
          : `${API_AUTH_URL}/login`;

      const payload =
        formMode === "signup"
          ? { username: formData.username, email: formData.email, password: formData.password }
          : { email: formData.email, password: formData.password };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data?.message || 'Authentication failed. Please try again.');
      } else {
        // Store tokens and user info
        if (data.accessToken) {
          localStorage.setItem('authToken', data.accessToken);
        }
        if (data.refreshToken) {
          localStorage.setItem('refreshToken', data.refreshToken);
        }
        if (data._id) {
          localStorage.setItem('userId', data._id);
          localStorage.setItem('username', data.username);
          localStorage.setItem('userEmail', data.email);
        }
        
        // Call the success callback to update parent state
        onAuthSuccess?.();
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background with gradient and glass effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-blue-600/20 to-indigo-800/20">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
      </div>
      {/* Floating orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1000ms' }}></div>

      <Card className="w-full max-w-md relative backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl shadow-purple-500/10">
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-white/20 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600"></div>
            </div>
            <h2 className="text-2xl font-semibold text-white">
              {formMode === 'signup' ? 'Join Scribe' : 'Welcome back'}
            </h2>
            <p className="text-sm text-white/70">
              {formMode === 'signup'
                ? 'Create your account to start writing'
                : 'Sign in to continue your writing journey'
              }
            </p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            {formMode === 'signup' && (
              <div className="space-y-2">
                <Label htmlFor="username" className="text-white/90">Username</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Choose a username"
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-purple-400/50 focus:ring-purple-400/20"
                    required
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-white/90">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-purple-400/50 focus:ring-purple-400/20"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white/90">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className="pl-10 pr-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-purple-400/50 focus:ring-purple-400/20"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white/80 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-500/20 border border-red-500/30 text-red-200 text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0 shadow-lg shadow-purple-500/25 transition-all duration-200 hover:shadow-purple-500/40 hover:scale-[1.02]"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <ArrowRight className="w-4 h-4 mr-2" />
              )}
              {isLoading
                ? (formMode === 'signup' ? 'Creating account...' : 'Signing in...')
                : (formMode === 'signup' ? 'Create account' : 'Sign in')
              }
            </Button>
          </div>

          {/* Mode toggle */}
          <div className="text-center pt-4 border-t border-white/10">
            <p className="text-sm text-white/70">
              {formMode === 'signup' ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                type="button"
                onClick={() => handleModeToggle(formMode === 'signup' ? 'signin' : 'signup')}
                className="text-purple-300 hover:text-purple-200 font-medium transition-colors hover:underline"
              >
                {formMode === 'signup' ? 'Sign in' : 'Sign up'}
              </button>
            </p>
          </div>
        </form>
      </Card>
    </div>
  );
}

// AuthPage Component
function AuthPage({ onBack, initialMode = 'signin', onAuthSuccess }) {
  const [currentMode, setCurrentMode] = useState(initialMode);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Back button */}
      {onBack && (
        <div className="absolute top-6 left-6 z-10">
          <Button
            variant="ghost"
            onClick={onBack}
            className="text-white/80 hover:text-white hover:bg-white/10 backdrop-blur-sm border border-white/20"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to home
          </Button>
        </div>
      )}

      {/* Auth form */}
      <AuthForm 
        mode={currentMode} 
        onModeChange={setCurrentMode}
        onAuthSuccess={onAuthSuccess}
      />
    </div>
  );
}

export default AuthPage;
