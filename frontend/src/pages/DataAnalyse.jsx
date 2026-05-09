//import React from 'react'

function DataAnalyse() {
  return (
    <div className="page">
      <div className="page__header">
        <h1 className="page__title">Data Analysis</h1>
        <p className="page__subtitle">Analyze your uploaded data with AI-powered insights.</p>
      </div>
      <div className="page__content">
        <div className="card">
          <h2>Analysis Tools</h2>
          <p>Use our tools to extract insights from your documents.</p>
          <div className="card__actions">
            <button className="button button--primary">Start Analysis</button>
            <button className="button button--secondary">View Reports</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DataAnalyse