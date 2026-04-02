import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/layout/Layout'
import DashboardPage    from './pages/DashboardPage'
import CohortsPage      from './pages/CohortsPage'
import CohortDetailPage from './pages/CohortDetailPage'
import StudentsPage     from './pages/StudentsPage'
import DemographicsPage from './pages/DemographicsPage'
import SettingsPage     from './pages/SettingsPage'

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Layout>
          <Routes>
            <Route path="/"               element={<DashboardPage    />} />
            <Route path="/cohorts"        element={<CohortsPage      />} />
            <Route path="/cohorts/:id"    element={<CohortDetailPage />} />
            <Route path="/students"       element={<StudentsPage     />} />
            <Route path="/demographics"   element={<DemographicsPage />} />
            <Route path="/settings"       element={<SettingsPage     />} />
          </Routes>
        </Layout>
      </AppProvider>
    </BrowserRouter>
  )
}
