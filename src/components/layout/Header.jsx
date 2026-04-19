import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'
import { useAuth } from '../../contexts/AuthContext'
import { Home, Download, Settings, LogOut, Globe, Rocket } from 'lucide-react'

export default function Header() {
  const { t, language, toggleLanguage } = useLanguage()
  const { isAuthenticated, logout } = useAuth()
  const location = useLocation()

  const navItems = [
    { path: '/', label: t.nav.home, icon: Home },
    { path: '/download', label: t.nav.download, icon: Download },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-4 mt-4">
        <nav className="glass-card px-6 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Rocket className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-slate-800 hidden sm:block">
                SFS-SDSA
              </span>
            </Link>

            <div className="flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    location.pathname === item.path
                      ? 'bg-indigo-500/10 text-indigo-600'
                      : 'text-slate-600 hover:bg-white/50 hover:text-slate-800'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              ))}

              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-white/50 transition-all"
              >
                <Globe className="w-4 h-4" />
                <span className="uppercase">{language}</span>
              </button>

              {isAuthenticated ? (
                <div className="flex items-center gap-1 ml-2">
                  <Link
                    to="/admin"
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      location.pathname === '/admin'
                        ? 'bg-indigo-500/10 text-indigo-600'
                        : 'text-slate-600 hover:bg-white/50 hover:text-slate-800'
                    }`}
                  >
                    <Settings className="w-4 h-4" />
                    <span className="hidden sm:inline">{t.nav.admin}</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="p-2 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-500 transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Link
                  to="/admin"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-white/50 hover:text-slate-800 transition-all ml-2"
                >
                  <Settings className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.nav.admin}</span>
                </Link>
              )}
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
