import { Routes, Route, Navigate } from 'react-router-dom'
import { LanguageProvider } from './contexts/LanguageContext'
import { AuthProvider } from './contexts/AuthContext'
import { GameDataProvider } from './contexts/GameDataContext'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import AdminPage from './pages/AdminPage'

// 下载页面组件（复用首页的 LatestVersion）
import LatestVersion from './components/home/LatestVersion'
import ReviewsSection from './components/home/ReviewsSection'

function DownloadPage() {
  return (
    <div className="pt-8">
      <LatestVersion />
      <ReviewsSection />
    </div>
  )
}

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <GameDataProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/download" element={<DownloadPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </GameDataProvider>
      </AuthProvider>
    </LanguageProvider>
  )
}

export default App
