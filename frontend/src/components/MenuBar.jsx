//import React from 'react'
import { Link, useLocation } from "react-router-dom"
import { Home, ChartArea, BrainCircuit, FileBoxIcon, UserCogIcon, BarChart3 } from "lucide-react"
import "../components/Styles.css"

const SideMenuItem = [
  {
    name: "Home",
    path: "/",
    icon: <Home />
  },
  {
    name: "Dashboard",
    path: "/Dashboard",
    icon: <ChartArea />
  },
  {
    name: "Data Analyse",
    path: "/DataAnalyse",
    icon: <BarChart3 />
  },
  {
    name: "Agent-0",
    path: "/Agent-0",
    icon: <BrainCircuit />
  },
  {
    name: "Uploaded Files",
    path: "/UploadedFiles",
    icon: <FileBoxIcon />
  },
  {
    name: "Profile",
    path: "/Profile",
    icon: <UserCogIcon />
  }
]

function MenuBar({ children }) {
  const location = useLocation()

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar__header">
          <span className="sidebar__logo">
            <img src="/src/assets/sysagent.svg" alt="SysAgent Logo" className="sidebar__logo-image"  />
          </span>
          <h2 className="sidebar__title">SysAgent</h2>
        </div>
        <nav className="sidebar__nav">
          {SideMenuItem.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`sidebar__link ${location.pathname === item.path ? 'sidebar__link--active' : ''}`}
            >
              <div className="sidebar__icon">{item.icon}</div>
              <span className="sidebar__text">{item.name}</span>
            </Link>
          ))}
        </nav>
      </aside>
      <main className="main-content">
        {children}
      </main>
    </div>
  )
}

export default MenuBar