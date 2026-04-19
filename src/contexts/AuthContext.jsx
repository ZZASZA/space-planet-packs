import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

// 默认管理员账号（实际应用中应该使用后端验证）
const DEFAULT_ADMIN = {
  username: 'SDSA',
  password: '54188qazwsx',
}

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    // 检查本地存储的登录状态
    const savedAuth = localStorage.getItem('ge_auth')
    if (savedAuth) {
      try {
        const authData = JSON.parse(savedAuth)
        if (authData.isAuthenticated && authData.expiresAt > Date.now()) {
          setIsAuthenticated(true)
          setUser(authData.user)
        } else {
          localStorage.removeItem('ge_auth')
        }
      } catch {
        localStorage.removeItem('ge_auth')
      }
    }
  }, [])

  const login = (username, password) => {
    if (username === DEFAULT_ADMIN.username && password === DEFAULT_ADMIN.password) {
      const authData = {
        isAuthenticated: true,
        user: { username, role: 'admin' },
        expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24小时过期
      }
      setIsAuthenticated(true)
      setUser(authData.user)
      localStorage.setItem('ge_auth', JSON.stringify(authData))
      return { success: true }
    }
    return { success: false, error: '用户名或密码错误' }
  }

  const logout = () => {
    setIsAuthenticated(false)
    setUser(null)
    localStorage.removeItem('ge_auth')
  }

  const checkAuth = () => {
    const savedAuth = localStorage.getItem('ge_auth')
    if (savedAuth) {
      try {
        const authData = JSON.parse(savedAuth)
        return authData.isAuthenticated && authData.expiresAt > Date.now()
      } catch {
        return false
      }
    }
    return false
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
