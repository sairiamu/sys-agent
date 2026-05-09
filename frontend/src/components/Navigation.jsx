//import React from 'react'
import Agent from "@/pages/Agent-0"
import Dashboard from "@/pages/Dashboard"
import DataAnalyse from "@/pages/DataAnalyse"
import Home from "@/pages/Home"
import Profile from "@/pages/Profile"
import UploadedFiles from "@/pages/UploadedFiles"
import MenuBar from "./MenuBar"
import { Routes, Route } from "react-router-dom"

function Navigation() {
  return (
    <MenuBar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Agent-0" element={<Agent />} />
        <Route path="/DataAnalyse" element={<DataAnalyse />} />
        <Route path="/UploadedFiles" element={<UploadedFiles />} />
        <Route path="/Profile" element={<Profile />} />
      </Routes>
    </MenuBar>
  )
}

export default Navigation
