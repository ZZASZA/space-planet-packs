import { Routes, Route } from 'react-router-dom'
import { FilterProvider } from './contexts/FilterContext'
import { UserDataProvider } from './contexts/UserDataContext'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import BrowsePage from './pages/BrowsePage'
import DetailPage from './pages/DetailPage'
import SubmitPage from './pages/SubmitPage'
import AdminPage from './pages/AdminPage'

export default function App() {
  return (
    <UserDataProvider>
      <FilterProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/browse" element={<BrowsePage />} />
            <Route path="/pack/:id" element={<DetailPage />} />
            <Route path="/submit" element={<SubmitPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Route>
        </Routes>
      </FilterProvider>
    </UserDataProvider>
  )
}
