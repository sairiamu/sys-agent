//import React from 'react'
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import "../components/Styles.css"

function SignUp({ onSuccess }) {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.target)
    const name = formData.get("name")
    const email = formData.get("email")
    const password = formData.get("password")

    try {
      const response = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      })

      const data = await response.json()
      if (response.ok && data.token) {
        onSuccess?.(data.token)
        navigate("/Dashboard")
      }
    } catch (error) {
      console.error("Sign up error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Create account</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            className="auth-input"
            name="name"
            type="text"
            placeholder="Full name"
            required
          />
          <input
            className="auth-input"
            name="email"
            type="email"
            placeholder="Email address"
            required
          />
          <input
            className="auth-input"
            name="password"
            type="password"
            placeholder="Password"
            required
          />
          <button className="auth-button" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Sign up"}
          </button>
        </form>
        <p className="auth-link">
          Already have an account? <Link to="/signin">Sign in</Link>
        </p>
      </div>
    </div>
  )
}

export default SignUp