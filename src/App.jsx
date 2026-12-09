import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext.jsx'
import Toaster from './components/common/Toaster.jsx'
import ProtectedRoute from './components/layout/ProtectedRoute.jsx'
import DashboardLayout from './components/layout/DashboardLayout.jsx'
import Landing from './pages/Landing.jsx'
import Auth from './pages/Auth.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Investigations from './pages/Investigations.jsx'
import InvestigationDetails from './pages/InvestigationDetails.jsx'
import Evidence from './pages/Evidence.jsx'
import Relationships from './pages/Relationships.jsx'
import Timeline from './pages/Timeline.jsx'
import Reports from './pages/Reports.jsx'
import Settings from './pages/Settings.jsx'

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/investigations" element={<Investigations />} />
            <Route path="/investigations/:id" element={<InvestigationDetails />} />
            <Route path="/evidence" element={<Evidence />} />
            <Route path="/relationships" element={<Relationships />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster />
    </AppProvider>
  )
}
