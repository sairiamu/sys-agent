//import React from 'react'
import { Link } from "react-router-dom"
import logo from "../assets/sysagent.svg"
import "./Styles.css"

function LandPage() {
  return (
    <section className="landpage">
      <div className="landpage__hero">
        <div className="hero__content">
          <img className="hero__logo" src={logo} alt="SysAgent logo" />
          <span className="hero__badge">AI Knowledge Vault</span>
          <h1 className="hero__title">SysAgent</h1>
          <p className="hero__subtitle">
            A professional AI workspace for secure document uploads, intelligent search, and agent-led productivity.
          </p>
          <div className="hero__actions">
            <Link className="button button--primary" to="/signup">
              Create account
            </Link>
            <Link className="button button--secondary" to="/signin">
              Sign in
            </Link>
          </div>
        </div>

        <aside className="hero__visual">
          <div className="visual__panel">
            <div className="panel__header">
              <span>Fast startup</span>
              <strong>Built for modern teams</strong>
            </div>
            <ul className="panel__features">
              <li>Upload and index documents in seconds.</li>
              <li>Ask questions with AI-assisted search.</li>
              <li>Manage secure workflow across files and agents.</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default LandPage