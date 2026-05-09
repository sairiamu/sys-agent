// import React from 'react'

function Home() {
  return (
    <div className="page">
      <div className="page__header">
        <h1 className="page__title">Welcome to SysAgent</h1>
        <p className="page__subtitle">Your AI-powered knowledge vault for secure document management and intelligent search.</p>
      </div>
      <div className="page__content">
        <div className="card">
          <h2>Quick Actions</h2>
          <p>Get started with uploading documents, analyzing data, or chatting with agents.</p>
          <div className="card__actions">
            <button className="button button--primary">Upload Files</button>
            <button className="button button--secondary">View Dashboard</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home