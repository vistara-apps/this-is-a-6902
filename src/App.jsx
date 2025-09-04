import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AppShell } from './components/layout/AppShell';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { CampaignCreate } from './pages/CampaignCreate';
import { CampaignDetails } from './pages/CampaignDetails';
import { Analytics } from './pages/Analytics';
import { Pricing } from './pages/Pricing';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-bg">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <AppShell variant="dashboard">
                  <Dashboard />
                </AppShell>
              </ProtectedRoute>
            } />
            <Route path="/campaign/create" element={
              <ProtectedRoute>
                <AppShell variant="dashboard">
                  <CampaignCreate />
                </AppShell>
              </ProtectedRoute>
            } />
            <Route path="/campaign/:id" element={
              <ProtectedRoute>
                <AppShell variant="dashboard">
                  <CampaignDetails />
                </AppShell>
              </ProtectedRoute>
            } />
            <Route path="/analytics" element={
              <ProtectedRoute>
                <AppShell variant="dashboard">
                  <Analytics />
                </AppShell>
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;