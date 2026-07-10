import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ApiKeysProvider } from './context/ApiKeysContext';
import AuthLayout from './components/Layout/AuthLayout';
import ConsoleLayout from './components/Layout/ConsoleLayout';
import LandingPage from './pages/Landing/LandingPage';
import LoginPage from './pages/Login/LoginPage';
import SignUpPage from './pages/SignUp/SignUpPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import ApiKeyManagerPage from './pages/ApiKeyManager/ApiKeyManagerPage';
import ChatPlaygroundPage from './pages/ChatPlayground/ChatPlaygroundPage';
import DocumentationPage from './pages/Documentation/DocumentationPage';
import { Loader2 } from 'lucide-react';
import apiClient from './api/client';

// Route guard: Redirects to /login if user is not authenticated
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-sm font-semibold text-slate-650">Initializing session...</p>
        </div>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// Route guard: Redirects to /dashboard if user is already authenticated
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-sm font-semibold text-slate-655">Initializing session...</p>
        </div>
      </div>
    );
  }

  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children;
};

// Shared Console Route Layout Wrapper
const ConsoleLayoutWrapper = ({ children }) => {
  return (
    <ApiKeysProvider>
      <ConsoleLayout>
        {children}
      </ConsoleLayout>
    </ApiKeysProvider>
  );
};

const App = () => {
  React.useEffect(() => {
    // Silent background ping to wake up Render free tier backend service
    apiClient.get('/auth/health')
      .then(() => console.log('Nexus AI backend service is online.'))
      .catch((e) => console.warn('Waking up backend service on Render...', e));
  }, []);

  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Unauthenticated routes: login & signup */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <AuthLayout>
                  <LoginPage />
                </AuthLayout>
              </PublicRoute>
            }
          />
          <Route
            path="/signUp"
            element={
              <PublicRoute>
                <AuthLayout>
                  <SignUpPage />
                </AuthLayout>
              </PublicRoute>
            }
          />

          {/* Authenticated Workspace Console Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <ConsoleLayoutWrapper>
                  <DashboardPage />
                </ConsoleLayoutWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/apikeys"
            element={
              <ProtectedRoute>
                <ConsoleLayoutWrapper>
                  <ApiKeyManagerPage />
                </ConsoleLayoutWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <ConsoleLayoutWrapper>
                  <ChatPlaygroundPage />
                </ConsoleLayoutWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/docs"
            element={
              <ProtectedRoute>
                <ConsoleLayoutWrapper>
                  <DocumentationPage />
                </ConsoleLayoutWrapper>
              </ProtectedRoute>
            }
          />

          {/* Catch-all redirect to Landing */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
