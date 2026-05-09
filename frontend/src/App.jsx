import './App.css'
import { useState } from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Navigation from "./components/Navigation"
import LandPage from "./components/LandPage"
import SignIn from "./pages/SignIn"
import SignUp from "./pages/SignUp"

function App() {
  const [authenticated, setAuthenticated] = useState(Boolean(localStorage.getItem("token")))

  const handleAuthSuccess = (token) => {
    localStorage.setItem("token", token)
    setAuthenticated(true)
  }

  return (
    <BrowserRouter>
      <Routes>
        {!authenticated && <Route path="/" element={<Navigate to="/landing" replace />} />}
        {!authenticated && <Route path="/landing" element={<LandPage />} />}
        {!authenticated && <Route path="/signin" element={<SignIn onSuccess={handleAuthSuccess} />} />}
        {!authenticated && <Route path="/signup" element={<SignUp onSuccess={handleAuthSuccess} />} />}

        {authenticated && <Route path="/*" element={<Navigation />} />}

        {!authenticated && <Route path="*" element={<Navigate to="/landing" replace />} />}
        {authenticated && <Route path="/signin" element={<Navigate to="/" replace />} />}
        {authenticated && <Route path="/signup" element={<Navigate to="/" replace />} />}
        {authenticated && <Route path="/landing" element={<Navigate to="/" replace />} />}
      </Routes>
    </BrowserRouter>
  )
}

export default App
