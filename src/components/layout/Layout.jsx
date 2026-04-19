import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  return (
    <div className="min-h-screen bg-gradient-mesh">
      <Header />
      <main className="pt-24 pb-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
