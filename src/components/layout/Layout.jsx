import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import StarfieldBackground from './StarfieldBackground'

export default function Layout() {
  return (
    <>
      <StarfieldBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 pt-16">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  )
}
