import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState, createContext, useContext } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import LeadDetail from './pages/LeadDetail'

interface User {
  id: string
  email: string
  nombre: string
  rol: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  login: (user: User, token: string) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  login: () => {},
  logout: () => {}
})

export const useAuth = () => useContext(AuthContext)

function App() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('crm_user')
    return saved ? JSON.parse(saved) : null
  })
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('crm_token')
  })

  const login = (user: User, token: string) => {
    setUser(user)
    setToken(token)
    localStorage.setItem('crm_user', JSON.stringify(user))
    localStorage.setItem('crm_token', token)
  }

  const logout = () => {
    setUser(null)
    setToken('')
    localStorage.removeItem('crm_user')
    localStorage.removeItem('crm_token')
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
          <Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/lead/:id" element={user ? <LeadDetail /> : <Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  )
}

export default App