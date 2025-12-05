import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './contexts/AppContext'

// Layouts
import MobileLayout from './components/MobileLayout'
import DashboardLayout from './components/DashboardLayout'

// Student/Ambassador Pages
import HomePage from './pages/HomePage'
import ScanPage from './pages/ScanPage'
import WaterPage from './pages/WaterPage'
import EnergyPage from './pages/EnergyPage'
import MarketplacePage from './pages/MarketplacePage'
import LeaderboardPage from './pages/LeaderboardPage'
import ProfilePage from './pages/ProfilePage'
import RewardsPage from './pages/RewardsPage'
import ChallengesPage from './pages/ChallengesPage'
import ReviewPage from './pages/ReviewPage'
import LearnPage from './pages/LearnPage'
import CertificationsPage from './pages/CertificationsPage'
import AIInsightsPage from './pages/AIInsightsPage'

// Admin/Coordinator Pages
import DashboardHome from './pages/dashboard/DashboardHome'
import ValidationPage from './pages/dashboard/ValidationPage'
import CampusAnalytics from './pages/dashboard/CampusAnalytics'
import ReportsPage from './pages/dashboard/ReportsPage'
import NationalDashboard from './pages/dashboard/NationalDashboard'
import AIMonitoringPage from './pages/dashboard/AIMonitoringPage'
import CampusManagement from './pages/dashboard/CampusManagement'

// Onboarding
import WelcomePage from './pages/WelcomePage'

// Protected Route Component
function ProtectedRoute({ children }) {
  const { isLoggedIn } = useApp()
  if (!isLoggedIn) {
    return <Navigate to="/" replace />
  }
  return children
}

function AppRoutes() {
  return (
    <Routes>
      {/* Welcome/Onboarding */}
      <Route path="/" element={<WelcomePage />} />
      
      {/* Mobile App Routes (Student/Ambassador) */}
      <Route path="/app" element={<ProtectedRoute><MobileLayout /></ProtectedRoute>}>
        <Route index element={<HomePage />} />
        <Route path="scan" element={<ScanPage />} />
        <Route path="water" element={<WaterPage />} />
        <Route path="energy" element={<EnergyPage />} />
        <Route path="market" element={<MarketplacePage />} />
        <Route path="leaderboard" element={<LeaderboardPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="rewards" element={<RewardsPage />} />
        <Route path="challenges" element={<ChallengesPage />} />
        <Route path="review" element={<ReviewPage />} />
        <Route path="learn" element={<LearnPage />} />
        <Route path="certifications" element={<CertificationsPage />} />
        <Route path="insights" element={<AIInsightsPage />} />
      </Route>
      
      {/* Dashboard Routes (Coordinator) */}
      <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<DashboardHome />} />
        <Route path="validation" element={<ValidationPage />} />
        <Route path="analytics" element={<CampusAnalytics />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="ai" element={<AIMonitoringPage />} />
        <Route path="campuses" element={<CampusManagement />} />
        <Route path="national" element={<NationalDashboard />} />
      </Route>
      
      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
