//import React from 'react'

function Dashboard() {
  return (
    <div className="page">
      <div className="page__header">
        <h1 className="page__title">Dashboard</h1>
        <p className="page__subtitle">Overview of your documents, analyses, and agent interactions.</p>
      </div>
      <div className="page__content">
        <div className="card">
          <h2>Recent Activity</h2>
          <p>Track your latest uploads, searches, and agent conversations.</p>
          <ul>
            <li>Uploaded 3 documents yesterday</li>
            <li>Performed 5 searches this week</li>
            <li>Chatted with Agent-0 2 times</li>
          </ul>
        </div>
        <div className="card">
          <h2>Quick Stats</h2>
          <p>Key metrics at a glance.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
            <div>
              <strong>Files:</strong> 12 uploaded
            </div>
            <div>
              <strong>Searches:</strong> 47 performed
            </div>
            <div>
              <strong>Agents:</strong> 1 active
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard